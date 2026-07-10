(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const M of document.querySelectorAll('link[rel="modulepreload"]'))m(M);new MutationObserver(M=>{for(const H of M)if(H.type==="childList")for(const lt of H.addedNodes)lt.tagName==="LINK"&&lt.rel==="modulepreload"&&m(lt)}).observe(document,{childList:!0,subtree:!0});function _(M){const H={};return M.integrity&&(H.integrity=M.integrity),M.referrerPolicy&&(H.referrerPolicy=M.referrerPolicy),M.crossOrigin==="use-credentials"?H.credentials="include":M.crossOrigin==="anonymous"?H.credentials="omit":H.credentials="same-origin",H}function m(M){if(M.ep)return;M.ep=!0;const H=_(M);fetch(M.href,H)}})();function Ad(z){return z&&z.__esModule&&Object.prototype.hasOwnProperty.call(z,"default")?z.default:z}var nf={exports:{}},xn={};var vd;function Ih(){if(vd)return xn;vd=1;var z=Symbol.for("react.transitional.element"),T=Symbol.for("react.fragment");function _(m,M,H){var lt=null;if(H!==void 0&&(lt=""+H),M.key!==void 0&&(lt=""+M.key),"key"in M){H={};for(var rt in M)rt!=="key"&&(H[rt]=M[rt])}else H=M;return M=H.ref,{$$typeof:z,type:m,key:lt,ref:M!==void 0?M:null,props:H}}return xn.Fragment=T,xn.jsx=_,xn.jsxs=_,xn}var pd;function Ph(){return pd||(pd=1,nf.exports=Ih()),nf.exports}var c=Ph(),uf={exports:{}},w={};var gd;function t0(){if(gd)return w;gd=1;var z=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),m=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),rt=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),ft=Symbol.iterator;function Rt(r){return r===null||typeof r!="object"?null:(r=ft&&r[ft]||r["@@iterator"],typeof r=="function"?r:null)}var wt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qt=Object.assign,_l={};function $t(r,j,N){this.props=r,this.context=j,this.refs=_l,this.updater=N||wt}$t.prototype.isReactComponent={},$t.prototype.setState=function(r,j){if(typeof r!="object"&&typeof r!="function"&&r!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,r,j,"setState")},$t.prototype.forceUpdate=function(r){this.updater.enqueueForceUpdate(this,r,"forceUpdate")};function Wl(){}Wl.prototype=$t.prototype;function Ct(r,j,N){this.props=r,this.context=j,this.refs=_l,this.updater=N||wt}var cl=Ct.prototype=new Wl;cl.constructor=Ct,qt(cl,$t.prototype),cl.isPureReactComponent=!0;var El=Array.isArray;function Gt(){}var W={H:null,A:null,T:null,S:null},Xt=Object.prototype.hasOwnProperty;function jl(r,j,N){var U=N.ref;return{$$typeof:z,type:r,key:j,ref:U!==void 0?U:null,props:N}}function Xe(r,j){return jl(r.type,j,r.props)}function zl(r){return typeof r=="object"&&r!==null&&r.$$typeof===z}function Qt(r){var j={"=":"=0",":":"=2"};return"$"+r.replace(/[=:]/g,function(N){return j[N]})}var Se=/\/+/g;function Ml(r,j){return typeof r=="object"&&r!==null&&r.key!=null?Qt(""+r.key):j.toString(36)}function yl(r){switch(r.status){case"fulfilled":return r.value;case"rejected":throw r.reason;default:switch(typeof r.status=="string"?r.then(Gt,Gt):(r.status="pending",r.then(function(j){r.status==="pending"&&(r.status="fulfilled",r.value=j)},function(j){r.status==="pending"&&(r.status="rejected",r.reason=j)})),r.status){case"fulfilled":return r.value;case"rejected":throw r.reason}}throw r}function x(r,j,N,U,X){var Z=typeof r;(Z==="undefined"||Z==="boolean")&&(r=null);var tt=!1;if(r===null)tt=!0;else switch(Z){case"bigint":case"string":case"number":tt=!0;break;case"object":switch(r.$$typeof){case z:case T:tt=!0;break;case G:return tt=r._init,x(tt(r._payload),j,N,U,X)}}if(tt)return X=X(r),tt=U===""?"."+Ml(r,0):U,El(X)?(N="",tt!=null&&(N=tt.replace(Se,"$&/")+"/"),x(X,j,N,"",function(Aa){return Aa})):X!=null&&(zl(X)&&(X=Xe(X,N+(X.key==null||r&&r.key===X.key?"":(""+X.key).replace(Se,"$&/")+"/")+tt)),j.push(X)),1;tt=0;var Yt=U===""?".":U+":";if(El(r))for(var yt=0;yt<r.length;yt++)U=r[yt],Z=Yt+Ml(U,yt),tt+=x(U,j,N,Z,X);else if(yt=Rt(r),typeof yt=="function")for(r=yt.call(r),yt=0;!(U=r.next()).done;)U=U.value,Z=Yt+Ml(U,yt++),tt+=x(U,j,N,Z,X);else if(Z==="object"){if(typeof r.then=="function")return x(yl(r),j,N,U,X);throw j=String(r),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return tt}function A(r,j,N){if(r==null)return r;var U=[],X=0;return x(r,U,"","",function(Z){return j.call(N,Z,X++)}),U}function B(r){if(r._status===-1){var j=r._result;j=j(),j.then(function(N){(r._status===0||r._status===-1)&&(r._status=1,r._result=N)},function(N){(r._status===0||r._status===-1)&&(r._status=2,r._result=N)}),r._status===-1&&(r._status=0,r._result=j)}if(r._status===1)return r._result.default;throw r._result}var nt=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)},st={map:A,forEach:function(r,j,N){A(r,function(){j.apply(this,arguments)},N)},count:function(r){var j=0;return A(r,function(){j++}),j},toArray:function(r){return A(r,function(j){return j})||[]},only:function(r){if(!zl(r))throw Error("React.Children.only expected to receive a single React element child.");return r}};return w.Activity=C,w.Children=st,w.Component=$t,w.Fragment=_,w.Profiler=M,w.PureComponent=Ct,w.StrictMode=m,w.Suspense=O,w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,w.__COMPILER_RUNTIME={__proto__:null,c:function(r){return W.H.useMemoCache(r)}},w.cache=function(r){return function(){return r.apply(null,arguments)}},w.cacheSignal=function(){return null},w.cloneElement=function(r,j,N){if(r==null)throw Error("The argument must be a React element, but you passed "+r+".");var U=qt({},r.props),X=r.key;if(j!=null)for(Z in j.key!==void 0&&(X=""+j.key),j)!Xt.call(j,Z)||Z==="key"||Z==="__self"||Z==="__source"||Z==="ref"&&j.ref===void 0||(U[Z]=j[Z]);var Z=arguments.length-2;if(Z===1)U.children=N;else if(1<Z){for(var tt=Array(Z),Yt=0;Yt<Z;Yt++)tt[Yt]=arguments[Yt+2];U.children=tt}return jl(r.type,X,U)},w.createContext=function(r){return r={$$typeof:lt,_currentValue:r,_currentValue2:r,_threadCount:0,Provider:null,Consumer:null},r.Provider=r,r.Consumer={$$typeof:H,_context:r},r},w.createElement=function(r,j,N){var U,X={},Z=null;if(j!=null)for(U in j.key!==void 0&&(Z=""+j.key),j)Xt.call(j,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(X[U]=j[U]);var tt=arguments.length-2;if(tt===1)X.children=N;else if(1<tt){for(var Yt=Array(tt),yt=0;yt<tt;yt++)Yt[yt]=arguments[yt+2];X.children=Yt}if(r&&r.defaultProps)for(U in tt=r.defaultProps,tt)X[U]===void 0&&(X[U]=tt[U]);return jl(r,Z,X)},w.createRef=function(){return{current:null}},w.forwardRef=function(r){return{$$typeof:rt,render:r}},w.isValidElement=zl,w.lazy=function(r){return{$$typeof:G,_payload:{_status:-1,_result:r},_init:B}},w.memo=function(r,j){return{$$typeof:y,type:r,compare:j===void 0?null:j}},w.startTransition=function(r){var j=W.T,N={};W.T=N;try{var U=r(),X=W.S;X!==null&&X(N,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(Gt,nt)}catch(Z){nt(Z)}finally{j!==null&&N.types!==null&&(j.types=N.types),W.T=j}},w.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},w.use=function(r){return W.H.use(r)},w.useActionState=function(r,j,N){return W.H.useActionState(r,j,N)},w.useCallback=function(r,j){return W.H.useCallback(r,j)},w.useContext=function(r){return W.H.useContext(r)},w.useDebugValue=function(){},w.useDeferredValue=function(r,j){return W.H.useDeferredValue(r,j)},w.useEffect=function(r,j){return W.H.useEffect(r,j)},w.useEffectEvent=function(r){return W.H.useEffectEvent(r)},w.useId=function(){return W.H.useId()},w.useImperativeHandle=function(r,j,N){return W.H.useImperativeHandle(r,j,N)},w.useInsertionEffect=function(r,j){return W.H.useInsertionEffect(r,j)},w.useLayoutEffect=function(r,j){return W.H.useLayoutEffect(r,j)},w.useMemo=function(r,j){return W.H.useMemo(r,j)},w.useOptimistic=function(r,j){return W.H.useOptimistic(r,j)},w.useReducer=function(r,j,N){return W.H.useReducer(r,j,N)},w.useRef=function(r){return W.H.useRef(r)},w.useState=function(r){return W.H.useState(r)},w.useSyncExternalStore=function(r,j,N){return W.H.useSyncExternalStore(r,j,N)},w.useTransition=function(){return W.H.useTransition()},w.version="19.2.3",w}var yd;function df(){return yd||(yd=1,uf.exports=t0()),uf.exports}var ht=df();const l0=Ad(ht);var cf={exports:{}},Sn={},ff={exports:{}},sf={};var bd;function e0(){return bd||(bd=1,(function(z){function T(x,A){var B=x.length;x.push(A);t:for(;0<B;){var nt=B-1>>>1,st=x[nt];if(0<M(st,A))x[nt]=A,x[B]=st,B=nt;else break t}}function _(x){return x.length===0?null:x[0]}function m(x){if(x.length===0)return null;var A=x[0],B=x.pop();if(B!==A){x[0]=B;t:for(var nt=0,st=x.length,r=st>>>1;nt<r;){var j=2*(nt+1)-1,N=x[j],U=j+1,X=x[U];if(0>M(N,B))U<st&&0>M(X,N)?(x[nt]=X,x[U]=B,nt=U):(x[nt]=N,x[j]=B,nt=j);else if(U<st&&0>M(X,B))x[nt]=X,x[U]=B,nt=U;else break t}}return A}function M(x,A){var B=x.sortIndex-A.sortIndex;return B!==0?B:x.id-A.id}if(z.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var H=performance;z.unstable_now=function(){return H.now()}}else{var lt=Date,rt=lt.now();z.unstable_now=function(){return lt.now()-rt}}var O=[],y=[],G=1,C=null,ft=3,Rt=!1,wt=!1,qt=!1,_l=!1,$t=typeof setTimeout=="function"?setTimeout:null,Wl=typeof clearTimeout=="function"?clearTimeout:null,Ct=typeof setImmediate<"u"?setImmediate:null;function cl(x){for(var A=_(y);A!==null;){if(A.callback===null)m(y);else if(A.startTime<=x)m(y),A.sortIndex=A.expirationTime,T(O,A);else break;A=_(y)}}function El(x){if(qt=!1,cl(x),!wt)if(_(O)!==null)wt=!0,Gt||(Gt=!0,Qt());else{var A=_(y);A!==null&&yl(El,A.startTime-x)}}var Gt=!1,W=-1,Xt=5,jl=-1;function Xe(){return _l?!0:!(z.unstable_now()-jl<Xt)}function zl(){if(_l=!1,Gt){var x=z.unstable_now();jl=x;var A=!0;try{t:{wt=!1,qt&&(qt=!1,Wl(W),W=-1),Rt=!0;var B=ft;try{l:{for(cl(x),C=_(O);C!==null&&!(C.expirationTime>x&&Xe());){var nt=C.callback;if(typeof nt=="function"){C.callback=null,ft=C.priorityLevel;var st=nt(C.expirationTime<=x);if(x=z.unstable_now(),typeof st=="function"){C.callback=st,cl(x),A=!0;break l}C===_(O)&&m(O),cl(x)}else m(O);C=_(O)}if(C!==null)A=!0;else{var r=_(y);r!==null&&yl(El,r.startTime-x),A=!1}}break t}finally{C=null,ft=B,Rt=!1}A=void 0}}finally{A?Qt():Gt=!1}}}var Qt;if(typeof Ct=="function")Qt=function(){Ct(zl)};else if(typeof MessageChannel<"u"){var Se=new MessageChannel,Ml=Se.port2;Se.port1.onmessage=zl,Qt=function(){Ml.postMessage(null)}}else Qt=function(){$t(zl,0)};function yl(x,A){W=$t(function(){x(z.unstable_now())},A)}z.unstable_IdlePriority=5,z.unstable_ImmediatePriority=1,z.unstable_LowPriority=4,z.unstable_NormalPriority=3,z.unstable_Profiling=null,z.unstable_UserBlockingPriority=2,z.unstable_cancelCallback=function(x){x.callback=null},z.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Xt=0<x?Math.floor(1e3/x):5},z.unstable_getCurrentPriorityLevel=function(){return ft},z.unstable_next=function(x){switch(ft){case 1:case 2:case 3:var A=3;break;default:A=ft}var B=ft;ft=A;try{return x()}finally{ft=B}},z.unstable_requestPaint=function(){_l=!0},z.unstable_runWithPriority=function(x,A){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var B=ft;ft=x;try{return A()}finally{ft=B}},z.unstable_scheduleCallback=function(x,A,B){var nt=z.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?nt+B:nt):B=nt,x){case 1:var st=-1;break;case 2:st=250;break;case 5:st=1073741823;break;case 4:st=1e4;break;default:st=5e3}return st=B+st,x={id:G++,callback:A,priorityLevel:x,startTime:B,expirationTime:st,sortIndex:-1},B>nt?(x.sortIndex=B,T(y,x),_(O)===null&&x===_(y)&&(qt?(Wl(W),W=-1):qt=!0,yl(El,B-nt))):(x.sortIndex=st,T(O,x),wt||Rt||(wt=!0,Gt||(Gt=!0,Qt()))),x},z.unstable_shouldYield=Xe,z.unstable_wrapCallback=function(x){var A=ft;return function(){var B=ft;ft=A;try{return x.apply(this,arguments)}finally{ft=B}}}})(sf)),sf}var xd;function a0(){return xd||(xd=1,ff.exports=e0()),ff.exports}var of={exports:{}},Ht={};var Sd;function n0(){if(Sd)return Ht;Sd=1;var z=df();function T(O){var y="https://react.dev/errors/"+O;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var G=2;G<arguments.length;G++)y+="&args[]="+encodeURIComponent(arguments[G])}return"Minified React error #"+O+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _(){}var m={d:{f:_,r:function(){throw Error(T(522))},D:_,C:_,L:_,m:_,X:_,S:_,M:_},p:0,findDOMNode:null},M=Symbol.for("react.portal");function H(O,y,G){var C=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:M,key:C==null?null:""+C,children:O,containerInfo:y,implementation:G}}var lt=z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function rt(O,y){if(O==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=m,Ht.createPortal=function(O,y){var G=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(T(299));return H(O,y,null,G)},Ht.flushSync=function(O){var y=lt.T,G=m.p;try{if(lt.T=null,m.p=2,O)return O()}finally{lt.T=y,m.p=G,m.d.f()}},Ht.preconnect=function(O,y){typeof O=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,m.d.C(O,y))},Ht.prefetchDNS=function(O){typeof O=="string"&&m.d.D(O)},Ht.preinit=function(O,y){if(typeof O=="string"&&y&&typeof y.as=="string"){var G=y.as,C=rt(G,y.crossOrigin),ft=typeof y.integrity=="string"?y.integrity:void 0,Rt=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;G==="style"?m.d.S(O,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:C,integrity:ft,fetchPriority:Rt}):G==="script"&&m.d.X(O,{crossOrigin:C,integrity:ft,fetchPriority:Rt,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},Ht.preinitModule=function(O,y){if(typeof O=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var G=rt(y.as,y.crossOrigin);m.d.M(O,{crossOrigin:G,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&m.d.M(O)},Ht.preload=function(O,y){if(typeof O=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var G=y.as,C=rt(G,y.crossOrigin);m.d.L(O,G,{crossOrigin:C,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},Ht.preloadModule=function(O,y){if(typeof O=="string")if(y){var G=rt(y.as,y.crossOrigin);m.d.m(O,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:G,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else m.d.m(O)},Ht.requestFormReset=function(O){m.d.r(O)},Ht.unstable_batchedUpdates=function(O,y){return O(y)},Ht.useFormState=function(O,y,G){return lt.H.useFormState(O,y,G)},Ht.useFormStatus=function(){return lt.H.useHostTransitionStatus()},Ht.version="19.2.3",Ht}var Ed;function u0(){if(Ed)return of.exports;Ed=1;function z(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z)}catch(T){console.error(T)}}return z(),of.exports=n0(),of.exports}var jd;function i0(){if(jd)return Sn;jd=1;var z=a0(),T=df(),_=u0();function m(t){var l="https://react.dev/errors/"+t;if(1<arguments.length){l+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)l+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+t+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function H(t){var l=t,e=t;if(t.alternate)for(;l.return;)l=l.return;else{t=l;do l=t,(l.flags&4098)!==0&&(e=l.return),t=l.return;while(t)}return l.tag===3?e:null}function lt(t){if(t.tag===13){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function rt(t){if(t.tag===31){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function O(t){if(H(t)!==t)throw Error(m(188))}function y(t){var l=t.alternate;if(!l){if(l=H(t),l===null)throw Error(m(188));return l!==t?null:t}for(var e=t,a=l;;){var n=e.return;if(n===null)break;var u=n.alternate;if(u===null){if(a=n.return,a!==null){e=a;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===e)return O(n),t;if(u===a)return O(n),l;u=u.sibling}throw Error(m(188))}if(e.return!==a.return)e=n,a=u;else{for(var i=!1,f=n.child;f;){if(f===e){i=!0,e=n,a=u;break}if(f===a){i=!0,a=n,e=u;break}f=f.sibling}if(!i){for(f=u.child;f;){if(f===e){i=!0,e=u,a=n;break}if(f===a){i=!0,a=u,e=n;break}f=f.sibling}if(!i)throw Error(m(189))}}if(e.alternate!==a)throw Error(m(190))}if(e.tag!==3)throw Error(m(188));return e.stateNode.current===e?t:l}function G(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t;for(t=t.child;t!==null;){if(l=G(t),l!==null)return l;t=t.sibling}return null}var C=Object.assign,ft=Symbol.for("react.element"),Rt=Symbol.for("react.transitional.element"),wt=Symbol.for("react.portal"),qt=Symbol.for("react.fragment"),_l=Symbol.for("react.strict_mode"),$t=Symbol.for("react.profiler"),Wl=Symbol.for("react.consumer"),Ct=Symbol.for("react.context"),cl=Symbol.for("react.forward_ref"),El=Symbol.for("react.suspense"),Gt=Symbol.for("react.suspense_list"),W=Symbol.for("react.memo"),Xt=Symbol.for("react.lazy"),jl=Symbol.for("react.activity"),Xe=Symbol.for("react.memo_cache_sentinel"),zl=Symbol.iterator;function Qt(t){return t===null||typeof t!="object"?null:(t=zl&&t[zl]||t["@@iterator"],typeof t=="function"?t:null)}var Se=Symbol.for("react.client.reference");function Ml(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Se?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case qt:return"Fragment";case $t:return"Profiler";case _l:return"StrictMode";case El:return"Suspense";case Gt:return"SuspenseList";case jl:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case wt:return"Portal";case Ct:return t.displayName||"Context";case Wl:return(t._context.displayName||"Context")+".Consumer";case cl:var l=t.render;return t=t.displayName,t||(t=l.displayName||l.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case W:return l=t.displayName||null,l!==null?l:Ml(t.type)||"Memo";case Xt:l=t._payload,t=t._init;try{return Ml(t(l))}catch{}}return null}var yl=Array.isArray,x=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,A=_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},nt=[],st=-1;function r(t){return{current:t}}function j(t){0>st||(t.current=nt[st],nt[st]=null,st--)}function N(t,l){st++,nt[st]=t.current,t.current=l}var U=r(null),X=r(null),Z=r(null),tt=r(null);function Yt(t,l){switch(N(Z,l),N(X,t),N(U,null),l.nodeType){case 9:case 11:t=(t=l.documentElement)&&(t=t.namespaceURI)?Br(t):0;break;default:if(t=l.tagName,l=l.namespaceURI)l=Br(l),t=wr(l,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}j(U),N(U,t)}function yt(){j(U),j(X),j(Z)}function Aa(t){t.memoizedState!==null&&N(tt,t);var l=U.current,e=wr(l,t.type);l!==e&&(N(X,t),N(U,e))}function En(t){X.current===t&&(j(U),j(X)),tt.current===t&&(j(tt),pn._currentValue=B)}var Gu,mf;function Ee(t){if(Gu===void 0)try{throw Error()}catch(e){var l=e.stack.trim().match(/\n( *(at )?)/);Gu=l&&l[1]||"",mf=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gu+t+mf}var Xu=!1;function Qu(t,l){if(!t||Xu)return"";Xu=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(l){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(g){var p=g}Reflect.construct(t,[],E)}else{try{E.call()}catch(g){p=g}t.call(E.prototype)}}else{try{throw Error()}catch(g){p=g}(E=t())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(g){if(g&&p&&typeof g.stack=="string")return[g.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),i=u[0],f=u[1];if(i&&f){var s=i.split(`
`),v=f.split(`
`);for(n=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;n<v.length&&!v[n].includes("DetermineComponentFrameRoot");)n++;if(a===s.length||n===v.length)for(a=s.length-1,n=v.length-1;1<=a&&0<=n&&s[a]!==v[n];)n--;for(;1<=a&&0<=n;a--,n--)if(s[a]!==v[n]){if(a!==1||n!==1)do if(a--,n--,0>n||s[a]!==v[n]){var b=`
`+s[a].replace(" at new "," at ");return t.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",t.displayName)),b}while(1<=a&&0<=n);break}}}finally{Xu=!1,Error.prepareStackTrace=e}return(e=t?t.displayName||t.name:"")?Ee(e):""}function _d(t,l){switch(t.tag){case 26:case 27:case 5:return Ee(t.type);case 16:return Ee("Lazy");case 13:return t.child!==l&&l!==null?Ee("Suspense Fallback"):Ee("Suspense");case 19:return Ee("SuspenseList");case 0:case 15:return Qu(t.type,!1);case 11:return Qu(t.type.render,!1);case 1:return Qu(t.type,!0);case 31:return Ee("Activity");default:return""}}function hf(t){try{var l="",e=null;do l+=_d(t,e),e=t,t=t.return;while(t);return l}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Lu=Object.prototype.hasOwnProperty,Zu=z.unstable_scheduleCallback,Vu=z.unstable_cancelCallback,Md=z.unstable_shouldYield,Dd=z.unstable_requestPaint,Ft=z.unstable_now,Ud=z.unstable_getCurrentPriorityLevel,vf=z.unstable_ImmediatePriority,pf=z.unstable_UserBlockingPriority,jn=z.unstable_NormalPriority,Rd=z.unstable_LowPriority,gf=z.unstable_IdlePriority,Cd=z.log,Hd=z.unstable_setDisableYieldValue,Na=null,It=null;function $l(t){if(typeof Cd=="function"&&Hd(t),It&&typeof It.setStrictMode=="function")try{It.setStrictMode(Na,t)}catch{}}var Pt=Math.clz32?Math.clz32:Bd,qd=Math.log,Yd=Math.LN2;function Bd(t){return t>>>=0,t===0?32:31-(qd(t)/Yd|0)|0}var zn=256,Tn=262144,An=4194304;function je(t){var l=t&42;if(l!==0)return l;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Nn(t,l,e){var a=t.pendingLanes;if(a===0)return 0;var n=0,u=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var f=a&134217727;return f!==0?(a=f&~u,a!==0?n=je(a):(i&=f,i!==0?n=je(i):e||(e=f&~t,e!==0&&(n=je(e))))):(f=a&~u,f!==0?n=je(f):i!==0?n=je(i):e||(e=a&~t,e!==0&&(n=je(e)))),n===0?0:l!==0&&l!==n&&(l&u)===0&&(u=n&-n,e=l&-l,u>=e||u===32&&(e&4194048)!==0)?l:n}function Oa(t,l){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&l)===0}function wd(t,l){switch(t){case 1:case 2:case 4:case 8:case 64:return l+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yf(){var t=An;return An<<=1,(An&62914560)===0&&(An=4194304),t}function Ku(t){for(var l=[],e=0;31>e;e++)l.push(t);return l}function _a(t,l){t.pendingLanes|=l,l!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gd(t,l,e,a,n,u){var i=t.pendingLanes;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=e,t.entangledLanes&=e,t.errorRecoveryDisabledLanes&=e,t.shellSuspendCounter=0;var f=t.entanglements,s=t.expirationTimes,v=t.hiddenUpdates;for(e=i&~e;0<e;){var b=31-Pt(e),E=1<<b;f[b]=0,s[b]=-1;var p=v[b];if(p!==null)for(v[b]=null,b=0;b<p.length;b++){var g=p[b];g!==null&&(g.lane&=-536870913)}e&=~E}a!==0&&bf(t,a,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(i&~l))}function bf(t,l,e){t.pendingLanes|=l,t.suspendedLanes&=~l;var a=31-Pt(l);t.entangledLanes|=l,t.entanglements[a]=t.entanglements[a]|1073741824|e&261930}function xf(t,l){var e=t.entangledLanes|=l;for(t=t.entanglements;e;){var a=31-Pt(e),n=1<<a;n&l|t[a]&l&&(t[a]|=l),e&=~n}}function Sf(t,l){var e=l&-l;return e=(e&42)!==0?1:Ju(e),(e&(t.suspendedLanes|l))!==0?0:e}function Ju(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ku(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ef(){var t=A.p;return t!==0?t:(t=window.event,t===void 0?32:fd(t.type))}function jf(t,l){var e=A.p;try{return A.p=t,l()}finally{A.p=e}}var Fl=Math.random().toString(36).slice(2),Ot="__reactFiber$"+Fl,Lt="__reactProps$"+Fl,Qe="__reactContainer$"+Fl,Wu="__reactEvents$"+Fl,Xd="__reactListeners$"+Fl,Qd="__reactHandles$"+Fl,zf="__reactResources$"+Fl,Ma="__reactMarker$"+Fl;function $u(t){delete t[Ot],delete t[Lt],delete t[Wu],delete t[Xd],delete t[Qd]}function Le(t){var l=t[Ot];if(l)return l;for(var e=t.parentNode;e;){if(l=e[Qe]||e[Ot]){if(e=l.alternate,l.child!==null||e!==null&&e.child!==null)for(t=Kr(t);t!==null;){if(e=t[Ot])return e;t=Kr(t)}return l}t=e,e=t.parentNode}return null}function Ze(t){if(t=t[Ot]||t[Qe]){var l=t.tag;if(l===5||l===6||l===13||l===31||l===26||l===27||l===3)return t}return null}function Da(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t.stateNode;throw Error(m(33))}function Ve(t){var l=t[zf];return l||(l=t[zf]={hoistableStyles:new Map,hoistableScripts:new Map}),l}function At(t){t[Ma]=!0}var Tf=new Set,Af={};function ze(t,l){Ke(t,l),Ke(t+"Capture",l)}function Ke(t,l){for(Af[t]=l,t=0;t<l.length;t++)Tf.add(l[t])}var Ld=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Nf={},Of={};function Zd(t){return Lu.call(Of,t)?!0:Lu.call(Nf,t)?!1:Ld.test(t)?Of[t]=!0:(Nf[t]=!0,!1)}function On(t,l,e){if(Zd(l))if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":t.removeAttribute(l);return;case"boolean":var a=l.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(l);return}}t.setAttribute(l,""+e)}}function _n(t,l,e){if(e===null)t.removeAttribute(l);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(l);return}t.setAttribute(l,""+e)}}function Dl(t,l,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttributeNS(l,e,""+a)}}function fl(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _f(t){var l=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(l==="checkbox"||l==="radio")}function Vd(t,l,e){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,l);if(!t.hasOwnProperty(l)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,u=a.set;return Object.defineProperty(t,l,{configurable:!0,get:function(){return n.call(this)},set:function(i){e=""+i,u.call(this,i)}}),Object.defineProperty(t,l,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(i){e=""+i},stopTracking:function(){t._valueTracker=null,delete t[l]}}}}function Fu(t){if(!t._valueTracker){var l=_f(t)?"checked":"value";t._valueTracker=Vd(t,l,""+t[l])}}function Mf(t){if(!t)return!1;var l=t._valueTracker;if(!l)return!0;var e=l.getValue(),a="";return t&&(a=_f(t)?t.checked?"true":"false":t.value),t=a,t!==e?(l.setValue(t),!0):!1}function Mn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Kd=/[\n"\\]/g;function sl(t){return t.replace(Kd,function(l){return"\\"+l.charCodeAt(0).toString(16)+" "})}function Iu(t,l,e,a,n,u,i,f){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),l!=null?i==="number"?(l===0&&t.value===""||t.value!=l)&&(t.value=""+fl(l)):t.value!==""+fl(l)&&(t.value=""+fl(l)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),l!=null?Pu(t,i,fl(l)):e!=null?Pu(t,i,fl(e)):a!=null&&t.removeAttribute("value"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?t.name=""+fl(f):t.removeAttribute("name")}function Df(t,l,e,a,n,u,i,f){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),l!=null||e!=null){if(!(u!=="submit"&&u!=="reset"||l!=null)){Fu(t);return}e=e!=null?""+fl(e):"",l=l!=null?""+fl(l):e,f||l===t.value||(t.value=l),t.defaultValue=l}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=f?t.checked:!!a,t.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),Fu(t)}function Pu(t,l,e){l==="number"&&Mn(t.ownerDocument)===t||t.defaultValue===""+e||(t.defaultValue=""+e)}function Je(t,l,e,a){if(t=t.options,l){l={};for(var n=0;n<e.length;n++)l["$"+e[n]]=!0;for(e=0;e<t.length;e++)n=l.hasOwnProperty("$"+t[e].value),t[e].selected!==n&&(t[e].selected=n),n&&a&&(t[e].defaultSelected=!0)}else{for(e=""+fl(e),l=null,n=0;n<t.length;n++){if(t[n].value===e){t[n].selected=!0,a&&(t[n].defaultSelected=!0);return}l!==null||t[n].disabled||(l=t[n])}l!==null&&(l.selected=!0)}}function Uf(t,l,e){if(l!=null&&(l=""+fl(l),l!==t.value&&(t.value=l),e==null)){t.defaultValue!==l&&(t.defaultValue=l);return}t.defaultValue=e!=null?""+fl(e):""}function Rf(t,l,e,a){if(l==null){if(a!=null){if(e!=null)throw Error(m(92));if(yl(a)){if(1<a.length)throw Error(m(93));a=a[0]}e=a}e==null&&(e=""),l=e}e=fl(l),t.defaultValue=e,a=t.textContent,a===e&&a!==""&&a!==null&&(t.value=a),Fu(t)}function ke(t,l){if(l){var e=t.firstChild;if(e&&e===t.lastChild&&e.nodeType===3){e.nodeValue=l;return}}t.textContent=l}var Jd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cf(t,l,e){var a=l.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="":a?t.setProperty(l,e):typeof e!="number"||e===0||Jd.has(l)?l==="float"?t.cssFloat=e:t[l]=(""+e).trim():t[l]=e+"px"}function Hf(t,l,e){if(l!=null&&typeof l!="object")throw Error(m(62));if(t=t.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||l!=null&&l.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var n in l)a=l[n],l.hasOwnProperty(n)&&e[n]!==a&&Cf(t,n,a)}else for(var u in l)l.hasOwnProperty(u)&&Cf(t,u,l[u])}function ti(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dn(t){return Wd.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ul(){}var li=null;function ei(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var We=null,$e=null;function qf(t){var l=Ze(t);if(l&&(t=l.stateNode)){var e=t[Lt]||null;t:switch(t=l.stateNode,l.type){case"input":if(Iu(t,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),l=e.name,e.type==="radio"&&l!=null){for(e=t;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+sl(""+l)+'"][type="radio"]'),l=0;l<e.length;l++){var a=e[l];if(a!==t&&a.form===t.form){var n=a[Lt]||null;if(!n)throw Error(m(90));Iu(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(l=0;l<e.length;l++)a=e[l],a.form===t.form&&Mf(a)}break t;case"textarea":Uf(t,e.value,e.defaultValue);break t;case"select":l=e.value,l!=null&&Je(t,!!e.multiple,l,!1)}}}var ai=!1;function Yf(t,l,e){if(ai)return t(l,e);ai=!0;try{var a=t(l);return a}finally{if(ai=!1,(We!==null||$e!==null)&&(yu(),We&&(l=We,t=$e,$e=We=null,qf(l),t)))for(l=0;l<t.length;l++)qf(t[l])}}function Ua(t,l){var e=t.stateNode;if(e===null)return null;var a=e[Lt]||null;if(a===null)return null;e=a[l];t:switch(l){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(e&&typeof e!="function")throw Error(m(231,l,typeof e));return e}var Rl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ni=!1;if(Rl)try{var Ra={};Object.defineProperty(Ra,"passive",{get:function(){ni=!0}}),window.addEventListener("test",Ra,Ra),window.removeEventListener("test",Ra,Ra)}catch{ni=!1}var Il=null,ui=null,Un=null;function Bf(){if(Un)return Un;var t,l=ui,e=l.length,a,n="value"in Il?Il.value:Il.textContent,u=n.length;for(t=0;t<e&&l[t]===n[t];t++);var i=e-t;for(a=1;a<=i&&l[e-a]===n[u-a];a++);return Un=n.slice(t,1<a?1-a:void 0)}function Rn(t){var l=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&l===13&&(t=13)):t=l,t===10&&(t=13),32<=t||t===13?t:0}function Cn(){return!0}function wf(){return!1}function Zt(t){function l(e,a,n,u,i){this._reactName=e,this._targetInst=n,this.type=a,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var f in t)t.hasOwnProperty(f)&&(e=t[f],this[f]=e?e(u):u[f]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Cn:wf,this.isPropagationStopped=wf,this}return C(l.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Cn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Cn)},persist:function(){},isPersistent:Cn}),l}var Te={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hn=Zt(Te),Ca=C({},Te,{view:0,detail:0}),$d=Zt(Ca),ii,ci,Ha,qn=C({},Ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:si,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ha&&(Ha&&t.type==="mousemove"?(ii=t.screenX-Ha.screenX,ci=t.screenY-Ha.screenY):ci=ii=0,Ha=t),ii)},movementY:function(t){return"movementY"in t?t.movementY:ci}}),Gf=Zt(qn),Fd=C({},qn,{dataTransfer:0}),Id=Zt(Fd),Pd=C({},Ca,{relatedTarget:0}),fi=Zt(Pd),tm=C({},Te,{animationName:0,elapsedTime:0,pseudoElement:0}),lm=Zt(tm),em=C({},Te,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),am=Zt(em),nm=C({},Te,{data:0}),Xf=Zt(nm),um={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},im={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fm(t){var l=this.nativeEvent;return l.getModifierState?l.getModifierState(t):(t=cm[t])?!!l[t]:!1}function si(){return fm}var sm=C({},Ca,{key:function(t){if(t.key){var l=um[t.key]||t.key;if(l!=="Unidentified")return l}return t.type==="keypress"?(t=Rn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?im[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:si,charCode:function(t){return t.type==="keypress"?Rn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),om=Zt(sm),rm=C({},qn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qf=Zt(rm),dm=C({},Ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:si}),mm=Zt(dm),hm=C({},Te,{propertyName:0,elapsedTime:0,pseudoElement:0}),vm=Zt(hm),pm=C({},qn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gm=Zt(pm),ym=C({},Te,{newState:0,oldState:0}),bm=Zt(ym),xm=[9,13,27,32],oi=Rl&&"CompositionEvent"in window,qa=null;Rl&&"documentMode"in document&&(qa=document.documentMode);var Sm=Rl&&"TextEvent"in window&&!qa,Lf=Rl&&(!oi||qa&&8<qa&&11>=qa),Zf=" ",Vf=!1;function Kf(t,l){switch(t){case"keyup":return xm.indexOf(l.keyCode)!==-1;case"keydown":return l.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fe=!1;function Em(t,l){switch(t){case"compositionend":return Jf(l);case"keypress":return l.which!==32?null:(Vf=!0,Zf);case"textInput":return t=l.data,t===Zf&&Vf?null:t;default:return null}}function jm(t,l){if(Fe)return t==="compositionend"||!oi&&Kf(t,l)?(t=Bf(),Un=ui=Il=null,Fe=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(l.ctrlKey||l.altKey||l.metaKey)||l.ctrlKey&&l.altKey){if(l.char&&1<l.char.length)return l.char;if(l.which)return String.fromCharCode(l.which)}return null;case"compositionend":return Lf&&l.locale!=="ko"?null:l.data;default:return null}}var zm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kf(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l==="input"?!!zm[t.type]:l==="textarea"}function Wf(t,l,e,a){We?$e?$e.push(a):$e=[a]:We=a,l=Tu(l,"onChange"),0<l.length&&(e=new Hn("onChange","change",null,e,a),t.push({event:e,listeners:l}))}var Ya=null,Ba=null;function Tm(t){Ur(t,0)}function Yn(t){var l=Da(t);if(Mf(l))return t}function $f(t,l){if(t==="change")return l}var Ff=!1;if(Rl){var ri;if(Rl){var di="oninput"in document;if(!di){var If=document.createElement("div");If.setAttribute("oninput","return;"),di=typeof If.oninput=="function"}ri=di}else ri=!1;Ff=ri&&(!document.documentMode||9<document.documentMode)}function Pf(){Ya&&(Ya.detachEvent("onpropertychange",ts),Ba=Ya=null)}function ts(t){if(t.propertyName==="value"&&Yn(Ba)){var l=[];Wf(l,Ba,t,ei(t)),Yf(Tm,l)}}function Am(t,l,e){t==="focusin"?(Pf(),Ya=l,Ba=e,Ya.attachEvent("onpropertychange",ts)):t==="focusout"&&Pf()}function Nm(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yn(Ba)}function Om(t,l){if(t==="click")return Yn(l)}function _m(t,l){if(t==="input"||t==="change")return Yn(l)}function Mm(t,l){return t===l&&(t!==0||1/t===1/l)||t!==t&&l!==l}var tl=typeof Object.is=="function"?Object.is:Mm;function wa(t,l){if(tl(t,l))return!0;if(typeof t!="object"||t===null||typeof l!="object"||l===null)return!1;var e=Object.keys(t),a=Object.keys(l);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var n=e[a];if(!Lu.call(l,n)||!tl(t[n],l[n]))return!1}return!0}function ls(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function es(t,l){var e=ls(t);t=0;for(var a;e;){if(e.nodeType===3){if(a=t+e.textContent.length,t<=l&&a>=l)return{node:e,offset:l-t};t=a}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=ls(e)}}function as(t,l){return t&&l?t===l?!0:t&&t.nodeType===3?!1:l&&l.nodeType===3?as(t,l.parentNode):"contains"in t?t.contains(l):t.compareDocumentPosition?!!(t.compareDocumentPosition(l)&16):!1:!1}function ns(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var l=Mn(t.document);l instanceof t.HTMLIFrameElement;){try{var e=typeof l.contentWindow.location.href=="string"}catch{e=!1}if(e)t=l.contentWindow;else break;l=Mn(t.document)}return l}function mi(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l&&(l==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||l==="textarea"||t.contentEditable==="true")}var Dm=Rl&&"documentMode"in document&&11>=document.documentMode,Ie=null,hi=null,Ga=null,vi=!1;function us(t,l,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;vi||Ie==null||Ie!==Mn(a)||(a=Ie,"selectionStart"in a&&mi(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ga&&wa(Ga,a)||(Ga=a,a=Tu(hi,"onSelect"),0<a.length&&(l=new Hn("onSelect","select",null,l,e),t.push({event:l,listeners:a}),l.target=Ie)))}function Ae(t,l){var e={};return e[t.toLowerCase()]=l.toLowerCase(),e["Webkit"+t]="webkit"+l,e["Moz"+t]="moz"+l,e}var Pe={animationend:Ae("Animation","AnimationEnd"),animationiteration:Ae("Animation","AnimationIteration"),animationstart:Ae("Animation","AnimationStart"),transitionrun:Ae("Transition","TransitionRun"),transitionstart:Ae("Transition","TransitionStart"),transitioncancel:Ae("Transition","TransitionCancel"),transitionend:Ae("Transition","TransitionEnd")},pi={},is={};Rl&&(is=document.createElement("div").style,"AnimationEvent"in window||(delete Pe.animationend.animation,delete Pe.animationiteration.animation,delete Pe.animationstart.animation),"TransitionEvent"in window||delete Pe.transitionend.transition);function Ne(t){if(pi[t])return pi[t];if(!Pe[t])return t;var l=Pe[t],e;for(e in l)if(l.hasOwnProperty(e)&&e in is)return pi[t]=l[e];return t}var cs=Ne("animationend"),fs=Ne("animationiteration"),ss=Ne("animationstart"),Um=Ne("transitionrun"),Rm=Ne("transitionstart"),Cm=Ne("transitioncancel"),os=Ne("transitionend"),rs=new Map,gi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gi.push("scrollEnd");function bl(t,l){rs.set(t,l),ze(l,[t])}var Bn=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var l=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(l))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ol=[],ta=0,yi=0;function wn(){for(var t=ta,l=yi=ta=0;l<t;){var e=ol[l];ol[l++]=null;var a=ol[l];ol[l++]=null;var n=ol[l];ol[l++]=null;var u=ol[l];if(ol[l++]=null,a!==null&&n!==null){var i=a.pending;i===null?n.next=n:(n.next=i.next,i.next=n),a.pending=n}u!==0&&ds(e,n,u)}}function Gn(t,l,e,a){ol[ta++]=t,ol[ta++]=l,ol[ta++]=e,ol[ta++]=a,yi|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function bi(t,l,e,a){return Gn(t,l,e,a),Xn(t)}function Oe(t,l){return Gn(t,null,null,l),Xn(t)}function ds(t,l,e){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e);for(var n=!1,u=t.return;u!==null;)u.childLanes|=e,a=u.alternate,a!==null&&(a.childLanes|=e),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&l!==null&&(n=31-Pt(e),t=u.hiddenUpdates,a=t[n],a===null?t[n]=[l]:a.push(l),l.lane=e|536870912),u):null}function Xn(t){if(50<sn)throw sn=0,Oc=null,Error(m(185));for(var l=t.return;l!==null;)t=l,l=t.return;return t.tag===3?t.stateNode:null}var la={};function Hm(t,l,e,a){this.tag=t,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ll(t,l,e,a){return new Hm(t,l,e,a)}function xi(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Cl(t,l){var e=t.alternate;return e===null?(e=ll(t.tag,l,t.key,t.mode),e.elementType=t.elementType,e.type=t.type,e.stateNode=t.stateNode,e.alternate=t,t.alternate=e):(e.pendingProps=l,e.type=t.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=t.flags&65011712,e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,l=t.dependencies,e.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},e.sibling=t.sibling,e.index=t.index,e.ref=t.ref,e.refCleanup=t.refCleanup,e}function ms(t,l){t.flags&=65011714;var e=t.alternate;return e===null?(t.childLanes=0,t.lanes=l,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,t.type=e.type,l=e.dependencies,t.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext}),t}function Qn(t,l,e,a,n,u){var i=0;if(a=t,typeof t=="function")xi(t)&&(i=1);else if(typeof t=="string")i=Gh(t,e,U.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case jl:return t=ll(31,e,l,n),t.elementType=jl,t.lanes=u,t;case qt:return _e(e.children,n,u,l);case _l:i=8,n|=24;break;case $t:return t=ll(12,e,l,n|2),t.elementType=$t,t.lanes=u,t;case El:return t=ll(13,e,l,n),t.elementType=El,t.lanes=u,t;case Gt:return t=ll(19,e,l,n),t.elementType=Gt,t.lanes=u,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ct:i=10;break t;case Wl:i=9;break t;case cl:i=11;break t;case W:i=14;break t;case Xt:i=16,a=null;break t}i=29,e=Error(m(130,t===null?"null":typeof t,"")),a=null}return l=ll(i,e,l,n),l.elementType=t,l.type=a,l.lanes=u,l}function _e(t,l,e,a){return t=ll(7,t,a,l),t.lanes=e,t}function Si(t,l,e){return t=ll(6,t,null,l),t.lanes=e,t}function hs(t){var l=ll(18,null,null,0);return l.stateNode=t,l}function Ei(t,l,e){return l=ll(4,t.children!==null?t.children:[],t.key,l),l.lanes=e,l.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},l}var vs=new WeakMap;function rl(t,l){if(typeof t=="object"&&t!==null){var e=vs.get(t);return e!==void 0?e:(l={value:t,source:l,stack:hf(l)},vs.set(t,l),l)}return{value:t,source:l,stack:hf(l)}}var ea=[],aa=0,Ln=null,Xa=0,dl=[],ml=0,Pl=null,Tl=1,Al="";function Hl(t,l){ea[aa++]=Xa,ea[aa++]=Ln,Ln=t,Xa=l}function ps(t,l,e){dl[ml++]=Tl,dl[ml++]=Al,dl[ml++]=Pl,Pl=t;var a=Tl;t=Al;var n=32-Pt(a)-1;a&=~(1<<n),e+=1;var u=32-Pt(l)+n;if(30<u){var i=n-n%5;u=(a&(1<<i)-1).toString(32),a>>=i,n-=i,Tl=1<<32-Pt(l)+n|e<<n|a,Al=u+t}else Tl=1<<u|e<<n|a,Al=t}function ji(t){t.return!==null&&(Hl(t,1),ps(t,1,0))}function zi(t){for(;t===Ln;)Ln=ea[--aa],ea[aa]=null,Xa=ea[--aa],ea[aa]=null;for(;t===Pl;)Pl=dl[--ml],dl[ml]=null,Al=dl[--ml],dl[ml]=null,Tl=dl[--ml],dl[ml]=null}function gs(t,l){dl[ml++]=Tl,dl[ml++]=Al,dl[ml++]=Pl,Tl=l.id,Al=l.overflow,Pl=t}var _t=null,dt=null,$=!1,te=null,hl=!1,Ti=Error(m(519));function le(t){var l=Error(m(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qa(rl(l,t)),Ti}function ys(t){var l=t.stateNode,e=t.type,a=t.memoizedProps;switch(l[Ot]=t,l[Lt]=a,e){case"dialog":K("cancel",l),K("close",l);break;case"iframe":case"object":case"embed":K("load",l);break;case"video":case"audio":for(e=0;e<rn.length;e++)K(rn[e],l);break;case"source":K("error",l);break;case"img":case"image":case"link":K("error",l),K("load",l);break;case"details":K("toggle",l);break;case"input":K("invalid",l),Df(l,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":K("invalid",l);break;case"textarea":K("invalid",l),Rf(l,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||l.textContent===""+e||a.suppressHydrationWarning===!0||qr(l.textContent,e)?(a.popover!=null&&(K("beforetoggle",l),K("toggle",l)),a.onScroll!=null&&K("scroll",l),a.onScrollEnd!=null&&K("scrollend",l),a.onClick!=null&&(l.onclick=Ul),l=!0):l=!1,l||le(t,!0)}function bs(t){for(_t=t.return;_t;)switch(_t.tag){case 5:case 31:case 13:hl=!1;return;case 27:case 3:hl=!0;return;default:_t=_t.return}}function na(t){if(t!==_t)return!1;if(!$)return bs(t),$=!0,!1;var l=t.tag,e;if((e=l!==3&&l!==27)&&((e=l===5)&&(e=t.type,e=!(e!=="form"&&e!=="button")||Lc(t.type,t.memoizedProps)),e=!e),e&&dt&&le(t),bs(t),l===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(m(317));dt=Vr(t)}else if(l===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(m(317));dt=Vr(t)}else l===27?(l=dt,ve(t.type)?(t=kc,kc=null,dt=t):dt=l):dt=_t?pl(t.stateNode.nextSibling):null;return!0}function Me(){dt=_t=null,$=!1}function Ai(){var t=te;return t!==null&&(kt===null?kt=t:kt.push.apply(kt,t),te=null),t}function Qa(t){te===null?te=[t]:te.push(t)}var Ni=r(null),De=null,ql=null;function ee(t,l,e){N(Ni,l._currentValue),l._currentValue=e}function Yl(t){t._currentValue=Ni.current,j(Ni)}function Oi(t,l,e){for(;t!==null;){var a=t.alternate;if((t.childLanes&l)!==l?(t.childLanes|=l,a!==null&&(a.childLanes|=l)):a!==null&&(a.childLanes&l)!==l&&(a.childLanes|=l),t===e)break;t=t.return}}function _i(t,l,e,a){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;t:for(;u!==null;){var f=u;u=n;for(var s=0;s<l.length;s++)if(f.context===l[s]){u.lanes|=e,f=u.alternate,f!==null&&(f.lanes|=e),Oi(u.return,e,t),a||(i=null);break t}u=f.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(m(341));i.lanes|=e,u=i.alternate,u!==null&&(u.lanes|=e),Oi(i,e,t),i=null}else i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function ua(t,l,e,a){t=null;for(var n=l,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(m(387));if(i=i.memoizedProps,i!==null){var f=n.type;tl(n.pendingProps.value,i.value)||(t!==null?t.push(f):t=[f])}}else if(n===tt.current){if(i=n.alternate,i===null)throw Error(m(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(pn):t=[pn])}n=n.return}t!==null&&_i(l,t,e,a),l.flags|=262144}function Zn(t){for(t=t.firstContext;t!==null;){if(!tl(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ue(t){De=t,ql=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mt(t){return xs(De,t)}function Vn(t,l){return De===null&&Ue(t),xs(t,l)}function xs(t,l){var e=l._currentValue;if(l={context:l,memoizedValue:e,next:null},ql===null){if(t===null)throw Error(m(308));ql=l,t.dependencies={lanes:0,firstContext:l},t.flags|=524288}else ql=ql.next=l;return e}var qm=typeof AbortController<"u"?AbortController:function(){var t=[],l=this.signal={aborted:!1,addEventListener:function(e,a){t.push(a)}};this.abort=function(){l.aborted=!0,t.forEach(function(e){return e()})}},Ym=z.unstable_scheduleCallback,Bm=z.unstable_NormalPriority,St={$$typeof:Ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mi(){return{controller:new qm,data:new Map,refCount:0}}function La(t){t.refCount--,t.refCount===0&&Ym(Bm,function(){t.controller.abort()})}var Za=null,Di=0,ia=0,ca=null;function wm(t,l){if(Za===null){var e=Za=[];Di=0,ia=Cc(),ca={status:"pending",value:void 0,then:function(a){e.push(a)}}}return Di++,l.then(Ss,Ss),l}function Ss(){if(--Di===0&&Za!==null){ca!==null&&(ca.status="fulfilled");var t=Za;Za=null,ia=0,ca=null;for(var l=0;l<t.length;l++)(0,t[l])()}}function Gm(t,l){var e=[],a={status:"pending",value:null,reason:null,then:function(n){e.push(n)}};return t.then(function(){a.status="fulfilled",a.value=l;for(var n=0;n<e.length;n++)(0,e[n])(l)},function(n){for(a.status="rejected",a.reason=n,n=0;n<e.length;n++)(0,e[n])(void 0)}),a}var Es=x.S;x.S=function(t,l){ir=Ft(),typeof l=="object"&&l!==null&&typeof l.then=="function"&&wm(t,l),Es!==null&&Es(t,l)};var Re=r(null);function Ui(){var t=Re.current;return t!==null?t:ot.pooledCache}function Kn(t,l){l===null?N(Re,Re.current):N(Re,l.pool)}function js(){var t=Ui();return t===null?null:{parent:St._currentValue,pool:t}}var fa=Error(m(460)),Ri=Error(m(474)),Jn=Error(m(542)),kn={then:function(){}};function zs(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ts(t,l,e){switch(e=t[e],e===void 0?t.push(l):e!==l&&(l.then(Ul,Ul),l=e),l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,Ns(t),t;default:if(typeof l.status=="string")l.then(Ul,Ul);else{if(t=ot,t!==null&&100<t.shellSuspendCounter)throw Error(m(482));t=l,t.status="pending",t.then(function(a){if(l.status==="pending"){var n=l;n.status="fulfilled",n.value=a}},function(a){if(l.status==="pending"){var n=l;n.status="rejected",n.reason=a}})}switch(l.status){case"fulfilled":return l.value;case"rejected":throw t=l.reason,Ns(t),t}throw He=l,fa}}function Ce(t){try{var l=t._init;return l(t._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(He=e,fa):e}}var He=null;function As(){if(He===null)throw Error(m(459));var t=He;return He=null,t}function Ns(t){if(t===fa||t===Jn)throw Error(m(483))}var sa=null,Va=0;function Wn(t){var l=Va;return Va+=1,sa===null&&(sa=[]),Ts(sa,t,l)}function Ka(t,l){l=l.props.ref,t.ref=l!==void 0?l:null}function $n(t,l){throw l.$$typeof===ft?Error(m(525)):(t=Object.prototype.toString.call(l),Error(m(31,t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)))}function Os(t){function l(d,o){if(t){var h=d.deletions;h===null?(d.deletions=[o],d.flags|=16):h.push(o)}}function e(d,o){if(!t)return null;for(;o!==null;)l(d,o),o=o.sibling;return null}function a(d){for(var o=new Map;d!==null;)d.key!==null?o.set(d.key,d):o.set(d.index,d),d=d.sibling;return o}function n(d,o){return d=Cl(d,o),d.index=0,d.sibling=null,d}function u(d,o,h){return d.index=h,t?(h=d.alternate,h!==null?(h=h.index,h<o?(d.flags|=67108866,o):h):(d.flags|=67108866,o)):(d.flags|=1048576,o)}function i(d){return t&&d.alternate===null&&(d.flags|=67108866),d}function f(d,o,h,S){return o===null||o.tag!==6?(o=Si(h,d.mode,S),o.return=d,o):(o=n(o,h),o.return=d,o)}function s(d,o,h,S){var q=h.type;return q===qt?b(d,o,h.props.children,S,h.key):o!==null&&(o.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Xt&&Ce(q)===o.type)?(o=n(o,h.props),Ka(o,h),o.return=d,o):(o=Qn(h.type,h.key,h.props,null,d.mode,S),Ka(o,h),o.return=d,o)}function v(d,o,h,S){return o===null||o.tag!==4||o.stateNode.containerInfo!==h.containerInfo||o.stateNode.implementation!==h.implementation?(o=Ei(h,d.mode,S),o.return=d,o):(o=n(o,h.children||[]),o.return=d,o)}function b(d,o,h,S,q){return o===null||o.tag!==7?(o=_e(h,d.mode,S,q),o.return=d,o):(o=n(o,h),o.return=d,o)}function E(d,o,h){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Si(""+o,d.mode,h),o.return=d,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case Rt:return h=Qn(o.type,o.key,o.props,null,d.mode,h),Ka(h,o),h.return=d,h;case wt:return o=Ei(o,d.mode,h),o.return=d,o;case Xt:return o=Ce(o),E(d,o,h)}if(yl(o)||Qt(o))return o=_e(o,d.mode,h,null),o.return=d,o;if(typeof o.then=="function")return E(d,Wn(o),h);if(o.$$typeof===Ct)return E(d,Vn(d,o),h);$n(d,o)}return null}function p(d,o,h,S){var q=o!==null?o.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return q!==null?null:f(d,o,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Rt:return h.key===q?s(d,o,h,S):null;case wt:return h.key===q?v(d,o,h,S):null;case Xt:return h=Ce(h),p(d,o,h,S)}if(yl(h)||Qt(h))return q!==null?null:b(d,o,h,S,null);if(typeof h.then=="function")return p(d,o,Wn(h),S);if(h.$$typeof===Ct)return p(d,o,Vn(d,h),S);$n(d,h)}return null}function g(d,o,h,S,q){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return d=d.get(h)||null,f(o,d,""+S,q);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Rt:return d=d.get(S.key===null?h:S.key)||null,s(o,d,S,q);case wt:return d=d.get(S.key===null?h:S.key)||null,v(o,d,S,q);case Xt:return S=Ce(S),g(d,o,h,S,q)}if(yl(S)||Qt(S))return d=d.get(h)||null,b(o,d,S,q,null);if(typeof S.then=="function")return g(d,o,h,Wn(S),q);if(S.$$typeof===Ct)return g(d,o,h,Vn(o,S),q);$n(o,S)}return null}function D(d,o,h,S){for(var q=null,F=null,R=o,L=o=0,k=null;R!==null&&L<h.length;L++){R.index>L?(k=R,R=null):k=R.sibling;var I=p(d,R,h[L],S);if(I===null){R===null&&(R=k);break}t&&R&&I.alternate===null&&l(d,R),o=u(I,o,L),F===null?q=I:F.sibling=I,F=I,R=k}if(L===h.length)return e(d,R),$&&Hl(d,L),q;if(R===null){for(;L<h.length;L++)R=E(d,h[L],S),R!==null&&(o=u(R,o,L),F===null?q=R:F.sibling=R,F=R);return $&&Hl(d,L),q}for(R=a(R);L<h.length;L++)k=g(R,d,L,h[L],S),k!==null&&(t&&k.alternate!==null&&R.delete(k.key===null?L:k.key),o=u(k,o,L),F===null?q=k:F.sibling=k,F=k);return t&&R.forEach(function(xe){return l(d,xe)}),$&&Hl(d,L),q}function Y(d,o,h,S){if(h==null)throw Error(m(151));for(var q=null,F=null,R=o,L=o=0,k=null,I=h.next();R!==null&&!I.done;L++,I=h.next()){R.index>L?(k=R,R=null):k=R.sibling;var xe=p(d,R,I.value,S);if(xe===null){R===null&&(R=k);break}t&&R&&xe.alternate===null&&l(d,R),o=u(xe,o,L),F===null?q=xe:F.sibling=xe,F=xe,R=k}if(I.done)return e(d,R),$&&Hl(d,L),q;if(R===null){for(;!I.done;L++,I=h.next())I=E(d,I.value,S),I!==null&&(o=u(I,o,L),F===null?q=I:F.sibling=I,F=I);return $&&Hl(d,L),q}for(R=a(R);!I.done;L++,I=h.next())I=g(R,d,L,I.value,S),I!==null&&(t&&I.alternate!==null&&R.delete(I.key===null?L:I.key),o=u(I,o,L),F===null?q=I:F.sibling=I,F=I);return t&&R.forEach(function(Fh){return l(d,Fh)}),$&&Hl(d,L),q}function ct(d,o,h,S){if(typeof h=="object"&&h!==null&&h.type===qt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Rt:t:{for(var q=h.key;o!==null;){if(o.key===q){if(q=h.type,q===qt){if(o.tag===7){e(d,o.sibling),S=n(o,h.props.children),S.return=d,d=S;break t}}else if(o.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Xt&&Ce(q)===o.type){e(d,o.sibling),S=n(o,h.props),Ka(S,h),S.return=d,d=S;break t}e(d,o);break}else l(d,o);o=o.sibling}h.type===qt?(S=_e(h.props.children,d.mode,S,h.key),S.return=d,d=S):(S=Qn(h.type,h.key,h.props,null,d.mode,S),Ka(S,h),S.return=d,d=S)}return i(d);case wt:t:{for(q=h.key;o!==null;){if(o.key===q)if(o.tag===4&&o.stateNode.containerInfo===h.containerInfo&&o.stateNode.implementation===h.implementation){e(d,o.sibling),S=n(o,h.children||[]),S.return=d,d=S;break t}else{e(d,o);break}else l(d,o);o=o.sibling}S=Ei(h,d.mode,S),S.return=d,d=S}return i(d);case Xt:return h=Ce(h),ct(d,o,h,S)}if(yl(h))return D(d,o,h,S);if(Qt(h)){if(q=Qt(h),typeof q!="function")throw Error(m(150));return h=q.call(h),Y(d,o,h,S)}if(typeof h.then=="function")return ct(d,o,Wn(h),S);if(h.$$typeof===Ct)return ct(d,o,Vn(d,h),S);$n(d,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,o!==null&&o.tag===6?(e(d,o.sibling),S=n(o,h),S.return=d,d=S):(e(d,o),S=Si(h,d.mode,S),S.return=d,d=S),i(d)):e(d,o)}return function(d,o,h,S){try{Va=0;var q=ct(d,o,h,S);return sa=null,q}catch(R){if(R===fa||R===Jn)throw R;var F=ll(29,R,null,d.mode);return F.lanes=S,F.return=d,F}}}var qe=Os(!0),_s=Os(!1),ae=!1;function Ci(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Hi(t,l){t=t.updateQueue,l.updateQueue===t&&(l.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ne(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ue(t,l,e){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(P&2)!==0){var n=a.pending;return n===null?l.next=l:(l.next=n.next,n.next=l),a.pending=l,l=Xn(t),ds(t,null,e),l}return Gn(t,a,l,e),Xn(t)}function Ja(t,l,e){if(l=l.updateQueue,l!==null&&(l=l.shared,(e&4194048)!==0)){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,xf(t,e)}}function qi(t,l){var e=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var n=null,u=null;if(e=e.firstBaseUpdate,e!==null){do{var i={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,e=e.next}while(e!==null);u===null?n=u=l:u=u.next=l}else n=u=l;e={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},t.updateQueue=e;return}t=e.lastBaseUpdate,t===null?e.firstBaseUpdate=l:t.next=l,e.lastBaseUpdate=l}var Yi=!1;function ka(){if(Yi){var t=ca;if(t!==null)throw t}}function Wa(t,l,e,a){Yi=!1;var n=t.updateQueue;ae=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var s=f,v=s.next;s.next=null,i===null?u=v:i.next=v,i=s;var b=t.alternate;b!==null&&(b=b.updateQueue,f=b.lastBaseUpdate,f!==i&&(f===null?b.firstBaseUpdate=v:f.next=v,b.lastBaseUpdate=s))}if(u!==null){var E=n.baseState;i=0,b=v=s=null,f=u;do{var p=f.lane&-536870913,g=p!==f.lane;if(g?(J&p)===p:(a&p)===p){p!==0&&p===ia&&(Yi=!0),b!==null&&(b=b.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});t:{var D=t,Y=f;p=l;var ct=e;switch(Y.tag){case 1:if(D=Y.payload,typeof D=="function"){E=D.call(ct,E,p);break t}E=D;break t;case 3:D.flags=D.flags&-65537|128;case 0:if(D=Y.payload,p=typeof D=="function"?D.call(ct,E,p):D,p==null)break t;E=C({},E,p);break t;case 2:ae=!0}}p=f.callback,p!==null&&(t.flags|=64,g&&(t.flags|=8192),g=n.callbacks,g===null?n.callbacks=[p]:g.push(p))}else g={lane:p,tag:f.tag,payload:f.payload,callback:f.callback,next:null},b===null?(v=b=g,s=E):b=b.next=g,i|=p;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;g=f,f=g.next,g.next=null,n.lastBaseUpdate=g,n.shared.pending=null}}while(!0);b===null&&(s=E),n.baseState=s,n.firstBaseUpdate=v,n.lastBaseUpdate=b,u===null&&(n.shared.lanes=0),oe|=i,t.lanes=i,t.memoizedState=E}}function Ms(t,l){if(typeof t!="function")throw Error(m(191,t));t.call(l)}function Ds(t,l){var e=t.callbacks;if(e!==null)for(t.callbacks=null,t=0;t<e.length;t++)Ms(e[t],l)}var oa=r(null),Fn=r(0);function Us(t,l){t=Kl,N(Fn,t),N(oa,l),Kl=t|l.baseLanes}function Bi(){N(Fn,Kl),N(oa,oa.current)}function wi(){Kl=Fn.current,j(oa),j(Fn)}var el=r(null),vl=null;function ie(t){var l=t.alternate;N(bt,bt.current&1),N(el,t),vl===null&&(l===null||oa.current!==null||l.memoizedState!==null)&&(vl=t)}function Gi(t){N(bt,bt.current),N(el,t),vl===null&&(vl=t)}function Rs(t){t.tag===22?(N(bt,bt.current),N(el,t),vl===null&&(vl=t)):ce()}function ce(){N(bt,bt.current),N(el,el.current)}function al(t){j(el),vl===t&&(vl=null),j(bt)}var bt=r(0);function In(t){for(var l=t;l!==null;){if(l.tag===13){var e=l.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||Kc(e)||Jc(e)))return l}else if(l.tag===19&&(l.memoizedProps.revealOrder==="forwards"||l.memoizedProps.revealOrder==="backwards"||l.memoizedProps.revealOrder==="unstable_legacy-backwards"||l.memoizedProps.revealOrder==="together")){if((l.flags&128)!==0)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var Bl=0,Q=null,ut=null,Et=null,Pn=!1,ra=!1,Ye=!1,tu=0,$a=0,da=null,Xm=0;function pt(){throw Error(m(321))}function Xi(t,l){if(l===null)return!1;for(var e=0;e<l.length&&e<t.length;e++)if(!tl(t[e],l[e]))return!1;return!0}function Qi(t,l,e,a,n,u){return Bl=u,Q=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,x.H=t===null||t.memoizedState===null?go:ac,Ye=!1,u=e(a,n),Ye=!1,ra&&(u=Hs(l,e,a,n)),Cs(t),u}function Cs(t){x.H=Pa;var l=ut!==null&&ut.next!==null;if(Bl=0,Et=ut=Q=null,Pn=!1,$a=0,da=null,l)throw Error(m(300));t===null||jt||(t=t.dependencies,t!==null&&Zn(t)&&(jt=!0))}function Hs(t,l,e,a){Q=t;var n=0;do{if(ra&&(da=null),$a=0,ra=!1,25<=n)throw Error(m(301));if(n+=1,Et=ut=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}x.H=yo,u=l(e,a)}while(ra);return u}function Qm(){var t=x.H,l=t.useState()[0];return l=typeof l.then=="function"?Fa(l):l,t=t.useState()[0],(ut!==null?ut.memoizedState:null)!==t&&(Q.flags|=1024),l}function Li(){var t=tu!==0;return tu=0,t}function Zi(t,l,e){l.updateQueue=t.updateQueue,l.flags&=-2053,t.lanes&=~e}function Vi(t){if(Pn){for(t=t.memoizedState;t!==null;){var l=t.queue;l!==null&&(l.pending=null),t=t.next}Pn=!1}Bl=0,Et=ut=Q=null,ra=!1,$a=tu=0,da=null}function Bt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?Q.memoizedState=Et=t:Et=Et.next=t,Et}function xt(){if(ut===null){var t=Q.alternate;t=t!==null?t.memoizedState:null}else t=ut.next;var l=Et===null?Q.memoizedState:Et.next;if(l!==null)Et=l,ut=t;else{if(t===null)throw Q.alternate===null?Error(m(467)):Error(m(310));ut=t,t={memoizedState:ut.memoizedState,baseState:ut.baseState,baseQueue:ut.baseQueue,queue:ut.queue,next:null},Et===null?Q.memoizedState=Et=t:Et=Et.next=t}return Et}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fa(t){var l=$a;return $a+=1,da===null&&(da=[]),t=Ts(da,t,l),l=Q,(Et===null?l.memoizedState:Et.next)===null&&(l=l.alternate,x.H=l===null||l.memoizedState===null?go:ac),t}function eu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fa(t);if(t.$$typeof===Ct)return Mt(t)}throw Error(m(438,String(t)))}function Ki(t){var l=null,e=Q.updateQueue;if(e!==null&&(l=e.memoCache),l==null){var a=Q.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(l={data:a.data.map(function(n){return n.slice()}),index:0})))}if(l==null&&(l={data:[],index:0}),e===null&&(e=lu(),Q.updateQueue=e),e.memoCache=l,e=l.data[l.index],e===void 0)for(e=l.data[l.index]=Array(t),a=0;a<t;a++)e[a]=Xe;return l.index++,e}function wl(t,l){return typeof l=="function"?l(t):l}function au(t){var l=xt();return Ji(l,ut,t)}function Ji(t,l,e){var a=t.queue;if(a===null)throw Error(m(311));a.lastRenderedReducer=e;var n=t.baseQueue,u=a.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}l.baseQueue=n=u,a.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{l=n.next;var f=i=null,s=null,v=l,b=!1;do{var E=v.lane&-536870913;if(E!==v.lane?(J&E)===E:(Bl&E)===E){var p=v.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),E===ia&&(b=!0);else if((Bl&p)===p){v=v.next,p===ia&&(b=!0);continue}else E={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},s===null?(f=s=E,i=u):s=s.next=E,Q.lanes|=p,oe|=p;E=v.action,Ye&&e(u,E),u=v.hasEagerState?v.eagerState:e(u,E)}else p={lane:E,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},s===null?(f=s=p,i=u):s=s.next=p,Q.lanes|=E,oe|=E;v=v.next}while(v!==null&&v!==l);if(s===null?i=u:s.next=f,!tl(u,t.memoizedState)&&(jt=!0,b&&(e=ca,e!==null)))throw e;t.memoizedState=u,t.baseState=i,t.baseQueue=s,a.lastRenderedState=u}return n===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function ki(t){var l=xt(),e=l.queue;if(e===null)throw Error(m(311));e.lastRenderedReducer=t;var a=e.dispatch,n=e.pending,u=l.memoizedState;if(n!==null){e.pending=null;var i=n=n.next;do u=t(u,i.action),i=i.next;while(i!==n);tl(u,l.memoizedState)||(jt=!0),l.memoizedState=u,l.baseQueue===null&&(l.baseState=u),e.lastRenderedState=u}return[u,a]}function qs(t,l,e){var a=Q,n=xt(),u=$;if(u){if(e===void 0)throw Error(m(407));e=e()}else e=l();var i=!tl((ut||n).memoizedState,e);if(i&&(n.memoizedState=e,jt=!0),n=n.queue,Fi(ws.bind(null,a,n,t),[t]),n.getSnapshot!==l||i||Et!==null&&Et.memoizedState.tag&1){if(a.flags|=2048,ma(9,{destroy:void 0},Bs.bind(null,a,n,e,l),null),ot===null)throw Error(m(349));u||(Bl&127)!==0||Ys(a,l,e)}return e}function Ys(t,l,e){t.flags|=16384,t={getSnapshot:l,value:e},l=Q.updateQueue,l===null?(l=lu(),Q.updateQueue=l,l.stores=[t]):(e=l.stores,e===null?l.stores=[t]:e.push(t))}function Bs(t,l,e,a){l.value=e,l.getSnapshot=a,Gs(l)&&Xs(t)}function ws(t,l,e){return e(function(){Gs(l)&&Xs(t)})}function Gs(t){var l=t.getSnapshot;t=t.value;try{var e=l();return!tl(t,e)}catch{return!0}}function Xs(t){var l=Oe(t,2);l!==null&&Wt(l,t,2)}function Wi(t){var l=Bt();if(typeof t=="function"){var e=t;if(t=e(),Ye){$l(!0);try{e()}finally{$l(!1)}}}return l.memoizedState=l.baseState=t,l.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:t},l}function Qs(t,l,e,a){return t.baseState=e,Ji(t,ut,typeof a=="function"?a:wl)}function Lm(t,l,e,a,n){if(iu(t))throw Error(m(485));if(t=l.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};x.T!==null?e(!0):u.isTransition=!1,a(u),e=l.pending,e===null?(u.next=l.pending=u,Ls(l,u)):(u.next=e.next,l.pending=e.next=u)}}function Ls(t,l){var e=l.action,a=l.payload,n=t.state;if(l.isTransition){var u=x.T,i={};x.T=i;try{var f=e(n,a),s=x.S;s!==null&&s(i,f),Zs(t,l,f)}catch(v){$i(t,l,v)}finally{u!==null&&i.types!==null&&(u.types=i.types),x.T=u}}else try{u=e(n,a),Zs(t,l,u)}catch(v){$i(t,l,v)}}function Zs(t,l,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){Vs(t,l,a)},function(a){return $i(t,l,a)}):Vs(t,l,e)}function Vs(t,l,e){l.status="fulfilled",l.value=e,Ks(l),t.state=e,l=t.pending,l!==null&&(e=l.next,e===l?t.pending=null:(e=e.next,l.next=e,Ls(t,e)))}function $i(t,l,e){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do l.status="rejected",l.reason=e,Ks(l),l=l.next;while(l!==a)}t.action=null}function Ks(t){t=t.listeners;for(var l=0;l<t.length;l++)(0,t[l])()}function Js(t,l){return l}function ks(t,l){if($){var e=ot.formState;if(e!==null){t:{var a=Q;if($){if(dt){l:{for(var n=dt,u=hl;n.nodeType!==8;){if(!u){n=null;break l}if(n=pl(n.nextSibling),n===null){n=null;break l}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){dt=pl(n.nextSibling),a=n.data==="F!";break t}}le(a)}a=!1}a&&(l=e[0])}}return e=Bt(),e.memoizedState=e.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:l},e.queue=a,e=ho.bind(null,Q,a),a.dispatch=e,a=Wi(!1),u=ec.bind(null,Q,!1,a.queue),a=Bt(),n={state:l,dispatch:null,action:t,pending:null},a.queue=n,e=Lm.bind(null,Q,n,u,e),n.dispatch=e,a.memoizedState=t,[l,e,!1]}function Ws(t){var l=xt();return $s(l,ut,t)}function $s(t,l,e){if(l=Ji(t,l,Js)[0],t=au(wl)[0],typeof l=="object"&&l!==null&&typeof l.then=="function")try{var a=Fa(l)}catch(i){throw i===fa?Jn:i}else a=l;l=xt();var n=l.queue,u=n.dispatch;return e!==l.memoizedState&&(Q.flags|=2048,ma(9,{destroy:void 0},Zm.bind(null,n,e),null)),[a,u,t]}function Zm(t,l){t.action=l}function Fs(t){var l=xt(),e=ut;if(e!==null)return $s(l,e,t);xt(),l=l.memoizedState,e=xt();var a=e.queue.dispatch;return e.memoizedState=t,[l,a,!1]}function ma(t,l,e,a){return t={tag:t,create:e,deps:a,inst:l,next:null},l=Q.updateQueue,l===null&&(l=lu(),Q.updateQueue=l),e=l.lastEffect,e===null?l.lastEffect=t.next=t:(a=e.next,e.next=t,t.next=a,l.lastEffect=t),t}function Is(){return xt().memoizedState}function nu(t,l,e,a){var n=Bt();Q.flags|=t,n.memoizedState=ma(1|l,{destroy:void 0},e,a===void 0?null:a)}function uu(t,l,e,a){var n=xt();a=a===void 0?null:a;var u=n.memoizedState.inst;ut!==null&&a!==null&&Xi(a,ut.memoizedState.deps)?n.memoizedState=ma(l,u,e,a):(Q.flags|=t,n.memoizedState=ma(1|l,u,e,a))}function Ps(t,l){nu(8390656,8,t,l)}function Fi(t,l){uu(2048,8,t,l)}function Vm(t){Q.flags|=4;var l=Q.updateQueue;if(l===null)l=lu(),Q.updateQueue=l,l.events=[t];else{var e=l.events;e===null?l.events=[t]:e.push(t)}}function to(t){var l=xt().memoizedState;return Vm({ref:l,nextImpl:t}),function(){if((P&2)!==0)throw Error(m(440));return l.impl.apply(void 0,arguments)}}function lo(t,l){return uu(4,2,t,l)}function eo(t,l){return uu(4,4,t,l)}function ao(t,l){if(typeof l=="function"){t=t();var e=l(t);return function(){typeof e=="function"?e():l(null)}}if(l!=null)return t=t(),l.current=t,function(){l.current=null}}function no(t,l,e){e=e!=null?e.concat([t]):null,uu(4,4,ao.bind(null,l,t),e)}function Ii(){}function uo(t,l){var e=xt();l=l===void 0?null:l;var a=e.memoizedState;return l!==null&&Xi(l,a[1])?a[0]:(e.memoizedState=[t,l],t)}function io(t,l){var e=xt();l=l===void 0?null:l;var a=e.memoizedState;if(l!==null&&Xi(l,a[1]))return a[0];if(a=t(),Ye){$l(!0);try{t()}finally{$l(!1)}}return e.memoizedState=[a,l],a}function Pi(t,l,e){return e===void 0||(Bl&1073741824)!==0&&(J&261930)===0?t.memoizedState=l:(t.memoizedState=e,t=fr(),Q.lanes|=t,oe|=t,e)}function co(t,l,e,a){return tl(e,l)?e:oa.current!==null?(t=Pi(t,e,a),tl(t,l)||(jt=!0),t):(Bl&42)===0||(Bl&1073741824)!==0&&(J&261930)===0?(jt=!0,t.memoizedState=e):(t=fr(),Q.lanes|=t,oe|=t,l)}function fo(t,l,e,a,n){var u=A.p;A.p=u!==0&&8>u?u:8;var i=x.T,f={};x.T=f,ec(t,!1,l,e);try{var s=n(),v=x.S;if(v!==null&&v(f,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var b=Gm(s,a);Ia(t,l,b,il(t))}else Ia(t,l,a,il(t))}catch(E){Ia(t,l,{then:function(){},status:"rejected",reason:E},il())}finally{A.p=u,i!==null&&f.types!==null&&(i.types=f.types),x.T=i}}function Km(){}function tc(t,l,e,a){if(t.tag!==5)throw Error(m(476));var n=so(t).queue;fo(t,n,l,B,e===null?Km:function(){return oo(t),e(a)})}function so(t){var l=t.memoizedState;if(l!==null)return l;l={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:B},next:null};var e={};return l.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:e},next:null},t.memoizedState=l,t=t.alternate,t!==null&&(t.memoizedState=l),l}function oo(t){var l=so(t);l.next===null&&(l=t.alternate.memoizedState),Ia(t,l.next.queue,{},il())}function lc(){return Mt(pn)}function ro(){return xt().memoizedState}function mo(){return xt().memoizedState}function Jm(t){for(var l=t.return;l!==null;){switch(l.tag){case 24:case 3:var e=il();t=ne(e);var a=ue(l,t,e);a!==null&&(Wt(a,l,e),Ja(a,l,e)),l={cache:Mi()},t.payload=l;return}l=l.return}}function km(t,l,e){var a=il();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},iu(t)?vo(l,e):(e=bi(t,l,e,a),e!==null&&(Wt(e,t,a),po(e,l,a)))}function ho(t,l,e){var a=il();Ia(t,l,e,a)}function Ia(t,l,e,a){var n={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(iu(t))vo(l,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=l.lastRenderedReducer,u!==null))try{var i=l.lastRenderedState,f=u(i,e);if(n.hasEagerState=!0,n.eagerState=f,tl(f,i))return Gn(t,l,n,0),ot===null&&wn(),!1}catch{}if(e=bi(t,l,n,a),e!==null)return Wt(e,t,a),po(e,l,a),!0}return!1}function ec(t,l,e,a){if(a={lane:2,revertLane:Cc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},iu(t)){if(l)throw Error(m(479))}else l=bi(t,e,a,2),l!==null&&Wt(l,t,2)}function iu(t){var l=t.alternate;return t===Q||l!==null&&l===Q}function vo(t,l){ra=Pn=!0;var e=t.pending;e===null?l.next=l:(l.next=e.next,e.next=l),t.pending=l}function po(t,l,e){if((e&4194048)!==0){var a=l.lanes;a&=t.pendingLanes,e|=a,l.lanes=e,xf(t,e)}}var Pa={readContext:Mt,use:eu,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt};Pa.useEffectEvent=pt;var go={readContext:Mt,use:eu,useCallback:function(t,l){return Bt().memoizedState=[t,l===void 0?null:l],t},useContext:Mt,useEffect:Ps,useImperativeHandle:function(t,l,e){e=e!=null?e.concat([t]):null,nu(4194308,4,ao.bind(null,l,t),e)},useLayoutEffect:function(t,l){return nu(4194308,4,t,l)},useInsertionEffect:function(t,l){nu(4,2,t,l)},useMemo:function(t,l){var e=Bt();l=l===void 0?null:l;var a=t();if(Ye){$l(!0);try{t()}finally{$l(!1)}}return e.memoizedState=[a,l],a},useReducer:function(t,l,e){var a=Bt();if(e!==void 0){var n=e(l);if(Ye){$l(!0);try{e(l)}finally{$l(!1)}}}else n=l;return a.memoizedState=a.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=km.bind(null,Q,t),[a.memoizedState,t]},useRef:function(t){var l=Bt();return t={current:t},l.memoizedState=t},useState:function(t){t=Wi(t);var l=t.queue,e=ho.bind(null,Q,l);return l.dispatch=e,[t.memoizedState,e]},useDebugValue:Ii,useDeferredValue:function(t,l){var e=Bt();return Pi(e,t,l)},useTransition:function(){var t=Wi(!1);return t=fo.bind(null,Q,t.queue,!0,!1),Bt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,l,e){var a=Q,n=Bt();if($){if(e===void 0)throw Error(m(407));e=e()}else{if(e=l(),ot===null)throw Error(m(349));(J&127)!==0||Ys(a,l,e)}n.memoizedState=e;var u={value:e,getSnapshot:l};return n.queue=u,Ps(ws.bind(null,a,u,t),[t]),a.flags|=2048,ma(9,{destroy:void 0},Bs.bind(null,a,u,e,l),null),e},useId:function(){var t=Bt(),l=ot.identifierPrefix;if($){var e=Al,a=Tl;e=(a&~(1<<32-Pt(a)-1)).toString(32)+e,l="_"+l+"R_"+e,e=tu++,0<e&&(l+="H"+e.toString(32)),l+="_"}else e=Xm++,l="_"+l+"r_"+e.toString(32)+"_";return t.memoizedState=l},useHostTransitionStatus:lc,useFormState:ks,useActionState:ks,useOptimistic:function(t){var l=Bt();l.memoizedState=l.baseState=t;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return l.queue=e,l=ec.bind(null,Q,!0,e),e.dispatch=l,[t,l]},useMemoCache:Ki,useCacheRefresh:function(){return Bt().memoizedState=Jm.bind(null,Q)},useEffectEvent:function(t){var l=Bt(),e={impl:t};return l.memoizedState=e,function(){if((P&2)!==0)throw Error(m(440));return e.impl.apply(void 0,arguments)}}},ac={readContext:Mt,use:eu,useCallback:uo,useContext:Mt,useEffect:Fi,useImperativeHandle:no,useInsertionEffect:lo,useLayoutEffect:eo,useMemo:io,useReducer:au,useRef:Is,useState:function(){return au(wl)},useDebugValue:Ii,useDeferredValue:function(t,l){var e=xt();return co(e,ut.memoizedState,t,l)},useTransition:function(){var t=au(wl)[0],l=xt().memoizedState;return[typeof t=="boolean"?t:Fa(t),l]},useSyncExternalStore:qs,useId:ro,useHostTransitionStatus:lc,useFormState:Ws,useActionState:Ws,useOptimistic:function(t,l){var e=xt();return Qs(e,ut,t,l)},useMemoCache:Ki,useCacheRefresh:mo};ac.useEffectEvent=to;var yo={readContext:Mt,use:eu,useCallback:uo,useContext:Mt,useEffect:Fi,useImperativeHandle:no,useInsertionEffect:lo,useLayoutEffect:eo,useMemo:io,useReducer:ki,useRef:Is,useState:function(){return ki(wl)},useDebugValue:Ii,useDeferredValue:function(t,l){var e=xt();return ut===null?Pi(e,t,l):co(e,ut.memoizedState,t,l)},useTransition:function(){var t=ki(wl)[0],l=xt().memoizedState;return[typeof t=="boolean"?t:Fa(t),l]},useSyncExternalStore:qs,useId:ro,useHostTransitionStatus:lc,useFormState:Fs,useActionState:Fs,useOptimistic:function(t,l){var e=xt();return ut!==null?Qs(e,ut,t,l):(e.baseState=t,[t,e.queue.dispatch])},useMemoCache:Ki,useCacheRefresh:mo};yo.useEffectEvent=to;function nc(t,l,e,a){l=t.memoizedState,e=e(a,l),e=e==null?l:C({},l,e),t.memoizedState=e,t.lanes===0&&(t.updateQueue.baseState=e)}var uc={enqueueSetState:function(t,l,e){t=t._reactInternals;var a=il(),n=ne(a);n.payload=l,e!=null&&(n.callback=e),l=ue(t,n,a),l!==null&&(Wt(l,t,a),Ja(l,t,a))},enqueueReplaceState:function(t,l,e){t=t._reactInternals;var a=il(),n=ne(a);n.tag=1,n.payload=l,e!=null&&(n.callback=e),l=ue(t,n,a),l!==null&&(Wt(l,t,a),Ja(l,t,a))},enqueueForceUpdate:function(t,l){t=t._reactInternals;var e=il(),a=ne(e);a.tag=2,l!=null&&(a.callback=l),l=ue(t,a,e),l!==null&&(Wt(l,t,e),Ja(l,t,e))}};function bo(t,l,e,a,n,u,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,i):l.prototype&&l.prototype.isPureReactComponent?!wa(e,a)||!wa(n,u):!0}function xo(t,l,e,a){t=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(e,a),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(e,a),l.state!==t&&uc.enqueueReplaceState(l,l.state,null)}function Be(t,l){var e=l;if("ref"in l){e={};for(var a in l)a!=="ref"&&(e[a]=l[a])}if(t=t.defaultProps){e===l&&(e=C({},e));for(var n in t)e[n]===void 0&&(e[n]=t[n])}return e}function So(t){Bn(t)}function Eo(t){console.error(t)}function jo(t){Bn(t)}function cu(t,l){try{var e=t.onUncaughtError;e(l.value,{componentStack:l.stack})}catch(a){setTimeout(function(){throw a})}}function zo(t,l,e){try{var a=t.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:l.tag===1?l.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function ic(t,l,e){return e=ne(e),e.tag=3,e.payload={element:null},e.callback=function(){cu(t,l)},e}function To(t){return t=ne(t),t.tag=3,t}function Ao(t,l,e,a){var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var u=a.value;t.payload=function(){return n(u)},t.callback=function(){zo(l,e,a)}}var i=e.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){zo(l,e,a),typeof n!="function"&&(re===null?re=new Set([this]):re.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function Wm(t,l,e,a,n){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(l=e.alternate,l!==null&&ua(l,e,n,!0),e=el.current,e!==null){switch(e.tag){case 31:case 13:return vl===null?bu():e.alternate===null&&gt===0&&(gt=3),e.flags&=-257,e.flags|=65536,e.lanes=n,a===kn?e.flags|=16384:(l=e.updateQueue,l===null?e.updateQueue=new Set([a]):l.add(a),Dc(t,a,n)),!1;case 22:return e.flags|=65536,a===kn?e.flags|=16384:(l=e.updateQueue,l===null?(l={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=l):(e=l.retryQueue,e===null?l.retryQueue=new Set([a]):e.add(a)),Dc(t,a,n)),!1}throw Error(m(435,e.tag))}return Dc(t,a,n),bu(),!1}if($)return l=el.current,l!==null?((l.flags&65536)===0&&(l.flags|=256),l.flags|=65536,l.lanes=n,a!==Ti&&(t=Error(m(422),{cause:a}),Qa(rl(t,e)))):(a!==Ti&&(l=Error(m(423),{cause:a}),Qa(rl(l,e))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,a=rl(a,e),n=ic(t.stateNode,a,n),qi(t,n),gt!==4&&(gt=2)),!1;var u=Error(m(520),{cause:a});if(u=rl(u,e),fn===null?fn=[u]:fn.push(u),gt!==4&&(gt=2),l===null)return!0;a=rl(a,e),e=l;do{switch(e.tag){case 3:return e.flags|=65536,t=n&-n,e.lanes|=t,t=ic(e.stateNode,a,t),qi(e,t),!1;case 1:if(l=e.type,u=e.stateNode,(e.flags&128)===0&&(typeof l.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(re===null||!re.has(u))))return e.flags|=65536,n&=-n,e.lanes|=n,n=To(n),Ao(n,t,e,a),qi(e,n),!1}e=e.return}while(e!==null);return!1}var cc=Error(m(461)),jt=!1;function Dt(t,l,e,a){l.child=t===null?_s(l,null,e,a):qe(l,t.child,e,a)}function No(t,l,e,a,n){e=e.render;var u=l.ref;if("ref"in a){var i={};for(var f in a)f!=="ref"&&(i[f]=a[f])}else i=a;return Ue(l),a=Qi(t,l,e,i,u,n),f=Li(),t!==null&&!jt?(Zi(t,l,n),Gl(t,l,n)):($&&f&&ji(l),l.flags|=1,Dt(t,l,a,n),l.child)}function Oo(t,l,e,a,n){if(t===null){var u=e.type;return typeof u=="function"&&!xi(u)&&u.defaultProps===void 0&&e.compare===null?(l.tag=15,l.type=u,_o(t,l,u,a,n)):(t=Qn(e.type,null,a,l,l.mode,n),t.ref=l.ref,t.return=l,l.child=t)}if(u=t.child,!vc(t,n)){var i=u.memoizedProps;if(e=e.compare,e=e!==null?e:wa,e(i,a)&&t.ref===l.ref)return Gl(t,l,n)}return l.flags|=1,t=Cl(u,a),t.ref=l.ref,t.return=l,l.child=t}function _o(t,l,e,a,n){if(t!==null){var u=t.memoizedProps;if(wa(u,a)&&t.ref===l.ref)if(jt=!1,l.pendingProps=a=u,vc(t,n))(t.flags&131072)!==0&&(jt=!0);else return l.lanes=t.lanes,Gl(t,l,n)}return fc(t,l,e,a,n)}function Mo(t,l,e,a){var n=a.children,u=t!==null?t.memoizedState:null;if(t===null&&l.stateNode===null&&(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((l.flags&128)!==0){if(u=u!==null?u.baseLanes|e:e,t!==null){for(a=l.child=t.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~u}else a=0,l.child=null;return Do(t,l,u,e,a)}if((e&536870912)!==0)l.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kn(l,u!==null?u.cachePool:null),u!==null?Us(l,u):Bi(),Rs(l);else return a=l.lanes=536870912,Do(t,l,u!==null?u.baseLanes|e:e,e,a)}else u!==null?(Kn(l,u.cachePool),Us(l,u),ce(),l.memoizedState=null):(t!==null&&Kn(l,null),Bi(),ce());return Dt(t,l,n,e),l.child}function tn(t,l){return t!==null&&t.tag===22||l.stateNode!==null||(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.sibling}function Do(t,l,e,a,n){var u=Ui();return u=u===null?null:{parent:St._currentValue,pool:u},l.memoizedState={baseLanes:e,cachePool:u},t!==null&&Kn(l,null),Bi(),Rs(l),t!==null&&ua(t,l,a,!0),l.childLanes=n,null}function fu(t,l){return l=ou({mode:l.mode,children:l.children},t.mode),l.ref=t.ref,t.child=l,l.return=t,l}function Uo(t,l,e){return qe(l,t.child,null,e),t=fu(l,l.pendingProps),t.flags|=2,al(l),l.memoizedState=null,t}function $m(t,l,e){var a=l.pendingProps,n=(l.flags&128)!==0;if(l.flags&=-129,t===null){if($){if(a.mode==="hidden")return t=fu(l,a),l.lanes=536870912,tn(null,t);if(Gi(l),(t=dt)?(t=Zr(t,hl),t=t!==null&&t.data==="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:Pl!==null?{id:Tl,overflow:Al}:null,retryLane:536870912,hydrationErrors:null},e=hs(t),e.return=l,l.child=e,_t=l,dt=null)):t=null,t===null)throw le(l);return l.lanes=536870912,null}return fu(l,a)}var u=t.memoizedState;if(u!==null){var i=u.dehydrated;if(Gi(l),n)if(l.flags&256)l.flags&=-257,l=Uo(t,l,e);else if(l.memoizedState!==null)l.child=t.child,l.flags|=128,l=null;else throw Error(m(558));else if(jt||ua(t,l,e,!1),n=(e&t.childLanes)!==0,jt||n){if(a=ot,a!==null&&(i=Sf(a,e),i!==0&&i!==u.retryLane))throw u.retryLane=i,Oe(t,i),Wt(a,t,i),cc;bu(),l=Uo(t,l,e)}else t=u.treeContext,dt=pl(i.nextSibling),_t=l,$=!0,te=null,hl=!1,t!==null&&gs(l,t),l=fu(l,a),l.flags|=4096;return l}return t=Cl(t.child,{mode:a.mode,children:a.children}),t.ref=l.ref,l.child=t,t.return=l,t}function su(t,l){var e=l.ref;if(e===null)t!==null&&t.ref!==null&&(l.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(m(284));(t===null||t.ref!==e)&&(l.flags|=4194816)}}function fc(t,l,e,a,n){return Ue(l),e=Qi(t,l,e,a,void 0,n),a=Li(),t!==null&&!jt?(Zi(t,l,n),Gl(t,l,n)):($&&a&&ji(l),l.flags|=1,Dt(t,l,e,n),l.child)}function Ro(t,l,e,a,n,u){return Ue(l),l.updateQueue=null,e=Hs(l,a,e,n),Cs(t),a=Li(),t!==null&&!jt?(Zi(t,l,u),Gl(t,l,u)):($&&a&&ji(l),l.flags|=1,Dt(t,l,e,u),l.child)}function Co(t,l,e,a,n){if(Ue(l),l.stateNode===null){var u=la,i=e.contextType;typeof i=="object"&&i!==null&&(u=Mt(i)),u=new e(a,u),l.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=uc,l.stateNode=u,u._reactInternals=l,u=l.stateNode,u.props=a,u.state=l.memoizedState,u.refs={},Ci(l),i=e.contextType,u.context=typeof i=="object"&&i!==null?Mt(i):la,u.state=l.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(nc(l,e,i,a),u.state=l.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&uc.enqueueReplaceState(u,u.state,null),Wa(l,a,u,n),ka(),u.state=l.memoizedState),typeof u.componentDidMount=="function"&&(l.flags|=4194308),a=!0}else if(t===null){u=l.stateNode;var f=l.memoizedProps,s=Be(e,f);u.props=s;var v=u.context,b=e.contextType;i=la,typeof b=="object"&&b!==null&&(i=Mt(b));var E=e.getDerivedStateFromProps;b=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function",f=l.pendingProps!==f,b||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f||v!==i)&&xo(l,u,a,i),ae=!1;var p=l.memoizedState;u.state=p,Wa(l,a,u,n),ka(),v=l.memoizedState,f||p!==v||ae?(typeof E=="function"&&(nc(l,e,E,a),v=l.memoizedState),(s=ae||bo(l,e,s,a,p,v,i))?(b||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(l.flags|=4194308)):(typeof u.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=a,l.memoizedState=v),u.props=a,u.state=v,u.context=i,a=s):(typeof u.componentDidMount=="function"&&(l.flags|=4194308),a=!1)}else{u=l.stateNode,Hi(t,l),i=l.memoizedProps,b=Be(e,i),u.props=b,E=l.pendingProps,p=u.context,v=e.contextType,s=la,typeof v=="object"&&v!==null&&(s=Mt(v)),f=e.getDerivedStateFromProps,(v=typeof f=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==E||p!==s)&&xo(l,u,a,s),ae=!1,p=l.memoizedState,u.state=p,Wa(l,a,u,n),ka();var g=l.memoizedState;i!==E||p!==g||ae||t!==null&&t.dependencies!==null&&Zn(t.dependencies)?(typeof f=="function"&&(nc(l,e,f,a),g=l.memoizedState),(b=ae||bo(l,e,b,a,p,g,s)||t!==null&&t.dependencies!==null&&Zn(t.dependencies))?(v||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,g,s),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,g,s)),typeof u.componentDidUpdate=="function"&&(l.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&p===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&p===t.memoizedState||(l.flags|=1024),l.memoizedProps=a,l.memoizedState=g),u.props=a,u.state=g,u.context=s,a=b):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&p===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&p===t.memoizedState||(l.flags|=1024),a=!1)}return u=a,su(t,l),a=(l.flags&128)!==0,u||a?(u=l.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:u.render(),l.flags|=1,t!==null&&a?(l.child=qe(l,t.child,null,n),l.child=qe(l,null,e,n)):Dt(t,l,e,n),l.memoizedState=u.state,t=l.child):t=Gl(t,l,n),t}function Ho(t,l,e,a){return Me(),l.flags|=256,Dt(t,l,e,a),l.child}var sc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function oc(t){return{baseLanes:t,cachePool:js()}}function rc(t,l,e){return t=t!==null?t.childLanes&~e:0,l&&(t|=ul),t}function qo(t,l,e){var a=l.pendingProps,n=!1,u=(l.flags&128)!==0,i;if((i=u)||(i=t!==null&&t.memoizedState===null?!1:(bt.current&2)!==0),i&&(n=!0,l.flags&=-129),i=(l.flags&32)!==0,l.flags&=-33,t===null){if($){if(n?ie(l):ce(),(t=dt)?(t=Zr(t,hl),t=t!==null&&t.data!=="&"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:Pl!==null?{id:Tl,overflow:Al}:null,retryLane:536870912,hydrationErrors:null},e=hs(t),e.return=l,l.child=e,_t=l,dt=null)):t=null,t===null)throw le(l);return Jc(t)?l.lanes=32:l.lanes=536870912,null}var f=a.children;return a=a.fallback,n?(ce(),n=l.mode,f=ou({mode:"hidden",children:f},n),a=_e(a,n,e,null),f.return=l,a.return=l,f.sibling=a,l.child=f,a=l.child,a.memoizedState=oc(e),a.childLanes=rc(t,i,e),l.memoizedState=sc,tn(null,a)):(ie(l),dc(l,f))}var s=t.memoizedState;if(s!==null&&(f=s.dehydrated,f!==null)){if(u)l.flags&256?(ie(l),l.flags&=-257,l=mc(t,l,e)):l.memoizedState!==null?(ce(),l.child=t.child,l.flags|=128,l=null):(ce(),f=a.fallback,n=l.mode,a=ou({mode:"visible",children:a.children},n),f=_e(f,n,e,null),f.flags|=2,a.return=l,f.return=l,a.sibling=f,l.child=a,qe(l,t.child,null,e),a=l.child,a.memoizedState=oc(e),a.childLanes=rc(t,i,e),l.memoizedState=sc,l=tn(null,a));else if(ie(l),Jc(f)){if(i=f.nextSibling&&f.nextSibling.dataset,i)var v=i.dgst;i=v,a=Error(m(419)),a.stack="",a.digest=i,Qa({value:a,source:null,stack:null}),l=mc(t,l,e)}else if(jt||ua(t,l,e,!1),i=(e&t.childLanes)!==0,jt||i){if(i=ot,i!==null&&(a=Sf(i,e),a!==0&&a!==s.retryLane))throw s.retryLane=a,Oe(t,a),Wt(i,t,a),cc;Kc(f)||bu(),l=mc(t,l,e)}else Kc(f)?(l.flags|=192,l.child=t.child,l=null):(t=s.treeContext,dt=pl(f.nextSibling),_t=l,$=!0,te=null,hl=!1,t!==null&&gs(l,t),l=dc(l,a.children),l.flags|=4096);return l}return n?(ce(),f=a.fallback,n=l.mode,s=t.child,v=s.sibling,a=Cl(s,{mode:"hidden",children:a.children}),a.subtreeFlags=s.subtreeFlags&65011712,v!==null?f=Cl(v,f):(f=_e(f,n,e,null),f.flags|=2),f.return=l,a.return=l,a.sibling=f,l.child=a,tn(null,a),a=l.child,f=t.child.memoizedState,f===null?f=oc(e):(n=f.cachePool,n!==null?(s=St._currentValue,n=n.parent!==s?{parent:s,pool:s}:n):n=js(),f={baseLanes:f.baseLanes|e,cachePool:n}),a.memoizedState=f,a.childLanes=rc(t,i,e),l.memoizedState=sc,tn(t.child,a)):(ie(l),e=t.child,t=e.sibling,e=Cl(e,{mode:"visible",children:a.children}),e.return=l,e.sibling=null,t!==null&&(i=l.deletions,i===null?(l.deletions=[t],l.flags|=16):i.push(t)),l.child=e,l.memoizedState=null,e)}function dc(t,l){return l=ou({mode:"visible",children:l},t.mode),l.return=t,t.child=l}function ou(t,l){return t=ll(22,t,null,l),t.lanes=0,t}function mc(t,l,e){return qe(l,t.child,null,e),t=dc(l,l.pendingProps.children),t.flags|=2,l.memoizedState=null,t}function Yo(t,l,e){t.lanes|=l;var a=t.alternate;a!==null&&(a.lanes|=l),Oi(t.return,l,e)}function hc(t,l,e,a,n,u){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:n,treeForkCount:u}:(i.isBackwards=l,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=e,i.tailMode=n,i.treeForkCount=u)}function Bo(t,l,e){var a=l.pendingProps,n=a.revealOrder,u=a.tail;a=a.children;var i=bt.current,f=(i&2)!==0;if(f?(i=i&1|2,l.flags|=128):i&=1,N(bt,i),Dt(t,l,a,e),a=$?Xa:0,!f&&t!==null&&(t.flags&128)!==0)t:for(t=l.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Yo(t,e,l);else if(t.tag===19)Yo(t,e,l);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break t;for(;t.sibling===null;){if(t.return===null||t.return===l)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"forwards":for(e=l.child,n=null;e!==null;)t=e.alternate,t!==null&&In(t)===null&&(n=e),e=e.sibling;e=n,e===null?(n=l.child,l.child=null):(n=e.sibling,e.sibling=null),hc(l,!1,n,e,u,a);break;case"backwards":case"unstable_legacy-backwards":for(e=null,n=l.child,l.child=null;n!==null;){if(t=n.alternate,t!==null&&In(t)===null){l.child=n;break}t=n.sibling,n.sibling=e,e=n,n=t}hc(l,!0,e,null,u,a);break;case"together":hc(l,!1,null,null,void 0,a);break;default:l.memoizedState=null}return l.child}function Gl(t,l,e){if(t!==null&&(l.dependencies=t.dependencies),oe|=l.lanes,(e&l.childLanes)===0)if(t!==null){if(ua(t,l,e,!1),(e&l.childLanes)===0)return null}else return null;if(t!==null&&l.child!==t.child)throw Error(m(153));if(l.child!==null){for(t=l.child,e=Cl(t,t.pendingProps),l.child=e,e.return=l;t.sibling!==null;)t=t.sibling,e=e.sibling=Cl(t,t.pendingProps),e.return=l;e.sibling=null}return l.child}function vc(t,l){return(t.lanes&l)!==0?!0:(t=t.dependencies,!!(t!==null&&Zn(t)))}function Fm(t,l,e){switch(l.tag){case 3:Yt(l,l.stateNode.containerInfo),ee(l,St,t.memoizedState.cache),Me();break;case 27:case 5:Aa(l);break;case 4:Yt(l,l.stateNode.containerInfo);break;case 10:ee(l,l.type,l.memoizedProps.value);break;case 31:if(l.memoizedState!==null)return l.flags|=128,Gi(l),null;break;case 13:var a=l.memoizedState;if(a!==null)return a.dehydrated!==null?(ie(l),l.flags|=128,null):(e&l.child.childLanes)!==0?qo(t,l,e):(ie(l),t=Gl(t,l,e),t!==null?t.sibling:null);ie(l);break;case 19:var n=(t.flags&128)!==0;if(a=(e&l.childLanes)!==0,a||(ua(t,l,e,!1),a=(e&l.childLanes)!==0),n){if(a)return Bo(t,l,e);l.flags|=128}if(n=l.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),N(bt,bt.current),a)break;return null;case 22:return l.lanes=0,Mo(t,l,e,l.pendingProps);case 24:ee(l,St,t.memoizedState.cache)}return Gl(t,l,e)}function wo(t,l,e){if(t!==null)if(t.memoizedProps!==l.pendingProps)jt=!0;else{if(!vc(t,e)&&(l.flags&128)===0)return jt=!1,Fm(t,l,e);jt=(t.flags&131072)!==0}else jt=!1,$&&(l.flags&1048576)!==0&&ps(l,Xa,l.index);switch(l.lanes=0,l.tag){case 16:t:{var a=l.pendingProps;if(t=Ce(l.elementType),l.type=t,typeof t=="function")xi(t)?(a=Be(t,a),l.tag=1,l=Co(null,l,t,a,e)):(l.tag=0,l=fc(null,l,t,a,e));else{if(t!=null){var n=t.$$typeof;if(n===cl){l.tag=11,l=No(null,l,t,a,e);break t}else if(n===W){l.tag=14,l=Oo(null,l,t,a,e);break t}}throw l=Ml(t)||t,Error(m(306,l,""))}}return l;case 0:return fc(t,l,l.type,l.pendingProps,e);case 1:return a=l.type,n=Be(a,l.pendingProps),Co(t,l,a,n,e);case 3:t:{if(Yt(l,l.stateNode.containerInfo),t===null)throw Error(m(387));a=l.pendingProps;var u=l.memoizedState;n=u.element,Hi(t,l),Wa(l,a,null,e);var i=l.memoizedState;if(a=i.cache,ee(l,St,a),a!==u.cache&&_i(l,[St],e,!0),ka(),a=i.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:i.cache},l.updateQueue.baseState=u,l.memoizedState=u,l.flags&256){l=Ho(t,l,a,e);break t}else if(a!==n){n=rl(Error(m(424)),l),Qa(n),l=Ho(t,l,a,e);break t}else for(t=l.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,dt=pl(t.firstChild),_t=l,$=!0,te=null,hl=!0,e=_s(l,null,a,e),l.child=e;e;)e.flags=e.flags&-3|4096,e=e.sibling;else{if(Me(),a===n){l=Gl(t,l,e);break t}Dt(t,l,a,e)}l=l.child}return l;case 26:return su(t,l),t===null?(e=$r(l.type,null,l.pendingProps,null))?l.memoizedState=e:$||(e=l.type,t=l.pendingProps,a=Au(Z.current).createElement(e),a[Ot]=l,a[Lt]=t,Ut(a,e,t),At(a),l.stateNode=a):l.memoizedState=$r(l.type,t.memoizedProps,l.pendingProps,t.memoizedState),null;case 27:return Aa(l),t===null&&$&&(a=l.stateNode=Jr(l.type,l.pendingProps,Z.current),_t=l,hl=!0,n=dt,ve(l.type)?(kc=n,dt=pl(a.firstChild)):dt=n),Dt(t,l,l.pendingProps.children,e),su(t,l),t===null&&(l.flags|=4194304),l.child;case 5:return t===null&&$&&((n=a=dt)&&(a=Nh(a,l.type,l.pendingProps,hl),a!==null?(l.stateNode=a,_t=l,dt=pl(a.firstChild),hl=!1,n=!0):n=!1),n||le(l)),Aa(l),n=l.type,u=l.pendingProps,i=t!==null?t.memoizedProps:null,a=u.children,Lc(n,u)?a=null:i!==null&&Lc(n,i)&&(l.flags|=32),l.memoizedState!==null&&(n=Qi(t,l,Qm,null,null,e),pn._currentValue=n),su(t,l),Dt(t,l,a,e),l.child;case 6:return t===null&&$&&((t=e=dt)&&(e=Oh(e,l.pendingProps,hl),e!==null?(l.stateNode=e,_t=l,dt=null,t=!0):t=!1),t||le(l)),null;case 13:return qo(t,l,e);case 4:return Yt(l,l.stateNode.containerInfo),a=l.pendingProps,t===null?l.child=qe(l,null,a,e):Dt(t,l,a,e),l.child;case 11:return No(t,l,l.type,l.pendingProps,e);case 7:return Dt(t,l,l.pendingProps,e),l.child;case 8:return Dt(t,l,l.pendingProps.children,e),l.child;case 12:return Dt(t,l,l.pendingProps.children,e),l.child;case 10:return a=l.pendingProps,ee(l,l.type,a.value),Dt(t,l,a.children,e),l.child;case 9:return n=l.type._context,a=l.pendingProps.children,Ue(l),n=Mt(n),a=a(n),l.flags|=1,Dt(t,l,a,e),l.child;case 14:return Oo(t,l,l.type,l.pendingProps,e);case 15:return _o(t,l,l.type,l.pendingProps,e);case 19:return Bo(t,l,e);case 31:return $m(t,l,e);case 22:return Mo(t,l,e,l.pendingProps);case 24:return Ue(l),a=Mt(St),t===null?(n=Ui(),n===null&&(n=ot,u=Mi(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=e),n=u),l.memoizedState={parent:a,cache:n},Ci(l),ee(l,St,n)):((t.lanes&e)!==0&&(Hi(t,l),Wa(l,null,null,e),ka()),n=t.memoizedState,u=l.memoizedState,n.parent!==a?(n={parent:a,cache:a},l.memoizedState=n,l.lanes===0&&(l.memoizedState=l.updateQueue.baseState=n),ee(l,St,a)):(a=u.cache,ee(l,St,a),a!==n.cache&&_i(l,[St],e,!0))),Dt(t,l,l.pendingProps.children,e),l.child;case 29:throw l.pendingProps}throw Error(m(156,l.tag))}function Xl(t){t.flags|=4}function pc(t,l,e,a,n){if((l=(t.mode&32)!==0)&&(l=!1),l){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(dr())t.flags|=8192;else throw He=kn,Ri}else t.flags&=-16777217}function Go(t,l){if(l.type!=="stylesheet"||(l.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ld(l))if(dr())t.flags|=8192;else throw He=kn,Ri}function ru(t,l){l!==null&&(t.flags|=4),t.flags&16384&&(l=t.tag!==22?yf():536870912,t.lanes|=l,ga|=l)}function ln(t,l){if(!$)switch(t.tailMode){case"hidden":l=t.tail;for(var e=null;l!==null;)l.alternate!==null&&(e=l),l=l.sibling;e===null?t.tail=null:e.sibling=null;break;case"collapsed":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?l||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function mt(t){var l=t.alternate!==null&&t.alternate.child===t.child,e=0,a=0;if(l)for(var n=t.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=a,t.childLanes=e,l}function Im(t,l,e){var a=l.pendingProps;switch(zi(l),l.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mt(l),null;case 1:return mt(l),null;case 3:return e=l.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),l.memoizedState.cache!==a&&(l.flags|=2048),Yl(St),yt(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(t===null||t.child===null)&&(na(l)?Xl(l):t===null||t.memoizedState.isDehydrated&&(l.flags&256)===0||(l.flags|=1024,Ai())),mt(l),null;case 26:var n=l.type,u=l.memoizedState;return t===null?(Xl(l),u!==null?(mt(l),Go(l,u)):(mt(l),pc(l,n,null,a,e))):u?u!==t.memoizedState?(Xl(l),mt(l),Go(l,u)):(mt(l),l.flags&=-16777217):(t=t.memoizedProps,t!==a&&Xl(l),mt(l),pc(l,n,t,a,e)),null;case 27:if(En(l),e=Z.current,n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&Xl(l);else{if(!a){if(l.stateNode===null)throw Error(m(166));return mt(l),null}t=U.current,na(l)?ys(l):(t=Jr(n,a,e),l.stateNode=t,Xl(l))}return mt(l),null;case 5:if(En(l),n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==a&&Xl(l);else{if(!a){if(l.stateNode===null)throw Error(m(166));return mt(l),null}if(u=U.current,na(l))ys(l);else{var i=Au(Z.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?i.createElement(n,{is:a.is}):i.createElement(n)}}u[Ot]=l,u[Lt]=a;t:for(i=l.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===l)break t;for(;i.sibling===null;){if(i.return===null||i.return===l)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}l.stateNode=u;t:switch(Ut(u,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&Xl(l)}}return mt(l),pc(l,l.type,t===null?null:t.memoizedProps,l.pendingProps,e),null;case 6:if(t&&l.stateNode!=null)t.memoizedProps!==a&&Xl(l);else{if(typeof a!="string"&&l.stateNode===null)throw Error(m(166));if(t=Z.current,na(l)){if(t=l.stateNode,e=l.memoizedProps,a=null,n=_t,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}t[Ot]=l,t=!!(t.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||qr(t.nodeValue,e)),t||le(l,!0)}else t=Au(t).createTextNode(a),t[Ot]=l,l.stateNode=t}return mt(l),null;case 31:if(e=l.memoizedState,t===null||t.memoizedState!==null){if(a=na(l),e!==null){if(t===null){if(!a)throw Error(m(318));if(t=l.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(m(557));t[Ot]=l}else Me(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;mt(l),t=!1}else e=Ai(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=e),t=!0;if(!t)return l.flags&256?(al(l),l):(al(l),null);if((l.flags&128)!==0)throw Error(m(558))}return mt(l),null;case 13:if(a=l.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=na(l),a!==null&&a.dehydrated!==null){if(t===null){if(!n)throw Error(m(318));if(n=l.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(m(317));n[Ot]=l}else Me(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;mt(l),n=!1}else n=Ai(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return l.flags&256?(al(l),l):(al(l),null)}return al(l),(l.flags&128)!==0?(l.lanes=e,l):(e=a!==null,t=t!==null&&t.memoizedState!==null,e&&(a=l.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==n&&(a.flags|=2048)),e!==t&&e&&(l.child.flags|=8192),ru(l,l.updateQueue),mt(l),null);case 4:return yt(),t===null&&Bc(l.stateNode.containerInfo),mt(l),null;case 10:return Yl(l.type),mt(l),null;case 19:if(j(bt),a=l.memoizedState,a===null)return mt(l),null;if(n=(l.flags&128)!==0,u=a.rendering,u===null)if(n)ln(a,!1);else{if(gt!==0||t!==null&&(t.flags&128)!==0)for(t=l.child;t!==null;){if(u=In(t),u!==null){for(l.flags|=128,ln(a,!1),t=u.updateQueue,l.updateQueue=t,ru(l,t),l.subtreeFlags=0,t=e,e=l.child;e!==null;)ms(e,t),e=e.sibling;return N(bt,bt.current&1|2),$&&Hl(l,a.treeForkCount),l.child}t=t.sibling}a.tail!==null&&Ft()>pu&&(l.flags|=128,n=!0,ln(a,!1),l.lanes=4194304)}else{if(!n)if(t=In(u),t!==null){if(l.flags|=128,n=!0,t=t.updateQueue,l.updateQueue=t,ru(l,t),ln(a,!0),a.tail===null&&a.tailMode==="hidden"&&!u.alternate&&!$)return mt(l),null}else 2*Ft()-a.renderingStartTime>pu&&e!==536870912&&(l.flags|=128,n=!0,ln(a,!1),l.lanes=4194304);a.isBackwards?(u.sibling=l.child,l.child=u):(t=a.last,t!==null?t.sibling=u:l.child=u,a.last=u)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ft(),t.sibling=null,e=bt.current,N(bt,n?e&1|2:e&1),$&&Hl(l,a.treeForkCount),t):(mt(l),null);case 22:case 23:return al(l),wi(),a=l.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(l.flags|=8192):a&&(l.flags|=8192),a?(e&536870912)!==0&&(l.flags&128)===0&&(mt(l),l.subtreeFlags&6&&(l.flags|=8192)):mt(l),e=l.updateQueue,e!==null&&ru(l,e.retryQueue),e=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==e&&(l.flags|=2048),t!==null&&j(Re),null;case 24:return e=null,t!==null&&(e=t.memoizedState.cache),l.memoizedState.cache!==e&&(l.flags|=2048),Yl(St),mt(l),null;case 25:return null;case 30:return null}throw Error(m(156,l.tag))}function Pm(t,l){switch(zi(l),l.tag){case 1:return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 3:return Yl(St),yt(),t=l.flags,(t&65536)!==0&&(t&128)===0?(l.flags=t&-65537|128,l):null;case 26:case 27:case 5:return En(l),null;case 31:if(l.memoizedState!==null){if(al(l),l.alternate===null)throw Error(m(340));Me()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 13:if(al(l),t=l.memoizedState,t!==null&&t.dehydrated!==null){if(l.alternate===null)throw Error(m(340));Me()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 19:return j(bt),null;case 4:return yt(),null;case 10:return Yl(l.type),null;case 22:case 23:return al(l),wi(),t!==null&&j(Re),t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 24:return Yl(St),null;case 25:return null;default:return null}}function Xo(t,l){switch(zi(l),l.tag){case 3:Yl(St),yt();break;case 26:case 27:case 5:En(l);break;case 4:yt();break;case 31:l.memoizedState!==null&&al(l);break;case 13:al(l);break;case 19:j(bt);break;case 10:Yl(l.type);break;case 22:case 23:al(l),wi(),t!==null&&j(Re);break;case 24:Yl(St)}}function en(t,l){try{var e=l.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var n=a.next;e=n;do{if((e.tag&t)===t){a=void 0;var u=e.create,i=e.inst;a=u(),i.destroy=a}e=e.next}while(e!==n)}}catch(f){at(l,l.return,f)}}function fe(t,l,e){try{var a=l.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var u=n.next;a=u;do{if((a.tag&t)===t){var i=a.inst,f=i.destroy;if(f!==void 0){i.destroy=void 0,n=l;var s=e,v=f;try{v()}catch(b){at(n,s,b)}}}a=a.next}while(a!==u)}}catch(b){at(l,l.return,b)}}function Qo(t){var l=t.updateQueue;if(l!==null){var e=t.stateNode;try{Ds(l,e)}catch(a){at(t,t.return,a)}}}function Lo(t,l,e){e.props=Be(t.type,t.memoizedProps),e.state=t.memoizedState;try{e.componentWillUnmount()}catch(a){at(t,l,a)}}function an(t,l){try{var e=t.ref;if(e!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof e=="function"?t.refCleanup=e(a):e.current=a}}catch(n){at(t,l,n)}}function Nl(t,l){var e=t.ref,a=t.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(n){at(t,l,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(n){at(t,l,n)}else e.current=null}function Zo(t){var l=t.type,e=t.memoizedProps,a=t.stateNode;try{t:switch(l){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break t;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(n){at(t,t.return,n)}}function gc(t,l,e){try{var a=t.stateNode;Sh(a,t.type,e,l),a[Lt]=l}catch(n){at(t,t.return,n)}}function Vo(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ve(t.type)||t.tag===4}function yc(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Vo(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ve(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bc(t,l,e){var a=t.tag;if(a===5||a===6)t=t.stateNode,l?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(t,l):(l=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.appendChild(t),e=e._reactRootContainer,e!=null||l.onclick!==null||(l.onclick=Ul));else if(a!==4&&(a===27&&ve(t.type)&&(e=t.stateNode,l=null),t=t.child,t!==null))for(bc(t,l,e),t=t.sibling;t!==null;)bc(t,l,e),t=t.sibling}function du(t,l,e){var a=t.tag;if(a===5||a===6)t=t.stateNode,l?e.insertBefore(t,l):e.appendChild(t);else if(a!==4&&(a===27&&ve(t.type)&&(e=t.stateNode),t=t.child,t!==null))for(du(t,l,e),t=t.sibling;t!==null;)du(t,l,e),t=t.sibling}function Ko(t){var l=t.stateNode,e=t.memoizedProps;try{for(var a=t.type,n=l.attributes;n.length;)l.removeAttributeNode(n[0]);Ut(l,a,e),l[Ot]=t,l[Lt]=e}catch(u){at(t,t.return,u)}}var Ql=!1,zt=!1,xc=!1,Jo=typeof WeakSet=="function"?WeakSet:Set,Nt=null;function th(t,l){if(t=t.containerInfo,Xc=Ru,t=ns(t),mi(t)){if("selectionStart"in t)var e={start:t.selectionStart,end:t.selectionEnd};else t:{e=(e=t.ownerDocument)&&e.defaultView||window;var a=e.getSelection&&e.getSelection();if(a&&a.rangeCount!==0){e=a.anchorNode;var n=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{e.nodeType,u.nodeType}catch{e=null;break t}var i=0,f=-1,s=-1,v=0,b=0,E=t,p=null;l:for(;;){for(var g;E!==e||n!==0&&E.nodeType!==3||(f=i+n),E!==u||a!==0&&E.nodeType!==3||(s=i+a),E.nodeType===3&&(i+=E.nodeValue.length),(g=E.firstChild)!==null;)p=E,E=g;for(;;){if(E===t)break l;if(p===e&&++v===n&&(f=i),p===u&&++b===a&&(s=i),(g=E.nextSibling)!==null)break;E=p,p=E.parentNode}E=g}e=f===-1||s===-1?null:{start:f,end:s}}else e=null}e=e||{start:0,end:0}}else e=null;for(Qc={focusedElem:t,selectionRange:e},Ru=!1,Nt=l;Nt!==null;)if(l=Nt,t=l.child,(l.subtreeFlags&1028)!==0&&t!==null)t.return=l,Nt=t;else for(;Nt!==null;){switch(l=Nt,u=l.alternate,t=l.flags,l.tag){case 0:if((t&4)!==0&&(t=l.updateQueue,t=t!==null?t.events:null,t!==null))for(e=0;e<t.length;e++)n=t[e],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&u!==null){t=void 0,e=l,n=u.memoizedProps,u=u.memoizedState,a=e.stateNode;try{var D=Be(e.type,n);t=a.getSnapshotBeforeUpdate(D,u),a.__reactInternalSnapshotBeforeUpdate=t}catch(Y){at(e,e.return,Y)}}break;case 3:if((t&1024)!==0){if(t=l.stateNode.containerInfo,e=t.nodeType,e===9)Vc(t);else if(e===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Vc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(m(163))}if(t=l.sibling,t!==null){t.return=l.return,Nt=t;break}Nt=l.return}}function ko(t,l,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Zl(t,e),a&4&&en(5,e);break;case 1:if(Zl(t,e),a&4)if(t=e.stateNode,l===null)try{t.componentDidMount()}catch(i){at(e,e.return,i)}else{var n=Be(e.type,l.memoizedProps);l=l.memoizedState;try{t.componentDidUpdate(n,l,t.__reactInternalSnapshotBeforeUpdate)}catch(i){at(e,e.return,i)}}a&64&&Qo(e),a&512&&an(e,e.return);break;case 3:if(Zl(t,e),a&64&&(t=e.updateQueue,t!==null)){if(l=null,e.child!==null)switch(e.child.tag){case 27:case 5:l=e.child.stateNode;break;case 1:l=e.child.stateNode}try{Ds(t,l)}catch(i){at(e,e.return,i)}}break;case 27:l===null&&a&4&&Ko(e);case 26:case 5:Zl(t,e),l===null&&a&4&&Zo(e),a&512&&an(e,e.return);break;case 12:Zl(t,e);break;case 31:Zl(t,e),a&4&&Fo(t,e);break;case 13:Zl(t,e),a&4&&Io(t,e),a&64&&(t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(e=sh.bind(null,e),_h(t,e))));break;case 22:if(a=e.memoizedState!==null||Ql,!a){l=l!==null&&l.memoizedState!==null||zt,n=Ql;var u=zt;Ql=a,(zt=l)&&!u?Vl(t,e,(e.subtreeFlags&8772)!==0):Zl(t,e),Ql=n,zt=u}break;case 30:break;default:Zl(t,e)}}function Wo(t){var l=t.alternate;l!==null&&(t.alternate=null,Wo(l)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(l=t.stateNode,l!==null&&$u(l)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var vt=null,Vt=!1;function Ll(t,l,e){for(e=e.child;e!==null;)$o(t,l,e),e=e.sibling}function $o(t,l,e){if(It&&typeof It.onCommitFiberUnmount=="function")try{It.onCommitFiberUnmount(Na,e)}catch{}switch(e.tag){case 26:zt||Nl(e,l),Ll(t,l,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:zt||Nl(e,l);var a=vt,n=Vt;ve(e.type)&&(vt=e.stateNode,Vt=!1),Ll(t,l,e),mn(e.stateNode),vt=a,Vt=n;break;case 5:zt||Nl(e,l);case 6:if(a=vt,n=Vt,vt=null,Ll(t,l,e),vt=a,Vt=n,vt!==null)if(Vt)try{(vt.nodeType===9?vt.body:vt.nodeName==="HTML"?vt.ownerDocument.body:vt).removeChild(e.stateNode)}catch(u){at(e,l,u)}else try{vt.removeChild(e.stateNode)}catch(u){at(e,l,u)}break;case 18:vt!==null&&(Vt?(t=vt,Qr(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.stateNode),Ta(t)):Qr(vt,e.stateNode));break;case 4:a=vt,n=Vt,vt=e.stateNode.containerInfo,Vt=!0,Ll(t,l,e),vt=a,Vt=n;break;case 0:case 11:case 14:case 15:fe(2,e,l),zt||fe(4,e,l),Ll(t,l,e);break;case 1:zt||(Nl(e,l),a=e.stateNode,typeof a.componentWillUnmount=="function"&&Lo(e,l,a)),Ll(t,l,e);break;case 21:Ll(t,l,e);break;case 22:zt=(a=zt)||e.memoizedState!==null,Ll(t,l,e),zt=a;break;default:Ll(t,l,e)}}function Fo(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ta(t)}catch(e){at(l,l.return,e)}}}function Io(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ta(t)}catch(e){at(l,l.return,e)}}function lh(t){switch(t.tag){case 31:case 13:case 19:var l=t.stateNode;return l===null&&(l=t.stateNode=new Jo),l;case 22:return t=t.stateNode,l=t._retryCache,l===null&&(l=t._retryCache=new Jo),l;default:throw Error(m(435,t.tag))}}function mu(t,l){var e=lh(t);l.forEach(function(a){if(!e.has(a)){e.add(a);var n=oh.bind(null,t,a);a.then(n,n)}})}function Kt(t,l){var e=l.deletions;if(e!==null)for(var a=0;a<e.length;a++){var n=e[a],u=t,i=l,f=i;t:for(;f!==null;){switch(f.tag){case 27:if(ve(f.type)){vt=f.stateNode,Vt=!1;break t}break;case 5:vt=f.stateNode,Vt=!1;break t;case 3:case 4:vt=f.stateNode.containerInfo,Vt=!0;break t}f=f.return}if(vt===null)throw Error(m(160));$o(u,i,n),vt=null,Vt=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(l.subtreeFlags&13886)for(l=l.child;l!==null;)Po(l,t),l=l.sibling}var xl=null;function Po(t,l){var e=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Kt(l,t),Jt(t),a&4&&(fe(3,t,t.return),en(3,t),fe(5,t,t.return));break;case 1:Kt(l,t),Jt(t),a&512&&(zt||e===null||Nl(e,e.return)),a&64&&Ql&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(e=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=e===null?a:e.concat(a))));break;case 26:var n=xl;if(Kt(l,t),Jt(t),a&512&&(zt||e===null||Nl(e,e.return)),a&4){var u=e!==null?e.memoizedState:null;if(a=t.memoizedState,e===null)if(a===null)if(t.stateNode===null){t:{a=t.type,e=t.memoizedProps,n=n.ownerDocument||n;l:switch(a){case"title":u=n.getElementsByTagName("title")[0],(!u||u[Ma]||u[Ot]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=n.createElement(a),n.head.insertBefore(u,n.querySelector("head > title"))),Ut(u,a,e),u[Ot]=t,At(u),a=u;break t;case"link":var i=Pr("link","href",n).get(a+(e.href||""));if(i){for(var f=0;f<i.length;f++)if(u=i[f],u.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&u.getAttribute("rel")===(e.rel==null?null:e.rel)&&u.getAttribute("title")===(e.title==null?null:e.title)&&u.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){i.splice(f,1);break l}}u=n.createElement(a),Ut(u,a,e),n.head.appendChild(u);break;case"meta":if(i=Pr("meta","content",n).get(a+(e.content||""))){for(f=0;f<i.length;f++)if(u=i[f],u.getAttribute("content")===(e.content==null?null:""+e.content)&&u.getAttribute("name")===(e.name==null?null:e.name)&&u.getAttribute("property")===(e.property==null?null:e.property)&&u.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&u.getAttribute("charset")===(e.charSet==null?null:e.charSet)){i.splice(f,1);break l}}u=n.createElement(a),Ut(u,a,e),n.head.appendChild(u);break;default:throw Error(m(468,a))}u[Ot]=t,At(u),a=u}t.stateNode=a}else td(n,t.type,t.stateNode);else t.stateNode=Ir(n,a,t.memoizedProps);else u!==a?(u===null?e.stateNode!==null&&(e=e.stateNode,e.parentNode.removeChild(e)):u.count--,a===null?td(n,t.type,t.stateNode):Ir(n,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gc(t,t.memoizedProps,e.memoizedProps)}break;case 27:Kt(l,t),Jt(t),a&512&&(zt||e===null||Nl(e,e.return)),e!==null&&a&4&&gc(t,t.memoizedProps,e.memoizedProps);break;case 5:if(Kt(l,t),Jt(t),a&512&&(zt||e===null||Nl(e,e.return)),t.flags&32){n=t.stateNode;try{ke(n,"")}catch(D){at(t,t.return,D)}}a&4&&t.stateNode!=null&&(n=t.memoizedProps,gc(t,n,e!==null?e.memoizedProps:n)),a&1024&&(xc=!0);break;case 6:if(Kt(l,t),Jt(t),a&4){if(t.stateNode===null)throw Error(m(162));a=t.memoizedProps,e=t.stateNode;try{e.nodeValue=a}catch(D){at(t,t.return,D)}}break;case 3:if(_u=null,n=xl,xl=Nu(l.containerInfo),Kt(l,t),xl=n,Jt(t),a&4&&e!==null&&e.memoizedState.isDehydrated)try{Ta(l.containerInfo)}catch(D){at(t,t.return,D)}xc&&(xc=!1,tr(t));break;case 4:a=xl,xl=Nu(t.stateNode.containerInfo),Kt(l,t),Jt(t),xl=a;break;case 12:Kt(l,t),Jt(t);break;case 31:Kt(l,t),Jt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mu(t,a)));break;case 13:Kt(l,t),Jt(t),t.child.flags&8192&&t.memoizedState!==null!=(e!==null&&e.memoizedState!==null)&&(vu=Ft()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mu(t,a)));break;case 22:n=t.memoizedState!==null;var s=e!==null&&e.memoizedState!==null,v=Ql,b=zt;if(Ql=v||n,zt=b||s,Kt(l,t),zt=b,Ql=v,Jt(t),a&8192)t:for(l=t.stateNode,l._visibility=n?l._visibility&-2:l._visibility|1,n&&(e===null||s||Ql||zt||we(t)),e=null,l=t;;){if(l.tag===5||l.tag===26){if(e===null){s=e=l;try{if(u=s.stateNode,n)i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none";else{f=s.stateNode;var E=s.memoizedProps.style,p=E!=null&&E.hasOwnProperty("display")?E.display:null;f.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(D){at(s,s.return,D)}}}else if(l.tag===6){if(e===null){s=l;try{s.stateNode.nodeValue=n?"":s.memoizedProps}catch(D){at(s,s.return,D)}}}else if(l.tag===18){if(e===null){s=l;try{var g=s.stateNode;n?Lr(g,!0):Lr(s.stateNode,!1)}catch(D){at(s,s.return,D)}}}else if((l.tag!==22&&l.tag!==23||l.memoizedState===null||l===t)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break t;for(;l.sibling===null;){if(l.return===null||l.return===t)break t;e===l&&(e=null),l=l.return}e===l&&(e=null),l.sibling.return=l.return,l=l.sibling}a&4&&(a=t.updateQueue,a!==null&&(e=a.retryQueue,e!==null&&(a.retryQueue=null,mu(t,e))));break;case 19:Kt(l,t),Jt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mu(t,a)));break;case 30:break;case 21:break;default:Kt(l,t),Jt(t)}}function Jt(t){var l=t.flags;if(l&2){try{for(var e,a=t.return;a!==null;){if(Vo(a)){e=a;break}a=a.return}if(e==null)throw Error(m(160));switch(e.tag){case 27:var n=e.stateNode,u=yc(t);du(t,u,n);break;case 5:var i=e.stateNode;e.flags&32&&(ke(i,""),e.flags&=-33);var f=yc(t);du(t,f,i);break;case 3:case 4:var s=e.stateNode.containerInfo,v=yc(t);bc(t,v,s);break;default:throw Error(m(161))}}catch(b){at(t,t.return,b)}t.flags&=-3}l&4096&&(t.flags&=-4097)}function tr(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var l=t;tr(l),l.tag===5&&l.flags&1024&&l.stateNode.reset(),t=t.sibling}}function Zl(t,l){if(l.subtreeFlags&8772)for(l=l.child;l!==null;)ko(t,l.alternate,l),l=l.sibling}function we(t){for(t=t.child;t!==null;){var l=t;switch(l.tag){case 0:case 11:case 14:case 15:fe(4,l,l.return),we(l);break;case 1:Nl(l,l.return);var e=l.stateNode;typeof e.componentWillUnmount=="function"&&Lo(l,l.return,e),we(l);break;case 27:mn(l.stateNode);case 26:case 5:Nl(l,l.return),we(l);break;case 22:l.memoizedState===null&&we(l);break;case 30:we(l);break;default:we(l)}t=t.sibling}}function Vl(t,l,e){for(e=e&&(l.subtreeFlags&8772)!==0,l=l.child;l!==null;){var a=l.alternate,n=t,u=l,i=u.flags;switch(u.tag){case 0:case 11:case 15:Vl(n,u,e),en(4,u);break;case 1:if(Vl(n,u,e),a=u,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(v){at(a,a.return,v)}if(a=u,n=a.updateQueue,n!==null){var f=a.stateNode;try{var s=n.shared.hiddenCallbacks;if(s!==null)for(n.shared.hiddenCallbacks=null,n=0;n<s.length;n++)Ms(s[n],f)}catch(v){at(a,a.return,v)}}e&&i&64&&Qo(u),an(u,u.return);break;case 27:Ko(u);case 26:case 5:Vl(n,u,e),e&&a===null&&i&4&&Zo(u),an(u,u.return);break;case 12:Vl(n,u,e);break;case 31:Vl(n,u,e),e&&i&4&&Fo(n,u);break;case 13:Vl(n,u,e),e&&i&4&&Io(n,u);break;case 22:u.memoizedState===null&&Vl(n,u,e),an(u,u.return);break;case 30:break;default:Vl(n,u,e)}l=l.sibling}}function Sc(t,l){var e=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),t=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(t=l.memoizedState.cachePool.pool),t!==e&&(t!=null&&t.refCount++,e!=null&&La(e))}function Ec(t,l){t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&La(t))}function Sl(t,l,e,a){if(l.subtreeFlags&10256)for(l=l.child;l!==null;)lr(t,l,e,a),l=l.sibling}function lr(t,l,e,a){var n=l.flags;switch(l.tag){case 0:case 11:case 15:Sl(t,l,e,a),n&2048&&en(9,l);break;case 1:Sl(t,l,e,a);break;case 3:Sl(t,l,e,a),n&2048&&(t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&La(t)));break;case 12:if(n&2048){Sl(t,l,e,a),t=l.stateNode;try{var u=l.memoizedProps,i=u.id,f=u.onPostCommit;typeof f=="function"&&f(i,l.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(s){at(l,l.return,s)}}else Sl(t,l,e,a);break;case 31:Sl(t,l,e,a);break;case 13:Sl(t,l,e,a);break;case 23:break;case 22:u=l.stateNode,i=l.alternate,l.memoizedState!==null?u._visibility&2?Sl(t,l,e,a):nn(t,l):u._visibility&2?Sl(t,l,e,a):(u._visibility|=2,ha(t,l,e,a,(l.subtreeFlags&10256)!==0||!1)),n&2048&&Sc(i,l);break;case 24:Sl(t,l,e,a),n&2048&&Ec(l.alternate,l);break;default:Sl(t,l,e,a)}}function ha(t,l,e,a,n){for(n=n&&((l.subtreeFlags&10256)!==0||!1),l=l.child;l!==null;){var u=t,i=l,f=e,s=a,v=i.flags;switch(i.tag){case 0:case 11:case 15:ha(u,i,f,s,n),en(8,i);break;case 23:break;case 22:var b=i.stateNode;i.memoizedState!==null?b._visibility&2?ha(u,i,f,s,n):nn(u,i):(b._visibility|=2,ha(u,i,f,s,n)),n&&v&2048&&Sc(i.alternate,i);break;case 24:ha(u,i,f,s,n),n&&v&2048&&Ec(i.alternate,i);break;default:ha(u,i,f,s,n)}l=l.sibling}}function nn(t,l){if(l.subtreeFlags&10256)for(l=l.child;l!==null;){var e=t,a=l,n=a.flags;switch(a.tag){case 22:nn(e,a),n&2048&&Sc(a.alternate,a);break;case 24:nn(e,a),n&2048&&Ec(a.alternate,a);break;default:nn(e,a)}l=l.sibling}}var un=8192;function va(t,l,e){if(t.subtreeFlags&un)for(t=t.child;t!==null;)er(t,l,e),t=t.sibling}function er(t,l,e){switch(t.tag){case 26:va(t,l,e),t.flags&un&&t.memoizedState!==null&&Xh(e,xl,t.memoizedState,t.memoizedProps);break;case 5:va(t,l,e);break;case 3:case 4:var a=xl;xl=Nu(t.stateNode.containerInfo),va(t,l,e),xl=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=un,un=16777216,va(t,l,e),un=a):va(t,l,e));break;default:va(t,l,e)}}function ar(t){var l=t.alternate;if(l!==null&&(t=l.child,t!==null)){l.child=null;do l=t.sibling,t.sibling=null,t=l;while(t!==null)}}function cn(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];Nt=a,ur(a,t)}ar(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nr(t),t=t.sibling}function nr(t){switch(t.tag){case 0:case 11:case 15:cn(t),t.flags&2048&&fe(9,t,t.return);break;case 3:cn(t);break;case 12:cn(t);break;case 22:var l=t.stateNode;t.memoizedState!==null&&l._visibility&2&&(t.return===null||t.return.tag!==13)?(l._visibility&=-3,hu(t)):cn(t);break;default:cn(t)}}function hu(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var e=0;e<l.length;e++){var a=l[e];Nt=a,ur(a,t)}ar(t)}for(t=t.child;t!==null;){switch(l=t,l.tag){case 0:case 11:case 15:fe(8,l,l.return),hu(l);break;case 22:e=l.stateNode,e._visibility&2&&(e._visibility&=-3,hu(l));break;default:hu(l)}t=t.sibling}}function ur(t,l){for(;Nt!==null;){var e=Nt;switch(e.tag){case 0:case 11:case 15:fe(8,e,l);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:La(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,Nt=a;else t:for(e=t;Nt!==null;){a=Nt;var n=a.sibling,u=a.return;if(Wo(a),a===e){Nt=null;break t}if(n!==null){n.return=u,Nt=n;break t}Nt=u}}}var eh={getCacheForType:function(t){var l=Mt(St),e=l.data.get(t);return e===void 0&&(e=t(),l.data.set(t,e)),e},cacheSignal:function(){return Mt(St).controller.signal}},ah=typeof WeakMap=="function"?WeakMap:Map,P=0,ot=null,V=null,J=0,et=0,nl=null,se=!1,pa=!1,jc=!1,Kl=0,gt=0,oe=0,Ge=0,zc=0,ul=0,ga=0,fn=null,kt=null,Tc=!1,vu=0,ir=0,pu=1/0,gu=null,re=null,Tt=0,de=null,ya=null,Jl=0,Ac=0,Nc=null,cr=null,sn=0,Oc=null;function il(){return(P&2)!==0&&J!==0?J&-J:x.T!==null?Cc():Ef()}function fr(){if(ul===0)if((J&536870912)===0||$){var t=Tn;Tn<<=1,(Tn&3932160)===0&&(Tn=262144),ul=t}else ul=536870912;return t=el.current,t!==null&&(t.flags|=32),ul}function Wt(t,l,e){(t===ot&&(et===2||et===9)||t.cancelPendingCommit!==null)&&(ba(t,0),me(t,J,ul,!1)),_a(t,e),((P&2)===0||t!==ot)&&(t===ot&&((P&2)===0&&(Ge|=e),gt===4&&me(t,J,ul,!1)),Ol(t))}function sr(t,l,e){if((P&6)!==0)throw Error(m(327));var a=!e&&(l&127)===0&&(l&t.expiredLanes)===0||Oa(t,l),n=a?ih(t,l):Mc(t,l,!0),u=a;do{if(n===0){pa&&!a&&me(t,l,0,!1);break}else{if(e=t.current.alternate,u&&!nh(e)){n=Mc(t,l,!1),u=!1;continue}if(n===2){if(u=l,t.errorRecoveryDisabledLanes&u)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){l=i;t:{var f=t;n=fn;var s=f.current.memoizedState.isDehydrated;if(s&&(ba(f,i).flags|=256),i=Mc(f,i,!1),i!==2){if(jc&&!s){f.errorRecoveryDisabledLanes|=u,Ge|=u,n=4;break t}u=kt,kt=n,u!==null&&(kt===null?kt=u:kt.push.apply(kt,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){ba(t,0),me(t,l,0,!0);break}t:{switch(a=t,u=n,u){case 0:case 1:throw Error(m(345));case 4:if((l&4194048)!==l)break;case 6:me(a,l,ul,!se);break t;case 2:kt=null;break;case 3:case 5:break;default:throw Error(m(329))}if((l&62914560)===l&&(n=vu+300-Ft(),10<n)){if(me(a,l,ul,!se),Nn(a,0,!0)!==0)break t;Jl=l,a.timeoutHandle=Gr(or.bind(null,a,e,kt,gu,Tc,l,ul,Ge,ga,se,u,"Throttled",-0,0),n);break t}or(a,e,kt,gu,Tc,l,ul,Ge,ga,se,u,null,-0,0)}}break}while(!0);Ol(t)}function or(t,l,e,a,n,u,i,f,s,v,b,E,p,g){if(t.timeoutHandle=-1,E=l.subtreeFlags,E&8192||(E&16785408)===16785408){E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ul},er(l,u,E);var D=(u&62914560)===u?vu-Ft():(u&4194048)===u?ir-Ft():0;if(D=Qh(E,D),D!==null){Jl=u,t.cancelPendingCommit=D(yr.bind(null,t,l,u,e,a,n,i,f,s,b,E,null,p,g)),me(t,u,i,!v);return}}yr(t,l,u,e,a,n,i,f,s)}function nh(t){for(var l=t;;){var e=l.tag;if((e===0||e===11||e===15)&&l.flags&16384&&(e=l.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var n=e[a],u=n.getSnapshot;n=n.value;try{if(!tl(u(),n))return!1}catch{return!1}}if(e=l.child,l.subtreeFlags&16384&&e!==null)e.return=l,l=e;else{if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function me(t,l,e,a){l&=~zc,l&=~Ge,t.suspendedLanes|=l,t.pingedLanes&=~l,a&&(t.warmLanes|=l),a=t.expirationTimes;for(var n=l;0<n;){var u=31-Pt(n),i=1<<u;a[u]=-1,n&=~i}e!==0&&bf(t,e,l)}function yu(){return(P&6)===0?(on(0),!1):!0}function _c(){if(V!==null){if(et===0)var t=V.return;else t=V,ql=De=null,Vi(t),sa=null,Va=0,t=V;for(;t!==null;)Xo(t.alternate,t),t=t.return;V=null}}function ba(t,l){var e=t.timeoutHandle;e!==-1&&(t.timeoutHandle=-1,zh(e)),e=t.cancelPendingCommit,e!==null&&(t.cancelPendingCommit=null,e()),Jl=0,_c(),ot=t,V=e=Cl(t.current,null),J=l,et=0,nl=null,se=!1,pa=Oa(t,l),jc=!1,ga=ul=zc=Ge=oe=gt=0,kt=fn=null,Tc=!1,(l&8)!==0&&(l|=l&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=l;0<a;){var n=31-Pt(a),u=1<<n;l|=t[n],a&=~u}return Kl=l,wn(),e}function rr(t,l){Q=null,x.H=Pa,l===fa||l===Jn?(l=As(),et=3):l===Ri?(l=As(),et=4):et=l===cc?8:l!==null&&typeof l=="object"&&typeof l.then=="function"?6:1,nl=l,V===null&&(gt=1,cu(t,rl(l,t.current)))}function dr(){var t=el.current;return t===null?!0:(J&4194048)===J?vl===null:(J&62914560)===J||(J&536870912)!==0?t===vl:!1}function mr(){var t=x.H;return x.H=Pa,t===null?Pa:t}function hr(){var t=x.A;return x.A=eh,t}function bu(){gt=4,se||(J&4194048)!==J&&el.current!==null||(pa=!0),(oe&134217727)===0&&(Ge&134217727)===0||ot===null||me(ot,J,ul,!1)}function Mc(t,l,e){var a=P;P|=2;var n=mr(),u=hr();(ot!==t||J!==l)&&(gu=null,ba(t,l)),l=!1;var i=gt;t:do try{if(et!==0&&V!==null){var f=V,s=nl;switch(et){case 8:_c(),i=6;break t;case 3:case 2:case 9:case 6:el.current===null&&(l=!0);var v=et;if(et=0,nl=null,xa(t,f,s,v),e&&pa){i=0;break t}break;default:v=et,et=0,nl=null,xa(t,f,s,v)}}uh(),i=gt;break}catch(b){rr(t,b)}while(!0);return l&&t.shellSuspendCounter++,ql=De=null,P=a,x.H=n,x.A=u,V===null&&(ot=null,J=0,wn()),i}function uh(){for(;V!==null;)vr(V)}function ih(t,l){var e=P;P|=2;var a=mr(),n=hr();ot!==t||J!==l?(gu=null,pu=Ft()+500,ba(t,l)):pa=Oa(t,l);t:do try{if(et!==0&&V!==null){l=V;var u=nl;l:switch(et){case 1:et=0,nl=null,xa(t,l,u,1);break;case 2:case 9:if(zs(u)){et=0,nl=null,pr(l);break}l=function(){et!==2&&et!==9||ot!==t||(et=7),Ol(t)},u.then(l,l);break t;case 3:et=7;break t;case 4:et=5;break t;case 7:zs(u)?(et=0,nl=null,pr(l)):(et=0,nl=null,xa(t,l,u,7));break;case 5:var i=null;switch(V.tag){case 26:i=V.memoizedState;case 5:case 27:var f=V;if(i?ld(i):f.stateNode.complete){et=0,nl=null;var s=f.sibling;if(s!==null)V=s;else{var v=f.return;v!==null?(V=v,xu(v)):V=null}break l}}et=0,nl=null,xa(t,l,u,5);break;case 6:et=0,nl=null,xa(t,l,u,6);break;case 8:_c(),gt=6;break t;default:throw Error(m(462))}}ch();break}catch(b){rr(t,b)}while(!0);return ql=De=null,x.H=a,x.A=n,P=e,V!==null?0:(ot=null,J=0,wn(),gt)}function ch(){for(;V!==null&&!Md();)vr(V)}function vr(t){var l=wo(t.alternate,t,Kl);t.memoizedProps=t.pendingProps,l===null?xu(t):V=l}function pr(t){var l=t,e=l.alternate;switch(l.tag){case 15:case 0:l=Ro(e,l,l.pendingProps,l.type,void 0,J);break;case 11:l=Ro(e,l,l.pendingProps,l.type.render,l.ref,J);break;case 5:Vi(l);default:Xo(e,l),l=V=ms(l,Kl),l=wo(e,l,Kl)}t.memoizedProps=t.pendingProps,l===null?xu(t):V=l}function xa(t,l,e,a){ql=De=null,Vi(l),sa=null,Va=0;var n=l.return;try{if(Wm(t,n,l,e,J)){gt=1,cu(t,rl(e,t.current)),V=null;return}}catch(u){if(n!==null)throw V=n,u;gt=1,cu(t,rl(e,t.current)),V=null;return}l.flags&32768?($||a===1?t=!0:pa||(J&536870912)!==0?t=!1:(se=t=!0,(a===2||a===9||a===3||a===6)&&(a=el.current,a!==null&&a.tag===13&&(a.flags|=16384))),gr(l,t)):xu(l)}function xu(t){var l=t;do{if((l.flags&32768)!==0){gr(l,se);return}t=l.return;var e=Im(l.alternate,l,Kl);if(e!==null){V=e;return}if(l=l.sibling,l!==null){V=l;return}V=l=t}while(l!==null);gt===0&&(gt=5)}function gr(t,l){do{var e=Pm(t.alternate,t);if(e!==null){e.flags&=32767,V=e;return}if(e=t.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!l&&(t=t.sibling,t!==null)){V=t;return}V=t=e}while(t!==null);gt=6,V=null}function yr(t,l,e,a,n,u,i,f,s){t.cancelPendingCommit=null;do Su();while(Tt!==0);if((P&6)!==0)throw Error(m(327));if(l!==null){if(l===t.current)throw Error(m(177));if(u=l.lanes|l.childLanes,u|=yi,Gd(t,e,u,i,f,s),t===ot&&(V=ot=null,J=0),ya=l,de=t,Jl=e,Ac=u,Nc=n,cr=a,(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,rh(jn,function(){return jr(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(l.flags&13878)!==0,(l.subtreeFlags&13878)!==0||a){a=x.T,x.T=null,n=A.p,A.p=2,i=P,P|=4;try{th(t,l,e)}finally{P=i,A.p=n,x.T=a}}Tt=1,br(),xr(),Sr()}}function br(){if(Tt===1){Tt=0;var t=de,l=ya,e=(l.flags&13878)!==0;if((l.subtreeFlags&13878)!==0||e){e=x.T,x.T=null;var a=A.p;A.p=2;var n=P;P|=4;try{Po(l,t);var u=Qc,i=ns(t.containerInfo),f=u.focusedElem,s=u.selectionRange;if(i!==f&&f&&f.ownerDocument&&as(f.ownerDocument.documentElement,f)){if(s!==null&&mi(f)){var v=s.start,b=s.end;if(b===void 0&&(b=v),"selectionStart"in f)f.selectionStart=v,f.selectionEnd=Math.min(b,f.value.length);else{var E=f.ownerDocument||document,p=E&&E.defaultView||window;if(p.getSelection){var g=p.getSelection(),D=f.textContent.length,Y=Math.min(s.start,D),ct=s.end===void 0?Y:Math.min(s.end,D);!g.extend&&Y>ct&&(i=ct,ct=Y,Y=i);var d=es(f,Y),o=es(f,ct);if(d&&o&&(g.rangeCount!==1||g.anchorNode!==d.node||g.anchorOffset!==d.offset||g.focusNode!==o.node||g.focusOffset!==o.offset)){var h=E.createRange();h.setStart(d.node,d.offset),g.removeAllRanges(),Y>ct?(g.addRange(h),g.extend(o.node,o.offset)):(h.setEnd(o.node,o.offset),g.addRange(h))}}}}for(E=[],g=f;g=g.parentNode;)g.nodeType===1&&E.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<E.length;f++){var S=E[f];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}Ru=!!Xc,Qc=Xc=null}finally{P=n,A.p=a,x.T=e}}t.current=l,Tt=2}}function xr(){if(Tt===2){Tt=0;var t=de,l=ya,e=(l.flags&8772)!==0;if((l.subtreeFlags&8772)!==0||e){e=x.T,x.T=null;var a=A.p;A.p=2;var n=P;P|=4;try{ko(t,l.alternate,l)}finally{P=n,A.p=a,x.T=e}}Tt=3}}function Sr(){if(Tt===4||Tt===3){Tt=0,Dd();var t=de,l=ya,e=Jl,a=cr;(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?Tt=5:(Tt=0,ya=de=null,Er(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(re=null),ku(e),l=l.stateNode,It&&typeof It.onCommitFiberRoot=="function")try{It.onCommitFiberRoot(Na,l,void 0,(l.current.flags&128)===128)}catch{}if(a!==null){l=x.T,n=A.p,A.p=2,x.T=null;try{for(var u=t.onRecoverableError,i=0;i<a.length;i++){var f=a[i];u(f.value,{componentStack:f.stack})}}finally{x.T=l,A.p=n}}(Jl&3)!==0&&Su(),Ol(t),n=t.pendingLanes,(e&261930)!==0&&(n&42)!==0?t===Oc?sn++:(sn=0,Oc=t):sn=0,on(0)}}function Er(t,l){(t.pooledCacheLanes&=l)===0&&(l=t.pooledCache,l!=null&&(t.pooledCache=null,La(l)))}function Su(){return br(),xr(),Sr(),jr()}function jr(){if(Tt!==5)return!1;var t=de,l=Ac;Ac=0;var e=ku(Jl),a=x.T,n=A.p;try{A.p=32>e?32:e,x.T=null,e=Nc,Nc=null;var u=de,i=Jl;if(Tt=0,ya=de=null,Jl=0,(P&6)!==0)throw Error(m(331));var f=P;if(P|=4,nr(u.current),lr(u,u.current,i,e),P=f,on(0,!1),It&&typeof It.onPostCommitFiberRoot=="function")try{It.onPostCommitFiberRoot(Na,u)}catch{}return!0}finally{A.p=n,x.T=a,Er(t,l)}}function zr(t,l,e){l=rl(e,l),l=ic(t.stateNode,l,2),t=ue(t,l,2),t!==null&&(_a(t,2),Ol(t))}function at(t,l,e){if(t.tag===3)zr(t,t,e);else for(;l!==null;){if(l.tag===3){zr(l,t,e);break}else if(l.tag===1){var a=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(re===null||!re.has(a))){t=rl(e,t),e=To(2),a=ue(l,e,2),a!==null&&(Ao(e,a,l,t),_a(a,2),Ol(a));break}}l=l.return}}function Dc(t,l,e){var a=t.pingCache;if(a===null){a=t.pingCache=new ah;var n=new Set;a.set(l,n)}else n=a.get(l),n===void 0&&(n=new Set,a.set(l,n));n.has(e)||(jc=!0,n.add(e),t=fh.bind(null,t,l,e),l.then(t,t))}function fh(t,l,e){var a=t.pingCache;a!==null&&a.delete(l),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,ot===t&&(J&e)===e&&(gt===4||gt===3&&(J&62914560)===J&&300>Ft()-vu?(P&2)===0&&ba(t,0):zc|=e,ga===J&&(ga=0)),Ol(t)}function Tr(t,l){l===0&&(l=yf()),t=Oe(t,l),t!==null&&(_a(t,l),Ol(t))}function sh(t){var l=t.memoizedState,e=0;l!==null&&(e=l.retryLane),Tr(t,e)}function oh(t,l){var e=0;switch(t.tag){case 31:case 13:var a=t.stateNode,n=t.memoizedState;n!==null&&(e=n.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(m(314))}a!==null&&a.delete(l),Tr(t,e)}function rh(t,l){return Zu(t,l)}var Eu=null,Sa=null,Uc=!1,ju=!1,Rc=!1,he=0;function Ol(t){t!==Sa&&t.next===null&&(Sa===null?Eu=Sa=t:Sa=Sa.next=t),ju=!0,Uc||(Uc=!0,mh())}function on(t,l){if(!Rc&&ju){Rc=!0;do for(var e=!1,a=Eu;a!==null;){if(t!==0){var n=a.pendingLanes;if(n===0)var u=0;else{var i=a.suspendedLanes,f=a.pingedLanes;u=(1<<31-Pt(42|t)+1)-1,u&=n&~(i&~f),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(e=!0,_r(a,u))}else u=J,u=Nn(a,a===ot?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(u&3)===0||Oa(a,u)||(e=!0,_r(a,u));a=a.next}while(e);Rc=!1}}function dh(){Ar()}function Ar(){ju=Uc=!1;var t=0;he!==0&&jh()&&(t=he);for(var l=Ft(),e=null,a=Eu;a!==null;){var n=a.next,u=Nr(a,l);u===0?(a.next=null,e===null?Eu=n:e.next=n,n===null&&(Sa=e)):(e=a,(t!==0||(u&3)!==0)&&(ju=!0)),a=n}Tt!==0&&Tt!==5||on(t),he!==0&&(he=0)}function Nr(t,l){for(var e=t.suspendedLanes,a=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var i=31-Pt(u),f=1<<i,s=n[i];s===-1?((f&e)===0||(f&a)!==0)&&(n[i]=wd(f,l)):s<=l&&(t.expiredLanes|=f),u&=~f}if(l=ot,e=J,e=Nn(t,t===l?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,e===0||t===l&&(et===2||et===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Vu(a),t.callbackNode=null,t.callbackPriority=0;if((e&3)===0||Oa(t,e)){if(l=e&-e,l===t.callbackPriority)return l;switch(a!==null&&Vu(a),ku(e)){case 2:case 8:e=pf;break;case 32:e=jn;break;case 268435456:e=gf;break;default:e=jn}return a=Or.bind(null,t),e=Zu(e,a),t.callbackPriority=l,t.callbackNode=e,l}return a!==null&&a!==null&&Vu(a),t.callbackPriority=2,t.callbackNode=null,2}function Or(t,l){if(Tt!==0&&Tt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(Su()&&t.callbackNode!==e)return null;var a=J;return a=Nn(t,t===ot?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(sr(t,a,l),Nr(t,Ft()),t.callbackNode!=null&&t.callbackNode===e?Or.bind(null,t):null)}function _r(t,l){if(Su())return null;sr(t,l,!0)}function mh(){Th(function(){(P&6)!==0?Zu(vf,dh):Ar()})}function Cc(){if(he===0){var t=ia;t===0&&(t=zn,zn<<=1,(zn&261888)===0&&(zn=256)),he=t}return he}function Mr(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dn(""+t)}function Dr(t,l){var e=l.ownerDocument.createElement("input");return e.name=l.name,e.value=l.value,t.id&&e.setAttribute("form",t.id),l.parentNode.insertBefore(e,l),t=new FormData(t),e.parentNode.removeChild(e),t}function hh(t,l,e,a,n){if(l==="submit"&&e&&e.stateNode===n){var u=Mr((n[Lt]||null).action),i=a.submitter;i&&(l=(l=i[Lt]||null)?Mr(l.formAction):i.getAttribute("formAction"),l!==null&&(u=l,i=null));var f=new Hn("action","action",null,a,n);t.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(he!==0){var s=i?Dr(n,i):new FormData(n);tc(e,{pending:!0,data:s,method:n.method,action:u},null,s)}}else typeof u=="function"&&(f.preventDefault(),s=i?Dr(n,i):new FormData(n),tc(e,{pending:!0,data:s,method:n.method,action:u},u,s))},currentTarget:n}]})}}for(var Hc=0;Hc<gi.length;Hc++){var qc=gi[Hc],vh=qc.toLowerCase(),ph=qc[0].toUpperCase()+qc.slice(1);bl(vh,"on"+ph)}bl(cs,"onAnimationEnd"),bl(fs,"onAnimationIteration"),bl(ss,"onAnimationStart"),bl("dblclick","onDoubleClick"),bl("focusin","onFocus"),bl("focusout","onBlur"),bl(Um,"onTransitionRun"),bl(Rm,"onTransitionStart"),bl(Cm,"onTransitionCancel"),bl(os,"onTransitionEnd"),Ke("onMouseEnter",["mouseout","mouseover"]),Ke("onMouseLeave",["mouseout","mouseover"]),Ke("onPointerEnter",["pointerout","pointerover"]),Ke("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rn));function Ur(t,l){l=(l&4)!==0;for(var e=0;e<t.length;e++){var a=t[e],n=a.event;a=a.listeners;t:{var u=void 0;if(l)for(var i=a.length-1;0<=i;i--){var f=a[i],s=f.instance,v=f.currentTarget;if(f=f.listener,s!==u&&n.isPropagationStopped())break t;u=f,n.currentTarget=v;try{u(n)}catch(b){Bn(b)}n.currentTarget=null,u=s}else for(i=0;i<a.length;i++){if(f=a[i],s=f.instance,v=f.currentTarget,f=f.listener,s!==u&&n.isPropagationStopped())break t;u=f,n.currentTarget=v;try{u(n)}catch(b){Bn(b)}n.currentTarget=null,u=s}}}}function K(t,l){var e=l[Wu];e===void 0&&(e=l[Wu]=new Set);var a=t+"__bubble";e.has(a)||(Rr(l,t,2,!1),e.add(a))}function Yc(t,l,e){var a=0;l&&(a|=4),Rr(e,t,a,l)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Bc(t){if(!t[zu]){t[zu]=!0,Tf.forEach(function(e){e!=="selectionchange"&&(gh.has(e)||Yc(e,!1,t),Yc(e,!0,t))});var l=t.nodeType===9?t:t.ownerDocument;l===null||l[zu]||(l[zu]=!0,Yc("selectionchange",!1,l))}}function Rr(t,l,e,a){switch(fd(l)){case 2:var n=Vh;break;case 8:n=Kh;break;default:n=Pc}e=n.bind(null,l,e,t),n=void 0,!ni||l!=="touchstart"&&l!=="touchmove"&&l!=="wheel"||(n=!0),a?n!==void 0?t.addEventListener(l,e,{capture:!0,passive:n}):t.addEventListener(l,e,!0):n!==void 0?t.addEventListener(l,e,{passive:n}):t.addEventListener(l,e,!1)}function wc(t,l,e,a,n){var u=a;if((l&1)===0&&(l&2)===0&&a!==null)t:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var f=a.stateNode.containerInfo;if(f===n)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;f!==null;){if(i=Le(f),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=u=i;continue t}f=f.parentNode}}a=a.return}Yf(function(){var v=u,b=ei(e),E=[];t:{var p=rs.get(t);if(p!==void 0){var g=Hn,D=t;switch(t){case"keypress":if(Rn(e)===0)break t;case"keydown":case"keyup":g=om;break;case"focusin":D="focus",g=fi;break;case"focusout":D="blur",g=fi;break;case"beforeblur":case"afterblur":g=fi;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Gf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Id;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=mm;break;case cs:case fs:case ss:g=lm;break;case os:g=vm;break;case"scroll":case"scrollend":g=$d;break;case"wheel":g=gm;break;case"copy":case"cut":case"paste":g=am;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Qf;break;case"toggle":case"beforetoggle":g=bm}var Y=(l&4)!==0,ct=!Y&&(t==="scroll"||t==="scrollend"),d=Y?p!==null?p+"Capture":null:p;Y=[];for(var o=v,h;o!==null;){var S=o;if(h=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||h===null||d===null||(S=Ua(o,d),S!=null&&Y.push(dn(o,S,h))),ct)break;o=o.return}0<Y.length&&(p=new g(p,D,null,e,b),E.push({event:p,listeners:Y}))}}if((l&7)===0){t:{if(p=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",p&&e!==li&&(D=e.relatedTarget||e.fromElement)&&(Le(D)||D[Qe]))break t;if((g||p)&&(p=b.window===b?b:(p=b.ownerDocument)?p.defaultView||p.parentWindow:window,g?(D=e.relatedTarget||e.toElement,g=v,D=D?Le(D):null,D!==null&&(ct=H(D),Y=D.tag,D!==ct||Y!==5&&Y!==27&&Y!==6)&&(D=null)):(g=null,D=v),g!==D)){if(Y=Gf,S="onMouseLeave",d="onMouseEnter",o="mouse",(t==="pointerout"||t==="pointerover")&&(Y=Qf,S="onPointerLeave",d="onPointerEnter",o="pointer"),ct=g==null?p:Da(g),h=D==null?p:Da(D),p=new Y(S,o+"leave",g,e,b),p.target=ct,p.relatedTarget=h,S=null,Le(b)===v&&(Y=new Y(d,o+"enter",D,e,b),Y.target=h,Y.relatedTarget=ct,S=Y),ct=S,g&&D)l:{for(Y=yh,d=g,o=D,h=0,S=d;S;S=Y(S))h++;S=0;for(var q=o;q;q=Y(q))S++;for(;0<h-S;)d=Y(d),h--;for(;0<S-h;)o=Y(o),S--;for(;h--;){if(d===o||o!==null&&d===o.alternate){Y=d;break l}d=Y(d),o=Y(o)}Y=null}else Y=null;g!==null&&Cr(E,p,g,Y,!1),D!==null&&ct!==null&&Cr(E,ct,D,Y,!0)}}t:{if(p=v?Da(v):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var F=$f;else if(kf(p))if(Ff)F=_m;else{F=Nm;var R=Am}else g=p.nodeName,!g||g.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?v&&ti(v.elementType)&&(F=$f):F=Om;if(F&&(F=F(t,v))){Wf(E,F,e,b);break t}R&&R(t,p,v),t==="focusout"&&v&&p.type==="number"&&v.memoizedProps.value!=null&&Pu(p,"number",p.value)}switch(R=v?Da(v):window,t){case"focusin":(kf(R)||R.contentEditable==="true")&&(Ie=R,hi=v,Ga=null);break;case"focusout":Ga=hi=Ie=null;break;case"mousedown":vi=!0;break;case"contextmenu":case"mouseup":case"dragend":vi=!1,us(E,e,b);break;case"selectionchange":if(Dm)break;case"keydown":case"keyup":us(E,e,b)}var L;if(oi)t:{switch(t){case"compositionstart":var k="onCompositionStart";break t;case"compositionend":k="onCompositionEnd";break t;case"compositionupdate":k="onCompositionUpdate";break t}k=void 0}else Fe?Kf(t,e)&&(k="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(k="onCompositionStart");k&&(Lf&&e.locale!=="ko"&&(Fe||k!=="onCompositionStart"?k==="onCompositionEnd"&&Fe&&(L=Bf()):(Il=b,ui="value"in Il?Il.value:Il.textContent,Fe=!0)),R=Tu(v,k),0<R.length&&(k=new Xf(k,t,null,e,b),E.push({event:k,listeners:R}),L?k.data=L:(L=Jf(e),L!==null&&(k.data=L)))),(L=Sm?Em(t,e):jm(t,e))&&(k=Tu(v,"onBeforeInput"),0<k.length&&(R=new Xf("onBeforeInput","beforeinput",null,e,b),E.push({event:R,listeners:k}),R.data=L)),hh(E,t,v,e,b)}Ur(E,l)})}function dn(t,l,e){return{instance:t,listener:l,currentTarget:e}}function Tu(t,l){for(var e=l+"Capture",a=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Ua(t,e),n!=null&&a.unshift(dn(t,n,u)),n=Ua(t,l),n!=null&&a.push(dn(t,n,u))),t.tag===3)return a;t=t.return}return[]}function yh(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Cr(t,l,e,a,n){for(var u=l._reactName,i=[];e!==null&&e!==a;){var f=e,s=f.alternate,v=f.stateNode;if(f=f.tag,s!==null&&s===a)break;f!==5&&f!==26&&f!==27||v===null||(s=v,n?(v=Ua(e,u),v!=null&&i.unshift(dn(e,v,s))):n||(v=Ua(e,u),v!=null&&i.push(dn(e,v,s)))),e=e.return}i.length!==0&&t.push({event:l,listeners:i})}var bh=/\r\n?/g,xh=/\u0000|\uFFFD/g;function Hr(t){return(typeof t=="string"?t:""+t).replace(bh,`
`).replace(xh,"")}function qr(t,l){return l=Hr(l),Hr(t)===l}function it(t,l,e,a,n,u){switch(e){case"children":typeof a=="string"?l==="body"||l==="textarea"&&a===""||ke(t,a):(typeof a=="number"||typeof a=="bigint")&&l!=="body"&&ke(t,""+a);break;case"className":_n(t,"class",a);break;case"tabIndex":_n(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":_n(t,e,a);break;case"style":Hf(t,a,u);break;case"data":if(l!=="object"){_n(t,"data",a);break}case"src":case"href":if(a===""&&(l!=="a"||e!=="href")){t.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Dn(""+a),t.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(e==="formAction"?(l!=="input"&&it(t,l,"name",n.name,n,null),it(t,l,"formEncType",n.formEncType,n,null),it(t,l,"formMethod",n.formMethod,n,null),it(t,l,"formTarget",n.formTarget,n,null)):(it(t,l,"encType",n.encType,n,null),it(t,l,"method",n.method,n,null),it(t,l,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=Dn(""+a),t.setAttribute(e,a);break;case"onClick":a!=null&&(t.onclick=Ul);break;case"onScroll":a!=null&&K("scroll",t);break;case"onScrollEnd":a!=null&&K("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(m(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(m(60));t.innerHTML=e}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}e=Dn(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""+a):t.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":case"download":a===!0?t.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(e,a):t.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(e):t.setAttribute(e,a);break;case"popover":K("beforetoggle",t),K("toggle",t),On(t,"popover",a);break;case"xlinkActuate":Dl(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Dl(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Dl(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Dl(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Dl(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Dl(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Dl(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Dl(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Dl(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":On(t,"is",a);break;case"innerText":case"textContent":break;default:(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e=kd.get(e)||e,On(t,e,a))}}function Gc(t,l,e,a,n,u){switch(e){case"style":Hf(t,a,u);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(m(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(m(60));t.innerHTML=e}}break;case"children":typeof a=="string"?ke(t,a):(typeof a=="number"||typeof a=="bigint")&&ke(t,""+a);break;case"onScroll":a!=null&&K("scroll",t);break;case"onScrollEnd":a!=null&&K("scrollend",t);break;case"onClick":a!=null&&(t.onclick=Ul);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Af.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(n=e.endsWith("Capture"),l=e.slice(2,n?e.length-7:void 0),u=t[Lt]||null,u=u!=null?u[e]:null,typeof u=="function"&&t.removeEventListener(l,u,n),typeof a=="function")){typeof u!="function"&&u!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(l,a,n);break t}e in t?t[e]=a:a===!0?t.setAttribute(e,""):On(t,e,a)}}}function Ut(t,l,e){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":K("error",t),K("load",t);var a=!1,n=!1,u;for(u in e)if(e.hasOwnProperty(u)){var i=e[u];if(i!=null)switch(u){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(m(137,l));default:it(t,l,u,i,e,null)}}n&&it(t,l,"srcSet",e.srcSet,e,null),a&&it(t,l,"src",e.src,e,null);return;case"input":K("invalid",t);var f=u=i=n=null,s=null,v=null;for(a in e)if(e.hasOwnProperty(a)){var b=e[a];if(b!=null)switch(a){case"name":n=b;break;case"type":i=b;break;case"checked":s=b;break;case"defaultChecked":v=b;break;case"value":u=b;break;case"defaultValue":f=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(m(137,l));break;default:it(t,l,a,b,e,null)}}Df(t,u,f,s,v,i,n,!1);return;case"select":K("invalid",t),a=i=u=null;for(n in e)if(e.hasOwnProperty(n)&&(f=e[n],f!=null))switch(n){case"value":u=f;break;case"defaultValue":i=f;break;case"multiple":a=f;default:it(t,l,n,f,e,null)}l=u,e=i,t.multiple=!!a,l!=null?Je(t,!!a,l,!1):e!=null&&Je(t,!!a,e,!0);return;case"textarea":K("invalid",t),u=n=a=null;for(i in e)if(e.hasOwnProperty(i)&&(f=e[i],f!=null))switch(i){case"value":a=f;break;case"defaultValue":n=f;break;case"children":u=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(m(91));break;default:it(t,l,i,f,e,null)}Rf(t,a,n,u);return;case"option":for(s in e)e.hasOwnProperty(s)&&(a=e[s],a!=null)&&(s==="selected"?t.selected=a&&typeof a!="function"&&typeof a!="symbol":it(t,l,s,a,e,null));return;case"dialog":K("beforetoggle",t),K("toggle",t),K("cancel",t),K("close",t);break;case"iframe":case"object":K("load",t);break;case"video":case"audio":for(a=0;a<rn.length;a++)K(rn[a],t);break;case"image":K("error",t),K("load",t);break;case"details":K("toggle",t);break;case"embed":case"source":case"link":K("error",t),K("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in e)if(e.hasOwnProperty(v)&&(a=e[v],a!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(m(137,l));default:it(t,l,v,a,e,null)}return;default:if(ti(l)){for(b in e)e.hasOwnProperty(b)&&(a=e[b],a!==void 0&&Gc(t,l,b,a,e,void 0));return}}for(f in e)e.hasOwnProperty(f)&&(a=e[f],a!=null&&it(t,l,f,a,e,null))}function Sh(t,l,e,a){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,i=null,f=null,s=null,v=null,b=null;for(g in e){var E=e[g];if(e.hasOwnProperty(g)&&E!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":s=E;default:a.hasOwnProperty(g)||it(t,l,g,null,a,E)}}for(var p in a){var g=a[p];if(E=e[p],a.hasOwnProperty(p)&&(g!=null||E!=null))switch(p){case"type":u=g;break;case"name":n=g;break;case"checked":v=g;break;case"defaultChecked":b=g;break;case"value":i=g;break;case"defaultValue":f=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(m(137,l));break;default:g!==E&&it(t,l,p,g,a,E)}}Iu(t,i,f,s,v,b,u,n);return;case"select":g=i=f=p=null;for(u in e)if(s=e[u],e.hasOwnProperty(u)&&s!=null)switch(u){case"value":break;case"multiple":g=s;default:a.hasOwnProperty(u)||it(t,l,u,null,a,s)}for(n in a)if(u=a[n],s=e[n],a.hasOwnProperty(n)&&(u!=null||s!=null))switch(n){case"value":p=u;break;case"defaultValue":f=u;break;case"multiple":i=u;default:u!==s&&it(t,l,n,u,a,s)}l=f,e=i,a=g,p!=null?Je(t,!!e,p,!1):!!a!=!!e&&(l!=null?Je(t,!!e,l,!0):Je(t,!!e,e?[]:"",!1));return;case"textarea":g=p=null;for(f in e)if(n=e[f],e.hasOwnProperty(f)&&n!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:it(t,l,f,null,a,n)}for(i in a)if(n=a[i],u=e[i],a.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case"value":p=n;break;case"defaultValue":g=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(m(91));break;default:n!==u&&it(t,l,i,n,a,u)}Uf(t,p,g);return;case"option":for(var D in e)p=e[D],e.hasOwnProperty(D)&&p!=null&&!a.hasOwnProperty(D)&&(D==="selected"?t.selected=!1:it(t,l,D,null,a,p));for(s in a)p=a[s],g=e[s],a.hasOwnProperty(s)&&p!==g&&(p!=null||g!=null)&&(s==="selected"?t.selected=p&&typeof p!="function"&&typeof p!="symbol":it(t,l,s,p,a,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Y in e)p=e[Y],e.hasOwnProperty(Y)&&p!=null&&!a.hasOwnProperty(Y)&&it(t,l,Y,null,a,p);for(v in a)if(p=a[v],g=e[v],a.hasOwnProperty(v)&&p!==g&&(p!=null||g!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(m(137,l));break;default:it(t,l,v,p,a,g)}return;default:if(ti(l)){for(var ct in e)p=e[ct],e.hasOwnProperty(ct)&&p!==void 0&&!a.hasOwnProperty(ct)&&Gc(t,l,ct,void 0,a,p);for(b in a)p=a[b],g=e[b],!a.hasOwnProperty(b)||p===g||p===void 0&&g===void 0||Gc(t,l,b,p,a,g);return}}for(var d in e)p=e[d],e.hasOwnProperty(d)&&p!=null&&!a.hasOwnProperty(d)&&it(t,l,d,null,a,p);for(E in a)p=a[E],g=e[E],!a.hasOwnProperty(E)||p===g||p==null&&g==null||it(t,l,E,p,a,g)}function Yr(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Eh(){if(typeof performance.getEntriesByType=="function"){for(var t=0,l=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var n=e[a],u=n.transferSize,i=n.initiatorType,f=n.duration;if(u&&f&&Yr(i)){for(i=0,f=n.responseEnd,a+=1;a<e.length;a++){var s=e[a],v=s.startTime;if(v>f)break;var b=s.transferSize,E=s.initiatorType;b&&Yr(E)&&(s=s.responseEnd,i+=b*(s<f?1:(f-v)/(s-v)))}if(--a,l+=8*(u+i)/(n.duration/1e3),t++,10<t)break}}if(0<t)return l/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xc=null,Qc=null;function Au(t){return t.nodeType===9?t:t.ownerDocument}function Br(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wr(t,l){if(t===0)switch(l){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&l==="foreignObject"?0:t}function Lc(t,l){return t==="textarea"||t==="noscript"||typeof l.children=="string"||typeof l.children=="number"||typeof l.children=="bigint"||typeof l.dangerouslySetInnerHTML=="object"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var Zc=null;function jh(){var t=window.event;return t&&t.type==="popstate"?t===Zc?!1:(Zc=t,!0):(Zc=null,!1)}var Gr=typeof setTimeout=="function"?setTimeout:void 0,zh=typeof clearTimeout=="function"?clearTimeout:void 0,Xr=typeof Promise=="function"?Promise:void 0,Th=typeof queueMicrotask=="function"?queueMicrotask:typeof Xr<"u"?function(t){return Xr.resolve(null).then(t).catch(Ah)}:Gr;function Ah(t){setTimeout(function(){throw t})}function ve(t){return t==="head"}function Qr(t,l){var e=l,a=0;do{var n=e.nextSibling;if(t.removeChild(e),n&&n.nodeType===8)if(e=n.data,e==="/$"||e==="/&"){if(a===0){t.removeChild(n),Ta(l);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")mn(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,mn(e);for(var u=e.firstChild;u;){var i=u.nextSibling,f=u.nodeName;u[Ma]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&u.rel.toLowerCase()==="stylesheet"||e.removeChild(u),u=i}}else e==="body"&&mn(t.ownerDocument.body);e=n}while(e);Ta(l)}function Lr(t,l){var e=t;t=0;do{var a=e.nextSibling;if(e.nodeType===1?l?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(l?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||t++;e=a}while(e)}function Vc(t){var l=t.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var e=l;switch(l=l.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":Vc(e),$u(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function Nh(t,l,e,a){for(;t.nodeType===1;){var n=e;if(t.nodeName.toLowerCase()!==l.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[Ma])switch(l){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(l==="input"&&t.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=pl(t.nextSibling),t===null)break}return null}function Oh(t,l,e){if(l==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=pl(t.nextSibling),t===null))return null;return t}function Zr(t,l){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=pl(t.nextSibling),t===null))return null;return t}function Kc(t){return t.data==="$?"||t.data==="$~"}function Jc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function _h(t,l){var e=t.ownerDocument;if(t.data==="$~")t._reactRetry=l;else if(t.data!=="$?"||e.readyState!=="loading")l();else{var a=function(){l(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function pl(t){for(;t!=null;t=t.nextSibling){var l=t.nodeType;if(l===1||l===3)break;if(l===8){if(l=t.data,l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"||l==="F!"||l==="F")break;if(l==="/$"||l==="/&")return null}}return t}var kc=null;function Vr(t){t=t.nextSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(l===0)return pl(t.nextSibling);l--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||l++}t=t.nextSibling}return null}function Kr(t){t=t.previousSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(l===0)return t;l--}else e!=="/$"&&e!=="/&"||l++}t=t.previousSibling}return null}function Jr(t,l,e){switch(l=Au(e),t){case"html":if(t=l.documentElement,!t)throw Error(m(452));return t;case"head":if(t=l.head,!t)throw Error(m(453));return t;case"body":if(t=l.body,!t)throw Error(m(454));return t;default:throw Error(m(451))}}function mn(t){for(var l=t.attributes;l.length;)t.removeAttributeNode(l[0]);$u(t)}var gl=new Map,kr=new Set;function Nu(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var kl=A.d;A.d={f:Mh,r:Dh,D:Uh,C:Rh,L:Ch,m:Hh,X:Yh,S:qh,M:Bh};function Mh(){var t=kl.f(),l=yu();return t||l}function Dh(t){var l=Ze(t);l!==null&&l.tag===5&&l.type==="form"?oo(l):kl.r(t)}var Ea=typeof document>"u"?null:document;function Wr(t,l,e){var a=Ea;if(a&&typeof l=="string"&&l){var n=sl(l);n='link[rel="'+t+'"][href="'+n+'"]',typeof e=="string"&&(n+='[crossorigin="'+e+'"]'),kr.has(n)||(kr.add(n),t={rel:t,crossOrigin:e,href:l},a.querySelector(n)===null&&(l=a.createElement("link"),Ut(l,"link",t),At(l),a.head.appendChild(l)))}}function Uh(t){kl.D(t),Wr("dns-prefetch",t,null)}function Rh(t,l){kl.C(t,l),Wr("preconnect",t,l)}function Ch(t,l,e){kl.L(t,l,e);var a=Ea;if(a&&t&&l){var n='link[rel="preload"][as="'+sl(l)+'"]';l==="image"&&e&&e.imageSrcSet?(n+='[imagesrcset="'+sl(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(n+='[imagesizes="'+sl(e.imageSizes)+'"]')):n+='[href="'+sl(t)+'"]';var u=n;switch(l){case"style":u=ja(t);break;case"script":u=za(t)}gl.has(u)||(t=C({rel:"preload",href:l==="image"&&e&&e.imageSrcSet?void 0:t,as:l},e),gl.set(u,t),a.querySelector(n)!==null||l==="style"&&a.querySelector(hn(u))||l==="script"&&a.querySelector(vn(u))||(l=a.createElement("link"),Ut(l,"link",t),At(l),a.head.appendChild(l)))}}function Hh(t,l){kl.m(t,l);var e=Ea;if(e&&t){var a=l&&typeof l.as=="string"?l.as:"script",n='link[rel="modulepreload"][as="'+sl(a)+'"][href="'+sl(t)+'"]',u=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=za(t)}if(!gl.has(u)&&(t=C({rel:"modulepreload",href:t},l),gl.set(u,t),e.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(vn(u)))return}a=e.createElement("link"),Ut(a,"link",t),At(a),e.head.appendChild(a)}}}function qh(t,l,e){kl.S(t,l,e);var a=Ea;if(a&&t){var n=Ve(a).hoistableStyles,u=ja(t);l=l||"default";var i=n.get(u);if(!i){var f={loading:0,preload:null};if(i=a.querySelector(hn(u)))f.loading=5;else{t=C({rel:"stylesheet",href:t,"data-precedence":l},e),(e=gl.get(u))&&Wc(t,e);var s=i=a.createElement("link");At(s),Ut(s,"link",t),s._p=new Promise(function(v,b){s.onload=v,s.onerror=b}),s.addEventListener("load",function(){f.loading|=1}),s.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Ou(i,l,a)}i={type:"stylesheet",instance:i,count:1,state:f},n.set(u,i)}}}function Yh(t,l){kl.X(t,l);var e=Ea;if(e&&t){var a=Ve(e).hoistableScripts,n=za(t),u=a.get(n);u||(u=e.querySelector(vn(n)),u||(t=C({src:t,async:!0},l),(l=gl.get(n))&&$c(t,l),u=e.createElement("script"),At(u),Ut(u,"link",t),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function Bh(t,l){kl.M(t,l);var e=Ea;if(e&&t){var a=Ve(e).hoistableScripts,n=za(t),u=a.get(n);u||(u=e.querySelector(vn(n)),u||(t=C({src:t,async:!0,type:"module"},l),(l=gl.get(n))&&$c(t,l),u=e.createElement("script"),At(u),Ut(u,"link",t),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function $r(t,l,e,a){var n=(n=Z.current)?Nu(n):null;if(!n)throw Error(m(446));switch(t){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(l=ja(e.href),e=Ve(n).hoistableStyles,a=e.get(l),a||(a={type:"style",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){t=ja(e.href);var u=Ve(n).hoistableStyles,i=u.get(t);if(i||(n=n.ownerDocument||n,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,i),(u=n.querySelector(hn(t)))&&!u._p&&(i.instance=u,i.state.loading=5),gl.has(t)||(e={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},gl.set(t,e),u||wh(n,t,e,i.state))),l&&a===null)throw Error(m(528,""));return i}if(l&&a!==null)throw Error(m(529,""));return null;case"script":return l=e.async,e=e.src,typeof e=="string"&&l&&typeof l!="function"&&typeof l!="symbol"?(l=za(e),e=Ve(n).hoistableScripts,a=e.get(l),a||(a={type:"script",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(m(444,t))}}function ja(t){return'href="'+sl(t)+'"'}function hn(t){return'link[rel="stylesheet"]['+t+"]"}function Fr(t){return C({},t,{"data-precedence":t.precedence,precedence:null})}function wh(t,l,e,a){t.querySelector('link[rel="preload"][as="style"]['+l+"]")?a.loading=1:(l=t.createElement("link"),a.preload=l,l.addEventListener("load",function(){return a.loading|=1}),l.addEventListener("error",function(){return a.loading|=2}),Ut(l,"link",e),At(l),t.head.appendChild(l))}function za(t){return'[src="'+sl(t)+'"]'}function vn(t){return"script[async]"+t}function Ir(t,l,e){if(l.count++,l.instance===null)switch(l.type){case"style":var a=t.querySelector('style[data-href~="'+sl(e.href)+'"]');if(a)return l.instance=a,At(a),a;var n=C({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),At(a),Ut(a,"style",n),Ou(a,e.precedence,t),l.instance=a;case"stylesheet":n=ja(e.href);var u=t.querySelector(hn(n));if(u)return l.state.loading|=4,l.instance=u,At(u),u;a=Fr(e),(n=gl.get(n))&&Wc(a,n),u=(t.ownerDocument||t).createElement("link"),At(u);var i=u;return i._p=new Promise(function(f,s){i.onload=f,i.onerror=s}),Ut(u,"link",a),l.state.loading|=4,Ou(u,e.precedence,t),l.instance=u;case"script":return u=za(e.src),(n=t.querySelector(vn(u)))?(l.instance=n,At(n),n):(a=e,(n=gl.get(u))&&(a=C({},e),$c(a,n)),t=t.ownerDocument||t,n=t.createElement("script"),At(n),Ut(n,"link",a),t.head.appendChild(n),l.instance=n);case"void":return null;default:throw Error(m(443,l.type))}else l.type==="stylesheet"&&(l.state.loading&4)===0&&(a=l.instance,l.state.loading|=4,Ou(a,e.precedence,t));return l.instance}function Ou(t,l,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,u=n,i=0;i<a.length;i++){var f=a[i];if(f.dataset.precedence===l)u=f;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(l=e.nodeType===9?e.head:e,l.insertBefore(t,l.firstChild))}function Wc(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.title==null&&(t.title=l.title)}function $c(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.integrity==null&&(t.integrity=l.integrity)}var _u=null;function Pr(t,l,e){if(_u===null){var a=new Map,n=_u=new Map;n.set(e,a)}else n=_u,a=n.get(e),a||(a=new Map,n.set(e,a));if(a.has(t))return a;for(a.set(t,null),e=e.getElementsByTagName(t),n=0;n<e.length;n++){var u=e[n];if(!(u[Ma]||u[Ot]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(l)||"";i=t+i;var f=a.get(i);f?f.push(u):a.set(i,[u])}}return a}function td(t,l,e){t=t.ownerDocument||t,t.head.insertBefore(e,l==="title"?t.querySelector("head > title"):null)}function Gh(t,l,e){if(e===1||l.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof l.precedence!="string"||typeof l.href!="string"||l.href==="")break;return!0;case"link":if(typeof l.rel!="string"||typeof l.href!="string"||l.href===""||l.onLoad||l.onError)break;return l.rel==="stylesheet"?(t=l.disabled,typeof l.precedence=="string"&&t==null):!0;case"script":if(l.async&&typeof l.async!="function"&&typeof l.async!="symbol"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src=="string")return!0}return!1}function ld(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Xh(t,l,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var n=ja(a.href),u=l.querySelector(hn(n));if(u){l=u._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(t.count++,t=Mu.bind(t),l.then(t,t)),e.state.loading|=4,e.instance=u,At(u);return}u=l.ownerDocument||l,a=Fr(a),(n=gl.get(n))&&Wc(a,n),u=u.createElement("link"),At(u);var i=u;i._p=new Promise(function(f,s){i.onload=f,i.onerror=s}),Ut(u,"link",a),e.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,l),(l=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=Mu.bind(t),l.addEventListener("load",e),l.addEventListener("error",e))}}var Fc=0;function Qh(t,l){return t.stylesheets&&t.count===0&&Uu(t,t.stylesheets),0<t.count||0<t.imgCount?function(e){var a=setTimeout(function(){if(t.stylesheets&&Uu(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+l);0<t.imgBytes&&Fc===0&&(Fc=62500*Eh());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Uu(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Fc?50:800)+l);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Mu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Uu(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Du=null;function Uu(t,l){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Du=new Map,l.forEach(Lh,t),Du=null,Mu.call(t))}function Lh(t,l){if(!(l.state.loading&4)){var e=Du.get(t);if(e)var a=e.get(null);else{e=new Map,Du.set(t,e);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var i=n[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(e.set(i.dataset.precedence,i),a=i)}a&&e.set(null,a)}n=l.instance,i=n.getAttribute("data-precedence"),u=e.get(i)||a,u===a&&e.set(null,n),e.set(i,n),this.count++,a=Mu.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),l.state.loading|=4}}var pn={$$typeof:Ct,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function Zh(t,l,e,a,n,u,i,f,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ku(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ku(0),this.hiddenUpdates=Ku(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function ed(t,l,e,a,n,u,i,f,s,v,b,E){return t=new Zh(t,l,e,i,s,v,b,E,f),l=1,u===!0&&(l|=24),u=ll(3,null,null,l),t.current=u,u.stateNode=t,l=Mi(),l.refCount++,t.pooledCache=l,l.refCount++,u.memoizedState={element:a,isDehydrated:e,cache:l},Ci(u),t}function ad(t){return t?(t=la,t):la}function nd(t,l,e,a,n,u){n=ad(n),a.context===null?a.context=n:a.pendingContext=n,a=ne(l),a.payload={element:e},u=u===void 0?null:u,u!==null&&(a.callback=u),e=ue(t,a,l),e!==null&&(Wt(e,t,l),Ja(e,t,l))}function ud(t,l){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<l?e:l}}function Ic(t,l){ud(t,l),(t=t.alternate)&&ud(t,l)}function id(t){if(t.tag===13||t.tag===31){var l=Oe(t,67108864);l!==null&&Wt(l,t,67108864),Ic(t,67108864)}}function cd(t){if(t.tag===13||t.tag===31){var l=il();l=Ju(l);var e=Oe(t,l);e!==null&&Wt(e,t,l),Ic(t,l)}}var Ru=!0;function Vh(t,l,e,a){var n=x.T;x.T=null;var u=A.p;try{A.p=2,Pc(t,l,e,a)}finally{A.p=u,x.T=n}}function Kh(t,l,e,a){var n=x.T;x.T=null;var u=A.p;try{A.p=8,Pc(t,l,e,a)}finally{A.p=u,x.T=n}}function Pc(t,l,e,a){if(Ru){var n=tf(a);if(n===null)wc(t,l,a,Cu,e),sd(t,a);else if(kh(n,t,l,e,a))a.stopPropagation();else if(sd(t,a),l&4&&-1<Jh.indexOf(t)){for(;n!==null;){var u=Ze(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=je(u.pendingLanes);if(i!==0){var f=u;for(f.pendingLanes|=2,f.entangledLanes|=2;i;){var s=1<<31-Pt(i);f.entanglements[1]|=s,i&=~s}Ol(u),(P&6)===0&&(pu=Ft()+500,on(0))}}break;case 31:case 13:f=Oe(u,2),f!==null&&Wt(f,u,2),yu(),Ic(u,2)}if(u=tf(a),u===null&&wc(t,l,a,Cu,e),u===n)break;n=u}n!==null&&a.stopPropagation()}else wc(t,l,a,null,e)}}function tf(t){return t=ei(t),lf(t)}var Cu=null;function lf(t){if(Cu=null,t=Le(t),t!==null){var l=H(t);if(l===null)t=null;else{var e=l.tag;if(e===13){if(t=lt(l),t!==null)return t;t=null}else if(e===31){if(t=rt(l),t!==null)return t;t=null}else if(e===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;t=null}else l!==t&&(t=null)}}return Cu=t,null}function fd(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ud()){case vf:return 2;case pf:return 8;case jn:case Rd:return 32;case gf:return 268435456;default:return 32}default:return 32}}var ef=!1,pe=null,ge=null,ye=null,gn=new Map,yn=new Map,be=[],Jh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sd(t,l){switch(t){case"focusin":case"focusout":pe=null;break;case"dragenter":case"dragleave":ge=null;break;case"mouseover":case"mouseout":ye=null;break;case"pointerover":case"pointerout":gn.delete(l.pointerId);break;case"gotpointercapture":case"lostpointercapture":yn.delete(l.pointerId)}}function bn(t,l,e,a,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:l,domEventName:e,eventSystemFlags:a,nativeEvent:u,targetContainers:[n]},l!==null&&(l=Ze(l),l!==null&&id(l)),t):(t.eventSystemFlags|=a,l=t.targetContainers,n!==null&&l.indexOf(n)===-1&&l.push(n),t)}function kh(t,l,e,a,n){switch(l){case"focusin":return pe=bn(pe,t,l,e,a,n),!0;case"dragenter":return ge=bn(ge,t,l,e,a,n),!0;case"mouseover":return ye=bn(ye,t,l,e,a,n),!0;case"pointerover":var u=n.pointerId;return gn.set(u,bn(gn.get(u)||null,t,l,e,a,n)),!0;case"gotpointercapture":return u=n.pointerId,yn.set(u,bn(yn.get(u)||null,t,l,e,a,n)),!0}return!1}function od(t){var l=Le(t.target);if(l!==null){var e=H(l);if(e!==null){if(l=e.tag,l===13){if(l=lt(e),l!==null){t.blockedOn=l,jf(t.priority,function(){cd(e)});return}}else if(l===31){if(l=rt(e),l!==null){t.blockedOn=l,jf(t.priority,function(){cd(e)});return}}else if(l===3&&e.stateNode.current.memoizedState.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hu(t){if(t.blockedOn!==null)return!1;for(var l=t.targetContainers;0<l.length;){var e=tf(t.nativeEvent);if(e===null){e=t.nativeEvent;var a=new e.constructor(e.type,e);li=a,e.target.dispatchEvent(a),li=null}else return l=Ze(e),l!==null&&id(l),t.blockedOn=e,!1;l.shift()}return!0}function rd(t,l,e){Hu(t)&&e.delete(l)}function Wh(){ef=!1,pe!==null&&Hu(pe)&&(pe=null),ge!==null&&Hu(ge)&&(ge=null),ye!==null&&Hu(ye)&&(ye=null),gn.forEach(rd),yn.forEach(rd)}function qu(t,l){t.blockedOn===l&&(t.blockedOn=null,ef||(ef=!0,z.unstable_scheduleCallback(z.unstable_NormalPriority,Wh)))}var Yu=null;function dd(t){Yu!==t&&(Yu=t,z.unstable_scheduleCallback(z.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var l=0;l<t.length;l+=3){var e=t[l],a=t[l+1],n=t[l+2];if(typeof a!="function"){if(lf(a||e)===null)continue;break}var u=Ze(e);u!==null&&(t.splice(l,3),l-=3,tc(u,{pending:!0,data:n,method:e.method,action:a},a,n))}}))}function Ta(t){function l(s){return qu(s,t)}pe!==null&&qu(pe,t),ge!==null&&qu(ge,t),ye!==null&&qu(ye,t),gn.forEach(l),yn.forEach(l);for(var e=0;e<be.length;e++){var a=be[e];a.blockedOn===t&&(a.blockedOn=null)}for(;0<be.length&&(e=be[0],e.blockedOn===null);)od(e),e.blockedOn===null&&be.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var n=e[a],u=e[a+1],i=n[Lt]||null;if(typeof u=="function")i||dd(e);else if(i){var f=null;if(u&&u.hasAttribute("formAction")){if(n=u,i=u[Lt]||null)f=i.formAction;else if(lf(n)!==null)continue}else f=i.action;typeof f=="function"?e[a+1]=f:(e.splice(a,3),a-=3),dd(e)}}}function md(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:"manual",scroll:"manual"})}function l(){n!==null&&(n(),n=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",l),navigation.addEventListener("navigateerror",l),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",l),navigation.removeEventListener("navigateerror",l),n!==null&&(n(),n=null)}}}function af(t){this._internalRoot=t}Bu.prototype.render=af.prototype.render=function(t){var l=this._internalRoot;if(l===null)throw Error(m(409));var e=l.current,a=il();nd(e,a,t,l,null,null)},Bu.prototype.unmount=af.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var l=t.containerInfo;nd(t.current,2,null,t,null,null),yu(),l[Qe]=null}};function Bu(t){this._internalRoot=t}Bu.prototype.unstable_scheduleHydration=function(t){if(t){var l=Ef();t={blockedOn:null,target:t,priority:l};for(var e=0;e<be.length&&l!==0&&l<be[e].priority;e++);be.splice(e,0,t),e===0&&od(t)}};var hd=T.version;if(hd!=="19.2.3")throw Error(m(527,hd,"19.2.3"));A.findDOMNode=function(t){var l=t._reactInternals;if(l===void 0)throw typeof t.render=="function"?Error(m(188)):(t=Object.keys(t).join(","),Error(m(268,t)));return t=y(l),t=t!==null?G(t):null,t=t===null?null:t.stateNode,t};var $h={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wu.isDisabled&&wu.supportsFiber)try{Na=wu.inject($h),It=wu}catch{}}return Sn.createRoot=function(t,l){if(!M(t))throw Error(m(299));var e=!1,a="",n=So,u=Eo,i=jo;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(n=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(i=l.onRecoverableError)),l=ed(t,1,!1,null,null,e,a,null,n,u,i,md),t[Qe]=l.current,Bc(t),new af(l)},Sn.hydrateRoot=function(t,l,e){if(!M(t))throw Error(m(299));var a=!1,n="",u=So,i=Eo,f=jo,s=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError),e.formState!==void 0&&(s=e.formState)),l=ed(t,1,!0,l,e??null,a,n,s,u,i,f,md),l.context=ad(null),e=l.current,a=il(),a=Ju(a),n=ne(a),n.callback=null,ue(e,n,a),e=a,l.current.lanes=e,_a(l,e),Ol(l),t[Qe]=l.current,Bc(t),new Bu(l)},Sn.version="19.2.3",Sn}var zd;function c0(){if(zd)return cf.exports;zd=1;function z(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z)}catch(T){console.error(T)}}return z(),cf.exports=i0(),cf.exports}var f0=c0();const s0=Ad(f0);function o0(){return ht.useEffect(()=>{const z=document.createElement("div");z.className="fire-cursor-container",document.body.appendChild(z);const T=(m,M)=>{const H=document.createElement("span");H.className="fire-particle",H.style.left=`${m}px`,H.style.top=`${M}px`,H.style.setProperty("--x",`${(Math.random()-.5)*60}px`),H.style.setProperty("--y",`${-Math.random()*80}px`),H.style.animationDuration=`${600+Math.random()*400}ms`,z.appendChild(H),setTimeout(()=>H.remove(),1e3)},_=m=>{T(m.clientX,m.clientY)};return window.addEventListener("mousemove",_),()=>{window.removeEventListener("mousemove",_),z.remove()}},[]),null}function r0(){const[z,T]=ht.useState(0);return ht.useEffect(()=>{const _=()=>{T(window.scrollY*.05)};return window.addEventListener("scroll",_),()=>window.removeEventListener("scroll",_)},[]),c.jsx("div",{className:"bg-light",style:{transform:`rotate(${z}deg)`}})}function d0(){const[z,T]=ht.useState(!1),[_,m]=ht.useState(0),[M,H]=ht.useState("home"),[lt,rt]=ht.useState(!1);ht.useEffect(()=>{const y=()=>{const G=window.scrollY;G>_&&G>80?T(!0):T(!1),m(G)};return window.addEventListener("scroll",y),()=>window.removeEventListener("scroll",y)},[_]),ht.useEffect(()=>{const y=document.querySelectorAll("section"),G=new IntersectionObserver(C=>{C.forEach(ft=>{if(ft.isIntersecting){const Rt=ft.target.id;H(Rt),window.history.replaceState(null,"",`#${Rt}`)}})},{threshold:.6});return y.forEach(C=>G.observe(C)),()=>G.disconnect()},[]);const O=(y,G)=>{y.preventDefault();const C=document.getElementById(G);C&&(C.scrollIntoView({behavior:"smooth",block:"start"}),window.history.pushState(null,"",`#${G}`),rt(!1))};return c.jsxs("nav",{className:`nav ${z?"nav-hidden":""}`,children:[c.jsx("div",{className:"logo",children:c.jsx("img",{src:"https://www.beeevents.in/wp-content/uploads/2024/04/BE-Logo-e1714968960408.png"})}),c.jsxs("ul",{className:"menu",children:[c.jsx("li",{children:c.jsx("a",{className:M==="home"?"active":"",href:"#home",onClick:y=>O(y,"home"),children:"Home"})}),c.jsx("li",{children:c.jsx("a",{className:M==="about"?"active":"",href:"#about",onClick:y=>O(y,"about"),children:"About"})}),c.jsx("li",{children:c.jsx("a",{className:M==="services"?"active":"",href:"#services",onClick:y=>O(y,"services"),children:"Services"})}),c.jsx("li",{children:c.jsx("a",{className:M==="gallery"?"active":"",href:"#gallery",onClick:y=>O(y,"gallery"),children:"Gallery"})}),c.jsx("li",{children:c.jsx("a",{className:M==="insights"?"active":"",href:"#insights",onClick:y=>O(y,"insights"),children:"Insights"})}),c.jsx("li",{children:c.jsx("a",{className:M==="contact"?"active":"",href:"#contact",onClick:y=>O(y,"contact"),children:"Contact"})})]}),c.jsxs("div",{className:"social",children:[c.jsx("a",{href:"#",children:c.jsx("i",{className:"fab fa-x-twitter"})}),c.jsx("a",{href:"#",children:c.jsx("i",{className:"fab fa-linkedin"})}),c.jsx("a",{href:"#",children:c.jsx("i",{className:"fab fa-facebook"})})]}),c.jsx("div",{className:"hamburger",onClick:()=>rt(!0),children:"☰"}),c.jsxs("div",{className:`mobile-menu ${lt?"open":""}`,children:[c.jsx("div",{className:"close",onClick:()=>rt(!1),children:"✕"}),c.jsx("a",{href:"#home",onClick:y=>O(y,"home"),children:"Home"}),c.jsx("a",{href:"#about",onClick:y=>O(y,"about"),children:"About"}),c.jsx("a",{href:"#services",onClick:y=>O(y,"services"),children:"Services"}),c.jsx("a",{href:"#gallery",onClick:y=>O(y,"gallery"),children:"Gallery"}),c.jsx("a",{href:"#insights",onClick:y=>O(y,"insights"),children:"Insights"}),c.jsx("a",{href:"#contact",onClick:y=>O(y,"contact"),children:"Contact"})]}),c.jsx("style",{children:`

.nav{
position:fixed;
top:0;
left:0;
right:0;
height:72px;
background:rgba(3,3,3,0.96);
backdrop-filter:blur(10px);

display:grid;
grid-template-columns:auto 1fr auto auto;
align-items:center;

padding:0 6%;
z-index:9999;

transition:transform .35s ease;
}

.nav-hidden{
transform:translateY(-100%);
}

.logo img{
height:42px;
}


/* MENU */

.menu{
display:flex;
justify-content:center;
gap:36px;
list-style:none;
margin:0;
padding:0;
}

.menu a{
color:white;
text-decoration:none;
font-size:15px;
position:relative;
padding-bottom:6px;
}

.menu a::after{
content:"";
position:absolute;
left:50%;
bottom:0;
width:0%;
height:2px;
background:#ff7800;
transform:translateX(-50%);
transition:.3s;
}

.menu a:hover::after,
.menu a.active::after{
width:100%;
}


/* SOCIAL */

.social{
display:flex;
gap:18px;
font-size:18px;
}

.social a{
color:white;
}


/* HAMBURGER */

.hamburger{
display:none;
font-size:28px;
color:white;
cursor:pointer;
margin-left:20px;
}


/* MOBILE MENU */

.mobile-menu{
position:fixed;
top:0;
right:-100%;
width:260px;
height:100vh;
background:#050505;

display:flex;
flex-direction:column;

padding:40px 30px;
gap:20px;

transition:right .4s ease;
z-index:10000;
}

.mobile-menu.open{
right:0;
}

.mobile-menu a{
color:white;
text-decoration:none;
font-size:18px;
border-bottom:1px solid rgba(255,255,255,0.1);
padding-bottom:10px;
}

.close{
font-size:28px;
align-self:flex-end;
cursor:pointer;
}


/* MOBILE */

@media(max-width:900px){

.menu{
display:none;
}

.social{
display:none;
}

.hamburger{
display:block;
}

}

`})]})}const m0="/assets/hero-video-C41DVpP6.mp4";function h0(){return c.jsxs("section",{className:"hero-banner",id:"home",children:[c.jsx("video",{className:"hero-video",autoPlay:!0,muted:!0,loop:!0,playsInline:!0,children:c.jsx("source",{src:m0,type:"video/mp4"})}),c.jsx("div",{className:"hero-overlay"}),c.jsxs("div",{className:"hero-content",children:[c.jsx("h1",{className:"hero-hash",children:"#Establishing Brands"}),c.jsxs("div",{className:"hero-highlight",children:[c.jsx("span",{children:"With Intention"}),c.jsx("span",{className:"globe",children:"🌍"}),c.jsx("span",{children:"And"})]}),c.jsx("h2",{className:"hero-sub",children:"Fervor"}),c.jsx("p",{className:"hero-desc",children:"Ullamcorper sit amet risus nullam eget felis eget nunc lobortis. Quam id leo in vitae turpis. Laoreet non curabitur gravida arcu ac."})]}),c.jsxs("div",{className:"hero-badge",children:[c.jsxs("svg",{className:"badge-svg",viewBox:"0 0 200 200",children:[c.jsx("defs",{children:c.jsx("path",{id:"circlePath",d:"M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"})}),c.jsx("text",{className:"badge-text",children:c.jsx("textPath",{href:"#circlePath",children:"AGENCY AND BEST CRAFT DESIGNING AGENCY"})})]}),c.jsx("div",{className:"badge-center",children:c.jsx("div",{className:"badge-logo"})})]})]})}function v0(){return c.jsxs("section",{className:"webinar-bg",children:[c.jsx("div",{className:"webinar-container",children:c.jsxs("div",{className:"webinar-grid",children:[c.jsxs("div",{className:"webinar-item",children:[c.jsx("span",{children:"Host Your Webinar with us"}),c.jsx("i",{className:"fa-solid fa-play"})]}),c.jsxs("div",{className:"webinar-item",children:[c.jsx("span",{children:"Become a Webinar Speaker"}),c.jsx("i",{className:"fa-solid fa-play"})]}),c.jsxs("div",{className:"webinar-item",children:[c.jsx("span",{children:"Select the right platform & partners"}),c.jsx("i",{className:"fa-solid fa-play"})]}),c.jsxs("div",{className:"webinar-item",children:[c.jsx("span",{children:"Partner with us"}),c.jsx("i",{className:"fa-solid fa-play"})]})]})}),c.jsx("style",{children:`
        /* FULL WIDTH GREY BACKGROUND */
        .webinar-bg {
          background: #ececec;
          padding: 8px 0;
        }

        /* CONTENT WIDTH (NOT FULL WIDTH) */
        .webinar-container {
          max-width: 90%;
          margin: 0 auto;
        }

        /* GRID */
        .webinar-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-radius: 8px;
          overflow: hidden;
        }

        /* EACH ITEM */
        .webinar-item {
          background: #ececec;
          padding: 22px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 15px;
          font-weight: 500;
          color: #111;
          border-right: 1px solid #ffffff;
        }

        .webinar-item:last-child {
          border-right: none;
        }

        .webinar-item i {
          font-size: 18px;
          border: 2px solid #111;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .webinar-grid {
            grid-template-columns: 1fr;
          }

          .webinar-item {
            border-right: none;
            border-bottom: 1px solid #fff;
          }

          .webinar-item:last-child {
            border-bottom: none;
          }
        }
      `})]})}function p0(){const z=[{label:"Corporate Events"},{label:"Dealer Meet"},{label:"Conferences"},{label:"Retailer Meet"},{label:"Mall Activation"},{label:"Grand Openings"},{label:"School Events"},{label:"Meet & Greet"},{label:"Webinar"},{label:"Seminar"},{label:"Corporate Events"},{label:"Dealer Meet"},{label:"Annual Day"},{label:"Retailer Meet"},{label:"Family Day"},{label:"Artist"},{label:"Influencer Events"}];return c.jsxs("section",{className:"services-hover-section",id:"services",children:[c.jsx("h2",{children:"What We Do"}),c.jsx("div",{className:"services-tags",children:z.map((T,_)=>c.jsx("div",{className:"service-tag",children:T.label},_))}),c.jsx("style",{children:`
        .services-hover-section {
          padding: 90px 6%;
          text-align: center;
          background: #ffffff;
        }

        .services-hover-section h2 {
          font-size: 42px;
          margin-bottom: 40px;
          color: #111;
        }

        .services-tags {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 18px 16px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .service-tag {
          padding: 10px 16px;
          border: 1px solid #9a9a9a;
          border-radius: 6px;
          font-size: 14px;
          letter-spacing: 0.6px;
          cursor: pointer;
          background: #fff;
          transition: all 0.2s ease;
          white-space: nowrap;
          color: #000;
        }

        .service-tag:hover {
          background: #115cfa;
          color: #fff;
          border-color: #115cfa;
        }

        @media (max-width: 900px) {
          .services-hover-section h2 {
            font-size: 32px;
          }

          .service-tag {
          padding: 5px 5px;
          }
          .services-tags {
          gap: 12px 8px; 
          }
        }
      `})]})}function g0(){const z=["https://confettipartyco.in/wp-content/uploads/2025/05/Confetti-Party-Co-3-29.webp","https://media.licdn.com/dms/image/v2/C4E22AQF-FDcyLfW-wg/feedshare-shrink_800/feedshare-shrink_800/0/1639113484378?e=2147483647&v=beta&t=ukyKBE44xKiHwOi72OSdkQAVECGcJwkWbbOTdk1eEqE","https://content.jdmagicbox.com/v2/comp/delhi/s7/011pxx11.xx11.190913100445.y4s7/catalogue/ab-event-decoration-greater-noida-greater-noida-balloon-decorators-j31aym80y8.jpg","https://360brightmedia.com/wp-content/uploads/Robot-2-min-768x1024.jpg","https://contarctica.com/wp-content/uploads/2025/01/Marketing-Agency-In-Delhi.webp","https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp"],T=ht.useRef(null),_=ht.useRef(0),m=ht.useRef(window.scrollY);return ht.useLayoutEffect(()=>{const M=T.current;if(!M)return;const lt=278*z.length,rt=()=>{const O=window.scrollY,y=O-m.current;_.current-=y*1.2,_.current<=-lt&&(_.current=0),_.current>0&&(_.current=-lt),M.style.transform=`translate3d(${_.current}px, 0, 0)`,m.current=O};return window.addEventListener("scroll",rt),()=>window.removeEventListener("scroll",rt)},[]),c.jsxs("section",{className:"scroll-rail-section",children:[c.jsx("div",{className:"scroll-rail-viewport",children:c.jsx("div",{className:"scroll-rail-track",ref:T,children:[...z,...z].map((M,H)=>c.jsx("div",{className:"scroll-rail-card",children:c.jsx("img",{src:M,alt:""})},H))})}),c.jsx("style",{children:`
        .scroll-rail-section {
          padding: 120px 0;
          background: #ffffff;
          overflow: hidden;
        }

        .scroll-rail-viewport {
          width: 100%;
          overflow: hidden;
        }

        .scroll-rail-track {
          display: flex;
          gap: 18px;
          width: max-content;
          will-change: transform;
        }

        .scroll-rail-card {
          width: 260px;
          height: 380px;
          border-radius: 28px;
          overflow: hidden;
          flex-shrink: 0;
          background: #f0f0f0;
          
        }

        .scroll-rail-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      `})]})}function y0(){const[z,T]=ht.useState(!1);return c.jsxs("section",{className:"blissx-section",children:[c.jsxs("div",{className:"blissx-text",children:[c.jsxs("h2",{className:"blissx-title",children:[c.jsx("span",{children:"Behind the Scene "})," Look Event Production"]}),c.jsxs("p",{className:"blissx-desc",children:["Take the plunge into pure relaxation with thoughtfully curated experiences designed to refresh your senses and elevate every moment.",z&&c.jsxs(c.Fragment,{children:[" ","From serene poolside escapes to immersive leisure environments, every detail is crafted to help you slow down, reconnect, and truly unwind in a setting that feels effortless and indulgent."]})]}),c.jsx("button",{className:"blissx-link",onClick:()=>T(!z),children:z?"READ LESS":"READ MORE"})]}),c.jsxs("div",{className:"blissx-images",children:[c.jsxs("div",{className:"blissx-column blissx-up",children:[c.jsx("img",{src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"})]}),c.jsxs("div",{className:"blissx-column blissx-down",children:[c.jsx("img",{src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"}),c.jsx("img",{src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"})]})]}),c.jsx("style",{children:`
        .blissx-section {
          display: grid;
          grid-template-columns: 35% 65%;
          gap: 40px;
          padding: 130px 8%;
          background: #f7efe7;
        }

        .blissx-text {
          align-content: center;
        }

        .blissx-title {
          font-size: 40px;
          font-weight: 600;
          margin-bottom: 28px;
          color: #333;
        }

        .blissx-title span {
          color: #ff7800;
        }

        .blissx-desc {
          font-size: 16px;
          line-height: 1.75;
          max-width: 460px;
          margin-bottom: 26px;
          color: black;
        
        }

        .blissx-link {
          background: none;
          border: none;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 1px;
          color: #ff7800;
          cursor: pointer;
        }

        /* IMAGE AREA */
        .blissx-images {
          display: flex;
          gap: 10px;
          height: 620px !important;
          overflow: hidden;
        }

        .blissx-column {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .blissx-column img {
          width: 380px;
          height: 390px;
          object-fit: cover;
          border-radius: 22px;
          display: block;
        }

        /* ===== Animation setup ===== */
        .blissx-up,
        .blissx-down {
          animation-duration: 10s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          animation-play-state: paused;
        }

        .blissx-up {
          animation-name: blissxScrollUp;
        }

        .blissx-down {
          animation-name: blissxScrollDown;
        }

        /* START animation only on hover */
        .blissx-images:hover .blissx-up,
        .blissx-images:hover .blissx-down {
          animation-play-state: running;
        }

        @keyframes blissxScrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        @keyframes blissxScrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .blissx-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .blissx-images {
            justify-content: center;
            height: auto;
          }
        }
      `})]})}function b0(){const z=[{no:"01.",title:"Meetings",desc:"Our event management company ensures seamless meetings that inspire collaboration and leave a lasting impression.",img:"https://www.inventumevents.com/wp-content/uploads/2019/10/Events-Image.png"},{no:"02.",title:"Incentives",desc:"Bring motivation and reward excellence with our incentive programs. Curated to inspire and drive performance.",img:"https://images.unsplash.com/photo-1521737604893-d14cc237f11d"},{no:"03.",title:"Conferences",desc:"Whether it's a summit or an intimate gathering, we curate conferences that captivate audiences and enhance your organizational objectives.",img:"https://images.unsplash.com/photo-1503428593586-e225b39bddfe"},{no:"04.",title:"Events",desc:"With creativity at the core, we design and execute events that transcend expectations.",img:"https://images.unsplash.com/photo-1519671482749-fd09be7ccebf"}];return c.jsxs("section",{className:"event-types",children:[c.jsxs("div",{className:"event-types-header",children:[c.jsx("h2",{children:"Engineered for Business Moments"}),c.jsx("p",{children:"Purpose-driven corporate event formats designed to align leadership, engage audiences, and support business-critical objectives at scale. Purpose-driven corporate event formats designed to align leadership, engage audiences, and support business-critical objectives at scale."})]}),c.jsx("div",{className:"event-strip",children:z.map((T,_)=>c.jsxs("div",{className:"event-card",children:[c.jsx("img",{src:T.img,alt:T.title}),c.jsx("div",{className:"overlay"}),c.jsxs("div",{className:"content",children:[c.jsx("span",{className:"number",children:T.no}),c.jsx("h3",{children:T.title}),c.jsx("p",{children:T.desc})]})]},_))}),c.jsx("style",{children:`
        .event-types {
          padding: 90px 0 0;
          background: #fff;
        }

        /* HEADER */
        .event-types-header {
          text-align: center;
          max-width: 60%;
          margin: 0 auto 60px;
        }

        .event-types-header h2 {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 14px;
          color: black;
        }

        .event-types-header .underline {
          display: block;
          width: 40px;
          height: 3px;
          background: red;
          margin: 0 auto 20px;
        }

        .event-types-header p {
          color: #666;
          line-height: 1.7;
          font-size: 15px;
        }

        /* STRIP */
        .event-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          height: 420px;
        }

        .event-card {
          position: relative;
          overflow: hidden;
        }

        .event-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        /* DARK OVERLAY */
        .event-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0);
          transition: opacity 0.5s ease;
        }

        /* TEXT CONTENT */
        .event-card .content {
          position: absolute;
          bottom: 30px;
          left: 30px;
          right: 30px;
          color: #fff;
          transform: translateY(60px);
          transition: transform 0.5s ease;
        }

        .event-card .number {
          font-size: 14px;
          opacity: 0.85;
        }

        .event-card h3 {
          font-size: 26px;
          margin: 8px 0;
        }

        .event-card p {
          font-size: 14px;
          line-height: 1.6;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        /* HOVER EFFECT */
        .event-card:hover img {
          transform: scale(1.08);
        }

        .event-card:hover .overlay {
          opacity: 0.25;
        }

        .event-card:hover .content {
          transform: translateY(0);
        }

        .event-card:hover p {
          opacity: 1;
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .event-strip {
            grid-template-columns: repeat(2, 1fr);
            height: auto;
          }

          .event-card {
            height: 320px;
          }
        }

        @media (max-width: 700px) {
          .event-types-header {
            max-width: 90%;
          }

          .event-strip {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function x0(){const z=[{title:"Holi Celebration",desc:"Immerse in vibrant colors and festive joy.",img:"https://www.showtimeevent.com/assets/img/holiday/service-holi.jpg",icon:"fa-briefcase"},{title:"Diwali Celebration",desc:"Illuminate your world with Diwali’s brilliance.",img:"https://www.showtimeevent.com/assets/img/holiday/service-diwali.jpg",icon:"fa-building"},{title:"Republic Day Celebration",desc:"Honour the spirit of nationhood.",img:"https://www.showtimeevent.com/assets/img/holiday/service-republic-day.jpg",icon:"fa-bolt"},{title:"Navratri Celebration",desc:"Dance to the rhythm of traditional beats.",img:"https://www.showtimeevent.com/assets/img/holiday/service-navratri.jpg",icon:"fa-graduation-cap"},{title:"New Year Celebration",desc:"Ring in the new year with style and sparkle.",img:"https://www.showtimeevent.com/assets/img/holiday/service-new-year.jpg",icon:"fa-graduation-cap"},{title:"Christmas Celebration",desc:"Experience the magic of the season.",img:"https://www.showtimeevent.com/assets/img/holiday/service-christmas.jpg",icon:"fa-gift"}];return c.jsxs("section",{className:"celebration-section",children:[c.jsxs("h2",{className:"section-title",children:["We do ",c.jsx("span",{children:"Celebrations"})," "]}),c.jsx("div",{className:"cards",children:z.map((T,_)=>c.jsxs("div",{className:"card",children:[c.jsx("img",{src:T.img,alt:T.title}),c.jsxs("div",{className:"card-content",children:[c.jsx("div",{className:"icon-circle",children:c.jsx("i",{className:`fa ${T.icon}`})}),c.jsx("h3",{children:T.title}),c.jsx("p",{children:T.desc})]})]},_))}),c.jsx("style",{children:`
        .celebration-section {
          padding: 90px 6%;
          background: #ffffff;
        }

        .section-title span {   
           color: #ff7800;

      }


        .section-title {
          text-align: center;
          font-size: 34px;
          font-weight: 700;
          color: #000;
          letter-spacing: 1px;
          margin-bottom: 60px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 12px 35px rgba(0,0,0,0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .card img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
          border-radius: 8px;
        }

    .card-content {
  position: relative;
  margin: -60px 20px 24px;
  padding: 50px 22px 28px;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(8px);
  border-radius: 14px;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

/* ✅ Hover ONLY affects content */
.card:hover .card-content {
  transform: translateY(-6px);
  // box-shadow: 0 18px 50px rgba(0,0,0,0.18);
}


        .icon-circle {
          position: absolute;
          top: -26px;
          left: 50%;
          transform: translateX(-50%);
          width: 52px;
          height: 52px;
          background: #115cfa;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 20px;
          box-shadow: 0 8px 20px rgba(59, 43, 201, 0.45);
        }

        .card-content h3 {
          margin: 16px 0 8px;
          font-size: 20px;
          color: #222;
        }

        .card-content p {
          font-size: 15px;
          color: #555;
          line-height: 1.6;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .cards {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 28px;
          }
        }
      `})]})}const rf=[{img:"https://contarctica.com/wp-content/uploads/2025/01/Cyclothon-uai-720x960.webp",label:"Events"},{img:"https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp",label:"Exhibition"},{img:"https://contarctica.com/wp-content/uploads/2025/01/Events-uai-720x960.webp",label:"Production"},{img:"https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp",label:"Branding"},{img:"https://contarctica.com/wp-content/uploads/2025/01/Marketing-Agency-In-Delhi.webp",label:"Marketing"}],Nd=300,Od=40,Td=Nd+Od,S0=2e3;function E0(){const z=ht.useRef(null),T=ht.useRef(0),_=ht.useRef(null);return ht.useEffect(()=>{const m=z.current;if(!m)return;const M=rf.length*Td,H=()=>{T.current+=Td,m.style.transition="transform 0.6s ease",m.style.transform=`translateX(-${T.current}px)`,T.current>=M&&setTimeout(()=>{m.style.transition="none",T.current-=M,m.style.transform=`translateX(-${T.current}px)`},600)};return _.current=setInterval(H,S0),()=>clearInterval(_.current)},[]),c.jsxs("section",{className:"bs-final-section",children:[c.jsxs("div",{className:"bs-final-header",children:[c.jsx("span",{children:"OUR CAPABILITIES"}),c.jsxs("h2",{children:["Production ",c.jsx("em",{children:"Excellence"})," in Events"]}),c.jsx("div",{className:"bs-line"})]}),c.jsx("div",{className:"bs-final-viewport",children:c.jsx("div",{className:"bs-final-track",ref:z,children:[...rf,...rf].map((m,M)=>c.jsxs("div",{className:"bs-final-card",children:[c.jsx("img",{src:m.img,alt:m.label}),c.jsx("span",{children:m.label})]},M))})}),c.jsx("style",{children:`
        .bs-final-section {
          background: #000;
          padding: 90px 0 110px;
          overflow: hidden;
        }

        .bs-final-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .bs-final-header span {
          color: #3b82f6;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 600;
        }

        .bs-final-header h2 {
          color: #fff;
          font-size: 42px;
          margin: 12px 0;
          font-weight: 700;
        }

        .bs-final-header em {
          color: #ff7800;
          font-style: normal;
        }

        .bs-line {
          width: 60px;
          height: 3px;
          background: #3b82f6;
          margin: 0 auto;
        }

        .bs-final-viewport {
          overflow: hidden;
          width: 100%;
        }

        .bs-final-track {
          display: flex;
          gap: ${Od}px;
          width: max-content;
          will-change: transform;
        }

        .bs-final-card {
          width: ${Nd}px;
          flex-shrink: 0;
          color: #fff;
        }

        .bs-final-card img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 14px;
          display: block;
        }

        .bs-final-card span {
          display: block;
          margin-top: 14px;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #e5e5e5;
        }
      `})]})}function j0(){return c.jsxs("section",{className:"corp-diff",id:"about",children:[c.jsxs("div",{className:"corp-grid",children:[c.jsxs("div",{className:"corp-text",children:[c.jsxs("h2",{children:["About Eventarctica ",c.jsx("br",{}),c.jsx("span",{children:"Experience in Events"})]}),c.jsx("p",{children:" Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident odit amet reprehenderit, eum labore in rem quia adipisci nulla autem consequuntur quae, quod a sit quis veritatis obcaecati ea nesciunt. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum quasi aspernatur delectus doloribus blanditiis maxime possimus ratione atque similique repellat, nihil officiis sequi, modi, perferendis quam quia iusto corrupti assumenda?"}),c.jsx("button",{className:"welcome-btn",children:"Get a Free Quote"})]}),c.jsx("div",{className:"corp-image",children:c.jsx("img",{src:"https://img.freepik.com/premium-photo/virtual-event-concert-being-live-streamed-global-audience_1247965-24984.jpg?w=2000",alt:"Corporate Events"})})]}),c.jsx("style",{children:`
        .corp-diff {
          padding: 90px 6%;
          background: #ffffff;
        }

        .corp-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        /* LEFT */
        .corp-text h2 {
          font-size: 38px;
          margin-bottom: 24px;
          color: #111;
        }

          .corp-text h2 span {
            color: #ff7800;
          }

        .corp-text p {
          font-size: 16px;
          line-height: 1.7;
          color: #333;
        }
          .welcome-btn {
  background: #2f47ff;
  color: #fff;
  border: none;
  padding: 14px 36px;
  border-radius: 999px;
  font-size: 15px;
  cursor: pointer;
}

.welcome-btn:hover {
  background: #ff7800;
  color : #ffffffff;
  transition: background 0.6s ease;
}

        .corp-text ul {
          padding-left: 18px;
          margin-bottom: 32px;
        }

        .corp-text li {
          margin-bottom: 14px;
          font-size: 16px;
          line-height: 1.6;
          color: #333;
        }

        .corp-text strong {
          font-weight: 600;
        }


      

        /* RIGHT IMAGE */
        .corp-image img {
          width: 100%;
          max-width: 520px;
          border-radius: 12px;
          display: block;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .corp-grid {
            grid-template-columns: 1fr;
          }

          .corp-image img {
            max-width: 100%;
          }
        }
      `})]})}function z0(){const z=[{img:"https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.15-uai-720x477.jpeg.webp",title:"Annual Event",subtitle:"Live Experience"},{img:"https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.27.55-uai-720x480.jpeg.webp",title:"Dwarka Cyclothon",subtitle:"Community Ride"},{img:"https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.39-uai-720x477.jpeg.webp",title:"Musical Night",subtitle:"Live Concert"},{img:"https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.35.59-uai-720x471.jpeg.webp",title:"Corporate Event",subtitle:"Brand Launch"}];return c.jsxs("section",{className:"featured-section",id:"gallery",children:[c.jsxs("div",{className:"featured-header",children:[c.jsx("span",{children:"OUR FEATURED WORK"}),c.jsxs("h2",{children:["Creating ",c.jsx("em",{children:"Impact"})," Across the Industries"]}),c.jsx("div",{className:"divider"})]}),c.jsx("div",{className:"carousel-viewport",children:c.jsx("div",{className:"carousel-track",children:[...z,...z].map((T,_)=>c.jsxs("div",{className:"carousel-card",children:[c.jsx("img",{src:T.img,alt:T.title}),c.jsxs("div",{className:"caption",children:[c.jsx("h4",{children:T.title}),c.jsx("p",{children:T.subtitle})]})]},_))})}),c.jsx("style",{children:`
        /* SECTION — FORCE PURE WHITE */
        .featured-section {
          background: #ffffff !important;
          padding: 80px 0 100px;
          position: relative;
          isolation: isolate;
        }

        /* HEADER */
        .featured-header {
          text-align: center;
          margin-bottom: 60px;
          background: #ffffff;
        }

        .featured-header span {
          font-size: 13px;
          letter-spacing: 2px;
          color: #2563eb;
          font-weight: 600;
        }

        .featured-header h2 {
          font-size: 42px;
          margin: 14px 0;
          font-weight: 700;
          color: #000;
        }

        .featured-header em {
          color: #ff7800;
          font-style: normal;
        }

        .divider {
          width: 70px;
          height: 3px;
          background: #2563eb;
          margin: 0 auto;
        }

        /* VIEWPORT */
        .carousel-viewport {
          width: 100%;
          overflow: hidden;
          background: #ffffff;
        }

        /* TRACK — PURE CSS ENDLESS */
        .carousel-track {
          display: flex;
          width: max-content;
          background: #ffffff;
          animation: scroll 28s linear infinite;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* CARD */
        .carousel-card {
          width: 380px;
          margin-right: 40px;
          flex-shrink: 0;

        }

        .carousel-card img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          border-radius: 8px;
          display: block;
        
        }

        .caption {
          margin-top: 16px;
          text-align: center;
        }

        .caption h4 {
          font-size: 18px;
          margin-bottom: 4px;
          color: #111;
        }

        .caption p {
          font-size: 14px;
          color: #666;
        }

        /* FORCE PURE WHITE */
.featured-section,
.carousel-viewport,
.carousel-track,
.carousel-card,
.carousel-card img {

}

/* SOFT SHADOW – NO GREY FLOOR */
.carousel-card {
  box-shadow: none;
}


        /* PAUSE ON HOVER */
        .carousel-viewport:hover .carousel-track {
          animation-play-state: paused;
        }
      `})]})}function T0(){const[z,T]=ht.useState(!1);return ht.useEffect(()=>{const _=m=>m.key==="Escape"&&T(!1);return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[]),c.jsxs(c.Fragment,{children:[c.jsxs("section",{className:"promo-wrap",children:[c.jsxs("div",{className:"promo-grid",children:[c.jsx("div",{className:"promo-card primary",children:c.jsxs("div",{className:"promo-content",children:[c.jsx("h3",{children:"End-to-End Event Execution with Eventarctica"}),c.jsx("p",{children:"From concept to curtain call — we design, manage, and deliver corporate and large-scale events with absolute precision."}),c.jsx("button",{className:"promo-btn",onClick:()=>T(!0),children:"Book a Consultation"})]})}),c.jsx("div",{className:"promo-card secondary",children:c.jsxs("div",{className:"promo-content",children:[c.jsx("h3",{children:"Plan Your Next Event With Experts"}),c.jsx("p",{children:"Work with a seasoned event management team trusted by leading brands to deliver impactful experiences."}),c.jsx("button",{className:"promo-btn",children:"Request a Strategy Call"})]})})]}),c.jsx("style",{children:`
          .promo-wrap {
            padding: 80px 6%;
            background: #f4f6fb;
          }

          .promo-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }

          .promo-card {
            border-radius: 22px;
            padding: 28px;
            min-height: 280px;
            display: flex;
            align-items: center;
            color: #fff;
          }

          .promo-card.primary {
            background: linear-gradient(135deg, #115cfa, #000);
          }

          .promo-card.secondary {
            background: linear-gradient(255deg, #000, #115cfa);
          }

          .promo-content {
            max-width: 480px;
          }

          .promo-content h3 {
            font-size: 34px;
            margin-bottom: 14px;
          }

          .promo-content p {
            font-size: 16px;
            margin-bottom: 20px;
          }

          .promo-btn {
            background: #fff;
            color: #115cfa;
            border: none;
            padding: 14px 28px;
            border-radius: 40px;
            font-weight: 600;
            cursor: pointer;
          }

          .promo-btn:hover {
            background: #ff7800;
            color: #fff;
          }

          @media (max-width: 900px) {
            .promo-grid {
              grid-template-columns: 1fr;
            }
          }
        `})]}),z&&c.jsx("div",{className:"modal-overlay",onClick:()=>T(!1),children:c.jsxs("div",{className:"modal-box",onClick:_=>_.stopPropagation(),children:[c.jsx("button",{className:"modal-close",onClick:()=>T(!1),children:"✕"}),c.jsx("h3",{children:"Book a Consultation"}),c.jsx("p",{children:"Tell us about your event and we’ll get back shortly."}),c.jsxs("form",{children:[c.jsx("input",{type:"email",placeholder:"Email",required:!0}),c.jsx("input",{type:"text",placeholder:"Phone",required:!0}),c.jsx("textarea",{placeholder:"Message"}),c.jsx("button",{type:"submit",children:"Submit"})]})]})}),c.jsx("style",{children:`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.25s ease;
        }

        .modal-box {
          background: #fff;
          width: 100%;
          max-width: 420px;
          border-radius: 18px;
          padding: 32px;
          position: relative;
          animation: scaleIn 0.25s ease;
        }

        .modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
        }

        .modal-box h3 {
          font-size: 26px;
          margin-bottom: 6px;
          color: #111;
        }

        .modal-box p {
          font-size: 14px;
          color: #555;
          margin-bottom: 20px;
        }

        .modal-box form {
          display: grid;
          gap: 14px;
        }

        .modal-box input,
        .modal-box textarea {
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .modal-box textarea {
          min-height: 100px;
        }

        .modal-box button[type="submit"] {
          background: #115cfa;
          color: #fff;
          border: none;
          padding: 14px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
        }

        .modal-box button[type="submit"]:hover {
          background: #ff7800;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `})]})}function A0(){return c.jsxs("section",{className:"cta-wrap",children:[c.jsxs("div",{className:"cta-container",children:[c.jsxs("div",{className:"cta-left",children:[c.jsx("h2",{children:"Creative Event Experiences"}),c.jsx("p",{children:"Every event tells a story. Through strategy, design, production, and flawless execution, we create immersive experiences that leave a lasting impact on your audience."}),c.jsx("button",{className:"cta-btn",children:"Get a Quote"})]}),c.jsx("div",{className:"cta-right",children:c.jsx("img",{src:"https://cdn.prod.website-files.com/68922bb037c172082614e0db/68937540a395284a2df17439_image19.jpg",alt:"Creative Event"})})]}),c.jsx("style",{children:`
        .cta-wrap {
          padding: 90px 6%;
          background: #ffffff;
        }

        .cta-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          background: #000;
          border-radius: 22px;
          overflow: hidden;
        }

        /* LEFT */
        .cta-left {
          padding: 30px 70px;
          color: #fff;
        }

        .cta-icon {
          width: 36px;
          height: 36px;
          margin-bottom: 24px;
        }

        .cta-icon span {
          display: block;
          width: 100%;
          height: 100%;
          border: 2px dotted rgba(255,255,255,0.6);
          border-radius: 50%;
        }

        .cta-left h2 {
          font-size: 40px;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .cta-left p {
          max-width: 520px;
          font-size: 16px;
          line-height: 1.7;
          opacity: 0.9;
          margin-bottom: 34px;
        }

        .cta-btn {
          background: #ff7800;
          color: #ffffffff;
          margin-top: 2px !important;
          border: none;
          padding: 14px 34px;
          font-size: 15px;
          font-weight: 600;
          border-radius: 40px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.35);
        }

        /* RIGHT */
        .cta-right {
          position: relative;
        }

        .cta-right img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .cta-container {
            grid-template-columns: 1fr;
          }

          .cta-left {
            padding: 60px 32px;
          }

          .cta-left h2 {
            font-size: 30px;
          }

          .cta-right {
            min-height: 300px;
          }
        }
      `})]})}function N0(){return c.jsxs("section",{className:"stats-highlight",children:[c.jsxs("div",{className:"stats-grid",children:[c.jsxs("div",{className:"stats-card intro",children:[c.jsxs("div",{className:"intro-top",children:[c.jsx("span",{className:"arrow",children:"➜"}),c.jsxs("h3",{children:["Some numbers ",c.jsx("br",{})," that matter"]})]}),c.jsx("div",{className:"intro-bottom",children:"Contact"})]}),c.jsxs("div",{className:"stats-card lime",children:[c.jsx("h2",{children:"32+"}),c.jsx("div",{className:"line"}),c.jsx("p",{children:"Country"})]}),c.jsxs("div",{className:"stats-card black",children:[c.jsx("h2",{children:"32+"}),c.jsx("div",{style:{border:"0.5px solid white"},className:"line"}),c.jsx("p",{children:"Country"})]}),c.jsxs("div",{className:"stats-card lavender",children:[c.jsx("h2",{children:"23+"}),c.jsx("div",{className:"line"}),c.jsx("p",{children:"Clients Handle"})]})]}),c.jsx("style",{children:`
        .stats-highlight {
          padding: 80px 6%;
          background: #fff;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 0.8fr 0fr 0fr 0fr;
          gap: 26px;
        }

        .stats-card {
          border-radius: 18px;
          padding: 40px;
          position: relative;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* LEFT CARD */
        .stats-card.intro {
          background: #115cfa;
          color: #fff;
          padding: 0;
        }

        .intro-top {
          padding: 40px;
          display: flex;
          gap: 20px;
        }

        .arrow {
          font-size: 48px;
          line-height: 1;
        }

        .intro-top h3 {
          font-size: 34px;
          font-weight: 500;
          line-height: 1.2;
        }

        .intro-bottom {
          background: #000;
          color: #fff;
          padding: 18px 40px;
          font-size: 14px;
        }

        /* MIDDLE */
        .stats-card.lime {
          background: #d9ff6a;
          color: #000;
        }

        .stats-card.black {
          background: #000;
          color: #fff;
        }

        /* RIGHT */
        .stats-card.lavender {
          background: #ff7800;
          color: #000;
        }

        .stats-card h2 {
          font-size: 88px;
          font-weight: 500;
          margin: 0;
        }

        .line {
          height: 1px;
          background: rgba(0,0,0,0.4);
          margin: 16px 0;
          width: 100%;
        }

        .stats-card p {
          font-size: 16px;
          margin: 0;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stats-card {
            min-height: auto;
          }

          @media (min-width: 700px) and (max-width: 1200px) {
  .stats-grid {
    display: grid;
    grid-template-columns: 2fr 2fr !important;
    gap: 26px;
  }
}



          .stats-card h2 {
            font-size: 64px;
          }
        }


        
      `})]})}function O0(){const z=[{title:"Spotlight – Lorem ipsum dolor sit amet",img:"https://360brightmedia.com/wp-content/uploads/Robot-2-min-768x1024.jpg"},{title:"Lorem ipsum dolor sit amet consectetur",img:"https://www.skilevents.com/public/uploads/location/4cb4ba14ddae6a288e0c178329b35b3f.webp"},{title:"Visually Identity and Branding for UK Restaurant",img:"https://www.partyone.in/suploads/2025/Aug/13/39774/175508192025-1.webp"}];return c.jsxs("section",{className:"latest-insights",id:"insights",children:[c.jsxs("div",{className:"latest-grid",children:[c.jsxs("div",{className:"latest-text",children:[c.jsx("h2",{children:"Our Latest Insights"}),c.jsx("p",{children:"Where creativity meets purpose. Let’s build something extraordinary together."})]}),c.jsx("div",{className:"latest-cards",children:z.map((T,_)=>c.jsxs("div",{className:`insight-card step-${_+1}`,children:[c.jsx("img",{src:T.img,alt:""}),c.jsx("h3",{children:T.title}),c.jsx("a",{href:"#",children:"Read More →"})]},_))})]}),c.jsx("style",{children:`
        .latest-insights {
          padding: 120px 6%;
          background: #fff;
        }

        .latest-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 80px;
          align-items: start;
        }

        /* LEFT CONTENT */
        .latest-text h2 {
          font-size: 48px;
          margin-bottom: 18px;
          color: #1f2933;
        }

        .latest-text p {
          font-size: 17px;
          line-height: 1.6;
          color: #5f6c7b;
          max-width: 420px;
          margin-bottom: 24px;
        }

        .latest-text a {
          font-size: 16px;
          font-weight: 600;
          color: #115cfa;
          text-decoration: none;
        }

        /* RIGHT CARDS */
        .latest-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
          align-items: flex-start;
        }

        .insight-card {
          transition: transform 0.3s ease;
        }

        /* STAIR EFFECT (CORRECT DIRECTION) */
        .step-1 {
          transform: translateY(90px);
        }

        .step-2 {
          transform: translateY(45px);
        }

        .step-3 {
          transform: translateY(0px);
        }

        .insight-card img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 0px;
        }

        .insight-card h3 {
          font-size: 20px;
          line-height: 1.4;
          margin-bottom: 12px;
          color: #1f2933;
        }

        .insight-card a {
          font-size: 15px;
          font-weight: 600;
          color: #1f2933;
          text-decoration: none;
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .latest-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .latest-cards {
            grid-template-columns: repeat(2, 1fr);
          }

          .insight-card {
            transform: none !important;
          }
        }

        @media (max-width: 640px) {
          .latest-cards {
            grid-template-columns: 1fr;
          }

          .latest-text h2 {
            font-size: 36px;
          }
        }
      `})]})}function _0(){const z=[{question:"What is CodePen?",answer:"CodePen is an online development environment for front-end designers and developers."},{question:"Is CodePen free to use?",answer:"Yes, CodePen offers a free tier along with paid plans for advanced features."},{question:"Can I share my pens?",answer:"Absolutely. You can share your pens publicly or privately with others."},{question:"Why is responsive design important?",answer:"Responsive design ensures your website works seamlessly across devices and screen sizes."},{question:"What are the key principles of UI/UX design?",answer:"Clarity, consistency, accessibility, and visual hierarchy are essential principles to create intuitive and user-friendly interfaces."}],[T,_]=ht.useState(4),m=M=>{_(T===M?null:M)};return c.jsxs("section",{className:"faq-section",children:[c.jsx("h2",{className:"faq-title",children:"Frequently Asked Questions"}),c.jsx("div",{className:"faq-list",children:z.map((M,H)=>c.jsxs("div",{className:"faq-item",children:[c.jsxs("button",{className:"faq-question",onClick:()=>m(H),children:[c.jsx("span",{children:M.question}),c.jsx("span",{className:"icon",children:T===H?"−":"+"})]}),c.jsx("div",{className:`faq-answer ${T===H?"open":""}`,children:c.jsx("p",{children:M.answer})})]},H))}),c.jsx("style",{children:`
        .faq-section {
          padding: 100px 8%;
          background: #ffffff;
        }

        .faq-title {
          text-align: center;
          font-size: 42px;
          font-weight: 600;
          margin-bottom: 70px;
          color: #111;
        }

        .faq-list {
          max-width: 900px;
          margin: 0 auto;
        }

        .faq-item {
          border-bottom: 1px solid #e0e0e0;
          padding: 18px 0;
        }

        .faq-question {
          width: 100%;
          background: none;
          border: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 20px;
          font-weight: 500;
          color: #000;
          cursor: pointer;
          padding: 0;
        }

        .faq-question .icon {
          font-size: 28px;
          line-height: 1;
          font-weight: 400;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease;
        }

        .faq-answer.open {
          max-height: 200px;
       
        }

        .faq-answer p {
          font-size: 16px;
          line-height: 1.6;
          color: #444;
          max-width: 760px;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .faq-title {
            font-size: 32px;
            margin-bottom: 40px;
          }

          .faq-question {
            font-size: 17px;
          }

          .faq-question .icon {
            font-size: 24px;
          }
        }
      `})]})}function M0(){return c.jsxs("section",{className:"rbcta-section",id:"contact",children:[c.jsxs("div",{className:"rbcta-grid",children:[c.jsxs("div",{className:"rbcta-left",children:[c.jsxs("h2",{children:["Ready to get ",c.jsx("br",{})," started?"]}),c.jsx("span",{className:"rbcta-underline"})]}),c.jsxs("form",{className:"rbcta-form",children:[c.jsxs("div",{className:"rbcta-field",children:[c.jsx("label",{children:"Name *"}),c.jsx("input",{type:"text"})]}),c.jsxs("div",{className:"rbcta-field",children:[c.jsx("label",{children:"Company *"}),c.jsx("input",{type:"text"})]}),c.jsxs("div",{className:"rbcta-field",children:[c.jsx("label",{children:"Email *"}),c.jsx("input",{type:"email"})]}),c.jsxs("div",{className:"rbcta-field",children:[c.jsx("label",{children:"Phone *"}),c.jsx("input",{type:"text"})]}),c.jsxs("div",{className:"rbcta-field rbcta-full",children:[c.jsx("label",{children:"Message *"}),c.jsx("textarea",{rows:"3"})]}),c.jsx("button",{type:"submit",className:"rbcta-btn",children:"Submit Request"})]})]}),c.jsx("style",{children:`
        .rbcta-section {
          background: #1c1f22;
          padding: 40px 6%;
          color: #fff;
        }

        .rbcta-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: center;
        }

        /* LEFT */
        .rbcta-left h2 {
          font-size: 46px;
          line-height: 1.2;
          margin-bottom: 18px;
        }

        .rbcta-underline {
          display: block;
          width: 60px;
          height: 2px;
          background: #ffffff;
          opacity: 0.7;
        }

        /* FORM */
        .rbcta-form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 26px 40px;
        }

        .rbcta-field {
          display: flex;
          flex-direction: column;
          margin-bottom: 1px;
        }

        .rbcta-field label {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 0px;
          color: #fff;
        }

        .rbcta-field input,
        .rbcta-field textarea {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.6);
          padding: 8px 0;
          color: #fff;
          font-size: 15px;
          outline: none;
        }

        .rbcta-field input:focus,
        .rbcta-field textarea:focus {
          border-color: #115cfa;
        }

        .rbcta-full {
          grid-column: span 2;
        }

        /* BUTTON */
        .rbcta-btn {
          grid-column: span 2;
          margin-top: 24px;
          background: #115cfa;
          color: #fff;
          border: none;
          padding: 16px 34px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 40px;
          cursor: pointer;
          width: fit-content;
        }

        .rbcta-btn:hover {
          background: #0d4edc;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .rbcta-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }

          .rbcta-left h2 {
            font-size: 36px;
          }

          .rbcta-form {
            grid-template-columns: 1fr;
          }

          .rbcta-full,
          .rbcta-btn {
            grid-column: span 1;
          }
        }
      `})]})}function D0(){return c.jsxs("footer",{className:"site-footer",children:[c.jsxs("div",{className:"footer-top",children:[c.jsxs("div",{className:"footer-brand",children:[c.jsxs("div",{className:"footer-logo",children:[c.jsx("span",{className:"logo-white",children:"Event"}),c.jsx("span",{className:"logo-blue",children:"arctica"})]}),c.jsx("p",{children:"Massa sapien faucibus et molestie ac feugiat sed lectus odio morbi vehicula in. Pellentesque condimentum ntum vehicula. Nulla convallis enim eu velit."}),c.jsxs("div",{className:"footer-contact",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"Call Us Anytime"}),c.jsx("span",{children:"+(000) 1234 56789"})]}),c.jsxs("div",{children:[c.jsx("strong",{children:"Email Us Anytime"}),c.jsx("span",{children:"info@example.com"})]})]}),c.jsxs("div",{className:"footer-social",children:[c.jsx("a",{href:"#",target:"_blank",rel:"noreferrer",children:c.jsx("i",{className:"fa-brands fa-linkedin-in"})}),c.jsx("a",{href:"#",target:"_blank",rel:"noreferrer",children:c.jsx("i",{className:"fa-brands fa-instagram"})}),c.jsx("a",{href:"#",target:"_blank",rel:"noreferrer",children:c.jsx("i",{className:"fa-brands fa-x-twitter"})})]})]}),c.jsxs("div",{className:"footer-links",children:[c.jsxs("div",{children:[c.jsx("h4",{children:"Information"}),c.jsx("a",{children:"About Us"}),c.jsx("a",{children:"Brand Partners"}),c.jsx("a",{children:"Careers"}),c.jsx("a",{children:"My Account"}),c.jsx("a",{children:"Press Release"})]}),c.jsxs("div",{children:[c.jsx("h4",{children:"Support"}),c.jsx("a",{children:"Privacy Policy"}),c.jsx("a",{children:"Terms"}),c.jsx("a",{children:"Help"}),c.jsx("a",{children:"FAQ"}),c.jsx("a",{children:"Contact"})]}),c.jsxs("div",{children:[c.jsx("h4",{children:"Company"}),c.jsx("a",{children:"24/7 Support"}),c.jsx("a",{children:"Locate Us"}),c.jsx("a",{children:"For Investors"}),c.jsx("a",{children:"Gallery"}),c.jsx("a",{children:"Event Details"})]})]})]}),c.jsxs("div",{className:"footer-newsletter",children:[c.jsxs("div",{className:"newsletter-left",children:[c.jsx("span",{className:"newsletter-label",children:"NEWSLETTER SUBSCRIPTION"}),c.jsx("h3",{children:"Get Instant Technology Updates"})]}),c.jsxs("div",{className:"newsletter-right",children:[c.jsxs("div",{className:"newsletter-form",children:[c.jsx("input",{type:"email",placeholder:"Enter Your Email Id"}),c.jsx("button",{children:"Submit"})]}),c.jsxs("p",{children:["By clicking “Subscribe”, you agree to our"," ",c.jsx("u",{children:"Privacy Policy"}),"."]})]})]}),c.jsx("div",{className:"footer-bottom",children:c.jsxs("span",{children:["© ",new Date().getFullYear()," Eventarctica. All rights reserved"]})})]})}function U0(){const z=ht.useRef(null),[T,_]=ht.useState(0);ht.useEffect(()=>{const lt=()=>{const rt=z.current;if(!rt)return;const O=rt.getBoundingClientRect(),y=window.innerHeight,G=O.height-y,C=Math.min(Math.max(-O.top,0),G);_(C/G)};return window.addEventListener("scroll",lt,{passive:!0}),()=>window.removeEventListener("scroll",lt)},[]);const m=.3,M=.65,H=T<m?0:T>M?1:(T-m)/(M-m);return c.jsxs("section",{ref:z,className:"health-hero",children:[c.jsx("div",{className:"health-bg-base",style:{transform:`translateY(${T*60}px)`}}),c.jsx("div",{className:"health-bg-blur",style:{opacity:H}}),c.jsx("div",{className:"health-overlay"}),c.jsxs("div",{className:"health-inner",children:[c.jsxs("div",{className:`health-intro ${H>.2?"dim":""}`,children:[c.jsx("span",{className:"health-tag",children:"Health"}),c.jsxs("h1",{children:["Know ",c.jsx("br",{})," your body ",c.jsx("br",{})," by heart."]}),c.jsx("p",{children:"The more insights you have, the more empowered you are to take action. From the ECG app to the Vitals app and more, Apple Watch Series 11 provides a bigger picture of your health."})]}),H>.3&&c.jsxs("div",{className:"health-details",children:[c.jsxs("h2",{children:["Get notified of chronic high blood",c.jsx("br",{})," pressure. Get it now"]}),c.jsx("p",{className:"health-desc",children:"Hypertension, or high blood pressure, impacts over 1.3 billion adults worldwide and is a leading cause of a heart attack, stroke, and kidney disease. The condition frequently goes undiagnosed because it often has no symptoms — and even during a doctor’s visit, with a single measurement it can be easily missed."}),c.jsxs("div",{className:"health-features",children:[c.jsxs("div",{className:"feature",children:[c.jsx("img",{src:"https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_alerts__bdffohb8ibs2_large_2x.png",alt:"Science icon",className:"feature-icon"}),c.jsx("p",{children:"Receive hypertension notifications just by wearing your watch. Series 11 can notify you if it identifies patterns of hypertension.1 How? The optical sensor provides data to an algorithm that can detect potential hypertension by analyzing how your blood vessels respond to beats of the heart over 30-day periods."})]}),c.jsxs("div",{className:"feature",children:[c.jsx("img",{src:"https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_insights__ejnxszrlnqeu_large_2x.png",alt:"Science icon",className:"feature-icon"}),c.jsx("p",{children:"Groundbreaking insights. Grounded in science. We developed hypertension notifications using advanced machine learning methods and a series of studies totaling over 100,000 participants. The feature was then validated in a clinical study."})]}),c.jsxs("div",{className:"feature",children:[c.jsx("img",{src:"https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_blood_pressure__ea2yxkpcxywm_large_2x.png",alt:"Science icon",className:"feature-icon"}),c.jsx("p",{children:"Set up a blood pressure log. If you receive a hypertension notification and have access to a blood pressure cuff, you can track your blood pressure in the Health app on iPhone to create a report that will lead to more meaningful conversations with your healthcare provider."})]})]})]})]})]})}function R0(){return c.jsxs(c.Fragment,{children:[c.jsx(o0,{}),"   ",c.jsx(r0,{}),c.jsx(d0,{}),c.jsx(h0,{}),c.jsx(v0,{}),c.jsx(j0,{}),c.jsx(N0,{}),c.jsx(p0,{}),c.jsx(g0,{}),c.jsx(U0,{}),c.jsx(x0,{}),c.jsx(E0,{}),c.jsx(T0,{}),c.jsx(b0,{}),c.jsx(z0,{}),c.jsx(A0,{}),c.jsx(O0,{}),c.jsx(y0,{}),c.jsx(_0,{}),c.jsx(M0,{}),c.jsx(D0,{})]})}s0.createRoot(document.getElementById("root")).render(c.jsx(l0.StrictMode,{children:c.jsx(R0,{})}));
