(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const b of h.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&f(b)}).observe(document,{childList:!0,subtree:!0});function s(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function f(d){if(d.ep)return;d.ep=!0;const h=s(d);fetch(d.href,h)}})();function Rc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Yi={exports:{}},qn={},Ki={exports:{}},le={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hc;function Jf(){if(hc)return le;hc=1;var r=Symbol.for("react.element"),u=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),b=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),T=Symbol.iterator;function E(v){return v===null||typeof v!="object"?null:(v=T&&v[T]||v["@@iterator"],typeof v=="function"?v:null)}var F={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,I={};function R(v,M,se){this.props=v,this.context=M,this.refs=I,this.updater=se||F}R.prototype.isReactComponent={},R.prototype.setState=function(v,M){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,M,"setState")},R.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function ee(){}ee.prototype=R.prototype;function ne(v,M,se){this.props=v,this.context=M,this.refs=I,this.updater=se||F}var ie=ne.prototype=new ee;ie.constructor=ne,q(ie,R.prototype),ie.isPureReactComponent=!0;var ae=Array.isArray,J=Object.prototype.hasOwnProperty,te={current:null},G={key:!0,ref:!0,__self:!0,__source:!0};function $(v,M,se){var ue,pe={},me=null,ye=null;if(M!=null)for(ue in M.ref!==void 0&&(ye=M.ref),M.key!==void 0&&(me=""+M.key),M)J.call(M,ue)&&!G.hasOwnProperty(ue)&&(pe[ue]=M[ue]);var ge=arguments.length-2;if(ge===1)pe.children=se;else if(1<ge){for(var ke=Array(ge),ot=0;ot<ge;ot++)ke[ot]=arguments[ot+2];pe.children=ke}if(v&&v.defaultProps)for(ue in ge=v.defaultProps,ge)pe[ue]===void 0&&(pe[ue]=ge[ue]);return{$$typeof:r,type:v,key:me,ref:ye,props:pe,_owner:te.current}}function X(v,M){return{$$typeof:r,type:v.type,key:M,ref:v.ref,props:v.props,_owner:v._owner}}function ce(v){return typeof v=="object"&&v!==null&&v.$$typeof===r}function de(v){var M={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(se){return M[se]})}var st=/\/+/g;function Qe(v,M){return typeof v=="object"&&v!==null&&v.key!=null?de(""+v.key):M.toString(36)}function re(v,M,se,ue,pe){var me=typeof v;(me==="undefined"||me==="boolean")&&(v=null);var ye=!1;if(v===null)ye=!0;else switch(me){case"string":case"number":ye=!0;break;case"object":switch(v.$$typeof){case r:case u:ye=!0}}if(ye)return ye=v,pe=pe(ye),v=ue===""?"."+Qe(ye,0):ue,ae(pe)?(se="",v!=null&&(se=v.replace(st,"$&/")+"/"),re(pe,M,se,"",function(ot){return ot})):pe!=null&&(ce(pe)&&(pe=X(pe,se+(!pe.key||ye&&ye.key===pe.key?"":(""+pe.key).replace(st,"$&/")+"/")+v)),M.push(pe)),1;if(ye=0,ue=ue===""?".":ue+":",ae(v))for(var ge=0;ge<v.length;ge++){me=v[ge];var ke=ue+Qe(me,ge);ye+=re(me,M,se,ke,pe)}else if(ke=E(v),typeof ke=="function")for(v=ke.call(v),ge=0;!(me=v.next()).done;)me=me.value,ke=ue+Qe(me,ge++),ye+=re(me,M,se,ke,pe);else if(me==="object")throw M=String(v),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return ye}function ve(v,M,se){if(v==null)return v;var ue=[],pe=0;return re(v,ue,"","",function(me){return M.call(se,me,pe++)}),ue}function Ye(v){if(v._status===-1){var M=v._result;M=M(),M.then(function(se){(v._status===0||v._status===-1)&&(v._status=1,v._result=se)},function(se){(v._status===0||v._status===-1)&&(v._status=2,v._result=se)}),v._status===-1&&(v._status=0,v._result=M)}if(v._status===1)return v._result.default;throw v._result}var Ne={current:null},D={transition:null},Z={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:D,ReactCurrentOwner:te};function B(){throw Error("act(...) is not supported in production builds of React.")}return le.Children={map:ve,forEach:function(v,M,se){ve(v,function(){M.apply(this,arguments)},se)},count:function(v){var M=0;return ve(v,function(){M++}),M},toArray:function(v){return ve(v,function(M){return M})||[]},only:function(v){if(!ce(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},le.Component=R,le.Fragment=s,le.Profiler=d,le.PureComponent=ne,le.StrictMode=f,le.Suspense=x,le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,le.act=B,le.cloneElement=function(v,M,se){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ue=q({},v.props),pe=v.key,me=v.ref,ye=v._owner;if(M!=null){if(M.ref!==void 0&&(me=M.ref,ye=te.current),M.key!==void 0&&(pe=""+M.key),v.type&&v.type.defaultProps)var ge=v.type.defaultProps;for(ke in M)J.call(M,ke)&&!G.hasOwnProperty(ke)&&(ue[ke]=M[ke]===void 0&&ge!==void 0?ge[ke]:M[ke])}var ke=arguments.length-2;if(ke===1)ue.children=se;else if(1<ke){ge=Array(ke);for(var ot=0;ot<ke;ot++)ge[ot]=arguments[ot+2];ue.children=ge}return{$$typeof:r,type:v.type,key:pe,ref:me,props:ue,_owner:ye}},le.createContext=function(v){return v={$$typeof:b,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:h,_context:v},v.Consumer=v},le.createElement=$,le.createFactory=function(v){var M=$.bind(null,v);return M.type=v,M},le.createRef=function(){return{current:null}},le.forwardRef=function(v){return{$$typeof:j,render:v}},le.isValidElement=ce,le.lazy=function(v){return{$$typeof:N,_payload:{_status:-1,_result:v},_init:Ye}},le.memo=function(v,M){return{$$typeof:k,type:v,compare:M===void 0?null:M}},le.startTransition=function(v){var M=D.transition;D.transition={};try{v()}finally{D.transition=M}},le.unstable_act=B,le.useCallback=function(v,M){return Ne.current.useCallback(v,M)},le.useContext=function(v){return Ne.current.useContext(v)},le.useDebugValue=function(){},le.useDeferredValue=function(v){return Ne.current.useDeferredValue(v)},le.useEffect=function(v,M){return Ne.current.useEffect(v,M)},le.useId=function(){return Ne.current.useId()},le.useImperativeHandle=function(v,M,se){return Ne.current.useImperativeHandle(v,M,se)},le.useInsertionEffect=function(v,M){return Ne.current.useInsertionEffect(v,M)},le.useLayoutEffect=function(v,M){return Ne.current.useLayoutEffect(v,M)},le.useMemo=function(v,M){return Ne.current.useMemo(v,M)},le.useReducer=function(v,M,se){return Ne.current.useReducer(v,M,se)},le.useRef=function(v){return Ne.current.useRef(v)},le.useState=function(v){return Ne.current.useState(v)},le.useSyncExternalStore=function(v,M,se){return Ne.current.useSyncExternalStore(v,M,se)},le.useTransition=function(){return Ne.current.useTransition()},le.version="18.3.1",le}var gc;function us(){return gc||(gc=1,Ki.exports=Jf()),Ki.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xc;function Zf(){if(xc)return qn;xc=1;var r=us(),u=Symbol.for("react.element"),s=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function b(j,x,k){var N,T={},E=null,F=null;k!==void 0&&(E=""+k),x.key!==void 0&&(E=""+x.key),x.ref!==void 0&&(F=x.ref);for(N in x)f.call(x,N)&&!h.hasOwnProperty(N)&&(T[N]=x[N]);if(j&&j.defaultProps)for(N in x=j.defaultProps,x)T[N]===void 0&&(T[N]=x[N]);return{$$typeof:u,type:j,key:E,ref:F,props:T,_owner:d.current}}return qn.Fragment=s,qn.jsx=b,qn.jsxs=b,qn}var vc;function ep(){return vc||(vc=1,Yi.exports=Zf()),Yi.exports}var c=ep();const tp="simulador-vinheta-muda",cs=()=>{try{return localStorage.getItem(tp)==="1"}catch{return!1}};let Rn=null;const op=()=>{if(typeof window>"u")return null;if(!Rn){const r=window.AudioContext||window.webkitAudioContext;if(!r)return null;Rn=new r}return Rn.state==="suspended"&&Rn.resume(),Rn};function Wo(r,u,s,f,d="sine"){const h=op();if(!h)return;const b=h.currentTime+u,j=h.createOscillator(),x=h.createGain();j.type=d,j.frequency.setValueAtTime(r,b),x.gain.setValueAtTime(1e-4,b),x.gain.exponentialRampToValueAtTime(f,b+.005),x.gain.exponentialRampToValueAtTime(1e-4,b+s),j.connect(x).connect(h.destination),j.start(b),j.stop(b+s+.02)}function np(){cs()||(Wo(1800,0,.025,.05,"square"),Wo(900,.004,.03,.04,"triangle"))}function Xi(){cs()||(Wo(1318.5,0,.9,.12),Wo(2637,0,.5,.04),Wo(1975.5,.01,.6,.03))}function rp(){cs()||[523.3,659.3,784,1046.5].forEach(r=>Wo(r,0,.7,.06,"triangle"))}let yc=!1;function ap(){if(yc||typeof window>"u")return;yc=!0,document.addEventListener("pointerdown",u=>{var f,d;const s=(d=(f=u.target)==null?void 0:f.closest)==null?void 0:d.call(f,'button, a, label, select, input, [role="button"], .browser-button, .toolbar-button');s&&!s.disabled&&np()},!0);const r=window.alert.bind(window);window.alert=u=>{rp(),window.setTimeout(()=>r(u),30)}}var W=us();const ip=Rc(W);var Yr={},Ji={exports:{}},tt={},Zi={exports:{}},es={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wc;function sp(){return wc||(wc=1,(function(r){function u(D,Z){var B=D.length;D.push(Z);e:for(;0<B;){var v=B-1>>>1,M=D[v];if(0<d(M,Z))D[v]=Z,D[B]=M,B=v;else break e}}function s(D){return D.length===0?null:D[0]}function f(D){if(D.length===0)return null;var Z=D[0],B=D.pop();if(B!==Z){D[0]=B;e:for(var v=0,M=D.length,se=M>>>1;v<se;){var ue=2*(v+1)-1,pe=D[ue],me=ue+1,ye=D[me];if(0>d(pe,B))me<M&&0>d(ye,pe)?(D[v]=ye,D[me]=B,v=me):(D[v]=pe,D[ue]=B,v=ue);else if(me<M&&0>d(ye,B))D[v]=ye,D[me]=B,v=me;else break e}}return Z}function d(D,Z){var B=D.sortIndex-Z.sortIndex;return B!==0?B:D.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;r.unstable_now=function(){return h.now()}}else{var b=Date,j=b.now();r.unstable_now=function(){return b.now()-j}}var x=[],k=[],N=1,T=null,E=3,F=!1,q=!1,I=!1,R=typeof setTimeout=="function"?setTimeout:null,ee=typeof clearTimeout=="function"?clearTimeout:null,ne=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ie(D){for(var Z=s(k);Z!==null;){if(Z.callback===null)f(k);else if(Z.startTime<=D)f(k),Z.sortIndex=Z.expirationTime,u(x,Z);else break;Z=s(k)}}function ae(D){if(I=!1,ie(D),!q)if(s(x)!==null)q=!0,Ye(J);else{var Z=s(k);Z!==null&&Ne(ae,Z.startTime-D)}}function J(D,Z){q=!1,I&&(I=!1,ee($),$=-1),F=!0;var B=E;try{for(ie(Z),T=s(x);T!==null&&(!(T.expirationTime>Z)||D&&!de());){var v=T.callback;if(typeof v=="function"){T.callback=null,E=T.priorityLevel;var M=v(T.expirationTime<=Z);Z=r.unstable_now(),typeof M=="function"?T.callback=M:T===s(x)&&f(x),ie(Z)}else f(x);T=s(x)}if(T!==null)var se=!0;else{var ue=s(k);ue!==null&&Ne(ae,ue.startTime-Z),se=!1}return se}finally{T=null,E=B,F=!1}}var te=!1,G=null,$=-1,X=5,ce=-1;function de(){return!(r.unstable_now()-ce<X)}function st(){if(G!==null){var D=r.unstable_now();ce=D;var Z=!0;try{Z=G(!0,D)}finally{Z?Qe():(te=!1,G=null)}}else te=!1}var Qe;if(typeof ne=="function")Qe=function(){ne(st)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ve=re.port2;re.port1.onmessage=st,Qe=function(){ve.postMessage(null)}}else Qe=function(){R(st,0)};function Ye(D){G=D,te||(te=!0,Qe())}function Ne(D,Z){$=R(function(){D(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_continueExecution=function(){q||F||(q=!0,Ye(J))},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return s(x)},r.unstable_next=function(D){switch(E){case 1:case 2:case 3:var Z=3;break;default:Z=E}var B=E;E=Z;try{return D()}finally{E=B}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(D,Z){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var B=E;E=D;try{return Z()}finally{E=B}},r.unstable_scheduleCallback=function(D,Z,B){var v=r.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?v+B:v):B=v,D){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=B+M,D={id:N++,callback:Z,priorityLevel:D,startTime:B,expirationTime:M,sortIndex:-1},B>v?(D.sortIndex=B,u(k,D),s(x)===null&&D===s(k)&&(I?(ee($),$=-1):I=!0,Ne(ae,B-v))):(D.sortIndex=M,u(x,D),q||F||(q=!0,Ye(J))),D},r.unstable_shouldYield=de,r.unstable_wrapCallback=function(D){var Z=E;return function(){var B=E;E=Z;try{return D.apply(this,arguments)}finally{E=B}}}})(es)),es}var bc;function lp(){return bc||(bc=1,Zi.exports=sp()),Zi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sc;function up(){if(Sc)return tt;Sc=1;var r=us(),u=lp();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,o=1;o<arguments.length;o++)t+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function h(e,t){b(e,t),b(e+"Capture",t)}function b(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},T={};function E(e){return x.call(T,e)?!0:x.call(N,e)?!1:k.test(e)?T[e]=!0:(N[e]=!0,!1)}function F(e,t,o,n){if(o!==null&&o.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:o!==null?!o.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function q(e,t,o,n){if(t===null||typeof t>"u"||F(e,t,o,n))return!0;if(n)return!1;if(o!==null)switch(o.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function I(e,t,o,n,a,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=o,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new I(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new I(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new I(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new I(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new I(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new I(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new I(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new I(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new I(e,5,!1,e.toLowerCase(),null,!1,!1)});var ee=/[\-:]([a-z])/g;function ne(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ee,ne);R[t]=new I(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ee,ne);R[t]=new I(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ee,ne);R[t]=new I(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new I(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new I("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new I(e,1,!1,e.toLowerCase(),null,!0,!0)});function ie(e,t,o,n){var a=R.hasOwnProperty(t)?R[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(q(t,o,a,n)&&(o=null),n||a===null?E(t)&&(o===null?e.removeAttribute(t):e.setAttribute(t,""+o)):a.mustUseProperty?e[a.propertyName]=o===null?a.type===3?!1:"":o:(t=a.attributeName,n=a.attributeNamespace,o===null?e.removeAttribute(t):(a=a.type,o=a===3||a===4&&o===!0?"":""+o,n?e.setAttributeNS(n,t,o):e.setAttribute(t,o))))}var ae=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,J=Symbol.for("react.element"),te=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),ce=Symbol.for("react.provider"),de=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),ve=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Ne=Symbol.for("react.offscreen"),D=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,v;function M(e){if(v===void 0)try{throw Error()}catch(o){var t=o.stack.trim().match(/\n( *(at )?)/);v=t&&t[1]||""}return`
`+v+e}var se=!1;function ue(e,t){if(!e||se)return"";se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(S){var n=S}Reflect.construct(e,[],t)}else{try{t.call()}catch(S){n=S}e.call(t.prototype)}else{try{throw Error()}catch(S){n=S}e()}}catch(S){if(S&&n&&typeof S.stack=="string"){for(var a=S.stack.split(`
`),i=n.stack.split(`
`),l=a.length-1,p=i.length-1;1<=l&&0<=p&&a[l]!==i[p];)p--;for(;1<=l&&0<=p;l--,p--)if(a[l]!==i[p]){if(l!==1||p!==1)do if(l--,p--,0>p||a[l]!==i[p]){var m=`
`+a[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=p);break}}}finally{se=!1,Error.prepareStackTrace=o}return(e=e?e.displayName||e.name:"")?M(e):""}function pe(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=ue(e.type,!1),e;case 11:return e=ue(e.type.render,!1),e;case 1:return e=ue(e.type,!0),e;default:return""}}function me(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case te:return"Portal";case X:return"Profiler";case $:return"StrictMode";case Qe:return"Suspense";case re:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case de:return(e.displayName||"Context")+".Consumer";case ce:return(e._context.displayName||"Context")+".Provider";case st:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ve:return t=e.displayName||null,t!==null?t:me(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}function ye(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(t);case 8:return t===$?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ge(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ot(e){var t=ke(e)?"checked":"value",o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var a=o.get,i=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){n=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function In(e){e._valueTracker||(e._valueTracker=ot(e))}function bs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var o=t.getValue(),n="";return e&&(n=ke(e)?e.checked?"true":"false":e.value),e=n,e!==o?(t.setValue(e),!0):!1}function Ln(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function oa(e,t){var o=t.checked;return B({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??e._wrapperState.initialChecked})}function Ss(e,t){var o=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;o=ge(t.value!=null?t.value:o),e._wrapperState={initialChecked:n,initialValue:o,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ks(e,t){t=t.checked,t!=null&&ie(e,"checked",t,!1)}function na(e,t){ks(e,t);var o=ge(t.value),n=t.type;if(o!=null)n==="number"?(o===0&&e.value===""||e.value!=o)&&(e.value=""+o):e.value!==""+o&&(e.value=""+o);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ra(e,t.type,o):t.hasOwnProperty("defaultValue")&&ra(e,t.type,ge(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function js(e,t,o){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,o||t===e.value||(e.value=t),e.defaultValue=t}o=e.name,o!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,o!==""&&(e.name=o)}function ra(e,t,o){(t!=="number"||Ln(e.ownerDocument)!==e)&&(o==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+o&&(e.defaultValue=""+o))}var Yo=Array.isArray;function bo(e,t,o,n){if(e=e.options,t){t={};for(var a=0;a<o.length;a++)t["$"+o[a]]=!0;for(o=0;o<e.length;o++)a=t.hasOwnProperty("$"+e[o].value),e[o].selected!==a&&(e[o].selected=a),a&&n&&(e[o].defaultSelected=!0)}else{for(o=""+ge(o),t=null,a=0;a<e.length;a++){if(e[a].value===o){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function aa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return B({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Cs(e,t){var o=t.value;if(o==null){if(o=t.children,t=t.defaultValue,o!=null){if(t!=null)throw Error(s(92));if(Yo(o)){if(1<o.length)throw Error(s(93));o=o[0]}t=o}t==null&&(t=""),o=t}e._wrapperState={initialValue:ge(o)}}function Es(e,t){var o=ge(t.value),n=ge(t.defaultValue);o!=null&&(o=""+o,o!==e.value&&(e.value=o),t.defaultValue==null&&e.defaultValue!==o&&(e.defaultValue=o)),n!=null&&(e.defaultValue=""+n)}function Ns(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ia(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Bn,zs=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,o,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,o,n,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Bn=Bn||document.createElement("div"),Bn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Bn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Ko(e,t){if(t){var o=e.firstChild;if(o&&o===e.lastChild&&o.nodeType===3){o.nodeValue=t;return}}e.textContent=t}var Xo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},td=["Webkit","ms","Moz","O"];Object.keys(Xo).forEach(function(e){td.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xo[t]=Xo[e]})});function Ms(e,t,o){return t==null||typeof t=="boolean"||t===""?"":o||typeof t!="number"||t===0||Xo.hasOwnProperty(e)&&Xo[e]?(""+t).trim():t+"px"}function As(e,t){e=e.style;for(var o in t)if(t.hasOwnProperty(o)){var n=o.indexOf("--")===0,a=Ms(o,t[o],n);o==="float"&&(o="cssFloat"),n?e.setProperty(o,a):e[o]=a}}var od=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function sa(e,t){if(t){if(od[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function la(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ua=null;function ca(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var da=null,So=null,ko=null;function Ps(e){if(e=wn(e)){if(typeof da!="function")throw Error(s(280));var t=e.stateNode;t&&(t=cr(t),da(e.stateNode,e.type,t))}}function _s(e){So?ko?ko.push(e):ko=[e]:So=e}function Ts(){if(So){var e=So,t=ko;if(ko=So=null,Ps(e),t)for(e=0;e<t.length;e++)Ps(t[e])}}function qs(e,t){return e(t)}function Rs(){}var fa=!1;function Ds(e,t,o){if(fa)return e(t,o);fa=!0;try{return qs(e,t,o)}finally{fa=!1,(So!==null||ko!==null)&&(Rs(),Ts())}}function Jo(e,t){var o=e.stateNode;if(o===null)return null;var n=cr(o);if(n===null)return null;o=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(o&&typeof o!="function")throw Error(s(231,t,typeof o));return o}var pa=!1;if(j)try{var Zo={};Object.defineProperty(Zo,"passive",{get:function(){pa=!0}}),window.addEventListener("test",Zo,Zo),window.removeEventListener("test",Zo,Zo)}catch{pa=!1}function nd(e,t,o,n,a,i,l,p,m){var S=Array.prototype.slice.call(arguments,3);try{t.apply(o,S)}catch(A){this.onError(A)}}var en=!1,Hn=null,Vn=!1,ma=null,rd={onError:function(e){en=!0,Hn=e}};function ad(e,t,o,n,a,i,l,p,m){en=!1,Hn=null,nd.apply(rd,arguments)}function id(e,t,o,n,a,i,l,p,m){if(ad.apply(this,arguments),en){if(en){var S=Hn;en=!1,Hn=null}else throw Error(s(198));Vn||(Vn=!0,ma=S)}}function io(e){var t=e,o=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(o=t.return),e=t.return;while(e)}return t.tag===3?o:null}function Os(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Is(e){if(io(e)!==e)throw Error(s(188))}function sd(e){var t=e.alternate;if(!t){if(t=io(e),t===null)throw Error(s(188));return t!==e?null:e}for(var o=e,n=t;;){var a=o.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){o=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===o)return Is(a),e;if(i===n)return Is(a),t;i=i.sibling}throw Error(s(188))}if(o.return!==n.return)o=a,n=i;else{for(var l=!1,p=a.child;p;){if(p===o){l=!0,o=a,n=i;break}if(p===n){l=!0,n=a,o=i;break}p=p.sibling}if(!l){for(p=i.child;p;){if(p===o){l=!0,o=i,n=a;break}if(p===n){l=!0,n=i,o=a;break}p=p.sibling}if(!l)throw Error(s(189))}}if(o.alternate!==n)throw Error(s(190))}if(o.tag!==3)throw Error(s(188));return o.stateNode.current===o?e:t}function Ls(e){return e=sd(e),e!==null?Bs(e):null}function Bs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Bs(e);if(t!==null)return t;e=e.sibling}return null}var Hs=u.unstable_scheduleCallback,Vs=u.unstable_cancelCallback,ld=u.unstable_shouldYield,ud=u.unstable_requestPaint,Me=u.unstable_now,cd=u.unstable_getCurrentPriorityLevel,ha=u.unstable_ImmediatePriority,$s=u.unstable_UserBlockingPriority,$n=u.unstable_NormalPriority,dd=u.unstable_LowPriority,Us=u.unstable_IdlePriority,Un=null,St=null;function fd(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Un,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:hd,pd=Math.log,md=Math.LN2;function hd(e){return e>>>=0,e===0?32:31-(pd(e)/md|0)|0}var Qn=64,Wn=4194304;function tn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gn(e,t){var o=e.pendingLanes;if(o===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,l=o&268435455;if(l!==0){var p=l&~a;p!==0?n=tn(p):(i&=l,i!==0&&(n=tn(i)))}else l=o&~a,l!==0?n=tn(l):i!==0&&(n=tn(i));if(n===0)return 0;if(t!==0&&t!==n&&(t&a)===0&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if((n&4)!==0&&(n|=o&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)o=31-ht(t),a=1<<o,n|=e[o],t&=~a;return n}function gd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xd(e,t){for(var o=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-ht(i),p=1<<l,m=a[l];m===-1?((p&o)===0||(p&n)!==0)&&(a[l]=gd(p,t)):m<=t&&(e.expiredLanes|=p),i&=~p}}function ga(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Qs(){var e=Qn;return Qn<<=1,(Qn&4194240)===0&&(Qn=64),e}function xa(e){for(var t=[],o=0;31>o;o++)t.push(e);return t}function on(e,t,o){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=o}function vd(e,t){var o=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<o;){var a=31-ht(o),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,o&=~i}}function va(e,t){var o=e.entangledLanes|=t;for(e=e.entanglements;o;){var n=31-ht(o),a=1<<n;a&t|e[n]&t&&(e[n]|=t),o&=~a}}var xe=0;function Ws(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Gs,ya,Ys,Ks,Xs,wa=!1,Yn=[],It=null,Lt=null,Bt=null,nn=new Map,rn=new Map,Ht=[],yd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Js(e,t){switch(e){case"focusin":case"focusout":It=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":nn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rn.delete(t.pointerId)}}function an(e,t,o,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:o,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=wn(t),t!==null&&ya(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function wd(e,t,o,n,a){switch(t){case"focusin":return It=an(It,e,t,o,n,a),!0;case"dragenter":return Lt=an(Lt,e,t,o,n,a),!0;case"mouseover":return Bt=an(Bt,e,t,o,n,a),!0;case"pointerover":var i=a.pointerId;return nn.set(i,an(nn.get(i)||null,e,t,o,n,a)),!0;case"gotpointercapture":return i=a.pointerId,rn.set(i,an(rn.get(i)||null,e,t,o,n,a)),!0}return!1}function Zs(e){var t=so(e.target);if(t!==null){var o=io(t);if(o!==null){if(t=o.tag,t===13){if(t=Os(o),t!==null){e.blockedOn=t,Xs(e.priority,function(){Ys(o)});return}}else if(t===3&&o.stateNode.current.memoizedState.isDehydrated){e.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var o=Sa(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(o===null){o=e.nativeEvent;var n=new o.constructor(o.type,o);ua=n,o.target.dispatchEvent(n),ua=null}else return t=wn(o),t!==null&&ya(t),e.blockedOn=o,!1;t.shift()}return!0}function el(e,t,o){Kn(e)&&o.delete(t)}function bd(){wa=!1,It!==null&&Kn(It)&&(It=null),Lt!==null&&Kn(Lt)&&(Lt=null),Bt!==null&&Kn(Bt)&&(Bt=null),nn.forEach(el),rn.forEach(el)}function sn(e,t){e.blockedOn===t&&(e.blockedOn=null,wa||(wa=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,bd)))}function ln(e){function t(a){return sn(a,e)}if(0<Yn.length){sn(Yn[0],e);for(var o=1;o<Yn.length;o++){var n=Yn[o];n.blockedOn===e&&(n.blockedOn=null)}}for(It!==null&&sn(It,e),Lt!==null&&sn(Lt,e),Bt!==null&&sn(Bt,e),nn.forEach(t),rn.forEach(t),o=0;o<Ht.length;o++)n=Ht[o],n.blockedOn===e&&(n.blockedOn=null);for(;0<Ht.length&&(o=Ht[0],o.blockedOn===null);)Zs(o),o.blockedOn===null&&Ht.shift()}var jo=ae.ReactCurrentBatchConfig,Xn=!0;function Sd(e,t,o,n){var a=xe,i=jo.transition;jo.transition=null;try{xe=1,ba(e,t,o,n)}finally{xe=a,jo.transition=i}}function kd(e,t,o,n){var a=xe,i=jo.transition;jo.transition=null;try{xe=4,ba(e,t,o,n)}finally{xe=a,jo.transition=i}}function ba(e,t,o,n){if(Xn){var a=Sa(e,t,o,n);if(a===null)Ia(e,t,n,Jn,o),Js(e,n);else if(wd(a,e,t,o,n))n.stopPropagation();else if(Js(e,n),t&4&&-1<yd.indexOf(e)){for(;a!==null;){var i=wn(a);if(i!==null&&Gs(i),i=Sa(e,t,o,n),i===null&&Ia(e,t,n,Jn,o),i===a)break;a=i}a!==null&&n.stopPropagation()}else Ia(e,t,n,null,o)}}var Jn=null;function Sa(e,t,o,n){if(Jn=null,e=ca(n),e=so(e),e!==null)if(t=io(e),t===null)e=null;else if(o=t.tag,o===13){if(e=Os(t),e!==null)return e;e=null}else if(o===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Jn=e,null}function tl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cd()){case ha:return 1;case $s:return 4;case $n:case dd:return 16;case Us:return 536870912;default:return 16}default:return 16}}var Vt=null,ka=null,Zn=null;function ol(){if(Zn)return Zn;var e,t=ka,o=t.length,n,a="value"in Vt?Vt.value:Vt.textContent,i=a.length;for(e=0;e<o&&t[e]===a[e];e++);var l=o-e;for(n=1;n<=l&&t[o-n]===a[i-n];n++);return Zn=a.slice(e,1<n?1-n:void 0)}function er(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function tr(){return!0}function nl(){return!1}function nt(e){function t(o,n,a,i,l){this._reactName=o,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(o=e[p],this[p]=o?o(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?tr:nl,this.isPropagationStopped=nl,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=tr)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=tr)},persist:function(){},isPersistent:tr}),t}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ja=nt(Co),un=B({},Co,{view:0,detail:0}),jd=nt(un),Ca,Ea,cn,or=B({},un,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cn&&(cn&&e.type==="mousemove"?(Ca=e.screenX-cn.screenX,Ea=e.screenY-cn.screenY):Ea=Ca=0,cn=e),Ca)},movementY:function(e){return"movementY"in e?e.movementY:Ea}}),rl=nt(or),Cd=B({},or,{dataTransfer:0}),Ed=nt(Cd),Nd=B({},un,{relatedTarget:0}),Na=nt(Nd),Fd=B({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),zd=nt(Fd),Md=B({},Co,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ad=nt(Md),Pd=B({},Co,{data:0}),al=nt(Pd),_d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Td={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qd[e])?!!t[e]:!1}function Fa(){return Rd}var Dd=B({},un,{key:function(e){if(e.key){var t=_d[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=er(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Td[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fa,charCode:function(e){return e.type==="keypress"?er(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?er(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Od=nt(Dd),Id=B({},or,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),il=nt(Id),Ld=B({},un,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fa}),Bd=nt(Ld),Hd=B({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vd=nt(Hd),$d=B({},or,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ud=nt($d),Qd=[9,13,27,32],za=j&&"CompositionEvent"in window,dn=null;j&&"documentMode"in document&&(dn=document.documentMode);var Wd=j&&"TextEvent"in window&&!dn,sl=j&&(!za||dn&&8<dn&&11>=dn),ll=" ",ul=!1;function cl(e,t){switch(e){case"keyup":return Qd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Eo=!1;function Gd(e,t){switch(e){case"compositionend":return dl(t);case"keypress":return t.which!==32?null:(ul=!0,ll);case"textInput":return e=t.data,e===ll&&ul?null:e;default:return null}}function Yd(e,t){if(Eo)return e==="compositionend"||!za&&cl(e,t)?(e=ol(),Zn=ka=Vt=null,Eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return sl&&t.locale!=="ko"?null:t.data;default:return null}}var Kd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Kd[e.type]:t==="textarea"}function pl(e,t,o,n){_s(n),t=sr(t,"onChange"),0<t.length&&(o=new ja("onChange","change",null,o,n),e.push({event:o,listeners:t}))}var fn=null,pn=null;function Xd(e){Al(e,0)}function nr(e){var t=Ao(e);if(bs(t))return e}function Jd(e,t){if(e==="change")return t}var ml=!1;if(j){var Ma;if(j){var Aa="oninput"in document;if(!Aa){var hl=document.createElement("div");hl.setAttribute("oninput","return;"),Aa=typeof hl.oninput=="function"}Ma=Aa}else Ma=!1;ml=Ma&&(!document.documentMode||9<document.documentMode)}function gl(){fn&&(fn.detachEvent("onpropertychange",xl),pn=fn=null)}function xl(e){if(e.propertyName==="value"&&nr(pn)){var t=[];pl(t,pn,e,ca(e)),Ds(Xd,t)}}function Zd(e,t,o){e==="focusin"?(gl(),fn=t,pn=o,fn.attachEvent("onpropertychange",xl)):e==="focusout"&&gl()}function ef(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nr(pn)}function tf(e,t){if(e==="click")return nr(t)}function of(e,t){if(e==="input"||e==="change")return nr(t)}function nf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:nf;function mn(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var o=Object.keys(e),n=Object.keys(t);if(o.length!==n.length)return!1;for(n=0;n<o.length;n++){var a=o[n];if(!x.call(t,a)||!gt(e[a],t[a]))return!1}return!0}function vl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yl(e,t){var o=vl(e);e=0;for(var n;o;){if(o.nodeType===3){if(n=e+o.textContent.length,e<=t&&n>=t)return{node:o,offset:t-e};e=n}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=vl(o)}}function wl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function bl(){for(var e=window,t=Ln();t instanceof e.HTMLIFrameElement;){try{var o=typeof t.contentWindow.location.href=="string"}catch{o=!1}if(o)e=t.contentWindow;else break;t=Ln(e.document)}return t}function Pa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function rf(e){var t=bl(),o=e.focusedElem,n=e.selectionRange;if(t!==o&&o&&o.ownerDocument&&wl(o.ownerDocument.documentElement,o)){if(n!==null&&Pa(o)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in o)o.selectionStart=t,o.selectionEnd=Math.min(e,o.value.length);else if(e=(t=o.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=o.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=yl(o,i);var l=yl(o,n);a&&l&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=o;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<t.length;o++)e=t[o],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var af=j&&"documentMode"in document&&11>=document.documentMode,No=null,_a=null,hn=null,Ta=!1;function Sl(e,t,o){var n=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ta||No==null||No!==Ln(n)||(n=No,"selectionStart"in n&&Pa(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),hn&&mn(hn,n)||(hn=n,n=sr(_a,"onSelect"),0<n.length&&(t=new ja("onSelect","select",null,t,o),e.push({event:t,listeners:n}),t.target=No)))}function rr(e,t){var o={};return o[e.toLowerCase()]=t.toLowerCase(),o["Webkit"+e]="webkit"+t,o["Moz"+e]="moz"+t,o}var Fo={animationend:rr("Animation","AnimationEnd"),animationiteration:rr("Animation","AnimationIteration"),animationstart:rr("Animation","AnimationStart"),transitionend:rr("Transition","TransitionEnd")},qa={},kl={};j&&(kl=document.createElement("div").style,"AnimationEvent"in window||(delete Fo.animationend.animation,delete Fo.animationiteration.animation,delete Fo.animationstart.animation),"TransitionEvent"in window||delete Fo.transitionend.transition);function ar(e){if(qa[e])return qa[e];if(!Fo[e])return e;var t=Fo[e],o;for(o in t)if(t.hasOwnProperty(o)&&o in kl)return qa[e]=t[o];return e}var jl=ar("animationend"),Cl=ar("animationiteration"),El=ar("animationstart"),Nl=ar("transitionend"),Fl=new Map,zl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $t(e,t){Fl.set(e,t),h(t,[e])}for(var Ra=0;Ra<zl.length;Ra++){var Da=zl[Ra],sf=Da.toLowerCase(),lf=Da[0].toUpperCase()+Da.slice(1);$t(sf,"on"+lf)}$t(jl,"onAnimationEnd"),$t(Cl,"onAnimationIteration"),$t(El,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(Nl,"onTransitionEnd"),b("onMouseEnter",["mouseout","mouseover"]),b("onMouseLeave",["mouseout","mouseover"]),b("onPointerEnter",["pointerout","pointerover"]),b("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uf=new Set("cancel close invalid load scroll toggle".split(" ").concat(gn));function Ml(e,t,o){var n=e.type||"unknown-event";e.currentTarget=o,id(n,t,void 0,e),e.currentTarget=null}function Al(e,t){t=(t&4)!==0;for(var o=0;o<e.length;o++){var n=e[o],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var l=n.length-1;0<=l;l--){var p=n[l],m=p.instance,S=p.currentTarget;if(p=p.listener,m!==i&&a.isPropagationStopped())break e;Ml(a,p,S),i=m}else for(l=0;l<n.length;l++){if(p=n[l],m=p.instance,S=p.currentTarget,p=p.listener,m!==i&&a.isPropagationStopped())break e;Ml(a,p,S),i=m}}}if(Vn)throw e=ma,Vn=!1,ma=null,e}function be(e,t){var o=t[Ua];o===void 0&&(o=t[Ua]=new Set);var n=e+"__bubble";o.has(n)||(Pl(t,e,2,!1),o.add(n))}function Oa(e,t,o){var n=0;t&&(n|=4),Pl(o,e,n,t)}var ir="_reactListening"+Math.random().toString(36).slice(2);function xn(e){if(!e[ir]){e[ir]=!0,f.forEach(function(o){o!=="selectionchange"&&(uf.has(o)||Oa(o,!1,e),Oa(o,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ir]||(t[ir]=!0,Oa("selectionchange",!1,t))}}function Pl(e,t,o,n){switch(tl(t)){case 1:var a=Sd;break;case 4:a=kd;break;default:a=ba}o=a.bind(null,t,o,e),a=void 0,!pa||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,o,{capture:!0,passive:a}):e.addEventListener(t,o,!0):a!==void 0?e.addEventListener(t,o,{passive:a}):e.addEventListener(t,o,!1)}function Ia(e,t,o,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var p=n.stateNode.containerInfo;if(p===a||p.nodeType===8&&p.parentNode===a)break;if(l===4)for(l=n.return;l!==null;){var m=l.tag;if((m===3||m===4)&&(m=l.stateNode.containerInfo,m===a||m.nodeType===8&&m.parentNode===a))return;l=l.return}for(;p!==null;){if(l=so(p),l===null)return;if(m=l.tag,m===5||m===6){n=i=l;continue e}p=p.parentNode}}n=n.return}Ds(function(){var S=i,A=ca(o),P=[];e:{var z=Fl.get(e);if(z!==void 0){var O=ja,H=e;switch(e){case"keypress":if(er(o)===0)break e;case"keydown":case"keyup":O=Od;break;case"focusin":H="focus",O=Na;break;case"focusout":H="blur",O=Na;break;case"beforeblur":case"afterblur":O=Na;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=rl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=Ed;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Bd;break;case jl:case Cl:case El:O=zd;break;case Nl:O=Vd;break;case"scroll":O=jd;break;case"wheel":O=Ud;break;case"copy":case"cut":case"paste":O=Ad;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=il}var V=(t&4)!==0,Ae=!V&&e==="scroll",y=V?z!==null?z+"Capture":null:z;V=[];for(var g=S,w;g!==null;){w=g;var _=w.stateNode;if(w.tag===5&&_!==null&&(w=_,y!==null&&(_=Jo(g,y),_!=null&&V.push(vn(g,_,w)))),Ae)break;g=g.return}0<V.length&&(z=new O(z,H,null,o,A),P.push({event:z,listeners:V}))}}if((t&7)===0){e:{if(z=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",z&&o!==ua&&(H=o.relatedTarget||o.fromElement)&&(so(H)||H[Mt]))break e;if((O||z)&&(z=A.window===A?A:(z=A.ownerDocument)?z.defaultView||z.parentWindow:window,O?(H=o.relatedTarget||o.toElement,O=S,H=H?so(H):null,H!==null&&(Ae=io(H),H!==Ae||H.tag!==5&&H.tag!==6)&&(H=null)):(O=null,H=S),O!==H)){if(V=rl,_="onMouseLeave",y="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(V=il,_="onPointerLeave",y="onPointerEnter",g="pointer"),Ae=O==null?z:Ao(O),w=H==null?z:Ao(H),z=new V(_,g+"leave",O,o,A),z.target=Ae,z.relatedTarget=w,_=null,so(A)===S&&(V=new V(y,g+"enter",H,o,A),V.target=w,V.relatedTarget=Ae,_=V),Ae=_,O&&H)t:{for(V=O,y=H,g=0,w=V;w;w=zo(w))g++;for(w=0,_=y;_;_=zo(_))w++;for(;0<g-w;)V=zo(V),g--;for(;0<w-g;)y=zo(y),w--;for(;g--;){if(V===y||y!==null&&V===y.alternate)break t;V=zo(V),y=zo(y)}V=null}else V=null;O!==null&&_l(P,z,O,V,!1),H!==null&&Ae!==null&&_l(P,Ae,H,V,!0)}}e:{if(z=S?Ao(S):window,O=z.nodeName&&z.nodeName.toLowerCase(),O==="select"||O==="input"&&z.type==="file")var U=Jd;else if(fl(z))if(ml)U=of;else{U=ef;var Y=Zd}else(O=z.nodeName)&&O.toLowerCase()==="input"&&(z.type==="checkbox"||z.type==="radio")&&(U=tf);if(U&&(U=U(e,S))){pl(P,U,o,A);break e}Y&&Y(e,z,S),e==="focusout"&&(Y=z._wrapperState)&&Y.controlled&&z.type==="number"&&ra(z,"number",z.value)}switch(Y=S?Ao(S):window,e){case"focusin":(fl(Y)||Y.contentEditable==="true")&&(No=Y,_a=S,hn=null);break;case"focusout":hn=_a=No=null;break;case"mousedown":Ta=!0;break;case"contextmenu":case"mouseup":case"dragend":Ta=!1,Sl(P,o,A);break;case"selectionchange":if(af)break;case"keydown":case"keyup":Sl(P,o,A)}var K;if(za)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else Eo?cl(e,o)&&(oe="onCompositionEnd"):e==="keydown"&&o.keyCode===229&&(oe="onCompositionStart");oe&&(sl&&o.locale!=="ko"&&(Eo||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Eo&&(K=ol()):(Vt=A,ka="value"in Vt?Vt.value:Vt.textContent,Eo=!0)),Y=sr(S,oe),0<Y.length&&(oe=new al(oe,e,null,o,A),P.push({event:oe,listeners:Y}),K?oe.data=K:(K=dl(o),K!==null&&(oe.data=K)))),(K=Wd?Gd(e,o):Yd(e,o))&&(S=sr(S,"onBeforeInput"),0<S.length&&(A=new al("onBeforeInput","beforeinput",null,o,A),P.push({event:A,listeners:S}),A.data=K))}Al(P,t)})}function vn(e,t,o){return{instance:e,listener:t,currentTarget:o}}function sr(e,t){for(var o=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Jo(e,o),i!=null&&n.unshift(vn(e,i,a)),i=Jo(e,t),i!=null&&n.push(vn(e,i,a))),e=e.return}return n}function zo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _l(e,t,o,n,a){for(var i=t._reactName,l=[];o!==null&&o!==n;){var p=o,m=p.alternate,S=p.stateNode;if(m!==null&&m===n)break;p.tag===5&&S!==null&&(p=S,a?(m=Jo(o,i),m!=null&&l.unshift(vn(o,m,p))):a||(m=Jo(o,i),m!=null&&l.push(vn(o,m,p)))),o=o.return}l.length!==0&&e.push({event:t,listeners:l})}var cf=/\r\n?/g,df=/\u0000|\uFFFD/g;function Tl(e){return(typeof e=="string"?e:""+e).replace(cf,`
`).replace(df,"")}function lr(e,t,o){if(t=Tl(t),Tl(e)!==t&&o)throw Error(s(425))}function ur(){}var La=null,Ba=null;function Ha(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Va=typeof setTimeout=="function"?setTimeout:void 0,ff=typeof clearTimeout=="function"?clearTimeout:void 0,ql=typeof Promise=="function"?Promise:void 0,pf=typeof queueMicrotask=="function"?queueMicrotask:typeof ql<"u"?function(e){return ql.resolve(null).then(e).catch(mf)}:Va;function mf(e){setTimeout(function(){throw e})}function $a(e,t){var o=t,n=0;do{var a=o.nextSibling;if(e.removeChild(o),a&&a.nodeType===8)if(o=a.data,o==="/$"){if(n===0){e.removeChild(a),ln(t);return}n--}else o!=="$"&&o!=="$?"&&o!=="$!"||n++;o=a}while(o);ln(t)}function Ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Rl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="$"||o==="$!"||o==="$?"){if(t===0)return e;t--}else o==="/$"&&t++}e=e.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),kt="__reactFiber$"+Mo,yn="__reactProps$"+Mo,Mt="__reactContainer$"+Mo,Ua="__reactEvents$"+Mo,hf="__reactListeners$"+Mo,gf="__reactHandles$"+Mo;function so(e){var t=e[kt];if(t)return t;for(var o=e.parentNode;o;){if(t=o[Mt]||o[kt]){if(o=t.alternate,t.child!==null||o!==null&&o.child!==null)for(e=Rl(e);e!==null;){if(o=e[kt])return o;e=Rl(e)}return t}e=o,o=e.parentNode}return null}function wn(e){return e=e[kt]||e[Mt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ao(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function cr(e){return e[yn]||null}var Qa=[],Po=-1;function Qt(e){return{current:e}}function Se(e){0>Po||(e.current=Qa[Po],Qa[Po]=null,Po--)}function we(e,t){Po++,Qa[Po]=e.current,e.current=t}var Wt={},He=Qt(Wt),Ke=Qt(!1),lo=Wt;function _o(e,t){var o=e.type.contextTypes;if(!o)return Wt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in o)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Xe(e){return e=e.childContextTypes,e!=null}function dr(){Se(Ke),Se(He)}function Dl(e,t,o){if(He.current!==Wt)throw Error(s(168));we(He,t),we(Ke,o)}function Ol(e,t,o){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return o;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(s(108,ye(e)||"Unknown",a));return B({},o,n)}function fr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wt,lo=He.current,we(He,e),we(Ke,Ke.current),!0}function Il(e,t,o){var n=e.stateNode;if(!n)throw Error(s(169));o?(e=Ol(e,t,lo),n.__reactInternalMemoizedMergedChildContext=e,Se(Ke),Se(He),we(He,e)):Se(Ke),we(Ke,o)}var At=null,pr=!1,Wa=!1;function Ll(e){At===null?At=[e]:At.push(e)}function xf(e){pr=!0,Ll(e)}function Gt(){if(!Wa&&At!==null){Wa=!0;var e=0,t=xe;try{var o=At;for(xe=1;e<o.length;e++){var n=o[e];do n=n(!0);while(n!==null)}At=null,pr=!1}catch(a){throw At!==null&&(At=At.slice(e+1)),Hs(ha,Gt),a}finally{xe=t,Wa=!1}}return null}var To=[],qo=0,mr=null,hr=0,lt=[],ut=0,uo=null,Pt=1,_t="";function co(e,t){To[qo++]=hr,To[qo++]=mr,mr=e,hr=t}function Bl(e,t,o){lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,uo=e;var n=Pt;e=_t;var a=32-ht(n)-1;n&=~(1<<a),o+=1;var i=32-ht(t)+a;if(30<i){var l=a-a%5;i=(n&(1<<l)-1).toString(32),n>>=l,a-=l,Pt=1<<32-ht(t)+a|o<<a|n,_t=i+e}else Pt=1<<i|o<<a|n,_t=e}function Ga(e){e.return!==null&&(co(e,1),Bl(e,1,0))}function Ya(e){for(;e===mr;)mr=To[--qo],To[qo]=null,hr=To[--qo],To[qo]=null;for(;e===uo;)uo=lt[--ut],lt[ut]=null,_t=lt[--ut],lt[ut]=null,Pt=lt[--ut],lt[ut]=null}var rt=null,at=null,je=!1,xt=null;function Hl(e,t){var o=pt(5,null,null,0);o.elementType="DELETED",o.stateNode=t,o.return=e,t=e.deletions,t===null?(e.deletions=[o],e.flags|=16):t.push(o)}function Vl(e,t){switch(e.tag){case 5:var o=e.type;return t=t.nodeType!==1||o.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,at=Ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(o=uo!==null?{id:Pt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:o,retryLane:1073741824},o=pt(18,null,null,0),o.stateNode=t,o.return=e,e.child=o,rt=e,at=null,!0):!1;default:return!1}}function Ka(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Xa(e){if(je){var t=at;if(t){var o=t;if(!Vl(e,t)){if(Ka(e))throw Error(s(418));t=Ut(o.nextSibling);var n=rt;t&&Vl(e,t)?Hl(n,o):(e.flags=e.flags&-4097|2,je=!1,rt=e)}}else{if(Ka(e))throw Error(s(418));e.flags=e.flags&-4097|2,je=!1,rt=e}}}function $l(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function gr(e){if(e!==rt)return!1;if(!je)return $l(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ha(e.type,e.memoizedProps)),t&&(t=at)){if(Ka(e))throw Ul(),Error(s(418));for(;t;)Hl(e,t),t=Ut(t.nextSibling)}if($l(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="/$"){if(t===0){at=Ut(e.nextSibling);break e}t--}else o!=="$"&&o!=="$!"&&o!=="$?"||t++}e=e.nextSibling}at=null}}else at=rt?Ut(e.stateNode.nextSibling):null;return!0}function Ul(){for(var e=at;e;)e=Ut(e.nextSibling)}function Ro(){at=rt=null,je=!1}function Ja(e){xt===null?xt=[e]:xt.push(e)}var vf=ae.ReactCurrentBatchConfig;function bn(e,t,o){if(e=o.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(s(309));var n=o.stateNode}if(!n)throw Error(s(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var p=a.refs;l===null?delete p[i]:p[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!o._owner)throw Error(s(290,e))}return e}function xr(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ql(e){var t=e._init;return t(e._payload)}function Wl(e){function t(y,g){if(e){var w=y.deletions;w===null?(y.deletions=[g],y.flags|=16):w.push(g)}}function o(y,g){if(!e)return null;for(;g!==null;)t(y,g),g=g.sibling;return null}function n(y,g){for(y=new Map;g!==null;)g.key!==null?y.set(g.key,g):y.set(g.index,g),g=g.sibling;return y}function a(y,g){return y=oo(y,g),y.index=0,y.sibling=null,y}function i(y,g,w){return y.index=w,e?(w=y.alternate,w!==null?(w=w.index,w<g?(y.flags|=2,g):w):(y.flags|=2,g)):(y.flags|=1048576,g)}function l(y){return e&&y.alternate===null&&(y.flags|=2),y}function p(y,g,w,_){return g===null||g.tag!==6?(g=Vi(w,y.mode,_),g.return=y,g):(g=a(g,w),g.return=y,g)}function m(y,g,w,_){var U=w.type;return U===G?A(y,g,w.props.children,_,w.key):g!==null&&(g.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&Ql(U)===g.type)?(_=a(g,w.props),_.ref=bn(y,g,w),_.return=y,_):(_=Br(w.type,w.key,w.props,null,y.mode,_),_.ref=bn(y,g,w),_.return=y,_)}function S(y,g,w,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==w.containerInfo||g.stateNode.implementation!==w.implementation?(g=$i(w,y.mode,_),g.return=y,g):(g=a(g,w.children||[]),g.return=y,g)}function A(y,g,w,_,U){return g===null||g.tag!==7?(g=yo(w,y.mode,_,U),g.return=y,g):(g=a(g,w),g.return=y,g)}function P(y,g,w){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Vi(""+g,y.mode,w),g.return=y,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case J:return w=Br(g.type,g.key,g.props,null,y.mode,w),w.ref=bn(y,null,g),w.return=y,w;case te:return g=$i(g,y.mode,w),g.return=y,g;case Ye:var _=g._init;return P(y,_(g._payload),w)}if(Yo(g)||Z(g))return g=yo(g,y.mode,w,null),g.return=y,g;xr(y,g)}return null}function z(y,g,w,_){var U=g!==null?g.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return U!==null?null:p(y,g,""+w,_);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case J:return w.key===U?m(y,g,w,_):null;case te:return w.key===U?S(y,g,w,_):null;case Ye:return U=w._init,z(y,g,U(w._payload),_)}if(Yo(w)||Z(w))return U!==null?null:A(y,g,w,_,null);xr(y,w)}return null}function O(y,g,w,_,U){if(typeof _=="string"&&_!==""||typeof _=="number")return y=y.get(w)||null,p(g,y,""+_,U);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case J:return y=y.get(_.key===null?w:_.key)||null,m(g,y,_,U);case te:return y=y.get(_.key===null?w:_.key)||null,S(g,y,_,U);case Ye:var Y=_._init;return O(y,g,w,Y(_._payload),U)}if(Yo(_)||Z(_))return y=y.get(w)||null,A(g,y,_,U,null);xr(g,_)}return null}function H(y,g,w,_){for(var U=null,Y=null,K=g,oe=g=0,Oe=null;K!==null&&oe<w.length;oe++){K.index>oe?(Oe=K,K=null):Oe=K.sibling;var he=z(y,K,w[oe],_);if(he===null){K===null&&(K=Oe);break}e&&K&&he.alternate===null&&t(y,K),g=i(he,g,oe),Y===null?U=he:Y.sibling=he,Y=he,K=Oe}if(oe===w.length)return o(y,K),je&&co(y,oe),U;if(K===null){for(;oe<w.length;oe++)K=P(y,w[oe],_),K!==null&&(g=i(K,g,oe),Y===null?U=K:Y.sibling=K,Y=K);return je&&co(y,oe),U}for(K=n(y,K);oe<w.length;oe++)Oe=O(K,y,oe,w[oe],_),Oe!==null&&(e&&Oe.alternate!==null&&K.delete(Oe.key===null?oe:Oe.key),g=i(Oe,g,oe),Y===null?U=Oe:Y.sibling=Oe,Y=Oe);return e&&K.forEach(function(no){return t(y,no)}),je&&co(y,oe),U}function V(y,g,w,_){var U=Z(w);if(typeof U!="function")throw Error(s(150));if(w=U.call(w),w==null)throw Error(s(151));for(var Y=U=null,K=g,oe=g=0,Oe=null,he=w.next();K!==null&&!he.done;oe++,he=w.next()){K.index>oe?(Oe=K,K=null):Oe=K.sibling;var no=z(y,K,he.value,_);if(no===null){K===null&&(K=Oe);break}e&&K&&no.alternate===null&&t(y,K),g=i(no,g,oe),Y===null?U=no:Y.sibling=no,Y=no,K=Oe}if(he.done)return o(y,K),je&&co(y,oe),U;if(K===null){for(;!he.done;oe++,he=w.next())he=P(y,he.value,_),he!==null&&(g=i(he,g,oe),Y===null?U=he:Y.sibling=he,Y=he);return je&&co(y,oe),U}for(K=n(y,K);!he.done;oe++,he=w.next())he=O(K,y,oe,he.value,_),he!==null&&(e&&he.alternate!==null&&K.delete(he.key===null?oe:he.key),g=i(he,g,oe),Y===null?U=he:Y.sibling=he,Y=he);return e&&K.forEach(function(Xf){return t(y,Xf)}),je&&co(y,oe),U}function Ae(y,g,w,_){if(typeof w=="object"&&w!==null&&w.type===G&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case J:e:{for(var U=w.key,Y=g;Y!==null;){if(Y.key===U){if(U=w.type,U===G){if(Y.tag===7){o(y,Y.sibling),g=a(Y,w.props.children),g.return=y,y=g;break e}}else if(Y.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&Ql(U)===Y.type){o(y,Y.sibling),g=a(Y,w.props),g.ref=bn(y,Y,w),g.return=y,y=g;break e}o(y,Y);break}else t(y,Y);Y=Y.sibling}w.type===G?(g=yo(w.props.children,y.mode,_,w.key),g.return=y,y=g):(_=Br(w.type,w.key,w.props,null,y.mode,_),_.ref=bn(y,g,w),_.return=y,y=_)}return l(y);case te:e:{for(Y=w.key;g!==null;){if(g.key===Y)if(g.tag===4&&g.stateNode.containerInfo===w.containerInfo&&g.stateNode.implementation===w.implementation){o(y,g.sibling),g=a(g,w.children||[]),g.return=y,y=g;break e}else{o(y,g);break}else t(y,g);g=g.sibling}g=$i(w,y.mode,_),g.return=y,y=g}return l(y);case Ye:return Y=w._init,Ae(y,g,Y(w._payload),_)}if(Yo(w))return H(y,g,w,_);if(Z(w))return V(y,g,w,_);xr(y,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,g!==null&&g.tag===6?(o(y,g.sibling),g=a(g,w),g.return=y,y=g):(o(y,g),g=Vi(w,y.mode,_),g.return=y,y=g),l(y)):o(y,g)}return Ae}var Do=Wl(!0),Gl=Wl(!1),vr=Qt(null),yr=null,Oo=null,Za=null;function ei(){Za=Oo=yr=null}function ti(e){var t=vr.current;Se(vr),e._currentValue=t}function oi(e,t,o){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===o)break;e=e.return}}function Io(e,t){yr=e,Za=Oo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Za!==e)if(e={context:e,memoizedValue:t,next:null},Oo===null){if(yr===null)throw Error(s(308));Oo=e,yr.dependencies={lanes:0,firstContext:e}}else Oo=Oo.next=e;return t}var fo=null;function ni(e){fo===null?fo=[e]:fo.push(e)}function Yl(e,t,o,n){var a=t.interleaved;return a===null?(o.next=o,ni(t)):(o.next=a.next,a.next=o),t.interleaved=o,Tt(e,n)}function Tt(e,t){e.lanes|=t;var o=e.alternate;for(o!==null&&(o.lanes|=t),o=e,e=e.return;e!==null;)e.childLanes|=t,o=e.alternate,o!==null&&(o.childLanes|=t),o=e,e=e.return;return o.tag===3?o.stateNode:null}var Yt=!1;function ri(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function qt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kt(e,t,o){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(fe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,Tt(e,o)}return a=n.interleaved,a===null?(t.next=t,ni(n)):(t.next=a.next,a.next=t),n.interleaved=t,Tt(e,o)}function wr(e,t,o){if(t=t.updateQueue,t!==null&&(t=t.shared,(o&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,va(e,o)}}function Xl(e,t){var o=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,o===n)){var a=null,i=null;if(o=o.firstBaseUpdate,o!==null){do{var l={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};i===null?a=i=l:i=i.next=l,o=o.next}while(o!==null);i===null?a=i=t:i=i.next=t}else a=i=t;o={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=o;return}e=o.lastBaseUpdate,e===null?o.firstBaseUpdate=t:e.next=t,o.lastBaseUpdate=t}function br(e,t,o,n){var a=e.updateQueue;Yt=!1;var i=a.firstBaseUpdate,l=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var m=p,S=m.next;m.next=null,l===null?i=S:l.next=S,l=m;var A=e.alternate;A!==null&&(A=A.updateQueue,p=A.lastBaseUpdate,p!==l&&(p===null?A.firstBaseUpdate=S:p.next=S,A.lastBaseUpdate=m))}if(i!==null){var P=a.baseState;l=0,A=S=m=null,p=i;do{var z=p.lane,O=p.eventTime;if((n&z)===z){A!==null&&(A=A.next={eventTime:O,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var H=e,V=p;switch(z=t,O=o,V.tag){case 1:if(H=V.payload,typeof H=="function"){P=H.call(O,P,z);break e}P=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=V.payload,z=typeof H=="function"?H.call(O,P,z):H,z==null)break e;P=B({},P,z);break e;case 2:Yt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,z=a.effects,z===null?a.effects=[p]:z.push(p))}else O={eventTime:O,lane:z,tag:p.tag,payload:p.payload,callback:p.callback,next:null},A===null?(S=A=O,m=P):A=A.next=O,l|=z;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;z=p,p=z.next,z.next=null,a.lastBaseUpdate=z,a.shared.pending=null}}while(!0);if(A===null&&(m=P),a.baseState=m,a.firstBaseUpdate=S,a.lastBaseUpdate=A,t=a.shared.interleaved,t!==null){a=t;do l|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);ho|=l,e.lanes=l,e.memoizedState=P}}function Jl(e,t,o){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=o,typeof a!="function")throw Error(s(191,a));a.call(n)}}}var Sn={},jt=Qt(Sn),kn=Qt(Sn),jn=Qt(Sn);function po(e){if(e===Sn)throw Error(s(174));return e}function ai(e,t){switch(we(jn,t),we(kn,e),we(jt,Sn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ia(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ia(t,e)}Se(jt),we(jt,t)}function Lo(){Se(jt),Se(kn),Se(jn)}function Zl(e){po(jn.current);var t=po(jt.current),o=ia(t,e.type);t!==o&&(we(kn,e),we(jt,o))}function ii(e){kn.current===e&&(Se(jt),Se(kn))}var Ce=Qt(0);function Sr(e){for(var t=e;t!==null;){if(t.tag===13){var o=t.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var si=[];function li(){for(var e=0;e<si.length;e++)si[e]._workInProgressVersionPrimary=null;si.length=0}var kr=ae.ReactCurrentDispatcher,ui=ae.ReactCurrentBatchConfig,mo=0,Ee=null,Te=null,Re=null,jr=!1,Cn=!1,En=0,yf=0;function Ve(){throw Error(s(321))}function ci(e,t){if(t===null)return!1;for(var o=0;o<t.length&&o<e.length;o++)if(!gt(e[o],t[o]))return!1;return!0}function di(e,t,o,n,a,i){if(mo=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,kr.current=e===null||e.memoizedState===null?kf:jf,e=o(n,a),Cn){i=0;do{if(Cn=!1,En=0,25<=i)throw Error(s(301));i+=1,Re=Te=null,t.updateQueue=null,kr.current=Cf,e=o(n,a)}while(Cn)}if(kr.current=Nr,t=Te!==null&&Te.next!==null,mo=0,Re=Te=Ee=null,jr=!1,t)throw Error(s(300));return e}function fi(){var e=En!==0;return En=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?Ee.memoizedState=Re=e:Re=Re.next=e,Re}function dt(){if(Te===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Re===null?Ee.memoizedState:Re.next;if(t!==null)Re=t,Te=e;else{if(e===null)throw Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Re===null?Ee.memoizedState=Re=e:Re=Re.next=e}return Re}function Nn(e,t){return typeof t=="function"?t(e):t}function pi(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=Te,a=n.baseQueue,i=o.pending;if(i!==null){if(a!==null){var l=a.next;a.next=i.next,i.next=l}n.baseQueue=a=i,o.pending=null}if(a!==null){i=a.next,n=n.baseState;var p=l=null,m=null,S=i;do{var A=S.lane;if((mo&A)===A)m!==null&&(m=m.next={lane:0,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),n=S.hasEagerState?S.eagerState:e(n,S.action);else{var P={lane:A,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null};m===null?(p=m=P,l=n):m=m.next=P,Ee.lanes|=A,ho|=A}S=S.next}while(S!==null&&S!==i);m===null?l=n:m.next=p,gt(n,t.memoizedState)||(Je=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=m,o.lastRenderedState=n}if(e=o.interleaved,e!==null){a=e;do i=a.lane,Ee.lanes|=i,ho|=i,a=a.next;while(a!==e)}else a===null&&(o.lanes=0);return[t.memoizedState,o.dispatch]}function mi(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=o.dispatch,a=o.pending,i=t.memoizedState;if(a!==null){o.pending=null;var l=a=a.next;do i=e(i,l.action),l=l.next;while(l!==a);gt(i,t.memoizedState)||(Je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),o.lastRenderedState=i}return[i,n]}function eu(){}function tu(e,t){var o=Ee,n=dt(),a=t(),i=!gt(n.memoizedState,a);if(i&&(n.memoizedState=a,Je=!0),n=n.queue,hi(ru.bind(null,o,n,e),[e]),n.getSnapshot!==t||i||Re!==null&&Re.memoizedState.tag&1){if(o.flags|=2048,Fn(9,nu.bind(null,o,n,a,t),void 0,null),De===null)throw Error(s(349));(mo&30)!==0||ou(o,t,a)}return a}function ou(e,t,o){e.flags|=16384,e={getSnapshot:t,value:o},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(o=t.stores,o===null?t.stores=[e]:o.push(e))}function nu(e,t,o,n){t.value=o,t.getSnapshot=n,au(t)&&iu(e)}function ru(e,t,o){return o(function(){au(t)&&iu(e)})}function au(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!gt(e,o)}catch{return!0}}function iu(e){var t=Tt(e,1);t!==null&&bt(t,e,1,-1)}function su(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Nn,lastRenderedState:e},t.queue=e,e=e.dispatch=Sf.bind(null,Ee,e),[t.memoizedState,e]}function Fn(e,t,o,n){return e={tag:e,create:t,destroy:o,deps:n,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(o=t.lastEffect,o===null?t.lastEffect=e.next=e:(n=o.next,o.next=e,e.next=n,t.lastEffect=e)),e}function lu(){return dt().memoizedState}function Cr(e,t,o,n){var a=Ct();Ee.flags|=e,a.memoizedState=Fn(1|t,o,void 0,n===void 0?null:n)}function Er(e,t,o,n){var a=dt();n=n===void 0?null:n;var i=void 0;if(Te!==null){var l=Te.memoizedState;if(i=l.destroy,n!==null&&ci(n,l.deps)){a.memoizedState=Fn(t,o,i,n);return}}Ee.flags|=e,a.memoizedState=Fn(1|t,o,i,n)}function uu(e,t){return Cr(8390656,8,e,t)}function hi(e,t){return Er(2048,8,e,t)}function cu(e,t){return Er(4,2,e,t)}function du(e,t){return Er(4,4,e,t)}function fu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function pu(e,t,o){return o=o!=null?o.concat([e]):null,Er(4,4,fu.bind(null,t,e),o)}function gi(){}function mu(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&ci(t,n[1])?n[0]:(o.memoizedState=[e,t],e)}function hu(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&ci(t,n[1])?n[0]:(e=e(),o.memoizedState=[e,t],e)}function gu(e,t,o){return(mo&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=o):(gt(o,t)||(o=Qs(),Ee.lanes|=o,ho|=o,e.baseState=!0),t)}function wf(e,t){var o=xe;xe=o!==0&&4>o?o:4,e(!0);var n=ui.transition;ui.transition={};try{e(!1),t()}finally{xe=o,ui.transition=n}}function xu(){return dt().memoizedState}function bf(e,t,o){var n=eo(e);if(o={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null},vu(e))yu(t,o);else if(o=Yl(e,t,o,n),o!==null){var a=Ge();bt(o,e,n,a),wu(o,t,n)}}function Sf(e,t,o){var n=eo(e),a={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null};if(vu(e))yu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,p=i(l,o);if(a.hasEagerState=!0,a.eagerState=p,gt(p,l)){var m=t.interleaved;m===null?(a.next=a,ni(t)):(a.next=m.next,m.next=a),t.interleaved=a;return}}catch{}finally{}o=Yl(e,t,a,n),o!==null&&(a=Ge(),bt(o,e,n,a),wu(o,t,n))}}function vu(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function yu(e,t){Cn=jr=!0;var o=e.pending;o===null?t.next=t:(t.next=o.next,o.next=t),e.pending=t}function wu(e,t,o){if((o&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,va(e,o)}}var Nr={readContext:ct,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},kf={readContext:ct,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:uu,useImperativeHandle:function(e,t,o){return o=o!=null?o.concat([e]):null,Cr(4194308,4,fu.bind(null,t,e),o)},useLayoutEffect:function(e,t){return Cr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Cr(4,2,e,t)},useMemo:function(e,t){var o=Ct();return t=t===void 0?null:t,e=e(),o.memoizedState=[e,t],e},useReducer:function(e,t,o){var n=Ct();return t=o!==void 0?o(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=bf.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:su,useDebugValue:gi,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=su(!1),t=e[0];return e=wf.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,o){var n=Ee,a=Ct();if(je){if(o===void 0)throw Error(s(407));o=o()}else{if(o=t(),De===null)throw Error(s(349));(mo&30)!==0||ou(n,t,o)}a.memoizedState=o;var i={value:o,getSnapshot:t};return a.queue=i,uu(ru.bind(null,n,i,e),[e]),n.flags|=2048,Fn(9,nu.bind(null,n,i,o,t),void 0,null),o},useId:function(){var e=Ct(),t=De.identifierPrefix;if(je){var o=_t,n=Pt;o=(n&~(1<<32-ht(n)-1)).toString(32)+o,t=":"+t+"R"+o,o=En++,0<o&&(t+="H"+o.toString(32)),t+=":"}else o=yf++,t=":"+t+"r"+o.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},jf={readContext:ct,useCallback:mu,useContext:ct,useEffect:hi,useImperativeHandle:pu,useInsertionEffect:cu,useLayoutEffect:du,useMemo:hu,useReducer:pi,useRef:lu,useState:function(){return pi(Nn)},useDebugValue:gi,useDeferredValue:function(e){var t=dt();return gu(t,Te.memoizedState,e)},useTransition:function(){var e=pi(Nn)[0],t=dt().memoizedState;return[e,t]},useMutableSource:eu,useSyncExternalStore:tu,useId:xu,unstable_isNewReconciler:!1},Cf={readContext:ct,useCallback:mu,useContext:ct,useEffect:hi,useImperativeHandle:pu,useInsertionEffect:cu,useLayoutEffect:du,useMemo:hu,useReducer:mi,useRef:lu,useState:function(){return mi(Nn)},useDebugValue:gi,useDeferredValue:function(e){var t=dt();return Te===null?t.memoizedState=e:gu(t,Te.memoizedState,e)},useTransition:function(){var e=mi(Nn)[0],t=dt().memoizedState;return[e,t]},useMutableSource:eu,useSyncExternalStore:tu,useId:xu,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=B({},t),e=e.defaultProps;for(var o in e)t[o]===void 0&&(t[o]=e[o]);return t}return t}function xi(e,t,o,n){t=e.memoizedState,o=o(n,t),o=o==null?t:B({},t,o),e.memoizedState=o,e.lanes===0&&(e.updateQueue.baseState=o)}var Fr={isMounted:function(e){return(e=e._reactInternals)?io(e)===e:!1},enqueueSetState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=qt(n,a);i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(bt(t,e,a,n),wr(t,e,a))},enqueueReplaceState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=qt(n,a);i.tag=1,i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(bt(t,e,a,n),wr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var o=Ge(),n=eo(e),a=qt(o,n);a.tag=2,t!=null&&(a.callback=t),t=Kt(e,a,n),t!==null&&(bt(t,e,n,o),wr(t,e,n))}};function bu(e,t,o,n,a,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,l):t.prototype&&t.prototype.isPureReactComponent?!mn(o,n)||!mn(a,i):!0}function Su(e,t,o){var n=!1,a=Wt,i=t.contextType;return typeof i=="object"&&i!==null?i=ct(i):(a=Xe(t)?lo:He.current,n=t.contextTypes,i=(n=n!=null)?_o(e,a):Wt),t=new t(o,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Fr,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function ku(e,t,o,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(o,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(o,n),t.state!==e&&Fr.enqueueReplaceState(t,t.state,null)}function vi(e,t,o,n){var a=e.stateNode;a.props=o,a.state=e.memoizedState,a.refs={},ri(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=ct(i):(i=Xe(t)?lo:He.current,a.context=_o(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(xi(e,t,i,o),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Fr.enqueueReplaceState(a,a.state,null),br(e,o,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Bo(e,t){try{var o="",n=t;do o+=pe(n),n=n.return;while(n);var a=o}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function yi(e,t,o){return{value:e,source:null,stack:o??null,digest:t??null}}function wi(e,t){try{console.error(t.value)}catch(o){setTimeout(function(){throw o})}}var Ef=typeof WeakMap=="function"?WeakMap:Map;function ju(e,t,o){o=qt(-1,o),o.tag=3,o.payload={element:null};var n=t.value;return o.callback=function(){qr||(qr=!0,qi=n),wi(e,t)},o}function Cu(e,t,o){o=qt(-1,o),o.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;o.payload=function(){return n(a)},o.callback=function(){wi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(o.callback=function(){wi(e,t),typeof n!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),o}function Eu(e,t,o){var n=e.pingCache;if(n===null){n=e.pingCache=new Ef;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(o)||(a.add(o),e=Lf.bind(null,e,t,o),t.then(e,e))}function Nu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fu(e,t,o,n,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(t=qt(-1,1),t.tag=2,Kt(o,t,1))),o.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var Nf=ae.ReactCurrentOwner,Je=!1;function We(e,t,o,n){t.child=e===null?Gl(t,null,o,n):Do(t,e.child,o,n)}function zu(e,t,o,n,a){o=o.render;var i=t.ref;return Io(t,a),n=di(e,t,o,n,i,a),o=fi(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(je&&o&&Ga(t),t.flags|=1,We(e,t,n,a),t.child)}function Mu(e,t,o,n,a){if(e===null){var i=o.type;return typeof i=="function"&&!Hi(i)&&i.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(t.tag=15,t.type=i,Au(e,t,i,n,a)):(e=Br(o.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&a)===0){var l=i.memoizedProps;if(o=o.compare,o=o!==null?o:mn,o(l,n)&&e.ref===t.ref)return Rt(e,t,a)}return t.flags|=1,e=oo(i,n),e.ref=t.ref,e.return=t,t.child=e}function Au(e,t,o,n,a){if(e!==null){var i=e.memoizedProps;if(mn(i,n)&&e.ref===t.ref)if(Je=!1,t.pendingProps=n=i,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Rt(e,t,a)}return bi(e,t,o,n,a)}function Pu(e,t,o){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},we(Vo,it),it|=o;else{if((o&1073741824)===0)return e=i!==null?i.baseLanes|o:o,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,we(Vo,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:o,we(Vo,it),it|=n}else i!==null?(n=i.baseLanes|o,t.memoizedState=null):n=o,we(Vo,it),it|=n;return We(e,t,a,o),t.child}function _u(e,t){var o=t.ref;(e===null&&o!==null||e!==null&&e.ref!==o)&&(t.flags|=512,t.flags|=2097152)}function bi(e,t,o,n,a){var i=Xe(o)?lo:He.current;return i=_o(t,i),Io(t,a),o=di(e,t,o,n,i,a),n=fi(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(je&&n&&Ga(t),t.flags|=1,We(e,t,o,a),t.child)}function Tu(e,t,o,n,a){if(Xe(o)){var i=!0;fr(t)}else i=!1;if(Io(t,a),t.stateNode===null)Mr(e,t),Su(t,o,n),vi(t,o,n,a),n=!0;else if(e===null){var l=t.stateNode,p=t.memoizedProps;l.props=p;var m=l.context,S=o.contextType;typeof S=="object"&&S!==null?S=ct(S):(S=Xe(o)?lo:He.current,S=_o(t,S));var A=o.getDerivedStateFromProps,P=typeof A=="function"||typeof l.getSnapshotBeforeUpdate=="function";P||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==n||m!==S)&&ku(t,l,n,S),Yt=!1;var z=t.memoizedState;l.state=z,br(t,n,l,a),m=t.memoizedState,p!==n||z!==m||Ke.current||Yt?(typeof A=="function"&&(xi(t,o,A,n),m=t.memoizedState),(p=Yt||bu(t,o,p,n,z,m,S))?(P||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=m),l.props=n,l.state=m,l.context=S,n=p):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Kl(e,t),p=t.memoizedProps,S=t.type===t.elementType?p:vt(t.type,p),l.props=S,P=t.pendingProps,z=l.context,m=o.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Xe(o)?lo:He.current,m=_o(t,m));var O=o.getDerivedStateFromProps;(A=typeof O=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==P||z!==m)&&ku(t,l,n,m),Yt=!1,z=t.memoizedState,l.state=z,br(t,n,l,a);var H=t.memoizedState;p!==P||z!==H||Ke.current||Yt?(typeof O=="function"&&(xi(t,o,O,n),H=t.memoizedState),(S=Yt||bu(t,o,S,n,z,H,m)||!1)?(A||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,H,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,H,m)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=H),l.props=n,l.state=H,l.context=m,n=S):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),n=!1)}return Si(e,t,o,n,i,a)}function Si(e,t,o,n,a,i){_u(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return a&&Il(t,o,!1),Rt(e,t,i);n=t.stateNode,Nf.current=t;var p=l&&typeof o.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=Do(t,e.child,null,i),t.child=Do(t,null,p,i)):We(e,t,p,i),t.memoizedState=n.state,a&&Il(t,o,!0),t.child}function qu(e){var t=e.stateNode;t.pendingContext?Dl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Dl(e,t.context,!1),ai(e,t.containerInfo)}function Ru(e,t,o,n,a){return Ro(),Ja(a),t.flags|=256,We(e,t,o,n),t.child}var ki={dehydrated:null,treeContext:null,retryLane:0};function ji(e){return{baseLanes:e,cachePool:null,transitions:null}}function Du(e,t,o){var n=t.pendingProps,a=Ce.current,i=!1,l=(t.flags&128)!==0,p;if((p=l)||(p=e!==null&&e.memoizedState===null?!1:(a&2)!==0),p?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),we(Ce,a&1),e===null)return Xa(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=n.children,e=n.fallback,i?(n=t.mode,i=t.child,l={mode:"hidden",children:l},(n&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Hr(l,n,0,null),e=yo(e,n,o,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=ji(o),t.memoizedState=ki,e):Ci(t,l));if(a=e.memoizedState,a!==null&&(p=a.dehydrated,p!==null))return Ff(e,t,l,n,p,a,o);if(i){i=n.fallback,l=t.mode,a=e.child,p=a.sibling;var m={mode:"hidden",children:n.children};return(l&1)===0&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=m,t.deletions=null):(n=oo(a,m),n.subtreeFlags=a.subtreeFlags&14680064),p!==null?i=oo(p,i):(i=yo(i,l,o,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,l=e.child.memoizedState,l=l===null?ji(o):{baseLanes:l.baseLanes|o,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~o,t.memoizedState=ki,n}return i=e.child,e=i.sibling,n=oo(i,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=o),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n}function Ci(e,t){return t=Hr({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function zr(e,t,o,n){return n!==null&&Ja(n),Do(t,e.child,null,o),e=Ci(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ff(e,t,o,n,a,i,l){if(o)return t.flags&256?(t.flags&=-257,n=yi(Error(s(422))),zr(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=Hr({mode:"visible",children:n.children},a,0,null),i=yo(i,a,l,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,(t.mode&1)!==0&&Do(t,e.child,null,l),t.child.memoizedState=ji(l),t.memoizedState=ki,i);if((t.mode&1)===0)return zr(e,t,l,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var p=n.dgst;return n=p,i=Error(s(419)),n=yi(i,n,void 0),zr(e,t,l,n)}if(p=(l&e.childLanes)!==0,Je||p){if(n=De,n!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(n.suspendedLanes|l))!==0?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Tt(e,a),bt(n,e,a,-1))}return Bi(),n=yi(Error(s(421))),zr(e,t,l,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Bf.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,at=Ut(a.nextSibling),rt=t,je=!0,xt=null,e!==null&&(lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,Pt=e.id,_t=e.overflow,uo=t),t=Ci(t,n.children),t.flags|=4096,t)}function Ou(e,t,o){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),oi(e.return,t,o)}function Ei(e,t,o,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:o,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=o,i.tailMode=a)}function Iu(e,t,o){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(We(e,t,n.children,o),n=Ce.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ou(e,o,t);else if(e.tag===19)Ou(e,o,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(we(Ce,n),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(o=t.child,a=null;o!==null;)e=o.alternate,e!==null&&Sr(e)===null&&(a=o),o=o.sibling;o=a,o===null?(a=t.child,t.child=null):(a=o.sibling,o.sibling=null),Ei(t,!1,a,o,i);break;case"backwards":for(o=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Sr(e)===null){t.child=a;break}e=a.sibling,a.sibling=o,o=a,a=e}Ei(t,!0,o,null,i);break;case"together":Ei(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Mr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,o){if(e!==null&&(t.dependencies=e.dependencies),ho|=t.lanes,(o&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,o=oo(e,e.pendingProps),t.child=o,o.return=t;e.sibling!==null;)e=e.sibling,o=o.sibling=oo(e,e.pendingProps),o.return=t;o.sibling=null}return t.child}function zf(e,t,o){switch(t.tag){case 3:qu(t),Ro();break;case 5:Zl(t);break;case 1:Xe(t.type)&&fr(t);break;case 4:ai(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;we(vr,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(we(Ce,Ce.current&1),t.flags|=128,null):(o&t.child.childLanes)!==0?Du(e,t,o):(we(Ce,Ce.current&1),e=Rt(e,t,o),e!==null?e.sibling:null);we(Ce,Ce.current&1);break;case 19:if(n=(o&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Iu(e,t,o);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),we(Ce,Ce.current),n)break;return null;case 22:case 23:return t.lanes=0,Pu(e,t,o)}return Rt(e,t,o)}var Lu,Ni,Bu,Hu;Lu=function(e,t){for(var o=t.child;o!==null;){if(o.tag===5||o.tag===6)e.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ni=function(){},Bu=function(e,t,o,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,po(jt.current);var i=null;switch(o){case"input":a=oa(e,a),n=oa(e,n),i=[];break;case"select":a=B({},a,{value:void 0}),n=B({},n,{value:void 0}),i=[];break;case"textarea":a=aa(e,a),n=aa(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=ur)}sa(o,n);var l;o=null;for(S in a)if(!n.hasOwnProperty(S)&&a.hasOwnProperty(S)&&a[S]!=null)if(S==="style"){var p=a[S];for(l in p)p.hasOwnProperty(l)&&(o||(o={}),o[l]="")}else S!=="dangerouslySetInnerHTML"&&S!=="children"&&S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(d.hasOwnProperty(S)?i||(i=[]):(i=i||[]).push(S,null));for(S in n){var m=n[S];if(p=a!=null?a[S]:void 0,n.hasOwnProperty(S)&&m!==p&&(m!=null||p!=null))if(S==="style")if(p){for(l in p)!p.hasOwnProperty(l)||m&&m.hasOwnProperty(l)||(o||(o={}),o[l]="");for(l in m)m.hasOwnProperty(l)&&p[l]!==m[l]&&(o||(o={}),o[l]=m[l])}else o||(i||(i=[]),i.push(S,o)),o=m;else S==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,p=p?p.__html:void 0,m!=null&&p!==m&&(i=i||[]).push(S,m)):S==="children"?typeof m!="string"&&typeof m!="number"||(i=i||[]).push(S,""+m):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&(d.hasOwnProperty(S)?(m!=null&&S==="onScroll"&&be("scroll",e),i||p===m||(i=[])):(i=i||[]).push(S,m))}o&&(i=i||[]).push("style",o);var S=i;(t.updateQueue=S)&&(t.flags|=4)}},Hu=function(e,t,o,n){o!==n&&(t.flags|=4)};function zn(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var o=null;t!==null;)t.alternate!==null&&(o=t),t=t.sibling;o===null?e.tail=null:o.sibling=null;break;case"collapsed":o=e.tail;for(var n=null;o!==null;)o.alternate!==null&&(n=o),o=o.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,o=0,n=0;if(t)for(var a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=o,t}function Mf(e,t,o){var n=t.pendingProps;switch(Ya(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return Xe(t.type)&&dr(),$e(t),null;case 3:return n=t.stateNode,Lo(),Se(Ke),Se(He),li(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(gr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(Oi(xt),xt=null))),Ni(e,t),$e(t),null;case 5:ii(t);var a=po(jn.current);if(o=t.type,e!==null&&t.stateNode!=null)Bu(e,t,o,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(s(166));return $e(t),null}if(e=po(jt.current),gr(t)){n=t.stateNode,o=t.type;var i=t.memoizedProps;switch(n[kt]=t,n[yn]=i,e=(t.mode&1)!==0,o){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<gn.length;a++)be(gn[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":Ss(n,i),be("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},be("invalid",n);break;case"textarea":Cs(n,i),be("invalid",n)}sa(o,i),a=null;for(var l in i)if(i.hasOwnProperty(l)){var p=i[l];l==="children"?typeof p=="string"?n.textContent!==p&&(i.suppressHydrationWarning!==!0&&lr(n.textContent,p,e),a=["children",p]):typeof p=="number"&&n.textContent!==""+p&&(i.suppressHydrationWarning!==!0&&lr(n.textContent,p,e),a=["children",""+p]):d.hasOwnProperty(l)&&p!=null&&l==="onScroll"&&be("scroll",n)}switch(o){case"input":In(n),js(n,i,!0);break;case"textarea":In(n),Ns(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=ur)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fs(o)),e==="http://www.w3.org/1999/xhtml"?o==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(o,{is:n.is}):(e=l.createElement(o),o==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,o),e[kt]=t,e[yn]=n,Lu(e,t,!1,!1),t.stateNode=e;e:{switch(l=la(o,n),o){case"dialog":be("cancel",e),be("close",e),a=n;break;case"iframe":case"object":case"embed":be("load",e),a=n;break;case"video":case"audio":for(a=0;a<gn.length;a++)be(gn[a],e);a=n;break;case"source":be("error",e),a=n;break;case"img":case"image":case"link":be("error",e),be("load",e),a=n;break;case"details":be("toggle",e),a=n;break;case"input":Ss(e,n),a=oa(e,n),be("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=B({},n,{value:void 0}),be("invalid",e);break;case"textarea":Cs(e,n),a=aa(e,n),be("invalid",e);break;default:a=n}sa(o,a),p=a;for(i in p)if(p.hasOwnProperty(i)){var m=p[i];i==="style"?As(e,m):i==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&zs(e,m)):i==="children"?typeof m=="string"?(o!=="textarea"||m!=="")&&Ko(e,m):typeof m=="number"&&Ko(e,""+m):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?m!=null&&i==="onScroll"&&be("scroll",e):m!=null&&ie(e,i,m,l))}switch(o){case"input":In(e),js(e,n,!1);break;case"textarea":In(e),Ns(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ge(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?bo(e,!!n.multiple,i,!1):n.defaultValue!=null&&bo(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ur)}switch(o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)Hu(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(o=po(jn.current),po(jt.current),gr(t)){if(n=t.stateNode,o=t.memoizedProps,n[kt]=t,(i=n.nodeValue!==o)&&(e=rt,e!==null))switch(e.tag){case 3:lr(n.nodeValue,o,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&lr(n.nodeValue,o,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(o.nodeType===9?o:o.ownerDocument).createTextNode(n),n[kt]=t,t.stateNode=n}return $e(t),null;case 13:if(Se(Ce),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ul(),Ro(),t.flags|=98560,i=!1;else if(i=gr(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[kt]=t}else Ro(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else xt!==null&&(Oi(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=o,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?qe===0&&(qe=3):Bi())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return Lo(),Ni(e,t),e===null&&xn(t.stateNode.containerInfo),$e(t),null;case 10:return ti(t.type._context),$e(t),null;case 17:return Xe(t.type)&&dr(),$e(t),null;case 19:if(Se(Ce),i=t.memoizedState,i===null)return $e(t),null;if(n=(t.flags&128)!==0,l=i.rendering,l===null)if(n)zn(i,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Sr(e),l!==null){for(t.flags|=128,zn(i,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=o,o=t.child;o!==null;)i=o,e=n,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),o=o.sibling;return we(Ce,Ce.current&1|2),t.child}e=e.sibling}i.tail!==null&&Me()>$o&&(t.flags|=128,n=!0,zn(i,!1),t.lanes=4194304)}else{if(!n)if(e=Sr(l),e!==null){if(t.flags|=128,n=!0,o=e.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),zn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!je)return $e(t),null}else 2*Me()-i.renderingStartTime>$o&&o!==1073741824&&(t.flags|=128,n=!0,zn(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(o=i.last,o!==null?o.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Me(),t.sibling=null,o=Ce.current,we(Ce,n?o&1|2:o&1),t):($e(t),null);case 22:case 23:return Li(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(it&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Af(e,t){switch(Ya(t),t.tag){case 1:return Xe(t.type)&&dr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Lo(),Se(Ke),Se(He),li(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ii(t),null;case 13:if(Se(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Ro()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(Ce),null;case 4:return Lo(),null;case 10:return ti(t.type._context),null;case 22:case 23:return Li(),null;case 24:return null;default:return null}}var Ar=!1,Ue=!1,Pf=typeof WeakSet=="function"?WeakSet:Set,L=null;function Ho(e,t){var o=e.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(n){Fe(e,t,n)}else o.current=null}function Fi(e,t,o){try{o()}catch(n){Fe(e,t,n)}}var Vu=!1;function _f(e,t){if(La=Xn,e=bl(),Pa(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var l=0,p=-1,m=-1,S=0,A=0,P=e,z=null;t:for(;;){for(var O;P!==o||a!==0&&P.nodeType!==3||(p=l+a),P!==i||n!==0&&P.nodeType!==3||(m=l+n),P.nodeType===3&&(l+=P.nodeValue.length),(O=P.firstChild)!==null;)z=P,P=O;for(;;){if(P===e)break t;if(z===o&&++S===a&&(p=l),z===i&&++A===n&&(m=l),(O=P.nextSibling)!==null)break;P=z,z=P.parentNode}P=O}o=p===-1||m===-1?null:{start:p,end:m}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ba={focusedElem:e,selectionRange:o},Xn=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var H=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(H!==null){var V=H.memoizedProps,Ae=H.memoizedState,y=t.stateNode,g=y.getSnapshotBeforeUpdate(t.elementType===t.type?V:vt(t.type,V),Ae);y.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var w=t.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(_){Fe(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return H=Vu,Vu=!1,H}function Mn(e,t,o){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Fi(t,o,i)}a=a.next}while(a!==n)}}function Pr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var o=t=t.next;do{if((o.tag&e)===e){var n=o.create;o.destroy=n()}o=o.next}while(o!==t)}}function zi(e){var t=e.ref;if(t!==null){var o=e.stateNode;switch(e.tag){case 5:e=o;break;default:e=o}typeof t=="function"?t(e):t.current=e}}function $u(e){var t=e.alternate;t!==null&&(e.alternate=null,$u(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[yn],delete t[Ua],delete t[hf],delete t[gf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Uu(e){return e.tag===5||e.tag===3||e.tag===4}function Qu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Uu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mi(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.nodeType===8?o.parentNode.insertBefore(e,t):o.insertBefore(e,t):(o.nodeType===8?(t=o.parentNode,t.insertBefore(e,o)):(t=o,t.appendChild(e)),o=o._reactRootContainer,o!=null||t.onclick!==null||(t.onclick=ur));else if(n!==4&&(e=e.child,e!==null))for(Mi(e,t,o),e=e.sibling;e!==null;)Mi(e,t,o),e=e.sibling}function Ai(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.insertBefore(e,t):o.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Ai(e,t,o),e=e.sibling;e!==null;)Ai(e,t,o),e=e.sibling}var Le=null,yt=!1;function Xt(e,t,o){for(o=o.child;o!==null;)Wu(e,t,o),o=o.sibling}function Wu(e,t,o){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Un,o)}catch{}switch(o.tag){case 5:Ue||Ho(o,t);case 6:var n=Le,a=yt;Le=null,Xt(e,t,o),Le=n,yt=a,Le!==null&&(yt?(e=Le,o=o.stateNode,e.nodeType===8?e.parentNode.removeChild(o):e.removeChild(o)):Le.removeChild(o.stateNode));break;case 18:Le!==null&&(yt?(e=Le,o=o.stateNode,e.nodeType===8?$a(e.parentNode,o):e.nodeType===1&&$a(e,o),ln(e)):$a(Le,o.stateNode));break;case 4:n=Le,a=yt,Le=o.stateNode.containerInfo,yt=!0,Xt(e,t,o),Le=n,yt=a;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=o.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Fi(o,t,l),a=a.next}while(a!==n)}Xt(e,t,o);break;case 1:if(!Ue&&(Ho(o,t),n=o.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=o.memoizedProps,n.state=o.memoizedState,n.componentWillUnmount()}catch(p){Fe(o,t,p)}Xt(e,t,o);break;case 21:Xt(e,t,o);break;case 22:o.mode&1?(Ue=(n=Ue)||o.memoizedState!==null,Xt(e,t,o),Ue=n):Xt(e,t,o);break;default:Xt(e,t,o)}}function Gu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var o=e.stateNode;o===null&&(o=e.stateNode=new Pf),t.forEach(function(n){var a=Hf.bind(null,e,n);o.has(n)||(o.add(n),n.then(a,a))})}}function wt(e,t){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var a=o[n];try{var i=e,l=t,p=l;e:for(;p!==null;){switch(p.tag){case 5:Le=p.stateNode,yt=!1;break e;case 3:Le=p.stateNode.containerInfo,yt=!0;break e;case 4:Le=p.stateNode.containerInfo,yt=!0;break e}p=p.return}if(Le===null)throw Error(s(160));Wu(i,l,a),Le=null,yt=!1;var m=a.alternate;m!==null&&(m.return=null),a.return=null}catch(S){Fe(a,t,S)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Yu(t,e),t=t.sibling}function Yu(e,t){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),Et(e),n&4){try{Mn(3,e,e.return),Pr(3,e)}catch(V){Fe(e,e.return,V)}try{Mn(5,e,e.return)}catch(V){Fe(e,e.return,V)}}break;case 1:wt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return);break;case 5:if(wt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return),e.flags&32){var a=e.stateNode;try{Ko(a,"")}catch(V){Fe(e,e.return,V)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,l=o!==null?o.memoizedProps:i,p=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{p==="input"&&i.type==="radio"&&i.name!=null&&ks(a,i),la(p,l);var S=la(p,i);for(l=0;l<m.length;l+=2){var A=m[l],P=m[l+1];A==="style"?As(a,P):A==="dangerouslySetInnerHTML"?zs(a,P):A==="children"?Ko(a,P):ie(a,A,P,S)}switch(p){case"input":na(a,i);break;case"textarea":Es(a,i);break;case"select":var z=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var O=i.value;O!=null?bo(a,!!i.multiple,O,!1):z!==!!i.multiple&&(i.defaultValue!=null?bo(a,!!i.multiple,i.defaultValue,!0):bo(a,!!i.multiple,i.multiple?[]:"",!1))}a[yn]=i}catch(V){Fe(e,e.return,V)}}break;case 6:if(wt(t,e),Et(e),n&4){if(e.stateNode===null)throw Error(s(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(V){Fe(e,e.return,V)}}break;case 3:if(wt(t,e),Et(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{ln(t.containerInfo)}catch(V){Fe(e,e.return,V)}break;case 4:wt(t,e),Et(e);break;case 13:wt(t,e),Et(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Ti=Me())),n&4&&Gu(e);break;case 22:if(A=o!==null&&o.memoizedState!==null,e.mode&1?(Ue=(S=Ue)||A,wt(t,e),Ue=S):wt(t,e),Et(e),n&8192){if(S=e.memoizedState!==null,(e.stateNode.isHidden=S)&&!A&&(e.mode&1)!==0)for(L=e,A=e.child;A!==null;){for(P=L=A;L!==null;){switch(z=L,O=z.child,z.tag){case 0:case 11:case 14:case 15:Mn(4,z,z.return);break;case 1:Ho(z,z.return);var H=z.stateNode;if(typeof H.componentWillUnmount=="function"){n=z,o=z.return;try{t=n,H.props=t.memoizedProps,H.state=t.memoizedState,H.componentWillUnmount()}catch(V){Fe(n,o,V)}}break;case 5:Ho(z,z.return);break;case 22:if(z.memoizedState!==null){Ju(P);continue}}O!==null?(O.return=z,L=O):Ju(P)}A=A.sibling}e:for(A=null,P=e;;){if(P.tag===5){if(A===null){A=P;try{a=P.stateNode,S?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(p=P.stateNode,m=P.memoizedProps.style,l=m!=null&&m.hasOwnProperty("display")?m.display:null,p.style.display=Ms("display",l))}catch(V){Fe(e,e.return,V)}}}else if(P.tag===6){if(A===null)try{P.stateNode.nodeValue=S?"":P.memoizedProps}catch(V){Fe(e,e.return,V)}}else if((P.tag!==22&&P.tag!==23||P.memoizedState===null||P===e)&&P.child!==null){P.child.return=P,P=P.child;continue}if(P===e)break e;for(;P.sibling===null;){if(P.return===null||P.return===e)break e;A===P&&(A=null),P=P.return}A===P&&(A=null),P.sibling.return=P.return,P=P.sibling}}break;case 19:wt(t,e),Et(e),n&4&&Gu(e);break;case 21:break;default:wt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var o=e.return;o!==null;){if(Uu(o)){var n=o;break e}o=o.return}throw Error(s(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Ko(a,""),n.flags&=-33);var i=Qu(e);Ai(e,i,a);break;case 3:case 4:var l=n.stateNode.containerInfo,p=Qu(e);Mi(e,p,l);break;default:throw Error(s(161))}}catch(m){Fe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tf(e,t,o){L=e,Ku(e)}function Ku(e,t,o){for(var n=(e.mode&1)!==0;L!==null;){var a=L,i=a.child;if(a.tag===22&&n){var l=a.memoizedState!==null||Ar;if(!l){var p=a.alternate,m=p!==null&&p.memoizedState!==null||Ue;p=Ar;var S=Ue;if(Ar=l,(Ue=m)&&!S)for(L=a;L!==null;)l=L,m=l.child,l.tag===22&&l.memoizedState!==null?Zu(a):m!==null?(m.return=l,L=m):Zu(a);for(;i!==null;)L=i,Ku(i),i=i.sibling;L=a,Ar=p,Ue=S}Xu(e)}else(a.subtreeFlags&8772)!==0&&i!==null?(i.return=a,L=i):Xu(e)}}function Xu(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var o=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||Pr(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(o===null)n.componentDidMount();else{var a=t.elementType===t.type?o.memoizedProps:vt(t.type,o.memoizedProps);n.componentDidUpdate(a,o.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Jl(t,i,n);break;case 3:var l=t.updateQueue;if(l!==null){if(o=null,t.child!==null)switch(t.child.tag){case 5:o=t.child.stateNode;break;case 1:o=t.child.stateNode}Jl(t,l,o)}break;case 5:var p=t.stateNode;if(o===null&&t.flags&4){o=p;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&o.focus();break;case"img":m.src&&(o.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var S=t.alternate;if(S!==null){var A=S.memoizedState;if(A!==null){var P=A.dehydrated;P!==null&&ln(P)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ue||t.flags&512&&zi(t)}catch(z){Fe(t,t.return,z)}}if(t===e){L=null;break}if(o=t.sibling,o!==null){o.return=t.return,L=o;break}L=t.return}}function Ju(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var o=t.sibling;if(o!==null){o.return=t.return,L=o;break}L=t.return}}function Zu(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var o=t.return;try{Pr(4,t)}catch(m){Fe(t,o,m)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(m){Fe(t,a,m)}}var i=t.return;try{zi(t)}catch(m){Fe(t,i,m)}break;case 5:var l=t.return;try{zi(t)}catch(m){Fe(t,l,m)}}}catch(m){Fe(t,t.return,m)}if(t===e){L=null;break}var p=t.sibling;if(p!==null){p.return=t.return,L=p;break}L=t.return}}var qf=Math.ceil,_r=ae.ReactCurrentDispatcher,Pi=ae.ReactCurrentOwner,ft=ae.ReactCurrentBatchConfig,fe=0,De=null,Pe=null,Be=0,it=0,Vo=Qt(0),qe=0,An=null,ho=0,Tr=0,_i=0,Pn=null,Ze=null,Ti=0,$o=1/0,Dt=null,qr=!1,qi=null,Jt=null,Rr=!1,Zt=null,Dr=0,_n=0,Ri=null,Or=-1,Ir=0;function Ge(){return(fe&6)!==0?Me():Or!==-1?Or:Or=Me()}function eo(e){return(e.mode&1)===0?1:(fe&2)!==0&&Be!==0?Be&-Be:vf.transition!==null?(Ir===0&&(Ir=Qs()),Ir):(e=xe,e!==0||(e=window.event,e=e===void 0?16:tl(e.type)),e)}function bt(e,t,o,n){if(50<_n)throw _n=0,Ri=null,Error(s(185));on(e,o,n),((fe&2)===0||e!==De)&&(e===De&&((fe&2)===0&&(Tr|=o),qe===4&&to(e,Be)),et(e,n),o===1&&fe===0&&(t.mode&1)===0&&($o=Me()+500,pr&&Gt()))}function et(e,t){var o=e.callbackNode;xd(e,t);var n=Gn(e,e===De?Be:0);if(n===0)o!==null&&Vs(o),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(o!=null&&Vs(o),t===1)e.tag===0?xf(tc.bind(null,e)):Ll(tc.bind(null,e)),pf(function(){(fe&6)===0&&Gt()}),o=null;else{switch(Ws(n)){case 1:o=ha;break;case 4:o=$s;break;case 16:o=$n;break;case 536870912:o=Us;break;default:o=$n}o=uc(o,ec.bind(null,e))}e.callbackPriority=t,e.callbackNode=o}}function ec(e,t){if(Or=-1,Ir=0,(fe&6)!==0)throw Error(s(327));var o=e.callbackNode;if(Uo()&&e.callbackNode!==o)return null;var n=Gn(e,e===De?Be:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Lr(e,n);else{t=n;var a=fe;fe|=2;var i=nc();(De!==e||Be!==t)&&(Dt=null,$o=Me()+500,xo(e,t));do try{Of();break}catch(p){oc(e,p)}while(!0);ei(),_r.current=i,fe=a,Pe!==null?t=0:(De=null,Be=0,t=qe)}if(t!==0){if(t===2&&(a=ga(e),a!==0&&(n=a,t=Di(e,a))),t===1)throw o=An,xo(e,0),to(e,n),et(e,Me()),o;if(t===6)to(e,n);else{if(a=e.current.alternate,(n&30)===0&&!Rf(a)&&(t=Lr(e,n),t===2&&(i=ga(e),i!==0&&(n=i,t=Di(e,i))),t===1))throw o=An,xo(e,0),to(e,n),et(e,Me()),o;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(s(345));case 2:vo(e,Ze,Dt);break;case 3:if(to(e,n),(n&130023424)===n&&(t=Ti+500-Me(),10<t)){if(Gn(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Va(vo.bind(null,e,Ze,Dt),t);break}vo(e,Ze,Dt);break;case 4:if(to(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var l=31-ht(n);i=1<<l,l=t[l],l>a&&(a=l),n&=~i}if(n=a,n=Me()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*qf(n/1960))-n,10<n){e.timeoutHandle=Va(vo.bind(null,e,Ze,Dt),n);break}vo(e,Ze,Dt);break;case 5:vo(e,Ze,Dt);break;default:throw Error(s(329))}}}return et(e,Me()),e.callbackNode===o?ec.bind(null,e):null}function Di(e,t){var o=Pn;return e.current.memoizedState.isDehydrated&&(xo(e,t).flags|=256),e=Lr(e,t),e!==2&&(t=Ze,Ze=o,t!==null&&Oi(t)),e}function Oi(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function Rf(e){for(var t=e;;){if(t.flags&16384){var o=t.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var n=0;n<o.length;n++){var a=o[n],i=a.getSnapshot;a=a.value;try{if(!gt(i(),a))return!1}catch{return!1}}}if(o=t.child,t.subtreeFlags&16384&&o!==null)o.return=t,t=o;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function to(e,t){for(t&=~_i,t&=~Tr,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var o=31-ht(t),n=1<<o;e[o]=-1,t&=~n}}function tc(e){if((fe&6)!==0)throw Error(s(327));Uo();var t=Gn(e,0);if((t&1)===0)return et(e,Me()),null;var o=Lr(e,t);if(e.tag!==0&&o===2){var n=ga(e);n!==0&&(t=n,o=Di(e,n))}if(o===1)throw o=An,xo(e,0),to(e,t),et(e,Me()),o;if(o===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,vo(e,Ze,Dt),et(e,Me()),null}function Ii(e,t){var o=fe;fe|=1;try{return e(t)}finally{fe=o,fe===0&&($o=Me()+500,pr&&Gt())}}function go(e){Zt!==null&&Zt.tag===0&&(fe&6)===0&&Uo();var t=fe;fe|=1;var o=ft.transition,n=xe;try{if(ft.transition=null,xe=1,e)return e()}finally{xe=n,ft.transition=o,fe=t,(fe&6)===0&&Gt()}}function Li(){it=Vo.current,Se(Vo)}function xo(e,t){e.finishedWork=null,e.finishedLanes=0;var o=e.timeoutHandle;if(o!==-1&&(e.timeoutHandle=-1,ff(o)),Pe!==null)for(o=Pe.return;o!==null;){var n=o;switch(Ya(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&dr();break;case 3:Lo(),Se(Ke),Se(He),li();break;case 5:ii(n);break;case 4:Lo();break;case 13:Se(Ce);break;case 19:Se(Ce);break;case 10:ti(n.type._context);break;case 22:case 23:Li()}o=o.return}if(De=e,Pe=e=oo(e.current,null),Be=it=t,qe=0,An=null,_i=Tr=ho=0,Ze=Pn=null,fo!==null){for(t=0;t<fo.length;t++)if(o=fo[t],n=o.interleaved,n!==null){o.interleaved=null;var a=n.next,i=o.pending;if(i!==null){var l=i.next;i.next=a,n.next=l}o.pending=n}fo=null}return e}function oc(e,t){do{var o=Pe;try{if(ei(),kr.current=Nr,jr){for(var n=Ee.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}jr=!1}if(mo=0,Re=Te=Ee=null,Cn=!1,En=0,Pi.current=null,o===null||o.return===null){qe=1,An=t,Pe=null;break}e:{var i=e,l=o.return,p=o,m=t;if(t=Be,p.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var S=m,A=p,P=A.tag;if((A.mode&1)===0&&(P===0||P===11||P===15)){var z=A.alternate;z?(A.updateQueue=z.updateQueue,A.memoizedState=z.memoizedState,A.lanes=z.lanes):(A.updateQueue=null,A.memoizedState=null)}var O=Nu(l);if(O!==null){O.flags&=-257,Fu(O,l,p,i,t),O.mode&1&&Eu(i,S,t),t=O,m=S;var H=t.updateQueue;if(H===null){var V=new Set;V.add(m),t.updateQueue=V}else H.add(m);break e}else{if((t&1)===0){Eu(i,S,t),Bi();break e}m=Error(s(426))}}else if(je&&p.mode&1){var Ae=Nu(l);if(Ae!==null){(Ae.flags&65536)===0&&(Ae.flags|=256),Fu(Ae,l,p,i,t),Ja(Bo(m,p));break e}}i=m=Bo(m,p),qe!==4&&(qe=2),Pn===null?Pn=[i]:Pn.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=ju(i,m,t);Xl(i,y);break e;case 1:p=m;var g=i.type,w=i.stateNode;if((i.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(Jt===null||!Jt.has(w)))){i.flags|=65536,t&=-t,i.lanes|=t;var _=Cu(i,p,t);Xl(i,_);break e}}i=i.return}while(i!==null)}ac(o)}catch(U){t=U,Pe===o&&o!==null&&(Pe=o=o.return);continue}break}while(!0)}function nc(){var e=_r.current;return _r.current=Nr,e===null?Nr:e}function Bi(){(qe===0||qe===3||qe===2)&&(qe=4),De===null||(ho&268435455)===0&&(Tr&268435455)===0||to(De,Be)}function Lr(e,t){var o=fe;fe|=2;var n=nc();(De!==e||Be!==t)&&(Dt=null,xo(e,t));do try{Df();break}catch(a){oc(e,a)}while(!0);if(ei(),fe=o,_r.current=n,Pe!==null)throw Error(s(261));return De=null,Be=0,qe}function Df(){for(;Pe!==null;)rc(Pe)}function Of(){for(;Pe!==null&&!ld();)rc(Pe)}function rc(e){var t=lc(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?ac(e):Pe=t,Pi.current=null}function ac(e){var t=e;do{var o=t.alternate;if(e=t.return,(t.flags&32768)===0){if(o=Mf(o,t,it),o!==null){Pe=o;return}}else{if(o=Af(o,t),o!==null){o.flags&=32767,Pe=o;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{qe=6,Pe=null;return}}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);qe===0&&(qe=5)}function vo(e,t,o){var n=xe,a=ft.transition;try{ft.transition=null,xe=1,If(e,t,o,n)}finally{ft.transition=a,xe=n}return null}function If(e,t,o,n){do Uo();while(Zt!==null);if((fe&6)!==0)throw Error(s(327));o=e.finishedWork;var a=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=o.lanes|o.childLanes;if(vd(e,i),e===De&&(Pe=De=null,Be=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Rr||(Rr=!0,uc($n,function(){return Uo(),null})),i=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||i){i=ft.transition,ft.transition=null;var l=xe;xe=1;var p=fe;fe|=4,Pi.current=null,_f(e,o),Yu(o,e),rf(Ba),Xn=!!La,Ba=La=null,e.current=o,Tf(o),ud(),fe=p,xe=l,ft.transition=i}else e.current=o;if(Rr&&(Rr=!1,Zt=e,Dr=a),i=e.pendingLanes,i===0&&(Jt=null),fd(o.stateNode),et(e,Me()),t!==null)for(n=e.onRecoverableError,o=0;o<t.length;o++)a=t[o],n(a.value,{componentStack:a.stack,digest:a.digest});if(qr)throw qr=!1,e=qi,qi=null,e;return(Dr&1)!==0&&e.tag!==0&&Uo(),i=e.pendingLanes,(i&1)!==0?e===Ri?_n++:(_n=0,Ri=e):_n=0,Gt(),null}function Uo(){if(Zt!==null){var e=Ws(Dr),t=ft.transition,o=xe;try{if(ft.transition=null,xe=16>e?16:e,Zt===null)var n=!1;else{if(e=Zt,Zt=null,Dr=0,(fe&6)!==0)throw Error(s(331));var a=fe;for(fe|=4,L=e.current;L!==null;){var i=L,l=i.child;if((L.flags&16)!==0){var p=i.deletions;if(p!==null){for(var m=0;m<p.length;m++){var S=p[m];for(L=S;L!==null;){var A=L;switch(A.tag){case 0:case 11:case 15:Mn(8,A,i)}var P=A.child;if(P!==null)P.return=A,L=P;else for(;L!==null;){A=L;var z=A.sibling,O=A.return;if($u(A),A===S){L=null;break}if(z!==null){z.return=O,L=z;break}L=O}}}var H=i.alternate;if(H!==null){var V=H.child;if(V!==null){H.child=null;do{var Ae=V.sibling;V.sibling=null,V=Ae}while(V!==null)}}L=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,L=l;else e:for(;L!==null;){if(i=L,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Mn(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,L=y;break e}L=i.return}}var g=e.current;for(L=g;L!==null;){l=L;var w=l.child;if((l.subtreeFlags&2064)!==0&&w!==null)w.return=l,L=w;else e:for(l=g;L!==null;){if(p=L,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Pr(9,p)}}catch(U){Fe(p,p.return,U)}if(p===l){L=null;break e}var _=p.sibling;if(_!==null){_.return=p.return,L=_;break e}L=p.return}}if(fe=a,Gt(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Un,e)}catch{}n=!0}return n}finally{xe=o,ft.transition=t}}return!1}function ic(e,t,o){t=Bo(o,t),t=ju(e,t,1),e=Kt(e,t,1),t=Ge(),e!==null&&(on(e,1,t),et(e,t))}function Fe(e,t,o){if(e.tag===3)ic(e,e,o);else for(;t!==null;){if(t.tag===3){ic(t,e,o);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Jt===null||!Jt.has(n))){e=Bo(o,e),e=Cu(t,e,1),t=Kt(t,e,1),e=Ge(),t!==null&&(on(t,1,e),et(t,e));break}}t=t.return}}function Lf(e,t,o){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&o,De===e&&(Be&o)===o&&(qe===4||qe===3&&(Be&130023424)===Be&&500>Me()-Ti?xo(e,0):_i|=o),et(e,t)}function sc(e,t){t===0&&((e.mode&1)===0?t=1:(t=Wn,Wn<<=1,(Wn&130023424)===0&&(Wn=4194304)));var o=Ge();e=Tt(e,t),e!==null&&(on(e,t,o),et(e,o))}function Bf(e){var t=e.memoizedState,o=0;t!==null&&(o=t.retryLane),sc(e,o)}function Hf(e,t){var o=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(o=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(s(314))}n!==null&&n.delete(t),sc(e,o)}var lc;lc=function(e,t,o){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)Je=!0;else{if((e.lanes&o)===0&&(t.flags&128)===0)return Je=!1,zf(e,t,o);Je=(e.flags&131072)!==0}else Je=!1,je&&(t.flags&1048576)!==0&&Bl(t,hr,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Mr(e,t),e=t.pendingProps;var a=_o(t,He.current);Io(t,o),a=di(null,t,n,e,a,o);var i=fi();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(i=!0,fr(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ri(t),a.updater=Fr,t.stateNode=a,a._reactInternals=t,vi(t,n,e,o),t=Si(null,t,n,!0,i,o)):(t.tag=0,je&&i&&Ga(t),We(null,t,a,o),t=t.child),t;case 16:n=t.elementType;e:{switch(Mr(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=$f(n),e=vt(n,e),a){case 0:t=bi(null,t,n,e,o);break e;case 1:t=Tu(null,t,n,e,o);break e;case 11:t=zu(null,t,n,e,o);break e;case 14:t=Mu(null,t,n,vt(n.type,e),o);break e}throw Error(s(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),bi(e,t,n,a,o);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Tu(e,t,n,a,o);case 3:e:{if(qu(t),e===null)throw Error(s(387));n=t.pendingProps,i=t.memoizedState,a=i.element,Kl(e,t),br(t,n,null,o);var l=t.memoizedState;if(n=l.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=Bo(Error(s(423)),t),t=Ru(e,t,n,o,a);break e}else if(n!==a){a=Bo(Error(s(424)),t),t=Ru(e,t,n,o,a);break e}else for(at=Ut(t.stateNode.containerInfo.firstChild),rt=t,je=!0,xt=null,o=Gl(t,null,n,o),t.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ro(),n===a){t=Rt(e,t,o);break e}We(e,t,n,o)}t=t.child}return t;case 5:return Zl(t),e===null&&Xa(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,l=a.children,Ha(n,a)?l=null:i!==null&&Ha(n,i)&&(t.flags|=32),_u(e,t),We(e,t,l,o),t.child;case 6:return e===null&&Xa(t),null;case 13:return Du(e,t,o);case 4:return ai(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Do(t,null,n,o):We(e,t,n,o),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),zu(e,t,n,a,o);case 7:return We(e,t,t.pendingProps,o),t.child;case 8:return We(e,t,t.pendingProps.children,o),t.child;case 12:return We(e,t,t.pendingProps.children,o),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,l=a.value,we(vr,n._currentValue),n._currentValue=l,i!==null)if(gt(i.value,l)){if(i.children===a.children&&!Ke.current){t=Rt(e,t,o);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var p=i.dependencies;if(p!==null){l=i.child;for(var m=p.firstContext;m!==null;){if(m.context===n){if(i.tag===1){m=qt(-1,o&-o),m.tag=2;var S=i.updateQueue;if(S!==null){S=S.shared;var A=S.pending;A===null?m.next=m:(m.next=A.next,A.next=m),S.pending=m}}i.lanes|=o,m=i.alternate,m!==null&&(m.lanes|=o),oi(i.return,o,t),p.lanes|=o;break}m=m.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(s(341));l.lanes|=o,p=l.alternate,p!==null&&(p.lanes|=o),oi(l,o,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}We(e,t,a.children,o),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,Io(t,o),a=ct(a),n=n(a),t.flags|=1,We(e,t,n,o),t.child;case 14:return n=t.type,a=vt(n,t.pendingProps),a=vt(n.type,a),Mu(e,t,n,a,o);case 15:return Au(e,t,t.type,t.pendingProps,o);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Mr(e,t),t.tag=1,Xe(n)?(e=!0,fr(t)):e=!1,Io(t,o),Su(t,n,a),vi(t,n,a,o),Si(null,t,n,!0,e,o);case 19:return Iu(e,t,o);case 22:return Pu(e,t,o)}throw Error(s(156,t.tag))};function uc(e,t){return Hs(e,t)}function Vf(e,t,o,n){this.tag=e,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,o,n){return new Vf(e,t,o,n)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $f(e){if(typeof e=="function")return Hi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===st)return 11;if(e===ve)return 14}return 2}function oo(e,t){var o=e.alternate;return o===null?(o=pt(e.tag,t,e.key,e.mode),o.elementType=e.elementType,o.type=e.type,o.stateNode=e.stateNode,o.alternate=e,e.alternate=o):(o.pendingProps=t,o.type=e.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=e.flags&14680064,o.childLanes=e.childLanes,o.lanes=e.lanes,o.child=e.child,o.memoizedProps=e.memoizedProps,o.memoizedState=e.memoizedState,o.updateQueue=e.updateQueue,t=e.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},o.sibling=e.sibling,o.index=e.index,o.ref=e.ref,o}function Br(e,t,o,n,a,i){var l=2;if(n=e,typeof e=="function")Hi(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case G:return yo(o.children,a,i,t);case $:l=8,a|=8;break;case X:return e=pt(12,o,t,a|2),e.elementType=X,e.lanes=i,e;case Qe:return e=pt(13,o,t,a),e.elementType=Qe,e.lanes=i,e;case re:return e=pt(19,o,t,a),e.elementType=re,e.lanes=i,e;case Ne:return Hr(o,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ce:l=10;break e;case de:l=9;break e;case st:l=11;break e;case ve:l=14;break e;case Ye:l=16,n=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=pt(l,o,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function yo(e,t,o,n){return e=pt(7,e,n,t),e.lanes=o,e}function Hr(e,t,o,n){return e=pt(22,e,n,t),e.elementType=Ne,e.lanes=o,e.stateNode={isHidden:!1},e}function Vi(e,t,o){return e=pt(6,e,null,t),e.lanes=o,e}function $i(e,t,o){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=o,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Uf(e,t,o,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xa(0),this.expirationTimes=xa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xa(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ui(e,t,o,n,a,i,l,p,m){return e=new Uf(e,t,o,p,m),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ri(i),e}function Qf(e,t,o){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:te,key:n==null?null:""+n,children:e,containerInfo:t,implementation:o}}function cc(e){if(!e)return Wt;e=e._reactInternals;e:{if(io(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var o=e.type;if(Xe(o))return Ol(e,o,t)}return t}function dc(e,t,o,n,a,i,l,p,m){return e=Ui(o,n,!0,e,a,i,l,p,m),e.context=cc(null),o=e.current,n=Ge(),a=eo(o),i=qt(n,a),i.callback=t??null,Kt(o,i,a),e.current.lanes=a,on(e,a,n),et(e,n),e}function Vr(e,t,o,n){var a=t.current,i=Ge(),l=eo(a);return o=cc(o),t.context===null?t.context=o:t.pendingContext=o,t=qt(i,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Kt(a,t,l),e!==null&&(bt(e,a,l,i),wr(e,a,l)),l}function $r(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function fc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var o=e.retryLane;e.retryLane=o!==0&&o<t?o:t}}function Qi(e,t){fc(e,t),(e=e.alternate)&&fc(e,t)}function Wf(){return null}var pc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wi(e){this._internalRoot=e}Ur.prototype.render=Wi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Vr(e,t,null,null)},Ur.prototype.unmount=Wi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;go(function(){Vr(null,e,null,null)}),t[Mt]=null}};function Ur(e){this._internalRoot=e}Ur.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ks();e={blockedOn:null,target:e,priority:t};for(var o=0;o<Ht.length&&t!==0&&t<Ht[o].priority;o++);Ht.splice(o,0,e),o===0&&Zs(e)}};function Gi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Qr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function mc(){}function Gf(e,t,o,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var S=$r(l);i.call(S)}}var l=dc(t,n,e,0,null,!1,!1,"",mc);return e._reactRootContainer=l,e[Mt]=l.current,xn(e.nodeType===8?e.parentNode:e),go(),l}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var p=n;n=function(){var S=$r(m);p.call(S)}}var m=Ui(e,0,!1,null,null,!1,!1,"",mc);return e._reactRootContainer=m,e[Mt]=m.current,xn(e.nodeType===8?e.parentNode:e),go(function(){Vr(t,m,o,n)}),m}function Wr(e,t,o,n,a){var i=o._reactRootContainer;if(i){var l=i;if(typeof a=="function"){var p=a;a=function(){var m=$r(l);p.call(m)}}Vr(t,l,e,a)}else l=Gf(o,t,e,a,n);return $r(l)}Gs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var o=tn(t.pendingLanes);o!==0&&(va(t,o|1),et(t,Me()),(fe&6)===0&&($o=Me()+500,Gt()))}break;case 13:go(function(){var n=Tt(e,1);if(n!==null){var a=Ge();bt(n,e,1,a)}}),Qi(e,1)}},ya=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var o=Ge();bt(t,e,134217728,o)}Qi(e,134217728)}},Ys=function(e){if(e.tag===13){var t=eo(e),o=Tt(e,t);if(o!==null){var n=Ge();bt(o,e,t,n)}Qi(e,t)}},Ks=function(){return xe},Xs=function(e,t){var o=xe;try{return xe=e,t()}finally{xe=o}},da=function(e,t,o){switch(t){case"input":if(na(e,o),t=o.name,o.type==="radio"&&t!=null){for(o=e;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<o.length;t++){var n=o[t];if(n!==e&&n.form===e.form){var a=cr(n);if(!a)throw Error(s(90));bs(n),na(n,a)}}}break;case"textarea":Es(e,o);break;case"select":t=o.value,t!=null&&bo(e,!!o.multiple,t,!1)}},qs=Ii,Rs=go;var Yf={usingClientEntryPoint:!1,Events:[wn,Ao,cr,_s,Ts,Ii]},Tn={findFiberByHostInstance:so,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kf={bundleType:Tn.bundleType,version:Tn.version,rendererPackageName:Tn.rendererPackageName,rendererConfig:Tn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ae.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ls(e),e===null?null:e.stateNode},findFiberByHostInstance:Tn.findFiberByHostInstance||Wf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gr.isDisabled&&Gr.supportsFiber)try{Un=Gr.inject(Kf),St=Gr}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yf,tt.createPortal=function(e,t){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gi(t))throw Error(s(200));return Qf(e,t,null,o)},tt.createRoot=function(e,t){if(!Gi(e))throw Error(s(299));var o=!1,n="",a=pc;return t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Ui(e,1,!1,null,null,o,!1,n,a),e[Mt]=t.current,xn(e.nodeType===8?e.parentNode:e),new Wi(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Ls(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return go(e)},tt.hydrate=function(e,t,o){if(!Qr(t))throw Error(s(200));return Wr(null,e,t,!0,o)},tt.hydrateRoot=function(e,t,o){if(!Gi(e))throw Error(s(405));var n=o!=null&&o.hydratedSources||null,a=!1,i="",l=pc;if(o!=null&&(o.unstable_strictMode===!0&&(a=!0),o.identifierPrefix!==void 0&&(i=o.identifierPrefix),o.onRecoverableError!==void 0&&(l=o.onRecoverableError)),t=dc(t,null,e,1,o??null,a,!1,i,l),e[Mt]=t.current,xn(e),n)for(e=0;e<n.length;e++)o=n[e],a=o._getVersion,a=a(o._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[o,a]:t.mutableSourceEagerHydrationData.push(o,a);return new Ur(t)},tt.render=function(e,t,o){if(!Qr(t))throw Error(s(200));return Wr(null,e,t,!1,o)},tt.unmountComponentAtNode=function(e){if(!Qr(e))throw Error(s(40));return e._reactRootContainer?(go(function(){Wr(null,null,e,!1,function(){e._reactRootContainer=null,e[Mt]=null})}),!0):!1},tt.unstable_batchedUpdates=Ii,tt.unstable_renderSubtreeIntoContainer=function(e,t,o,n){if(!Qr(o))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Wr(e,t,o,!1,n)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var kc;function cp(){if(kc)return Ji.exports;kc=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Ji.exports=up(),Ji.exports}var jc;function dp(){if(jc)return Yr;jc=1;var r=cp();return Yr.createRoot=r.createRoot,Yr.hydrateRoot=r.hydrateRoot,Yr}var fp=dp();const pp=Rc(fp),mp=["aviso","atualizar","historico","bloco-notas"];function ze({nome:r,tamanho:u=16,className:s,style:f}){return c.jsx("img",{src:`./icones/${r}.png`,alt:"","aria-hidden":"true",width:u,height:u,className:s,style:{imageRendering:u>=32||mp.includes(r)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...f}})}function hp(){const[r,u]=W.useState(0),[s,f]=W.useState(0),[d,h]=W.useState(!0),[b,j]=W.useState(!0),[x,k]=W.useState("pt"),N=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return W.useEffect(()=>{const T=setInterval(()=>{u(R=>R>=100?(clearInterval(T),100):R+1)},100),E=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],F=setInterval(()=>{u(R=>{const ee=E.find(ne=>R>=ne.progress&&s<ne.index);return ee&&f(ee.index),R})},100),q=setInterval(()=>{h(R=>!R)},300),I=setInterval(()=>{j(R=>!R)},500);return()=>{clearInterval(T),clearInterval(F),clearInterval(q),clearInterval(I)}},[s]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>k("pt"),className:`lang-button ${x==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>k("en"),className:`lang-button ${x==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:N[s]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${r}%`}})}),c.jsxs("div",{className:`progress-percentage ${b?"visible":"invisible"}`,children:[r,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(ze,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
        .splash-window {
          width: 100%;
          max-width: 500px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 4px outset #fff;
          border-radius: 8px;
          box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.3);
          overflow: hidden;
        }

        .splash-title-bar {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          padding: 8px 12px;
          color: white;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .splash-content {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .loading-text {
          font-family: 'Courier New', monospace;
          font-size: 14px;
          font-weight: bold;
          color: #000080;
          text-align: center;
          min-height: 40px;
          display: flex;
          align-items: center;
        }

        .loading-text.invisible {
          opacity: 0;
        }

        .loading-text.visible {
          opacity: 1;
        }

        .progress-bar-container {
          width: 100%;
          height: 32px;
          border: 3px inset #999;
          background: #fff;
          position: relative;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(to right, #00CC00, #66FF66);
          background-size: 20px 20px;
          background-image: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255, 255, 255, 0.3) 10px,
            rgba(255, 255, 255, 0.3) 20px
          );
          border-right: 2px solid #009900;
          transition: width 0.1s linear;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .progress-percentage {
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 18px;
          font-weight: bold;
          color: #000;
        }

        .progress-percentage.invisible {
          opacity: 0;
        }

        .progress-percentage.visible {
          opacity: 1;
        }

        .globe-container {
          position: relative;
          margin: 20px 0;
          animation: float 3s ease-in-out infinite;
        }

        .globe-icon {
          font-size: 48px;
          animation: spin 4s linear infinite;
          filter: drop-shadow(3px 3px 0 rgba(0, 0, 0, 0.3));
        }

        .wings {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 64px;
          animation: pulse 1.5s ease-in-out infinite;
          pointer-events: none;
        }

        .brand-text {
          font-family: 'Comic Sans MS', cursive;
          font-size: 16px;
          font-weight: bold;
          color: #000080;
          text-shadow: 2px 2px 0 rgba(255, 255, 255, 0.5);
          margin-top: 10px;
        }

        .brand-tagline {
          font-family: 'Comic Sans MS', cursive;
          font-size: 14px;
          font-weight: bold;
          color: #000080;
          text-shadow: 2px 2px 0 rgba(255, 255, 255, 0.5);
          margin-top: 5px;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.7;
            transform: translate(-50%, -50%) scale(1.2);
          }
        }

        .language-selector {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 10;
        }

        .lang-button {
          background: none;
          border: none;
          color: white;
          font-size: 16px;
          cursor: pointer;
          margin-left: 5px;
        }

        .lang-button.active {
          color: #00CC00;
        }
      `})]})}/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),xp=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,s,f)=>f?f.toUpperCase():s.toLowerCase()),Cc=r=>{const u=xp(r);return u.charAt(0).toUpperCase()+u.slice(1)},Dc=(...r)=>r.filter((u,s,f)=>!!u&&u.trim()!==""&&f.indexOf(u)===s).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=W.forwardRef(({color:r="currentColor",size:u=24,strokeWidth:s=2,absoluteStrokeWidth:f,className:d="",children:h,iconNode:b,...j},x)=>W.createElement("svg",{ref:x,...vp,width:u,height:u,stroke:r,strokeWidth:f?Number(s)*24/Number(u):s,className:Dc("lucide",d),...j},[...b.map(([k,N])=>W.createElement(k,N)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=(r,u)=>{const s=W.forwardRef(({className:f,...d},h)=>W.createElement(yp,{ref:h,iconNode:u,className:Dc(`lucide-${gp(Cc(r))}`,`lucide-${r}`,f),...d}));return s.displayName=Cc(r),s};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Oc=Ie("arrow-left",wp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],Sp=Ie("battery",bp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ds=Ie("check",kp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],Cp=Ie("coffee",jp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Np=Ie("copy",Ep);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],zp=Ie("handshake",Fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Ap=Ie("history",Mp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],_p=Ie("image",Pp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],fs=Ie("loader-circle",Tp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],Rp=Ie("pen-tool",qp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Op=Ie("refresh-cw",Dp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],Lp=Ie("shuffle",Ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ao=Ie("sparkles",Bp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Vp=Ie("triangle-alert",Hp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Up=Ie("volume-2",$p);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],Wp=Ie("wand-sparkles",Qp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ic=Ie("x",Gp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Kp=Ie("zap",Yp);function Xp(r,u,s){if(!r||!(Math.random()>.4))return null;if(r==="tech")if(u>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
e sustentando sistemas (e pessoas)`,`Hoje não tem deploy.
Só comemoração.
Aproveita`,`Seguimos admirando sua capacidade de fazer funcionar
mesmo quando nada colabora`,`Hoje o código pode esperar.
Você, não`,`Parabéns!
Mais um ano mantendo sistemas e pessoas funcionando`,`Seguimos confiando em você
quando tudo quebra`,`Hoje não tem bug.
Só bolo`,`Valeu por resolver problemas
que ninguém vê, mas todo mundo sente`,`Feliz aniversário.
Que hoje nada vá pra produção`];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Parabéns!
Mais um ano mantendo o código rodando
e a sanidade funcionando`,`Hoje é dia de comemorar quem resolve bugs da vida
e do sistema`,`Hoje não tem deploy.
Só comemoração`,`Parabéns!
Mais um ano mantendo sistemas funcionando`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje não tem bug.
Só bolo`,`Feliz aniversário.
Que hoje nada quebre`];return d[Math.floor(Math.random()*d.length)]}if(r==="design")if(u>70){const d=[`Hoje é permitido não iterar.
Só comemorar`,`Valeu por transformar ideias soltas
em algo que faz sentido`,`Parabéns!
Você entrega experiência
mesmo quando o briefing não ajuda`,`Hoje não tem feedback.
Só reconhecimento`,`Parabéns por continuar criando
mesmo quando o briefing muda`,"Valeu por insistir em fazer sentido","Hoje é permitido gostar do resultado final",`Você melhora a experiência
inclusive fora da tela`,"Seguimos admirando sua paciência criativa"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Parabéns por fazer as coisas funcionarem
e ainda ficarem bonitas`,`Hoje é sobre você.
O feedback pode esperar`,`Hoje não tem feedback.
Só reconhecimento`,"Parabéns por continuar criando"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje é permitido não iterar",`Hoje não tem feedback.
Só comemoração`];return d[Math.floor(Math.random()*d.length)]}if(r==="marketing")if(u>70){const d=[`Hoje a métrica é simples:
seu impacto é alto`,`Parabéns!
Seguimos contando com você
pra transformar ideia em resultado`,`Esse aniversário tem bom engajamento.
Justíssimo`,"Hoje o alcance é humano","Essa data performa bem",`Parabéns!
Seu impacto segue acima da média`,`Hoje a métrica é simples:
você faz falta quando não está`,"Seguimos contando com seu olhar estratégico","Esse aniversário tem ROI emocional positivo"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Parabéns!
Hoje o resultado que importa é você existir aqui`,"Performance humana em alta.","Essa data performa bem","Hoje o alcance é humano",`Parabéns!
Seu impacto segue acima da média`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje a métrica é simples:
parabéns`,"Essa data performa bem"];return d[Math.floor(Math.random()*d.length)]}if(r==="comunicacao")if(u>70){const d=[`Hoje o texto é simples:
parabéns`,`Valeu por escolher palavras
mesmo quando o contexto é caótico`,`Hoje a mensagem é curta,
mas sincera`,"Hoje o texto é direto: parabéns",`Valeu por escolher palavras
quando o silêncio seria mais fácil`,"Você melhora a conversa","Hoje não precisa revisar nada","Seguimos aprendendo com sua forma de comunicar",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje o texto é simples:
parabéns`,"Você melhora a conversa","Hoje não precisa revisar nada",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje o texto é simples:
parabéns`,`Hoje a mensagem é curta,
mas sincera`];return d[Math.floor(Math.random()*d.length)]}if(r==="agencia")if(u>70){const d=[`Parabéns!
Mais um ano entregando ideia boa
dentro do prazo impossível`,`Hoje não tem refação.
Só bolo`,`Seguimos admirando sua criatividade
sob pressão`,`Hoje não é pra ontem.
É pra agora`,`Parabéns por criar sob pressão
com elegância questionável`,"Valeu por transformar caos em ideia",`Hoje não tem cliente.
Só comemoração`,"Seguimos respeitando sua criatividade funcional","Mais um ano sobrevivendo aos jobs"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje não tem refação.
Só bolo`,"Parabéns por criar sob pressão",`Hoje não é pra ontem.
É pra agora`,"Mais um ano sobrevivendo aos jobs"];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje não tem refação.
Só comemoração`,`Hoje não é pra ontem.
É pra você`];return d[Math.floor(Math.random()*d.length)]}if(r==="gestao")if(u>70){const d=[`Parabéns!
Mais um ano equilibrando pessoas, prazos e expectativas`,`Hoje não precisa priorizar nada.
Só comemorar`,`Valeu por manter o rumo
quando tudo muda`,"Hoje não precisa alinhar nada","Parabéns por sustentar decisões difíceis","Valeu por equilibrar pessoas e prazos","Hoje o roadmap é simples: comemorar","Seguimos confiando no seu critério","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje não precisa priorizar nada.
Só comemorar`,"Parabéns por sustentar decisões difíceis","Hoje o roadmap é simples: comemorar","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje não precisa priorizar nada","Hoje o roadmap é simples: você"];return d[Math.floor(Math.random()*d.length)]}if(r==="rh")if(u>70){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho também é gente","Parabéns por sustentar esse espaço de troca","Valeu por lembrar que trabalho é gente","Parabéns por sustentar escuta e presença","Hoje o processo é afeto","Seguimos reconhecendo seu impacto humano","Você melhora o clima. De verdade"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente","Você melhora o clima. De verdade","Hoje o processo é afeto"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente"];return d[Math.floor(Math.random()*d.length)]}if(r==="dados")if(u>70){const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar","Parabéns por transformar número em decisão",`Os dados confirmam:
você faz diferença`,`Hipótese validada:
merece comemoração`,"Hoje a evidência é emocional","Valeu por transformar número em sentido","Seguimos confiando na sua leitura","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Os dados confirmam:
você faz diferença por aqui`,`Hipótese confirmada:
trabalhar com você melhora o clima`,`Hipótese validada:
merece comemoração`,"Evidência suficiente pra comemorar","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar"];return d[Math.floor(Math.random()*d.length)]}if(r==="geral")if(u>70){const d=[`Hoje é sobre você.
O resto pode esperar`,`Feliz aniversário!
Seguimos juntos`,`Hoje é sobre você.
O resto espera`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje é sobre você.
O resto pode esperar`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui",`Feliz aniversário.
De verdade`];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje a rotina pausa",`Feliz aniversário.
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const Lc={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:r=>`★ PARABÉNS, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
é aniversário de alguém que faz diferença por aqui.`,i:["m","a"]},{t:`Entre uma entrega e outra,
só passando pra dizer:
ainda bem que você existe nesse time.`,i:["b","m"]},{t:`Hoje o calendário lembrou,
mas o impacto você já vinha deixando.`,i:["m","a"]},{t:`Hoje é permitido reconhecer
o valor humano por trás das entregas.`,i:["b","m"]},{t:`Hoje o Outlook mandou lembrete.
O coração já sabia (mais ou menos).`,i:["m","a"]},"Hoje é dia de bolo de supermercado e sentimento sincero.",{t:"Mais um ano de você por aqui. O time agradece (o Teams também).",i:["m","a"]}],reconhecimento:[{t:`Valeu por dividir ideias, caos, café
e aquela sensação de "a gente resolve".`,i:["a"]},{t:"Valeu por somar, ensinar e dividir o caos.",i:["m","a"]},`Você faz o time funcionar melhor
do que o esperado.`,{t:`Segundo dados não oficiais (conversas de corredor),
sua presença melhora a experiência do time.`,i:["m"]},{t:"Valeu por segurar as pontas quando ninguém sabia quem era o dono da tarefa.",i:["m","a"]},{t:"Valeu por ser a pessoa que lê a mensagem inteira antes de responder.",i:["b","m"]},{t:"Você é o motivo de algumas reuniões serem suportáveis.",i:["a"]},{t:'Valeu por cada "bora resolver" que virou de fato resolvido.',i:["m","a"]}],comentario:[{t:`[Seguimos|Sigo] admirando sua capacidade de fazer o trabalho andar
sem perder totalmente a sanidade.`,i:["m","a"]},`Que venham mais conversas boas,
projetos que façam sentido
e momentos reais nesse próximo ciclo.`,"Isso aqui é carinho em formato corporativo.",'Que esse novo ano tenha menos "urgente" no assunto do e-mail.','Que hoje ninguém te mande "tem um minutinho?".'],fecho:[{t:"Feliz vida. Mesmo dentro do trabalho.",i:["a"]},"Feliz aniversário. De verdade.",{t:"Bora comemorar do jeito que dá.",i:["m","a"]},{t:"Parabéns.",i:["b"]},"Feliz aniversário. Com carinho e um pedaço de bolo guardado na geladeira da copa.",{t:'Parabéns. Hoje o status pode ficar "ausente" sem culpa.',i:["m","a"]}],piada:["(E sim, {p}.)","({p}.)"]},"humor-acido":{abertura:["Parabéns!",{t:"Hoje o sistema permite comemorar.",i:["m","a"]},{t:"Hoje a empresa autoriza sentimentos.",i:["m","a"]},{t:"Mais um ciclo completo de trabalho, café e ironia.",i:["a"]},{t:"Hoje é sobre você.",i:["b","m"]},{t:`Nem tudo funciona aqui,
mas você ajuda.`,i:["b"]},{t:`Mais um ano de vida.
E de reunião que podia ser um e-mail.`,i:["m","a"]},"Hoje o bolo é por conta da vaquinha que ninguém lembra de ter pago."],reconhecimento:[{t:`Mais um ano sobrevivendo a reuniões longas,
prazos criativos
e decisões tomadas em calls de 15 minutos.`,i:["m","a"]},{t:`Então fica aqui registrado:
você faz esse lugar funcionar melhor do que deveria.`,i:["m","a"]},{t:`Você entrega, colabora e mantém a ironia em níveis saudáveis.
Isso é raro.`,i:["a"]},`Mais um ano entregando coisas
e sustentando pessoas.
Isso conta.`,`Você merece reconhecimento,
mesmo que o backlog discorde.`,{t:'Você sobreviveu a mais um ano de "só uma alteração rápida".',i:["m","a"]},{t:`Mais um ano provando que dá pra ser competente
e ainda assim responder "kkkk" no grupo.`,i:["a"]},"Mais um ano batendo ponto no sistema que cai toda sexta. Parabéns pela resiliência."],comentario:[{t:`Parabéns por mais um ano performando bem
mesmo com recursos emocionais limitados.`,i:["a"]},`Que o próximo ano venha com menos urgências falsas
e mais motivos reais pra comemorar.`,"Amanhã voltamos à normalidade corporativa.","Que o parabéns na call dure menos que a pauta.","Que o bolo chegue antes da reunião de alinhamento."],fecho:[{t:"Seguimos. E isso já é uma vitória.",i:["m","a"]},{t:"Feliz aniversário. Seguimos vivos.",i:["a"]},"Feliz aniversário. Com café e ironia.","Parabéns.","Feliz aniversário. A reunião das 14h continua de pé.",{t:"Parabéns. Ninguém vai cantar na call, prometo.",i:["m","a"]}],piada:["{p}.","(E sim, {p}.)"]},"powerpoint-autoajuda":{abertura:["Slide 1: Hoje é seu aniversário","O sistema identificou uma data relevante.",{t:`Segundo pesquisas internas (vozes da nossa cabeça),
trabalhar com você melhora o clima organizacional.`,i:["m","a"]},{t:`Registramos aqui mais uma volta completa
ao redor do sol.`,i:["b"]},{t:`Hoje é seu aniversário.
Isso explica a leve melhora no clima.`,i:["b","m"]},"Agenda de hoje: 1. Parabéns. 2. Bolo. 3. Voltar ao trabalho.","Resumo executivo: você ficou um ano mais experiente."],reconhecimento:[{t:"Slide 2: Você entrega, colabora e não surta (publicamente).",i:["m","a"]},{t:`Resumo do ciclo:
Colaboração: consistente
Humor: funcional
Impacto humano: acima da média`,i:["m","a"]},"A equipe confirmou: você faz diferença.",`Slide 2: Você faz o time melhor.
Slide 3: Isso não é métrica, é convivência.`,{t:`Indicador de parceria: verde.
Indicador de cafeína: vermelho.`,i:["m","a"]},"Benchmark interno: ninguém faz igual."],comentario:[{t:"Valeu por existir nesse gráfico chamado time.",i:["m","a"]},"Parabéns por mais um ciclo de performance emocional sustentável.",`Hoje o sistema permite demonstrar afeto.
Aproveitamos.`,"Próximos passos: bolo, parabéns, voltar pro Teams.","Lição aprendida: aniversário não entra no sprint, mas devia."],fecho:["Registro efetuado com sucesso.",{t:"Parabéns por esse marco temporal estratégico.",i:["b"]},"Feliz aniversário.","Valeu pela atenção. Próximo ano, próximo slide."],piada:["Contexto adicional: {p}.","Observação: {p}."]},"estritamente-profissional":{abertura:[{t:"Registramos aqui nossos parabéns pelo seu aniversário.",i:["m","a"]},{t:`Prezad{o} {nome}{dept},

[a equipe reconhece|reconheço] a data de hoje como seu aniversário.`,i:["b"]},"Feliz aniversário.","Conforme calendário, hoje é seu aniversário.",{t:"Seguem, em anexo, [nossos|meus] parabéns.",i:["b","m"]}],reconhecimento:[{t:`A parceria, a dedicação e o bom humor no caos
seguem sendo percebidos e valorizados.`,i:["m","a"]},{t:`Fica o agradecimento por manter a sanidade coletiva
mesmo quando o contexto não colabora.`,i:["m"]},{t:"Isso não é um feedback, é um carinho.",i:["m","a"]},{t:"[Agradecemos|Agradeço] sua dedicação contínua.",i:["b"]},{t:"Fica registrado que o time é melhor com você nele.",i:["m","a"]},{t:`Sua contribuição foi devidamente percebida.
(E comentada no café, positivamente.)`,i:["m","a"]}],comentario:[`[Seguimos|Sigo] contando com você
nesse ecossistema chamado trabalho.`,`Hoje é permitido reconhecer
o valor humano por trás das entregas.`,"Este comunicado não exige resposta. Mas aceita emoji de bolo.","Pauta única de hoje: você.","Fica dispensada a apresentação de relatório sobre o bolo."],fecho:[{t:"Seguimos.",i:["m","a"]},{t:"Cordialmente.",i:["b"]},"Que o dia seja bom.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz aniversário."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["(E sim, [a gente sabe|eu sei] que você vai trabalhar hoje mesmo assim.)","[Esperamos|Espero] que consiga pausar entre as urgências de hoje.","[Agradecemos|Agradeço] especialmente sua dedicação nos períodos de alta demanda.",`[Esperamos|Espero] que consiga reservar alguns minutos
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(r,u)=>Xp(r,u==="a"?80:u==="m"?50:20)},Jp={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},Zp={id:"natal",nome:"Natal",emoji:"🎄",titulo:r=>`★ FELIZ NATAL, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
fica o registro:`,{t:`Fim de ano é quando o calendário lembra
o que a convivência já sabia.`,i:["m","a"]},"Dezembro chegou e, com ele, a autorização oficial pra ser legal.",{t:"Entre um fechamento e outro, deu tempo de reparar em você.",i:["m","a"]},"Antes que o Outlook entre em modo ausente, um recado:",{t:"O ano teve de tudo. Inclusive você, o que salvou bastante coisa.",i:["m","a"]},{t:"Fim de ano, hora de agradecer quem fez o ano caber no cronograma.",i:["b","m"]}],reconhecimento:[{t:`Mas você esteve aqui o tempo todo,
e isso conta mais que o fechamento.`,i:["m","a"]},{t:`Valeu por dividir o ano, o caos
e a última fatia de panetone.`,i:["m","a"]},{t:`Se [a gente|eu] te tirasse no amigo secreto,
ia estourar o limite de R$ 50. (Não conta pro RH.)`,i:["a"]},{t:"Valeu pela parceria em 2026.",i:["b"]},{t:"Valeu por responder mensagem às 18h01 sem reclamar (muito).",i:["m","a"]},{t:"Valeu por estar presente em todas as reuniões que podiam ser um e-mail.",i:["b","m"]},{t:"Você foi a parte boa de várias segundas-feiras.",i:["a"]},{t:'Valeu por cada "deixa comigo" de 2026.',i:["m","a"]},{t:"Valeu por fazer as calls de dezembro parecerem mais curtas.",i:["b","m"]},{t:"Você transformou o caos em planilha e a planilha em conversa.",i:["a"]},{t:"Valeu pela paciência com os alinhamentos de fim de ano.",i:["b"]}],comentario:[`Que 2027 venha com menos urgência
e mais gente assim por perto.`,"Isso aqui é carinho em formato de fim de ano corporativo.","Que o recesso tenha mais sono do que notificação.","Se 2026 fosse um projeto, você seria a parte que deu certo.","Que a ceia seja farta e o celular fique na gaveta.","Que o amigo secreto acerte, pelo menos esse ano.",{t:"Que 2027 seja mais gentil com você do que foi o Q4.",i:["m","a"]}],fecho:["Boas festas. Do jeito que dá.","Feliz Natal. De verdade.",{t:"Feliz Natal. Mesmo dentro do trabalho.",i:["m","a"]},"Boas festas. Com carinho e com o notebook fechado.",{t:"Feliz Natal. A gente se vê em 2027, descansad{o} (espero).",i:["m","a"]},{t:"Feliz Natal. Você merece o panetone da Cacau Show.",i:["m","a"]}],piada:["(E sim, {p}.)","({p}. Até no Natal.)"]},"humor-acido":{abertura:[`Mais um ano encerrado com sucesso.
Pelo menos foi o que disseram na apresentação.`,{t:"Hoje a empresa autoriza sentimentos natalinos.",i:["m","a"]},{t:"Feliz Natal.",i:["b"]},"Chegamos a dezembro. Nem todos os OKRs, mas chegamos.",{t:"O ano fechou. O backlog, não.",i:["m","a"]},'Dezembro: quando todo mundo lembra que tem um prazo pra "antes do recesso".',{t:'Mais um ano em que a palavra "prioridade" perdeu o sentido.',i:["m","a"]},{t:"O Natal chegou. A resposta daquele e-mail de março, ainda não.",i:["a"]}],reconhecimento:[{t:`Você atravessou mais um ano de reorganizações,
prioridades novas toda segunda
e o mesmo arquivo final_v3_AGORAVAI.`,i:["m","a"]},`Você sobreviveu ao fechamento do ano.
Isso é raro.`,{t:`Você aguentou três mudanças de prioridade por semana
e ainda sorriu na foto da confraternização.`,i:["m","a"]},"Parabéns por mais um ano sem pedir demissão em voz alta.",{t:"Você chegou a dezembro com dignidade e sem nenhum surto em call aberta.",i:["m","a"]},"Você fechou o ano. Algumas abas do navegador, ainda não.",{t:"Você sobreviveu a 2026 e a 47 reestruturações de pasta no Drive.",i:["a"]}],comentario:[`Que o recesso seja longo, o Teams fique em silêncio
e ninguém te marque em nada até o dia 6.`,"O planejamento de 2027 pode esperar até 2027.",`Que a confraternização tenha open bar
e nenhum discurso motivacional.`,`Que o amigo secreto respeite o valor combinado.
(Não vai.)`,'Que ninguém marque "alinhamento rápido" dia 23.',"Que a retrospectiva do ano não vire mais uma reunião.","Que o recesso seja longo o bastante pra esquecer a senha da VPN."],fecho:[{t:"Feliz Natal. Seguimos vivos.",i:["m","a"]},"Boas festas. Em janeiro voltamos à normalidade corporativa.","Boas festas. O resto a gente vê em janeiro.",{t:"Feliz Natal. Desliga o Teams, é sério.",i:["m","a"]},"Feliz Natal. A meta de janeiro já está no seu e-mail. Brincadeira. (Ainda não.)","Boas festas. Ninguém vai ler isso até o dia 6, mas fica registrado."],piada:["{p}.","(E sim, {p}.)"]},"powerpoint-autoajuda":{abertura:["Slide 1: Foi um ano.","O sistema identificou o fim do ano fiscal emocional.",{t:"Retrospectiva 2026:",i:["m","a"]},"Agenda de hoje: 1. Natal. 2. Não há item 2.","Resumo executivo do ano: aconteceu.","Slide 1: 2026. Slide 2: ufa.",{t:"Visão geral do trimestre: dezembro.",i:["b","m"]}],reconhecimento:["Slide 2: Você sobreviveu a ele.",{t:`Colaboração: consistente
Humor: funcional
Uso de pisca-pisca: abaixo da meta`,i:["m","a"]},"Seus votos de boas festas foram processados com sucesso.",{t:`KPI de parceria: acima do esperado.
KPI de paciência: em recuperação.`,i:["m","a"]},"Slide 2: Você entregou. Mesmo quando o escopo mudou no slide 1.",{t:`Análise SWOT de você:
Forças: muitas
Fraquezas: panetone de frutas
Oportunidades: recesso
Ameaças: e-mail do dia 26`,i:["m","a"]},"Entregas do ano: 100%. Energia restante: 12%."],comentario:["Slide 3: Isso merece panetone (ou o open bar da confraternização de fim de ano).","Meta pra 2027: menos slides, mais panetone.","Parabéns por mais um ano de performance emocional sustentável.","Próximos passos: recesso, panetone, Teams no mudo.","Lição aprendida: dezembro não é sprint.",`Plano de ação para o recesso:
1. Silenciar o grupo do trabalho.
2. Não abrir o e-mail "só pra ver".
3. Falhar no item 2.`,"Insight do ano: a reunião mais produtiva foi a que foi cancelada."],fecho:["Registro efetuado com sucesso.","Feliz Natal e um próspero Q1.","Boas festas. Próximo slide.","Dúvidas? Só em janeiro.","Valeu pela atenção. Boas festas.","Fim da apresentação. Bom recesso.","Feliz Natal. Este slide foi intencionalmente deixado em branco."],piada:["Contexto adicional: {p}.","Observação: {p}."]},"estritamente-profissional":{abertura:[{t:`Prezad{o} {nome}{dept},

[informamos|informo] que o Natal ocorrerá na data prevista.`,i:["b","m"]},"[Registramos|Registro] aqui [nossos|meus] votos de fim de ano.","Conforme cronograma, encerramos 2026.",{t:"Seguem, em anexo, [nossos|meus] votos de boas festas.",i:["b","m"]},"Comunicamos que, a partir de 24/12, fica autorizado o uso de pijama.",{t:"Conforme alinhado em reunião, hoje é Natal.",i:["b","m"]}],reconhecimento:[{t:`A parceria, a dedicação e o bom humor no caos
seguem sendo percebidos e valorizados.`,i:["m","a"]},{t:"Isso não é um feedback de fim de ano, é um carinho.",i:["m","a"]},{t:"[Agradecemos|Agradeço] a colaboração ao longo de 2026.",i:["b"]},{t:"Fica registrado que o ano foi melhor com você no time.",i:["m","a"]},{t:`Sua contribuição em 2026 foi devidamente percebida.
(E comentada no café, positivamente.)`,i:["m","a"]},{t:"Consta em ata que você fez 2026 mais leve.",i:["m","a"]},{t:"Registramos, para fins de documentação, o seu bom trabalho.",i:["b","m"]}],comentario:["(O afeto não consta em ata.)",`[Seguimos|Sigo] contando com você
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(r,u)=>{const s=Jp[r];return s?s[Math.floor(Math.random()*s.length)]:null}},em=["seg"],tm=["ter","qua","qui"],om=["sex"],nm=["sab","dom"],Nt=r=>({t:r,d:em}),ro=r=>({t:r,d:tm}),Ft=r=>({t:r,d:om}),zt=r=>({t:r,d:nm}),rm={seg:"BOA SEGUNDA",ter:"BOA TERÇA",qua:"BOA QUARTA",qui:"BOA QUINTA",sex:"BOA SEXTA",sab:"BOM SÁBADO",dom:"BOM DOMINGO"},am={id:"bomdia",nome:"Bom dia",emoji:"☕",semNome:!0,titulo:(r,u)=>u!=null&&u.dia&&(u.sorte??Math.random())<.5?`★ ${rm[u.dia]}! ★`:"★ BOM DIA, TIME! ★",vibes:{"gratidao-maxima":{cumprimento:["Bom dia, time!","Bom dia, pessoal!",Nt("Boa segunda, time!"),Ft("Boa sexta, pessoal!"),zt("Bom fim de semana, time!")],abertura:[Nt("A segunda chegou sem pedir licença, mas a gente chegou junto."),Nt("Começando a semana com a energia de quem já tomou dois cafés."),ro("Mais um dia de semana pra gente fazer caber no calendário."),ro("Meio de semana é o topo do morro, daqui pra frente é descida."),Ft("Sexta, aquele dia em que todo mundo fica um pouquinho mais gentil no chat."),Ft("Chegamos na sexta, e chegamos inteiros (quase)."),"Passando pra desejar um dia leve antes da primeira call.",zt("Passando só pra desejar um fim de semana longe do notebook."),zt("Sim, é fim de semana. Não, ninguém precisa responder.")],reconhecimento:["Valeu por fazer as manhãs daqui serem menos cinzas que a previsão do tempo.",'Que bom dividir a rotina com gente que responde "bom dia" de volta.',"Trabalhar com vocês é a parte boa do expediente (e do café da copa)."],comentario:[],fecho:["Que o dia seja leve e as reuniões, curtas.","Bora com tudo, mas com calma.","Bom trabalho pra todos nós."],piada:["E que hoje ninguém precise lembrar de {p}.","Um abraço especial pra quem ainda fala de {p}."]},"humor-acido":{cumprimento:["Bom dia.","Bom dia (ou quase).","Bom dia (dentro do possível)."],abertura:[Nt("Segunda-feira, essa reunião recorrente que ninguém consegue recusar."),Nt("Voltamos. Não por escolha, mas voltamos."),ro("Já estamos no meio da semana, e a pauta de segunda segue em aberto."),ro("Hoje é aquele dia da semana que ninguém lembra o nome."),Ft('Hoje é sexta, então qualquer "rapidinho" depois das 16h será tratado como ameaça.'),Ft('Sexta-feira: o dia em que o status muda pra "ausente" mais cedo.'),"Pra quem já abriu o e-mail e se arrependeu: força.",zt("Se você está lendo isso no fim de semana, a gente precisa conversar."),zt("Sim, é fim de semana. Não, isso não é uma demanda.")],reconhecimento:["Câmera opcional, café obrigatório.",'Lembrando que "alinhamento rápido" segue sem data pra acabar.',"Que bom que somos resilientes. Pelo menos é o que diz a avaliação de desempenho.","O Teams já está piscando. A gente finge que não viu por mais cinco minutos."],comentario:[],fecho:["Sobrevivam.","Nos vemos na próxima reunião que podia ser um e-mail.","Seguimos."],piada:["Ninguém aguenta mais falar de {p}, mas cá estamos.","Pauta do dia: {p}. De novo."]},"powerpoint-autoajuda":{cumprimento:["Bom dia, guerreiros!","Bom dia, time campeão!","Bom dia, vencedores!","Bom dia, legendários!",zt("Bom fim de semana, campeões!")],abertura:[Nt("Toda segunda é uma página em branco."),Nt("Nova semana, novas oportunidades de abrir chamado."),ro("O meio da semana é onde os fortes se revelam."),ro("Hoje não é segunda nem sexta, e isso também é uma conquista."),Ft("A sexta é o prêmio de quem não desistiu na terça."),Ft("Sexta-feira: a prova de que todo esforço tem recompensa (às 18h)."),"Lembre-se: quem acorda cedo encontra a impressora ainda funcionando.",zt("O sucesso não descansa no fim de semana. Vocês, sim."),zt("Fim de semana é pra recarregar as baterias (e o notebook, pra segunda).")],reconhecimento:["Toda página em branco vem com 47 e-mails não lidos em cima.","Acredite no seu potencial e no seu carregador de notebook.","Cada tarefa concluída é um degrau. Cada reunião remarcada também.","O sucesso é uma jornada, e hoje a jornada começa às 8h."],comentario:[],fecho:["Gratidão. Foco. Café.","Você é maior que o seu backlog.","Bora brilhar (com moderação)."],piada:["Lembre-se: até {p} pode ser uma oportunidade.","Seja como {p}: resiliente."]},"estritamente-profissional":{cumprimento:["Prezados(as), bom dia.","Bom dia a todos.",Nt("Prezados(as), boa segunda."),Ft("Prezados(as), boa sexta.")],abertura:[Nt("Informamos que a semana teve início às 8h."),Nt("A segunda-feira foi iniciada conforme o calendário corporativo."),ro("Seguimos em andamento com a semana vigente."),ro("Registramos mais um dia útil em curso."),Ft("Conforme alinhado, a sexta-feira foi confirmada."),Ft("Comunicamos o encerramento iminente da semana."),"Segue saudação matinal, conforme combinado.",zt("Esta mensagem foi enviada fora do horário comercial e dispensa resposta até segunda."),zt("Comunicamos que hoje não é dia útil.")],reconhecimento:["Seguimos à disposição (e com sono).","Pede-se que ninguém marque nada às 17h.","Eventuais dúvidas sobre o dia podem ser encaminhadas ao café.","Esta mensagem dispensa resposta, mas aceita figurinha."],comentario:[],fecho:["Atenciosamente, a gestão do bom dia.","Sem mais para o momento.","Cordialmente."],piada:["Pauta pendente: {p}.","Registramos, para fins de histórico: {p}."]}},passivoAgressivo:["Esta mensagem também vale pra quem lê e não responde.","Reforçando o bom dia de ontem, que ficou sem resposta.","Vi que muita gente visualizou o bom dia de ontem. Que bom que estão todos bem.","Lembrando que bom dia é uma via de mão dupla.","Um salve até pra quem chega às 10h dizendo que estava em outra call.","Seguimos aguardando o retorno daquele e-mail. Sem pressão."],ps:["P.S.: Repasse este bom dia pra 10 colegas ou sua próxima reunião vai atrasar.","P.S.: Quem não responder com um bom dia vai cair na pesquisa de clima.","P.S.: Este bom dia foi aprovado em três instâncias.","P.S.: Quem ignorar esta corrente vai pegar todos os sinais vermelhos no caminho pro trabalho.","P.S.: Mensagem enviada do meu celular corporativo. Desculpe qualquer afeto.","P.S.: Esta corrente começou em 2003 e nunca foi quebrada. Não seja você.","P.S.: Encaminhe pros seus 5 contatos mais produtivos e receba um feedback positivo até sexta.","P.S.: Quem quebrar esta corrente vai ligar a câmera sem querer na próxima call.","P.S.: Este bom dia vale como presença na daily.","P.S.: Leia em voz alta pra ativar a energia positiva do escritório.","P.S.: Não precisa responder. Mas a gente vai reparar.","P.S.: Quem repassar até as 9h ganha uma reunião a menos na semana.","P.S.: Imprima e cole no monitor. Funciona melhor que post-it.","P.S.: Uma colega ignorou este bom dia e teve a planilha corrompida. Verdade.","P.S.: Bom dia não se agradece, se repassa.","P.S.: Responda com um sol pra confirmar que está online.","P.S.: Esta mensagem se autodestrói às 12h, junto com a sua vontade de trabalhar."],departamento:()=>null},Bc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
Mais um ano entregando código, resolvendo problema invisível
e sustentando sistemas (e pessoas).`,`Hoje não tem deploy.
Só comemoração.
Aproveita.`,`Seguimos admirando sua capacidade de fazer funcionar
mesmo quando nada colabora.`]},{id:"design",label:"Design / Produto",keywords:["briefing confuso","feedback","Figma","iteração","UX","alinhamento","só um ajuste"],tone_bias:"afeto + exaustão criativa",examples:[`Hoje é permitido não iterar.
Só comemorar.`,`Obrigada por transformar ideias soltas
em algo que faz sentido.`,`Parabéns!
Você entrega experiência
mesmo quando o briefing não ajuda.`]},{id:"marketing",label:"Marketing / Growth",keywords:["campanha","métrica","alcance","resultado","insight","post","apresentação"],tone_bias:"performance + ironia de números",examples:[`Hoje a métrica é simples:
seu impacto é alto.`,`Parabéns!
Seguimos contando com você
pra transformar ideia em resultado.`,`Esse aniversário tem bom engajamento.
Justíssimo.`]},{id:"comunicacao",label:"Comunicação / Conteúdo",keywords:["texto","mensagem","tom","revisão","deadline","contexto"],tone_bias:"meta + linguagem consciente",examples:[`Hoje o texto é simples:
parabéns.`,`Obrigada por escolher palavras
mesmo quando o contexto é caótico.`,`Hoje a mensagem é curta,
mas sincera.`]},{id:"agencia",label:"Agências / Publicidade",keywords:["cliente","job","refação","pra ontem","apresentação","criatividade"],tone_bias:"caos elegante",examples:[`Parabéns!
Mais um ano entregando ideia boa
dentro do prazo impossível.`,`Hoje não tem refação.
Só bolo.`,`Seguimos admirando sua criatividade
sob pressão.`]},{id:"gestao",label:"Produto / Gestão / Estratégia",keywords:["alinhamento","prioridade","roadmap","stakeholders","decisão"],tone_bias:"meta + responsabilidade emocional",examples:[`Parabéns!
Mais um ano equilibrando pessoas, prazos e expectativas.`,`Hoje não precisa priorizar nada.
Só comemorar.`,`Obrigada por manter o rumo
quando tudo muda.`]},{id:"rh",label:"RH / Pessoas",keywords:["escuta","processo","cuidado","clima","cultura"],tone_bias:"humano sem virar RH genérico",examples:["Hoje é dia de cuidar de quem cuida.","Obrigada por lembrar que trabalho também é gente.","Parabéns por sustentar esse espaço de troca."]},{id:"dados",label:"Dados / BI / Pesquisa",keywords:["insight","análise","hipótese","número","evidência"],tone_bias:"inteligência + humor seco",examples:[`Os dados confirmam:
hoje é seu aniversário.`,"Evidência suficiente pra comemorar.","Parabéns por transformar número em decisão."]},{id:"geral",label:"Outros / Geral",keywords:["trabalho","time","colaboração","convivência"],tone_bias:"neutro + afeto possível",examples:[`Hoje é sobre você.
O resto pode esperar.`,`Feliz aniversário!
Seguimos juntos.`]}];function im(r){return Bc.find(u=>u.id===r)}function sm(r){const u=im(r);return u?u.label:""}const Hc=[Lc,Zp,am],lm=["dom","seg","ter","qua","qui","sex","sab"];function Vc(){return lm[new Date().getDay()]}function On(r){return Hc.find(u=>u.id===r)??Lc}const $c={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function ps(r){return r&&r in $c?r:"gratidao-maxima"}function um(r){return $c[ps(r)]}function cm(r){return r<34?"b":r<67?"m":"a"}function dm(r=50){return r<34?"minimo":r<67?"medio":"maximo"}const Uc="afeto:recentes";function Qc(){try{return JSON.parse(localStorage.getItem(Uc)||"[]")}catch{return[]}}function Ec(r){try{localStorage.setItem(Uc,JSON.stringify([...r,...Qc()].slice(0,24)))}catch{}}function Wc(r){return typeof r=="string"?r:r.t}function fm(r,u,s){return typeof r=="string"?!0:!(r.i&&!r.i.includes(u)||r.d&&s&&!r.d.includes(s))}function pm(r,u,s,f){const d=r.filter(x=>fm(x,u,f)).map(Wc);if(d.length===0)return null;const h=d.filter(x=>!s.has(x)),b=h.length?h:d,j=b[Math.floor(Math.random()*b.length)];return s.add(j),j}function Nc(r,u){const s=(u.modo??"time")!=="eu",f=u.departamento&&u.departamento!=="geral"?`, do time de ${sm(u.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return r.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,h,b)=>s?h:b).replace(/\{nome\}/g,u.nome||"colega").replace(/\{dept\}/g,f).replace(/\{o\}/g,u.linguagemInclusiva?"e":"o(a)")}function mm(r){return r.trim().replace(/[.!?…]+$/,"")}function hm(r){return/[.!?…)]$/.test(r.trim())?r.trim():`${r.trim()}.`}function gm(r){var T;const u=On(r.ocasiao),s=ps(r.vibeCheck),f=u.vibes[s],d=cm(r.intimidade),h=dm(r.esforco),b=new Set(Qc()),j=[],x=E=>{const F=pm(E,d,b,r.dia);return F&&j.push(F),F},k=[];if(f.cumprimento&&h==="minimo"){const E=x(f.cumprimento),F=x(f.reconhecimento);return k.push([E,F].filter(Boolean).join(" ")),r.passiveAggressive&&k.push(x(u.passivoAgressivo)),Ec(j),k.filter(q=>!!q).map(q=>Nc(q,r)).join(`

`)}if(f.cumprimento){const E=x(f.cumprimento.filter(q=>typeof q=="string"||!q.d)),F=x(f.abertura);k.push([E,F].filter(Boolean).join(" "))}else k.push(x(f.abertura));let N=null;if((T=r.piadaInterna)!=null&&T.trim())N=f.piada[Math.floor(Math.random()*f.piada.length)].replace("{p}",mm(r.piadaInterna));else if(r.departamento&&Math.random()<.5){const E=u.departamento(r.departamento,d);N=E?hm(E):null}return h!=="minimo"&&k.push(x(f.reconhecimento)),k.push(N),h==="maximo"&&k.push(x(f.comentario)),r.passiveAggressive&&k.push(x(u.passivoAgressivo)),k.push(x(f.fecho)),h==="maximo"&&k.push(x(u.ps)),Ec(j),k.filter(E=>!!E).map(E=>Nc(E,r)).join(`

`)}function xm(r){var h;let s=1+(r.esforco??50)/100*5+(100-r.intimidade)/100*3;r.passiveAggressive&&(s+=1),ps(r.vibeCheck)==="powerpoint-autoajuda"&&(s+=1),(h=r.piadaInterna)!=null&&h.trim()&&r.intimidade<34&&(s+=1);const f=Math.max(1,Math.min(10,Math.round(s))),d=f<=3?"Socialmente aceitável":f<=5?"Leve desconforto na copa":f<=7?"Vão comentar no café":f<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:f,rotulo:d}}function vm(r,u){const s=On(r),f=Object.values(s.vibes).flatMap(d=>d.cumprimento??[]).map(Wc).sort((d,h)=>h.length-d.length);for(const d of f)if(u.startsWith(d)){const h=u.slice(d.length).replace(/^\s+/,"");return h?h.charAt(0).toUpperCase()+h.slice(1):u}return u}function ym({onQuickSetup:r,onFullSetup:u,ocasiao:s,onOcasiaoChange:f}){const[d,h]=W.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>h("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>h("en"),className:`lang-button ${d==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),Hc.map(b=>c.jsxs("label",{className:`ocasiao-option ${s===b.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:b.id,checked:s===b.id,onChange:()=>f(b.id)}),c.jsx("span",{children:b.nome})]},b.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:r,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Kp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:u,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Rp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
        .retro-window-header {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          border: 2px solid #0033AA;
          border-radius: 8px 8px 0 0;
          padding: 8px 12px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.3);
        }

        .retro-window {
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 4px outset #fff;
          border-radius: 0 0 8px 8px;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.3);
        }

        .ocasiao-picker {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          border: 2px groove #999;
          padding: 8px 12px 12px;
          margin: 0 auto 24px;
          max-width: 420px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }
        .ocasiao-picker legend {
          padding: 0 6px;
          font-size: 13px;
          font-weight: bold;
          color: #000080;
        }
        .ocasiao-option {
          display: flex;
          align-items: center;
          gap: 6px;
          min-height: 44px;
          padding: 6px 14px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          cursor: pointer;
          font-size: 15px;
          font-weight: bold;
        }
        .ocasiao-option.is-active {
          border-style: inset;
          background: #fff;
        }
        .ocasiao-option input:focus-visible + span {
          outline: 1px dotted #000;
          outline-offset: 2px;
        }
        .choice-title {
          font-family: 'Impact', 'Arial Black', sans-serif;
          font-size: 28px;
          color: #000080;
          text-shadow: 2px 2px 0 rgba(255,255,255,0.5);
          margin-bottom: 8px;
        }

        .choice-subtitle {
          font-family: 'Arial', sans-serif;
          font-size: 14px;
          color: #333;
        }

        .choice-card {
          background: linear-gradient(to bottom, #fff, #f0f0f0);
          border: 4px outset #fff;
          border-radius: 8px;
          padding: 32px 24px;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          min-height: 320px;
        }

        .choice-card:hover {
          transform: translateY(-4px);
          box-shadow: 6px 6px 0 rgba(0,0,0,0.3);
          filter: brightness(1.05);
        }

        .choice-card:active {
          transform: translateY(0);
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
          border-style: inset;
        }

        .choice-card-quick {
          border-color: #FFD700;
        }

        .choice-card-quick .choice-card-icon {
          color: #FF8C00;
        }

        .choice-card-full {
          border-color: #00CC00;
        }

        .choice-card-full .choice-card-icon {
          color: #0054E3;
        }

        .choice-card-icon {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 3px outset #fff;
          border-radius: 50%;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .choice-card-title {
          font-family: 'Arial Black', sans-serif;
          font-size: 20px;
          font-weight: bold;
          color: #000;
          margin: 0;
        }

        .choice-card-description {
          font-family: 'Verdana', sans-serif;
          font-size: 14px;
          color: #333;
          line-height: 1.6;
          flex: 1;
        }

        .choice-card-badge {
          background: linear-gradient(to bottom, #FFD700, #FF8C00);
          border: 2px outset #FFD700;
          padding: 6px 16px;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 12px;
          font-weight: bold;
          color: #000;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .choice-card-full .choice-card-badge {
          background: linear-gradient(to bottom, #BFFF00, #99CC00);
          border-color: #BFFF00;
        }

        .choice-footer {
          margin-top: 32px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.5);
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Arial', sans-serif;
          font-size: 13px;
          color: #333;
          text-align: center;
        }

        .language-selector {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
        }

        .lang-button {
          background: #fff;
          border: 2px solid #0033AA;
          border-radius: 4px;
          padding: 6px 12px;
          margin-left: 4px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Arial', sans-serif;
          font-size: 12px;
          color: #0033AA;
        }

        .lang-button.active {
          background: #0033AA;
          color: #fff;
        }

        .lang-button:hover {
          background: #0054E3;
          color: #fff;
        }
      `})]})}function wm({label:r,helperText:u,state:s="default",error:f,disabled:d,className:h="",...b}){const j=d||s==="disabled",x=s==="error"||f,k=s==="success",N=s==="loading",T=()=>x?"border-[#CC0000] bg-[#FFE8E8]":k?"border-[#00CC00] bg-[#E8FFE8]":j?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${h}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...b,disabled:j,className:`retro-input ${T()}`}),N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(fs,{className:"w-4 h-4 animate-spin text-gray-600"})}),k&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(ds,{className:"w-4 h-4 text-green-600"})}),x&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Ic,{className:"w-4 h-4 text-red-600"})})]}),u&&!f&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),f&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),f]}),c.jsx("style",{children:`
        .retro-input-wrapper {
          width: 100%;
        }

        .retro-label {
          display: block;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 4px;
          color: #000;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }

        .retro-input {
          width: 100%;
          padding: 6px 8px;
          border: 2px inset;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
        }

        .retro-input:focus {
          outline: 1px dotted #000;
          outline-offset: -3px;
        }

        .retro-input:disabled {
          cursor: not-allowed;
        }
      `})]})}function bm({label:r,helperText:u,value:s,onChange:f,min:d=0,max:h=100,step:b=1,leftIcon:j,rightIcon:x,valueLabel:k,state:N="default",disabled:T=!1,className:E=""}){const F=T||N==="disabled",q=()=>N==="error"?"border-[#CC0000] bg-[#FFE8E8]":N==="success"?"border-[#00CC00] bg-[#E8FFE8]":F?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${E}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),u&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:u}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[j&&c.jsx("div",{className:"flex-shrink-0",children:j}),c.jsx("input",{type:"range",min:d,max:h,step:b,value:s,onChange:I=>f(parseInt(I.target.value)),disabled:F,className:`retro-slider ${q()}`}),x&&c.jsx("div",{className:"flex-shrink-0",children:x})]}),k&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k(s)}),c.jsx("style",{children:`
        .retro-slider-wrapper {
          width: 100%;
        }

        .retro-label {
          display: block;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 4px;
          color: #000;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }

        .retro-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 24px;
          border: 2px inset;
          outline: none;
          flex: 1;
        }

        .retro-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 20px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          cursor: pointer;
        }

        .retro-slider::-moz-range-thumb {
          width: 12px;
          height: 20px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          cursor: pointer;
        }

        .retro-slider:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .retro-slider:disabled::-webkit-slider-thumb {
          cursor: not-allowed;
          background: linear-gradient(to bottom, #999, #777);
        }

        .retro-slider:disabled::-moz-range-thumb {
          cursor: not-allowed;
          background: linear-gradient(to bottom, #999, #777);
        }
      `})]})}function Qo({children:r,variant:u="primary",state:s="default",disabled:f=!1,loading:d=!1,onClick:h,className:b="",type:j="button"}){const x=f||d||s==="disabled"||s==="loading",k=d?"loading":s,T=(()=>{switch(u){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),E=k==="disabled"||k==="loading"?T.disabled:k==="success"?T.success:k==="error"?T.error:T.default;return c.jsxs("button",{type:j,onClick:x?void 0:h,disabled:x,className:`
        retro-button
        ${E}
        ${x?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${b}
      `,children:[d&&c.jsx(fs,{className:"w-4 h-4 animate-spin inline-block mr-2"}),r,c.jsx("style",{children:`
        .retro-button {
          padding: 8px 16px;
          border-width: 3px;
          border-style: outset;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          font-weight: bold;
          box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
          transition: all 0.1s;
        }
        
        .retro-button:not(:disabled):hover {
          filter: brightness(1.1);
        }
        
        .retro-button:not(:disabled):active {
          border-style: inset;
          transform: translateY(1px);
          box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.2);
        }
      `})]})}function Gc({label:r,value:u,onChange:s,helperText:f,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[r&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:r}),c.jsxs("select",{value:u,onChange:h=>s(h.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),Bc.map(h=>c.jsx("option",{value:h.id,children:h.label},h.id))]}),f&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:f})]})}function Sm({label:r,helperText:u,options:s,state:f="default",error:d,disabled:h,placeholder:b,className:j="",...x}){const k=h||f==="disabled",N=f==="error"||d,T=f==="success",E=f==="loading",F=()=>N?"border-[#CC0000] bg-[#FFE8E8]":T?"border-[#00CC00] bg-[#E8FFE8]":k?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-dropdown-wrapper ${j}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsxs("select",{...x,disabled:k,className:`retro-select ${F()}`,children:[b&&c.jsx("option",{value:"",disabled:!0,children:b}),s.map(q=>c.jsx("option",{value:q.value,disabled:q.disabled,children:q.label},q.value))]}),E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(fs,{className:"w-4 h-4 animate-spin text-gray-600"})}),T&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(ds,{className:"w-4 h-4 text-green-600"})}),N&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Ic,{className:"w-4 h-4 text-red-600"})})]}),u&&!d&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),d&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),d]}),c.jsx("style",{children:`
        .retro-dropdown-wrapper {
          width: 100%;
        }

        .retro-label {
          display: block;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 4px;
          color: #000;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }

        .retro-select {
          width: 100%;
          padding: 4px 8px;
          border: 2px outset;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23000' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 8px center;
          padding-right: 32px;
        }

        .retro-select:disabled {
          cursor: not-allowed;
        }

        .retro-select:focus {
          outline: 1px dotted #000;
          outline-offset: -3px;
        }
      `})]})}const km=[{value:"seg",label:"Segunda-feira"},{value:"ter",label:"Terça-feira"},{value:"qua",label:"Quarta-feira"},{value:"qui",label:"Quinta-feira"},{value:"sex",label:"Sexta-feira"},{value:"sab",label:"Sábado"},{value:"dom",label:"Domingo"}];function Yc({value:r,onChange:u}){return c.jsx(Sm,{label:"Dia da semana:",value:r,onChange:s=>u(s.target.value),options:km,helperText:"Bom dia de segunda não é bom dia de sexta"})}function jm({ocasiao:r,onGenerate:u,onBack:s}){const f=!!On(r).semNome,[d,h]=W.useState(Vc),[b,j]=W.useState(""),[x,k]=W.useState(""),[N,T]=W.useState(50),[E,F]=W.useState(!0),[q,I]=W.useState("pt"),R=()=>{if(f){u({nome:"Time",departamento:x||void 0,intimidade:50,esforco:10,contexto:"time",dia:d});return}if(!b.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}u({nome:b.trim(),departamento:x||void 0,intimidade:N,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>I("pt"),className:`lang-button ${q==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>I("en"),className:`lang-button ${q==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Oc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:f?"Ficha cadastral do grupo":"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[f?c.jsx(Yc,{value:d,onChange:h}):c.jsx(wm,{label:"Nome do ser celebrado:",value:b,onChange:ee=>j(ee.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* (prometemos não usar 'fulano(a)' nem 'Nome')"}),c.jsx(Gc,{label:"Departamento:",value:x,onChange:k,helperText:"Opcional, mas ajuda a ajustar o tom e as referências da mensagem"}),!f&&c.jsx(bm,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:N,onChange:T,leftIcon:c.jsx(Wp,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(ao,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:ee=>ee<34?"Apenas crachá":ee<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(ze,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Qo,{variant:"lucky",onClick:R,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(ao,{className:"w-5 h-5"}),c.jsx(ze,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(ao,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
        .retro-window-header {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          border: 2px solid #0033AA;
          border-radius: 8px 8px 0 0;
          padding: 8px 12px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.3);
        }

        .retro-window {
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 4px outset #fff;
          border-radius: 0 0 8px 8px;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.3);
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 13px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .back-button:hover {
          filter: brightness(1.05);
        }

        .back-button:active {
          border-style: inset;
          transform: translateY(1px);
          box-shadow: 1px 1px 0 rgba(0,0,0,0.2);
        }

        .quick-title {
          font-family: 'Impact', 'Arial Black', sans-serif;
          font-size: 24px;
          color: #FF8C00;
          text-shadow: 2px 2px 0 rgba(255,255,255,0.5);
          margin-bottom: 8px;
        }

        .quick-subtitle {
          font-family: 'Arial', sans-serif;
          font-size: 13px;
          color: #333;
        }

        .quick-form {
          max-width: 600px;
          margin: 0 auto;
        }

        .form-group-box {
          background: #ECE9D8;
          border: 2px groove #999;
          border-radius: 4px;
          padding: 16px 8px 8px 8px;
          position: relative;
          margin-top: 12px;
        }

        .form-group-label {
          position: absolute;
          top: -12px;
          left: 12px;
          background: #ECE9D8;
          padding: 0 8px;
          font-size: 14px;
          font-weight: bold;
          color: #000080;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }

        .info-box {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 12px;
          background: linear-gradient(to bottom, #FFF8E8, #FFEFD4);
          border: 2px solid #FF8C00;
          border-radius: 4px;
          margin-top: 16px;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.1);
        }

        .info-icon {
          font-size: 24px;
          flex-shrink: 0;
        }

        .info-text {
          font-family: 'Arial', sans-serif;
          font-size: 13px;
          color: #333;
          line-height: 1.5;
        }

        .pixelated {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .language-selector {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          gap: 8px;
        }

        .lang-button {
          background: #ECE9D8;
          border: 2px outset #fff;
          border-radius: 4px;
          padding: 4px 8px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 13px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .lang-button.active {
          background: #FF8C00;
          color: #fff;
        }

        .lang-button:hover {
          filter: brightness(1.05);
        }

        .lang-button:active {
          border-style: inset;
          transform: translateY(1px);
          box-shadow: 1px 1px 0 rgba(0,0,0,0.2);
        }
      `})]})}function Cm({ocasiao:r,onGenerate:u,onBack:s}){const f=!!On(r).semNome,[d,h]=W.useState(Vc),[b,j]=W.useState(""),[x,k]=W.useState(""),[N,T]=W.useState(50),[E,F]=W.useState("gratidao-maxima"),[q,I]=W.useState("time"),[R,ee]=W.useState(!1),[ne,ie]=W.useState(""),[ae,J]=W.useState(50),[te,G]=W.useState(!1),[$,X]=W.useState("pt"),ce=()=>{if(!f&&!b.trim()){alert("Por favor, preencha o nome do colega!");return}u({nome:f?"Time":b.trim(),dia:f?d:void 0,departamento:x||void 0,intimidade:f?50:N,vibeCheck:E,modo:q,passiveAggressive:R,piadaInterna:ne.trim(),esforco:ae,linguagemInclusiva:te})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>X("pt"),className:`lang-button ${$==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>X("en"),className:`lang-button ${$==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Oc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:f?"Ficha cadastral do grupo":"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),f?"Mensagem pro grupo todo: Teams, zap ou e-mail da equipe. O tom é de Teams em qualquer lugar.":'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),f?c.jsx(Yc,{value:d,onChange:h}):c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:b,onChange:de=>j(de.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(Gc,{value:x,onChange:k}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx(zp,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:N,onChange:de=>T(parseInt(de.target.value)),className:"retro-slider flex-1"}),c.jsx(Cp,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:N<34?"Apenas crachá":N<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:E,onChange:de=>F(de.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:ae,onChange:de=>J(parseInt(de.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:ae<34?"0 esforço: só o básico":ae<67?"Médio esforço: me importo, mas tô sem tempo":"Esforço máximo: quero caprichar"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:q==="time",onChange:de=>I(de.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:q==="eu",onChange:de=>I(de.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:R,onChange:de=>ee(de.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Vp,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:ne,onChange:de=>ie(de.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:te,onChange:de=>G(de.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Sp,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:ce,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(ao,{className:"w-6 h-6 animate-pulse"}),c.jsx(ze,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(ao,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
        .retro-window-header {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          border: 2px solid #0033AA;
          border-radius: 8px 8px 0 0;
          padding: 8px 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.3);
        }
        
        .retro-window-button {
          width: 20px;
          height: 20px;
          border: 2px outset #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
        }
        
        .retro-window {
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 4px outset #fff;
          border-radius: 0 0 8px 8px;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.3);
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 13px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .back-button:hover {
          filter: brightness(1.05);
        }

        .back-button:active {
          border-style: inset;
          transform: translateY(1px);
        }
        
        .retro-group-box {
          background: #ECE9D8;
          border: 2px groove #999;
          border-radius: 4px;
          padding: 16px 8px 8px 8px;
          position: relative;
          margin-top: 12px;
        }
        
        .retro-group-label {
          position: absolute;
          top: -12px;
          left: 12px;
          background: #ECE9D8;
          padding: 0 8px;
          font-size: 14px;
          font-weight: bold;
          color: #000080;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }
        
        .retro-label {
          display: block;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 4px;
          color: #000;
          font-family: 'MS Sans Serif', Arial, sans-serif;
        }
        
        .retro-input {
          width: 100%;
          padding: 6px 8px;
          border: 2px inset #999;
          background: #fff;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
        }
        
        .retro-input:focus {
          outline: 1px dotted #000;
          outline-offset: -3px;
        }
        
        .retro-select {
          width: 100%;
          padding: 4px 8px;
          border: 2px outset #999;
          background: #fff;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          cursor: pointer;
        }
        
        .retro-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 24px;
          background: #fff;
          border: 2px inset #999;
          outline: none;
        }
        
        .retro-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 20px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          cursor: pointer;
        }
        
        .retro-slider::-moz-range-thumb {
          width: 12px;
          height: 20px;
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 2px outset #fff;
          cursor: pointer;
        }
        
        .retro-radio {
          appearance: none;
          width: 16px;
          height: 16px;
          border: 2px inset #999;
          border-radius: 50%;
          background: #fff;
          cursor: pointer;
          position: relative;
          margin-right: 6px;
        }
        
        .retro-radio:checked::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 3px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #000080;
        }
        
        .retro-radio-label {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
        }
        
        .retro-checkbox {
          appearance: none;
          width: 18px;
          height: 18px;
          border: 2px inset #999;
          background: #fff;
          cursor: pointer;
          position: relative;
        }
        
        .retro-checkbox:checked::after {
          content: '✓';
          position: absolute;
          top: -2px;
          left: 2px;
          font-size: 16px;
          font-weight: bold;
          color: #000;
        }
        
        .retro-magic-button {
          width: 100%;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #ff6b9d 75%, #ffd700 100%);
          background-size: 200% 200%;
          border: 4px outset #fff;
          border-radius: 8px;
          color: #fff;
          font-size: 20px;
          font-weight: bold;
          font-family: 'Comic Sans MS', cursive;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 0 #666, 0 12px 20px rgba(0,0,0,0.4);
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
          animation: rainbow 3s ease infinite;
        }
        
        @keyframes rainbow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .retro-magic-button:hover {
          transform: translateY(2px);
          box-shadow: 0 6px 0 #666, 0 10px 20px rgba(0,0,0,0.4);
        }
        
        .retro-magic-button:active {
          transform: translateY(8px);
          box-shadow: 0 0 0 #666, 0 4px 10px rgba(0,0,0,0.3);
          border-style: inset;
        }
        
        .retro-lucky-button {
          padding: 8px 16px;
          background: linear-gradient(to bottom, #FFD700, #FF8C00);
          border: 3px outset #FFD700;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }
        
        .retro-lucky-button:hover {
          background: linear-gradient(to bottom, #FFA500, #FF4500);
        }
        
        .retro-lucky-button:active {
          border-style: inset;
          transform: translateY(1px);
        }

        .pixelated {
          image-rendering: pixelated;
        }

        .language-selector {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .lang-button {
          padding: 8px 16px;
          background: #fff;
          border: 2px solid #000;
          border-radius: 4px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .lang-button.active {
          background: #000;
          color: #fff;
        }

        .lang-button:hover {
          background: #000;
          color: #fff;
        }
      `})]})}function Em({acidLevel:r}){const[u,s]=W.useState("");return W.useEffect(()=>{const f={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=f[r]||f[2],h=d[Math.floor(Math.random()*d.length)];s(h)},[r]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((f,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(ze,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(ze,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:u}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:r===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
        /* ampulheta do Win98: a janela fica parada e só a ampulheta vira de ponta-cabeça */
        @keyframes virarAmpulheta {
          0%, 60% { transform: rotate(0deg); }
          85%, 100% { transform: rotate(180deg); }
        }
        .ampulheta-girando { animation: virarAmpulheta 1.6s ease-in-out infinite; transform-origin: 20.3% 65.6%; }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes loadingBar {
          0% {
            width: 0%;
            background-position: 0% 0%;
          }
          50% {
            width: 70%;
            background-position: 100% 0%;
          }
          100% {
            width: 100%;
            background-position: 200% 0%;
          }
        }
      `})]})}const Xr=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],Jr={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},Nm=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],Fm=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-espanto.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"prison-mike.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-mascara.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"kevin-chili.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"stanley-did-i-stutter.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"kelly-fashion-show.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-careta.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-mao-reuniao.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-fumar.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"andy-parede.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-caderno.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-jim-punho.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"toby-entrevista.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-grito.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-desespero.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-choro-contido.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-facepalm.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"}],C=1080,zm=["bomdia","excursao","meme"];function Mm(r){let u=r>>>0;return()=>{u=u+1831565813>>>0;let s=u;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const Q=(r,u,s)=>u+r()*(s-u),_e=(r,u)=>u[Math.floor(r()*u.length)];function wo(r){return new Promise((u,s)=>{const f=new Image;f.onload=()=>u(f),f.onerror=s,f.src=r})}async function ns(r,u,s,f,d){let h=r;for(let b=0;b<f;b++){const j=Q(d,.45,.85),x=document.createElement("canvas");x.width=Math.max(24,Math.round(u*j)),x.height=Math.max(24,Math.round(s*j));const k=x.getContext("2d");k.imageSmoothingEnabled=d()>.5,k.drawImage(h,0,0,x.width,x.height),h=await wo(x.toDataURL("image/jpeg",Q(d,.05,.35)))}return h}const Dn=r=>u=>{const s=u.createLinearGradient(0,0,0,C);r.forEach((f,d)=>s.addColorStop(d/(r.length-1),f)),u.fillStyle=s,u.fillRect(0,0,C,C)},ts=(r,u,s)=>(f,d)=>{f.fillStyle=r;for(let h=0;h<u;h++)f.beginPath(),f.arc(d()*C,d()*C,Q(d,s[0],s[1]),0,Math.PI*2),f.fill()},Fc={comum:[(r,u)=>{Dn(["#ffb347","#ff3d77","#5b1fd6"])(r,u)},(r,u)=>{Dn(["#1257e0","#d4f0ff"])(r,u),ts("rgba(255,255,255,.85)",9,[40,90])(r,u)},(r,u)=>{const s=r.createRadialGradient(C/2,C/2,40,C/2,C/2,C*.75);s.addColorStop(0,"#fff4fb"),s.addColorStop(.6,"#ff9ad8"),s.addColorStop(1,"#d6249a"),r.fillStyle=s,r.fillRect(0,0,C,C)},(r,u)=>{Dn(["#2b0a52","#ff71ce"])(r,u),r.strokeStyle="rgba(1,205,254,.7)",r.lineWidth=3;for(let s=-C;s<2*C;s+=90)r.beginPath(),r.moveTo(C/2,C*.55),r.lineTo(s,C),r.stroke();for(let s=C*.6;s<C;s+=40+(s-C*.6)/4)r.beginPath(),r.moveTo(0,s),r.lineTo(C,s),r.stroke()}],natal:[(r,u)=>{Dn(["#03051c","#2a3ca8"])(r,u),ts("#fff",90,[1.5,4])(r,u)},(r,u)=>{Dn(["#9fd3ff","#ffffff"])(r,u),ts("rgba(255,255,255,.95)",120,[4,10])(r,u)},r=>{r.fillStyle="#b3121b",r.fillRect(0,0,C,C);for(let u=0;u<C;u+=120)r.fillStyle="rgba(29,122,46,.55)",r.fillRect(u,0,60,C),r.fillRect(0,u,C,60),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(u+26,0,6,C),r.fillRect(0,u+26,C,6)}]};function mt(r,u,s=24){return Math.min(Math.max(r,u+s),C-u-s)}function Am(r,u,s,f,d,h,b,j){r.save(),r.translate(s+d/2,f+h/2),r.rotate(b),r.fillStyle="rgba(0,0,0,.45)",r.fillRect(-d/2+10,-h/2+10,d,h);const x=[Q(j,6,22),Q(j,6,22),Q(j,6,22),Q(j,6,22)];r.fillStyle="#fff",r.fillRect(-d/2-x[3],-h/2-x[0],d+x[1]+x[3],h+x[0]+x[2]),r.drawImage(u,-d/2,-h/2,d,h),j()>.6&&(r.strokeStyle="#000",r.lineWidth=4,r.strokeRect(-d/2,-h/2,d,h)),r.restore()}function ms(r,u,s){const f=[];for(const d of u.split(`
`)){if(!d.trim()){f.push("");continue}let h="";for(const b of d.split(" ")){const j=h?`${h} ${b}`:b;r.measureText(j).width>s&&h?(f.push(h),h=b):h=j}f.push(h)}return f}function Pm(r,u,s){r.save();let f=40,d=[];const h=k=>`bold ${k}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(r.font=h(f),d=ms(r,u,820),d.length*f*1.25<600)break;f-=2}while(f>22);const b=d.length*f*1.25;let j=Math.max(250,600-b/2);s()>.5&&(r.save(),r.translate(C/2,j+b/2),r.rotate(Q(s,-.03,.03)),r.fillStyle="rgba(255,247,140,.88)",r.fillRect(-450,-b/2-30,900,b+60),r.restore());const x=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];r.textAlign="center",r.textBaseline="top",r.lineJoin="round",d.forEach((k,N)=>{k&&(r.lineWidth=Math.max(5,f/6),r.strokeStyle="#000",r.strokeText(k,C/2,j),r.fillStyle=x[N%x.length],r.fillText(k,C/2,j)),j+=f*1.25}),r.restore()}const zc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function _m(r,u,s){const[f,d,h]=_e(s,zc[u]??zc.aniversario),b=430,j=170,x=Q(s,30,C-b-30),k=_e(s,[Q(s,200,260),Q(s,820,880)]);r.save(),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(x+8,k+8,b,j),r.fillStyle="#d4d0c8",r.fillRect(x,k,b,j),r.strokeStyle="#fff",r.lineWidth=3,r.strokeRect(x+1.5,k+1.5,b-3,j-3);const N=r.createLinearGradient(x,0,x+b,0);N.addColorStop(0,"#0a246a"),N.addColorStop(1,"#a6caf0"),r.fillStyle=N,r.fillRect(x+4,k+4,b-8,30),r.fillStyle="#fff",r.font="bold 18px Tahoma, Verdana, sans-serif",r.textBaseline="middle",r.fillText(f,x+12,k+19),r.fillStyle="#c00",r.beginPath(),r.arc(x+40,k+80,18,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 24px Arial",r.textAlign="center",r.fillText("×",x+40,k+81),r.textAlign="left",r.fillStyle="#000",r.font="19px Tahoma, Verdana, sans-serif",r.fillText(d,x+72,k+70),r.fillText(h,x+72,k+96),r.fillStyle="#d4d0c8",r.fillRect(x+b/2-45,k+j-44,90,32),r.strokeStyle="#000",r.lineWidth=2,r.strokeRect(x+b/2-45,k+j-44,90,32),r.fillStyle="#000",r.textAlign="center",r.fillText("OK",x+b/2,k+j-28),r.restore()}function Tm(r,u,s,f){const d=`${s}_${u.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(Q(f,2,9))}).jpg`;r.save(),r.font='18px "Courier New", monospace',r.fillStyle="rgba(0,0,0,.55)",r.translate(Q(f,20,380),C-24),r.rotate(Q(f,-.04,.04)),r.fillText(d,0,0),r.restore()}const Mc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"],bomdia:["☕","🌞","🌻"]};async function qm(r){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"'].map(h=>document.fonts.load(h).catch(()=>null)));const u=Mm(r.seed),s=document.createElement("canvas");s.width=s.height=C;const f=s.getContext("2d");rs.clear(),hs.length=0,Kr=r.ocasiao,as=r.categoria;const d=r.genero??_e(u,zm);return d==="bomdia"?await Qm(f,r,u):d==="excursao"?await Wm(f,r,u):d==="meme"?await Xm(f,r,u):await Rm(f,r,u),s.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function Rm(r,u,s){const f=u.ocasiao==="natal"&&s()>.3?Fc.natal:Fc.comum;_e(s,f)(r,s);const d=[...Jr[u.vibe??"gratidao-maxima"]??Jr["gratidao-maxima"]];s()>.5&&d.push("sistema");const h=new Set,b=d.map(F=>{const q=Xr.filter(R=>R.modo===F&&!h.has(R.arquivo)),I=_e(s,q.length?q:Xr);return h.add(I.arquivo),I}),j=await Promise.all(b.map(F=>wo(`./achados/${F.arquivo}`).catch(()=>null)));j[0]&&s()>.55&&(r.save(),r.globalAlpha=.3,r.drawImage(j[0],0,0,C,C),r.restore());const x=[[Q(s,-60,60),Q(s,230,330)],[Q(s,C-330,C-200),Q(s,220,320)],[Q(s,-40,120),Q(s,C-360,C-260)],[Q(s,C-360,C-220),Q(s,C-380,C-240)]];for(let F=0;F<j.length;F++){const q=j[F];if(!q)continue;const I=b[F],R=Q(s,200,320)*(s()>.8?1.35:1),ee=s()>.75?Q(s,.7,1.4):1,ne=R*I.h/I.w*ee,ie=await ns(q,I.w,I.h,Math.floor(Q(s,2,7)),s),[ae,J]=x[F%x.length],te=mt(ae+R/2,R/2)-R/2,G=mt(J+ne/2,ne/2)-ne/2;Am(r,ie,te,G,R,ne,Q(s,-.08,.08),s)}const k=Math.round(Q(s,170,250)),N=document.createElement("canvas");N.width=N.height=k;const T=N.getContext("2d");T.fillStyle="#fff",T.fillRect(0,0,k,k),T.font=`${Math.round(k*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(_e(s,Mc[u.ocasiao]??Mc.aniversario),k/2,k/2+k*.05);const E=await ns(N,k,k,Math.floor(Q(s,2,4)),s);r.save(),r.translate(Q(s,140,C-140),Q(s,C-200,C-130)),r.rotate(Q(s,-.25,.25)),r.drawImage(E,-k/2,-k/2,k,k),r.restore(),s()>.35&&_m(r,u.ocasiao,s),is(r,u.titulo,C/2,140,C-80,100,s,Q(s,-.07,.05)),Pm(r,u.mensagem,s),Tm(r,u.nome,u.ocasiao,s)}function Dm(r,u,s){const f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0,u,s);const h=d.getImageData(0,0,u,s),b=h.data,j=new Uint8Array(u*s),x=[],k=E=>b[E*4]>228&&b[E*4+1]>228&&b[E*4+2]>228;for(let E=0;E<u;E++)x.push(E,(s-1)*u+E);for(let E=0;E<s;E++)x.push(E*u,E*u+u-1);let N=0;for(;x.length;){const E=x.pop();if(j[E]||!k(E))continue;j[E]=1,b[E*4+3]=0,N++;const F=E%u,q=E/u|0;F>0&&x.push(E-1),F<u-1&&x.push(E+1),q>0&&x.push(E-u),q<s-1&&x.push(E+u)}if(N>u*s*.08)return d.putImageData(h,0,0),f;d.clearRect(0,0,u,s),d.drawImage(r,0,0,u,s),d.globalCompositeOperation="destination-in";const T=d.createRadialGradient(u/2,s/2,Math.min(u,s)*.3,u/2,s/2,Math.min(u,s)*.5);return T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(u/2,s/2),d.scale(u/Math.min(u,s),s/Math.min(u,s)),d.translate(-u/2,-s/2),d.fillStyle=T,d.fillRect(0,0,u,s),d.restore(),d.globalCompositeOperation="source-over",f}function Om(r){const u=r.naturalWidth,s=r.naturalHeight,f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,u,s),d.globalCompositeOperation="destination-out";const h=d.createLinearGradient(0,s*.74,0,s);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=h,d.fillRect(0,s*.74,u,s*.26),f}async function Kc(r,u,s,f){const d=[...f];for(let h=0;h<(u.extras??0)&&d.length;h++){const b=await Go(s,Ot(u),1);if(!b)continue;const j=Q(s,160,210);let x=null;for(const F of[1,.8]){const q=Math.min(240,j*b.h/b.w)*F,I=q*b.w/b.h,ee=d.map((ne,ie)=>ie).sort(()=>s()-.5).find(ne=>Lm(mt(d[ne][0],I/2,20),mt(d[ne][1],q/2,20),I,q));if(ee!==void 0){x=[mt(d[ee][0],I/2,20),mt(d[ee][1],q/2,20),I,q],d.splice(ee,1);break}}if(!x)continue;const[k,N,T,E]=x;Zr(k,N,T,E),r.save(),r.translate(k,N),r.rotate(Q(s,-.1,.1)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=14,r.drawImage(b.im,-T/2,-E/2,T,E),r.restore()}}async function Im(r,u){const s=Xr.filter(b=>u.includes(b.modo)&&b.w>=300),f=_e(r,s.length?s:Xr),d=await wo(`./achados/${f.arquivo}`).catch(()=>null);if(!d)return null;const h=await ns(d,f.w,f.h,1,r);return{w:f.w,h:f.h,im:Dm(h,f.w,f.h)}}const rs=new Set;let Kr="",as;const hs=[];function Zr(r,u,s,f){hs.push({x0:r-s/2,y0:u-f/2,x1:r+s/2,y1:u+f/2})}function Lm(r,u,s,f,d=24){return hs.every(h=>r+s/2+d<=h.x0||r-s/2-d>=h.x1||u+f/2+d<=h.y0||u-f/2-d>=h.y1)}async function Go(r,u,s=1){{const f=Fm.filter(N=>(!N.ocasiao||N.ocasiao===Kr)&&N.foraDe!==Kr&&!rs.has(N.arquivo)),d=as?f.filter(N=>N.categoria===as):f,h=d.length?d:f,b=h.filter(N=>N.ocasiao===Kr),j=h.filter(N=>u.includes(N.modo)),x=b.length&&r()<.5?b:j.length?j:h,k=_e(r,x);if(k){rs.add(k.arquivo);const N=await wo(`./figurinhas/${k.arquivo}`).catch(()=>null);if(N)return{w:N.naturalWidth,h:N.naturalHeight,im:Om(N)}}}return Im(r,u)}function Ot(r){return Jr[r.vibe??"gratidao-maxima"]??Jr["gratidao-maxima"]}const Bm=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function gs(r,u){const s=_e(u,Bm),f=r.createLinearGradient(0,0,0,C);s.forEach((d,h)=>f.addColorStop(h/(s.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}const Ac=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"},{arquivo:"office-dwight-grito.jpg",ocasiao:"bomdia"},{arquivo:"office-michael-calma.jpg",ocasiao:"bomdia"},{arquivo:"office-simulado-incendio.jpg",ocasiao:"bomdia"},{arquivo:"office-jim-mesa.jpg",ocasiao:"bomdia"},{arquivo:"office-kelly-tedio.jpg",ocasiao:"bomdia"},{arquivo:"office-reuniao.jpg",ocasiao:"bomdia"},{arquivo:"office-andy-parede.jpg",ocasiao:"bomdia"},{arquivo:"office-angela-gato.jpg",ocasiao:"bomdia"},{arquivo:"office-dwight-fumar.jpg",ocasiao:"bomdia"}],Hm=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function Xc(r,u,s){const f=Ac.filter(ie=>ie.ocasiao===u.ocasiao),d=Ac.filter(ie=>!ie.ocasiao),h=f.length&&s()<.6?f:d,b=_e(s,h),j=await wo(`./fundos/${b.arquivo}`).catch(()=>null);if(!j)return!1;const x=Math.max(C/j.naturalWidth,C/j.naturalHeight),k=j.naturalWidth*x,N=j.naturalHeight*x;r.drawImage(j,(C-k)/2,(C-N)/2,k,N);const T=r.getImageData(0,0,C,C),E=T.data,F=Q(s,1.6,2.1),q=1.15;for(let ie=0;ie<E.length;ie+=4){const ae=.299*E[ie]+.587*E[ie+1]+.114*E[ie+2];for(let J=0;J<3;J++){const te=(ae+(E[ie+J]-ae)*F-128)*q+128;E[ie+J]=te<0?0:te>255?255:te}}r.putImageData(T,0,0);const[I,R]=_e(s,Hm),ee=r.createLinearGradient(0,0,C*Q(s,.3,1),C);ee.addColorStop(0,I),ee.addColorStop(1,R),r.save(),r.globalCompositeOperation="color",r.globalAlpha=.35,r.fillStyle=ee,r.fillRect(0,0,C,C),r.globalCompositeOperation="soft-light",r.globalAlpha=.9,r.fillStyle=ee,r.fillRect(0,0,C,C),r.globalCompositeOperation="screen",r.globalAlpha=.18,r.fillStyle=I,r.fillRect(0,0,C,C),r.restore();const ne=r.createRadialGradient(C/2,C*.45,20,C/2,C*.45,C*.55);return ne.addColorStop(0,"rgba(255,255,255,.25)"),ne.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=ne,r.fillRect(0,0,C,C),!0}const ta=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function xs(r,u,s,f,d,h,b=.14){const j=Math.max(4,Math.round(d*b));r.save(),r.lineJoin="round",r.fillStyle=h.lado,r.strokeStyle=h.borda,r.lineWidth=d/9;for(let E=j;E>=1;E--)r.strokeText(u,s+E*.6,f+E),r.fillText(u,s+E*.6,f+E);const x=r.measureText(u),k=f-(x.actualBoundingBoxAscent||d*.8),N=f+(x.actualBoundingBoxDescent||d*.1),T=r.createLinearGradient(0,k,0,N);h.cores.forEach((E,F)=>T.addColorStop(F/Math.max(1,h.cores.length-1),E)),r.lineWidth=d/9,r.strokeStyle=h.borda,r.strokeText(u,s,f),r.fillStyle=T,r.fillText(u,s,f),r.restore()}function is(r,u,s,f,d,h,b,j=0){const x=_e(b,ta);let k=h;const N=T=>`${T}px "Luckiest Guy", Impact, sans-serif`;for(r.save(),r.font=N(k);r.measureText(u).width>d&&k>36;)k-=3,r.font=N(k);return r.translate(s,f),r.rotate(j),r.textAlign="center",r.textBaseline="alphabetic",r.shadowColor="rgba(255,255,255,.55)",r.shadowBlur=30,xs(r,u,0,k*.35,k,x),r.restore(),k}function ea(r,u,s,f,d,h,b){r.lineJoin="round",r.lineWidth=b,r.strokeStyle=h,r.strokeText(u,s,f),r.fillStyle=d,r.fillText(u,s,f)}function Vm(r,u,s,f,d,h,b=ta[0]){r.save(),r.font=`${h}px "Luckiest Guy", Impact, sans-serif`;const j=r.measureText(u).width;let x=-Math.PI/2-j/d/2;r.textAlign="center",r.textBaseline="middle";for(const k of u){const N=r.measureText(k).width;x+=N/d/2,r.save(),r.translate(s+d*Math.cos(x),f+d*Math.sin(x)),r.rotate(x+Math.PI/2),xs(r,k,0,0,h,b,.1),r.restore(),x+=N/d/2}r.restore()}function Jc(r,u,s,f,d,h,b=1.2){let j=h,x=[];do{if(r.font=s(j),x=ms(r,u,f),x.length*j*b<=d)break;j-=2}while(j>18);return{linhas:x,tam:j,alt:x.length*j*b}}function $m(r,u,s,f,d,h=0){r.save(),r.translate(s,f),r.rotate(h),r.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(u,0,0),r.restore()}function Um(r,u,s,f="rgba(255,255,255,.85)"){r.save(),r.font="bold 20px Arial, sans-serif",r.textAlign="center",r.fillStyle=f,r.fillText(`@simulador_de_afeto / @rh_${u.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,C/2,s),r.restore()}async function Qm(r,u,s){if(s()<.55&&await Xc(r,u,s)||gs(r,s),s()<.45){const F=await wo("./figurinhas/arco-iris.webp").catch(()=>null);F&&(r.save(),r.globalAlpha=.85,r.drawImage(F,Q(s,-200,0),Q(s,120,260),C*1.2,C*1.2*(F.naturalHeight/F.naturalWidth)),r.restore())}const d=s()>.5,h=await Go(s,[Ot(u)[0]]);if(h){const F=Q(s,230,290),q=Math.min(C*.5,F*h.h/h.w),I=q*h.w/h.h,R=mt(d?0:C,I/2,Q(s,24,44)),ee=mt(Q(s,.24,.38)*C+q/2,q/2,30);Zr(R,ee,I,q),r.save(),r.translate(R,ee),r.rotate(Q(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.9)",r.shadowBlur=24,r.drawImage(h.im,-I/2,-q/2,I,q),r.restore()}const b=await Go(s,[Ot(u)[1]],1);if(b){const F=Q(s,220,290),q=F*b.w/b.h,I=mt(d?C-Q(s,0,60)-q/2:Q(s,0,60)+q/2,q/2,30),R=mt(C-F/2-40,F/2,30);Zr(I,R,q,F),r.save(),r.translate(I,R),r.rotate(Q(s,-.08,.08)),r.drawImage(b.im,-q/2,-F/2,q,F),r.restore()}await Kc(r,u,s,[[0,C*.62],[C,C*.62],[0,C-100],[C,C-100]]);let j=88;for(r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;r.measureText(u.titulo).width>1150&&j>50;)j-=4,r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;Vm(r,u.titulo,C/2,840,720,j,_e(s,ta));const x=F=>`${F}px Lobster, cursive`,{linhas:k,tam:N,alt:T}=Jc(r,u.mensagem,x,640,520,54,1.18);let E=Math.max(300,640-T/2);r.textAlign="center",r.textBaseline="top",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10;for(const F of k)F&&ea(r,F,C/2,E,"#fff","#1a1a1a",Math.max(6,N/5)),E+=N*1.18;r.restore(),Um(r,u,C-18,"rgba(255,255,255,.9)")}const Pc={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},bomdia:{destino:()=>["a Daily","das 8h"],data:"TODO DIA ÚTIL",saida:"SAÍDA: 7H45 EM PONTO",parada:"Parada única: café da copa (se ainda tiver)"},aniversario:{destino:r=>["o Parabéns",`de ${r}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function Wm(r,u,s){const f=Pc[u.ocasiao]??Pc.aniversario,d=u.nome.trim().split(/\s+/)[0]||"Colega";gs(r,s),r.fillStyle="#1d4fd8",r.fillRect(0,0,C,140),r.fillStyle="#ffffff",r.fillRect(0,140,C,6),r.font="112px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowOffsetX=5,r.shadowOffsetY=5,r.shadowBlur=4,r.fillStyle="#fff",r.fillText("EXCURSÃO PARA",C/2,76),r.restore();const[h,b]=f.destino(d),j=Q(s,-.05,.02);is(r,h,C/2,215,C-120,84,s,j),is(r,b,C/2,315,C-120,92,s,j);const x=await Go(s,[Ot(u)[0],Ot(u)[1]],.9);if(x){const ce=Math.min(520,470*x.w/x.h);r.drawImage(x.im,30,390,ce,470)}$m(r,_e(s,["🚌","🚐"]),C-95,280,110,Q(s,-.15,.1));const k=470,N=580,T=840,F=u.mensagem.split(/\n\s*\n/).map(X=>X.replace(/\n/g," ").trim()).filter(Boolean).map(X=>`✅ ${X}`).join(`
`),q=X=>`bold ${X}px Arial, Helvetica, sans-serif`,{linhas:I,tam:R,alt:ee}=Jc(r,F,q,N-48,350,40,1.22),ne=ee+100,ie=T-ne;r.save(),r.fillStyle="rgba(255,255,255,.93)",r.strokeStyle="#1d4fd8",r.lineWidth=6,r.beginPath(),r.roundRect(k,ie,N,ne,18),r.fill(),r.stroke(),r.fillStyle="#1d4fd8",r.font="40px Anton, Impact, sans-serif",r.textAlign="left",r.textBaseline="top",r.fillText("PROGRAMAÇÃO:",k+24,ie+16);let ae=ie+72;r.fillStyle="#10204a";const J=await wo("./icones/check.png").catch(()=>null);for(const X of I){if(r.font=q(R),J&&X.startsWith("✅ ")){const ce=Math.round(R*1.05),de=r.measureText("✅ ").width;r.imageSmoothingEnabled=!1,r.drawImage(J,k+24,ae-R*.02,ce,ce),r.imageSmoothingEnabled=!0,r.fillText(X.slice(2).trimStart(),k+24+Math.max(de,ce+R*.25),ae)}else r.fillText(X,k+24,ae);ae+=R*1.22}r.restore(),r.fillStyle="#ffd21f",r.fillRect(0,860,C,150),r.fillStyle="#1d4fd8",r.fillRect(520,880,6,110),r.textAlign="center",r.textBaseline="middle",r.font="64px Anton, Impact, sans-serif";let te=64;for(;r.measureText(f.data).width>470&&te>36;)te-=4,r.font=`${te}px Anton, Impact, sans-serif`;ea(r,f.data,265,912,"#d81b1b","#fff",6),r.font="44px Anton, Impact, sans-serif",r.fillStyle="#10204a",r.fillText("ATÉ E VOLTA",265,975),r.font="46px Anton, Impact, sans-serif",r.fillStyle="#10204a";let G=46;for(;r.measureText(f.saida).width>500&&G>28;)G-=2,r.font=`${G}px Anton, Impact, sans-serif`;r.fillText(f.saida,800,935),r.fillStyle="#ffe98a",r.fillRect(0,1010,C,70),r.fillStyle="#d81b1b",r.fillRect(0,1010,C,4),r.font='bold 28px "Arial Narrow", Arial, sans-serif',r.fillStyle="#b3121b";let $=28;for(;r.measureText(f.parada).width>C-40&&$>18;)$-=1,r.font=`bold ${$}px "Arial Narrow", Arial, sans-serif`;r.fillText(f.parada,C/2,1046)}function Gm(r,u){r.fillStyle="#fff6c8",r.fillRect(0,0,C,C);const s=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let f=0;f<7;f++){const d=Q(u,0,C),h=Q(u,0,C),b=Q(u,300,620),j=r.createRadialGradient(d,h,0,d,h,b);j.addColorStop(0,_e(u,s)),j.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=j,r.fillRect(0,0,C,C)}}function Ym(r,u){const s=Q(u,-.6,.6),f=r.createLinearGradient(0,C/2-Math.tan(s)*C/2,C,C/2+Math.tan(s)*C/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,h,b)=>f.addColorStop(h/(b.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}function _c(r,u,s){const f=document.createElement("canvas");return f.width=f.height=s,u(f.getContext("2d")),r.createPattern(f,"repeat")}const Zc={glitter:{fonte:r=>`${r}px Lobster, cursive`,desenhar:(r,u,s,f,d,h)=>{const b=_e(h,[["#ff3fa4","#ffd1ec"],["#c04bff","#f1d6ff"],["#ffcc00","#fff6c0"]]),j=_c(r,x=>{x.fillStyle=b[0],x.fillRect(0,0,24,24);for(let k=0;k<14;k++)x.fillStyle=k%3?b[1]:"#fff",x.fillRect(Math.random()*24,Math.random()*24,2,2)},24);r.save(),r.lineJoin="round",r.shadowColor="rgba(80,0,40,.55)",r.shadowBlur=8,r.shadowOffsetY=4,r.lineWidth=d/5,r.strokeStyle="#fff",r.strokeText(u,s,f),r.shadowColor="transparent",r.lineWidth=d/14,r.strokeStyle="#7a0044",r.strokeText(u,s,f),r.fillStyle=j,r.fillText(u,s,f),r.restore()}},xadrez:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,h)=>{const[b,j]=_e(h,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),x=_c(r,k=>{k.fillStyle=b,k.fillRect(0,0,8,8),k.fillStyle=j,k.fillRect(0,0,4,4),k.fillRect(4,4,4,4)},8);r.save(),r.lineJoin="round",r.lineWidth=d/6,r.strokeStyle="#1a1a1a",r.strokeText(u,s+3,f+4),r.strokeText(u,s,f),r.fillStyle=x,r.fillText(u,s,f),r.restore()}},wordart:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,h)=>xs(r,u,s,f,d,_e(h,ta),.16)},arcoiris:{fonte:r=>`900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{const h=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];r.save(),r.textAlign="left";let b=s-r.measureText(u).width/2;r.shadowColor="rgba(255,255,255,.95)",r.shadowBlur=18,[...u].forEach((j,x)=>{r.fillStyle=h[x%h.length],r.fillText(j,b,f),b+=r.measureText(j).width}),r.restore()}},serif:{fonte:r=>`bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff",r.shadowBlur=d/3;const h=r.createLinearGradient(0,f-d,0,f);h.addColorStop(0,"#6fa8ff"),h.addColorStop(1,"#2a5bb8"),r.fillStyle=h,r.fillText(u,s,f),r.fillText(u,s,f),r.restore()}},comic:{fonte:r=>`bold ${r}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(r,u,s,f,d)=>ea(r,u,s,f,"#fff","#111",d/6)},neon:{fonte:r=>`bold ${r}px Arial, Helvetica, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff200",r.shadowBlur=d/2,r.fillStyle="#fff200",r.fillText(u,s,f),r.fillText(u,s,f),r.shadowBlur=0,r.lineWidth=2,r.strokeStyle="#7a6a00",r.strokeText(u,s,f),r.restore()}},amarelaAzul:{fonte:r=>`italic bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>ea(r,u,s,f,"#fff200","#0b2cff",d/5)},onda:{fonte:r=>`italic 900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.textAlign="left",r.lineJoin="round";let h=s-r.measureText(u).width/2;[...u].forEach((b,j)=>{const x=Math.sin(j/2.2)*d*.12;r.lineWidth=d/6,r.strokeStyle="#fff",r.strokeText(b,h,f+x),r.fillStyle="#1e7bff",r.fillText(b,h,f+x),h+=r.measureText(b).width}),r.restore()}}},Km=Object.keys(Zc);async function Xm(r,u,s){const f=s(),d=f>=.1&&f<.2;f<.1?Gm(r,s):d?Ym(r,s):f>=.2&&f<.4&&await Xc(r,u,s)||gs(r,s);const h=Km.filter(J=>!(d&&(J==="neon"||J==="arcoiris"))),b=s()>.5?1:-1,j=[{esq:b>0,y:Q(s,.42,.62)},{esq:b<0,y:Q(s,.18,.34)}];[await Go(s,[Ot(u)[0]],.95),await Go(s,[Ot(u)[1],Ot(u)[2]??Ot(u)[1]],.95)].forEach((J,te)=>{if(!J)return;const G=te===0?Q(s,250,300):Q(s,210,250),$=Math.min(C*.5,G*J.h/J.w),X=$*J.w/J.h,ce=mt(j[te].esq?0:C,X/2,Q(s,20,40)),de=mt(j[te].y*C+$/2,$/2,30);Zr(ce,de,X,$),r.save(),r.translate(ce,de),r.rotate(Q(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=18,r.drawImage(J.im,-X/2,-$/2,X,$),r.restore()}),await Kc(r,u,s,[[0,C-100],[C,C-100],[0,90],[C,90]]);const k=u.mensagem.split(/\n\s*\n/).map(J=>J.replace(/\n/g," ").trim()).filter(Boolean),N=k.length>2?[k[0],k[k.length-1]]:k,T=`${u.titulo}
${N.join(`
`)}`,E=C-340;let F=84,q=[];const I=J=>`bold ${J}px Arial, sans-serif`;do{if(r.font=I(F),q=ms(r,T,E*.92).filter(Boolean),q.length*F*1.22+F*1.4<=C-150)break;F-=2}while(F>26);let R=-1,ee=1/0;q.forEach((J,te)=>{te>0&&J.length<ee&&J.length>3&&(ee=J.length,R=te)});let ne="";const ie=q.length*F*1.22+(R>=0?F*.5:0);let ae=Math.max(70,(C-ie)/2-20)+F;r.textAlign="center",r.textBaseline="alphabetic",q.forEach((J,te)=>{let G=te===R?"wordart":_e(s,h.filter(ce=>ce!==ne&&ce!=="wordart"));te===0&&(G=_e(s,["glitter","xadrez","wordart"])),ne=G;const $=Zc[G];let X=te===R?Math.round(F*1.5):F;for(te===R&&(ae+=F*.3),r.font=$.fonte(X);r.measureText(J).width>E&&X>18;)X-=2,r.font=$.fonte(X);r.save(),r.translate(C/2,ae),r.rotate(Q(s,-.03,.03)),$.desenhar(r,J,0,0,X,s),r.restore(),ae+=(te===R?X:F)*1.22}),r.save(),r.font="italic bold 26px Arial, sans-serif",r.textAlign="right",r.fillStyle="rgba(255,255,255,.8)",r.shadowColor="rgba(0,0,0,.4)",r.shadowBlur=4,r.fillText("afeto",C-24,C*.62),r.restore()}const os="4iisysmwB_k",vs=typeof window<"u"&&(window.location.hostname.endsWith("github.io")||window.location.hostname==="localhost"),ss="simulador-vinheta-muda",Jm=4e3,Zm=15e3,e0=3e3,Tc=900,ls=new Set,ys=r=>ls.forEach(u=>u(r)),ws=()=>{try{return localStorage.getItem(ss)==="1"}catch{return!1}},t0=r=>{try{r?localStorage.setItem(ss,"1"):localStorage.removeItem(ss)}catch{}};function ed(r){!vs||ws()||ys({tipo:"tocar",modo:r})}function qc(){!vs||ws()||ys({tipo:"aquecer"})}function o0(r){ys({tipo:"parar",modo:r})}function n0(){const[r,u]=W.useState(null),[s,f]=W.useState(ws),d=W.useRef(null),h=W.useRef(!1),b=W.useRef(0),j=W.useRef([]),x=W.useRef([]),k=W.useRef(!1),N=W.useRef(null),T=()=>{j.current.forEach(clearTimeout),j.current=[]},E=(G,$)=>{j.current.push(window.setTimeout($,G))},F=(G,$=[])=>{var X,ce;return(ce=(X=d.current)==null?void 0:X.contentWindow)==null?void 0:ce.postMessage(JSON.stringify({event:"command",func:G,args:$}),"*")},q=()=>{x.current.forEach(clearTimeout),x.current=[]},I=()=>{if(k.current||N.current)return;k.current=!0;const G=(X,ce)=>{x.current.push(window.setTimeout(ce,X))},$=()=>{F("mute"),F("playVideo")};G(h.current?0:1e3,$),G(h.current?500:1500,()=>F("playVideo")),G(h.current?4e3:5e3,()=>{F("pauseVideo"),F("seekTo",[0,!0])})},R=()=>{q(),F("seekTo",[0,!0]),F("setVolume",[100]),F("unMute"),F("playVideo"),E(400,()=>F("playVideo")),E(1200,()=>F("playVideo"))},ee=G=>{T();const $=()=>{F("pauseVideo"),F("setVolume",[100]),N.current=null,u(null)};if(!G){$();return}const X=9;for(let ce=1;ce<=X;ce++)E(Tc/X*ce,()=>F("setVolume",[Math.round(100*(1-ce/X))]));E(Tc+50,$)},ne=G=>{T(),N.current=G,b.current=Date.now(),u(G),h.current?R():E(800,R)};W.useEffect(()=>{const G=$=>{if($.tipo==="aquecer"){I();return}if($.tipo==="tocar"){if(N.current==="manual")return;ne($.modo),$.modo==="easter"&&E(e0,()=>ee(!0)),$.modo==="gerar"&&E(Zm,()=>ee(!0))}else if(!$.modo||$.modo===N.current){const X=$.modo==="gerar"?Math.max(0,Jm-(Date.now()-b.current)):0;T(),E(X,()=>ee(!0))}};return ls.add(G),()=>{ls.delete(G),T(),q()}},[]);const ie={position:"fixed",left:12,bottom:12,zIndex:50,display:"flex",alignItems:"center",gap:6,padding:"4px 10px",fontSize:12,fontFamily:"Tahoma, Arial, sans-serif",background:"#c0c0c0",color:"#000",border:"2px outset #fff",cursor:"pointer",textDecoration:"none"},ae=G=>{t0(G),f(G),G&&r&&ee(!1)},J=c.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},title:"Desliga a vinheta e os barulhinhos",children:[c.jsx("input",{type:"checkbox",checked:s,onChange:G=>ae(G.target.checked)}),"Sem som"]});if(!vs)return c.jsxs("div",{style:{...ie,cursor:"default",gap:12},children:[J,c.jsxs("a",{href:`https://www.youtube.com/watch?v=${os}`,target:"_blank",rel:"noopener noreferrer",style:{display:"flex",alignItems:"center",gap:4,color:"#000"},title:"Abre a vinheta no YouTube",children:[c.jsx(Up,{size:14})," Vinheta (abre no YouTube)"]})]});const te=typeof window<"u"?encodeURIComponent(window.location.origin):"";return c.jsxs(c.Fragment,{children:[c.jsx("div",{style:{...ie,cursor:"default"},children:J}),c.jsx("iframe",{ref:d,title:"Vinheta do The Office",src:`https://www.youtube-nocookie.com/embed/${os}?enablejsapi=1&playsinline=1&loop=1&playlist=${os}&origin=${te}`,allow:"autoplay; encrypted-media",onLoad:()=>{var G,$;($=(G=d.current)==null?void 0:G.contentWindow)==null||$.postMessage(JSON.stringify({event:"listening",id:"vinheta"}),"*"),window.setTimeout(()=>{h.current=!0},500)},style:{position:"fixed",width:1,height:1,left:-10,bottom:-10,border:0,opacity:0,pointerEvents:"none"}})]})}function r0({message:r,messageData:u,onRegenerate:s,onRestart:f}){const[d,h]=W.useState("ecard"),[b,j]=W.useState(!1),[x,k]=W.useState(!1),[N,T]=W.useState("pt"),[E,F]=W.useState(!1),[q,I]=W.useState(()=>Math.floor(Math.random()*1e9)),[R,ee]=W.useState(null),[ne,ie]=W.useState("sorteio"),[ae,J]=W.useState("sorteio"),[te,G]=W.useState(0),$=On(u.ocasiao),X=xm(u);W.useEffect(()=>{let re=!0;return ee(null),qm({ocasiao:$.id,titulo:$.titulo(u.nome,{dia:u.dia,sorte:q%97/97}),mensagem:$.semNome?vm($.id,r):r,vibe:u.vibeCheck,nome:u.nome,seed:q,genero:ne==="sorteio"?void 0:ne,categoria:ae==="sorteio"?void 0:ae,extras:te}).then(ve=>{re&&ee(ve)}).catch(ve=>console.error("Erro ao montar cartão:",ve)),()=>{re=!1}},[r,q,ne,ae,te,$.id,u.nome,u.vibeCheck,u.dia]);const ce=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r).then(()=>{j(!0),Xi(),setTimeout(()=>j(!1),2e3)}).catch(()=>{de()}):de()},de=()=>{const re=document.createElement("textarea");re.value=r,re.style.position="fixed",re.style.left="-999999px",document.body.appendChild(re),re.select();try{document.execCommand("copy"),j(!0),Xi(),setTimeout(()=>j(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+r)}document.body.removeChild(re)},st=()=>{I(Math.floor(Math.random()*1e9))},Qe=()=>{if(!R||d!=="ecard")return;F(!0);const re=document.createElement("a"),ve=u.nome.trim().replace(/\s+/g,"_")||"colega";re.href=R,re.download=`${$.id}_${ve}_FINAL(2).jpg`,document.body.appendChild(re),re.click(),document.body.removeChild(re),Xi(),F(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>T("pt"),className:`lang-button ${N==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>T("en"),className:`lang-button ${N==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(ze,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:f,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>s(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(ze,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(ze,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(ze,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",$.nome,"\\mensagem_",u.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:R?c.jsx("img",{src:R,alt:`Cartão de ${$.nome} para ${u.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img",onLoad:()=>o0("gerar")}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",$.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",u.nome," ",u.departamento&&`(${u.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:r})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":X.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(re,ve)=>c.jsx("span",{className:ve<X.nota?"cheio":""},ve))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[X.nota,"/10"]})," ",X.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>h("ecard")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>h("text")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Cartão de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([re,ve])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:re,checked:ne===re,onChange:()=>ie(re)}),c.jsx("span",{children:ve})]},re))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...Nm].map(({id:re,rotulo:ve})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:re,checked:ae===re,onChange:()=>{J(re),re==="the-office"&&ed("easter")}}),c.jsx("span",{children:ve})]},re))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",ne==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([re,ve])=>c.jsxs("label",{className:"radio-button",style:ne==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:re,checked:te===re,disabled:ne==="excursao",onChange:()=>G(re)}),c.jsx("span",{children:ve})]},re))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Qo,{variant:"secondary",onClick:ce,children:[b?c.jsx(ds,{className:"w-4 h-4 mr-2"}):c.jsx(Np,{className:"w-4 h-4 mr-2"}),b?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Qo,{variant:"secondary",onClick:st,children:[c.jsx(Lp,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Qo,{variant:"critical",onClick:()=>s(),children:[c.jsx(Op,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Qo,{variant:"lucky",onClick:Qe,disabled:E||!R,children:[c.jsx(_p,{className:"w-4 h-4 mr-2"}),E?"Baixando...":"Baixar Cartão"]}),c.jsxs(Qo,{variant:"secondary",onClick:()=>k(!x),children:[c.jsx(Ap,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),x&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(ze,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(ze,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[r.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(ze,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",u.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
        .browser-window {
          background: #fff;
          border: 2px solid #0033AA;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.3);
          margin-bottom: 16px;
        }

        .browser-title-bar {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          padding: 4px 8px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .browser-button {
          width: 18px;
          height: 18px;
          border: 1px solid #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: bold;
        }

        .browser-toolbar {
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border-bottom: 1px solid #999;
          padding: 4px;
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .toolbar-button {
          padding: 2px 8px;
          background: #fff;
          border: 1px outset #999;
          cursor: pointer;
          font-size: 12px;
        }

        .toolbar-button:active {
          border-style: inset;
        }

        .address-bar {
          flex: 1;
          background: #fff;
          border: 1px inset #999;
          padding: 2px 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .browser-content {
          min-height: 500px;
          background: #fff;
          position: relative;
          overflow: hidden;
        }

        .ecard-container {
          min-height: 500px;
          padding: 40px 20px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }

        .ecard-decorations {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }

        /* ELEMENTOS DATADOS - símbolos Unicode antigos */
        .decoration-star {
          position: absolute;
          font-size: 28px;
          color: #FFFF00;
          text-shadow: 2px 2px 0 #FF0000, 4px 4px 0 #000;
          animation: blink-old 1.5s infinite;
        }

        .decoration-star.big-star {
          font-size: 36px;
        }

        .decoration-star:nth-child(1) { top: 10%; left: 10%; }
        .decoration-star:nth-child(2) { top: 15%; right: 15%; }
        .decoration-star:nth-child(3) { bottom: 20%; left: 15%; }
        .decoration-star:nth-child(4) { bottom: 15%; right: 10%; }
        .decoration-star:nth-child(5) { top: 5%; left: 50%; }
        .decoration-star:nth-child(6) { bottom: 5%; right: 50%; }

        .delay-1 { animation-delay: 0.3s; }
        .delay-2 { animation-delay: 0.6s; }
        .delay-3 { animation-delay: 0.9s; }
        .delay-4 { animation-delay: 1.2s; }
        .delay-5 { animation-delay: 1.5s; }

        @keyframes blink-old {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        .floating-heart {
          position: absolute;
          font-size: 32px;
          color: #FF0066;
          text-shadow: 2px 2px 0 #000;
          animation: float-jank 2s ease-in-out infinite;
        }

        .floating-heart.h1 { top: 15%; left: 15%; }
        .floating-heart.h2 { top: 25%; right: 25%; }
        .floating-heart.h3 { bottom: 30%; left: 30%; }

        @keyframes float-jank {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }

        .symbol-old {
          position: absolute;
          font-size: 24px;
          color: #0000FF;
          font-weight: bold;
          text-shadow: 2px 2px 0 #FFFF00, 4px 4px 0 #000;
          animation: spin-jank 3s linear infinite;
        }

        .symbol-old.s1 { top: 20%; left: 5%; }
        .symbol-old.s2 { top: 40%; right: 10%; }
        .symbol-old.s3 { bottom: 25%; left: 8%; }
        .symbol-old.s4 { top: 60%; left: 20%; }
        .symbol-old.s5 { top: 30%; right: 30%; }
        .symbol-old.s6 { bottom: 40%; right: 15%; }

        @keyframes spin-jank {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .flower-old {
          position: absolute;
          font-size: 28px;
          color: #FF00FF;
          text-shadow: 2px 2px 0 #00FFFF, 4px 4px 0 #000;
          animation: pulse-jank 2s ease-in-out infinite;
        }

        .flower-old.f1 { top: 35%; left: 25%; }
        .flower-old.f2 { top: 50%; right: 20%; }
        .flower-old.f3 { bottom: 35%; left: 40%; }

        @keyframes pulse-jank {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }

        /* DOLPHINS BACKGROUND - CLIPARTS SVG */
        .clipart-gif {
          position: absolute;
          width: 120px;
          height: 100px;
          background: #FFFFFF;
          border: 4px solid #000;
          padding: 8px;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.5);
          animation: jump-gif 3s ease-in-out infinite;
        }

        .clipart-svg {
          width: 100%;
          height: 100%;
          filter: contrast(1.2) saturate(1.5);
          image-rendering: pixelated;
        }

        .clipart-gif.gif1 { top: 20%; left: 10%; animation-delay: 0s; }
        .clipart-gif.gif2 { top: 30%; right: 15%; animation-delay: 1s; }
        .clipart-gif.gif3 { bottom: 25%; left: 20%; animation-delay: 2s; }

        @keyframes jump-gif {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(360deg); }
        }

        .clipart-text-big {
          position: absolute;
          width: 150px;
          height: 120px;
          animation: wiggle-hard 2s ease-in-out infinite;
        }

        .clipart-text-big.ctb1 { top: 50%; left: 15%; }
        .clipart-text-big.ctb2 { top: 50%; right: 15%; }

        .clipart-svg-big {
          width: 100%;
          height: 100%;
          filter: drop-shadow(4px 4px 0 #000) contrast(1.3) saturate(1.5);
        }

        @keyframes wiggle-hard {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }

        .clipart-text {
          position: absolute;
          width: 100px;
          height: 120px;
          animation: float-jank 2s ease-in-out infinite;
        }

        .clipart-text.ct1 { top: 10%; left: 30%; animation-delay: 0s; }
        .clipart-text.ct2 { top: 15%; right: 25%; animation-delay: 0.5s; }
        .clipart-text.ct3 { bottom: 30%; left: 35%; animation-delay: 1s; }

        .angel-svg {
          width: 100%;
          height: 100%;
          filter: drop-shadow(3px 3px 0 #FF0000) drop-shadow(6px 6px 0 #000);
        }

        /* ASCII RAINBOW */
        .ascii-rainbow {
          position: absolute;
          top: 5%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Courier New', monospace;
          font-size: 24px;
          font-weight: bold;
          text-align: center;
        }

        .rainbow-line {
          height: 8px;
          letter-spacing: 2px;
        }

        .rainbow-line.r1 { color: #FF0000; }
        .rainbow-line.r2 { color: #FF7F00; }
        .rainbow-line.r3 { color: #FFFF00; }
        .rainbow-line.r4 { color: #00FF00; }
        .rainbow-line.r5 { color: #0000FF; }

        .vaporwave-grid-old {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(255,105,180,0.3) 35px,
              rgba(255,105,180,0.3) 70px
            );
          pointer-events: none;
        }

        .planet-old {
          position: absolute;
          font-size: 40px;
          color: #FFFF00;
          text-shadow: 3px 3px 0 #FF0000, 6px 6px 0 #000;
          animation: spin-jank 4s linear infinite;
        }

        .planet-old.p1 { top: 5%; left: 5%; }
        .planet-old.p2 { top: 10%; right: 10%; }
        .planet-old.p3 { bottom: 10%; left: 50%; }

        /* SUNSET BACKGROUND - WORKPLACE PARADISE */
        .corporate-clipart {
          position: absolute;
          width: 100px;
          height: 100px;
          background: #FFF;
          border: 4px solid #000;
          padding: 8px;
          box-shadow: 5px 5px 0 rgba(0,0,0,0.6);
          animation: float-jank 3s ease-in-out infinite;
        }

        .corporate-svg {
          width: 100%;
          height: 100%;
          filter: contrast(1.2) saturate(1.6);
        }

        .corporate-clipart.cc1 { top: 5%; left: 5%; }
        .corporate-clipart.cc2 { top: 10%; right: 10%; }
        .corporate-clipart.cc3 { bottom: 15%; left: 15%; }
        .corporate-clipart.cc4 { bottom: 20%; right: 20%; }
        .corporate-clipart.cc5 { top: 25%; left: 25%; }
        .corporate-clipart.cc6 { top: 30%; right: 30%; }

        .ascii-cat {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-5deg);
          animation: dance-hard 2s ease-in-out infinite;
        }

        .ascii-art {
          font-family: 'Courier New', monospace;
          font-size: 20px;
          color: #FF6600;
          background: rgba(255,255,255,0.9);
          border: 4px double #000;
          padding: 12px;
          line-height: 1.2;
          text-shadow: 2px 2px 0 #000;
          margin: 0;
        }

        .ascii-art.pixelated {
          image-rendering: pixelated;
          font-size: 16px;
        }

        @keyframes dance-hard {
          0%, 100% { transform: translate(-50%, -50%) rotate(-5deg); }
          50% { transform: translate(-50%, -50%) rotate(365deg); }
        }

        .gif-baby {
          position: absolute;
          bottom: 15%;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
        }

        .baby-frame {
          font-size: 48px;
          animation: bounce-hard 1s ease-in-out infinite;
        }

        .baby-label {
          font-family: 'Arial Black', sans-serif;
          font-size: 16px;
          color: #FF00FF;
          background: #FFFF00;
          border: 3px solid #000;
          padding: 4px 8px;
          margin-top: 8px;
          text-shadow: 2px 2px 0 #000;
        }

        @keyframes bounce-hard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-25px); }
        }

        .palm-ascii {
          position: absolute;
          animation: sway-hard 2s ease-in-out infinite;
        }

        .palm-ascii.pa1 { top: 25%; left: 10%; }
        .palm-ascii.pa2 { top: 25%; right: 10%; }

        @keyframes sway-hard {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(15deg); }
        }

        .trophy-old {
          position: absolute;
          top: 60%;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 120px;
        }

        .trophy-svg {
          width: 100%;
          height: 100%;
          filter: drop-shadow(4px 4px 0 #000);
          animation: pulse-jank 2s ease-in-out infinite;
        }

        .chart-old {
          position: absolute;
          font-family: 'Arial Black', sans-serif;
          font-size: 28px;
          font-weight: bold;
          animation: float-jank 2s ease-in-out infinite;
        }

        .chart-old.co1 {
          top: 15%;
          left: 20%;
          color: #00FF00;
          text-shadow: 3px 3px 0 #000;
        }

        .chart-old.co2 {
          bottom: 25%;
          right: 20%;
          color: #FF0000;
          text-shadow: 3px 3px 0 #000;
        }

        /* HANDS BACKGROUND - POWERPOINT EMOCIONAL */
        .hands-ascii {
          position: absolute;
          font-family: 'Arial Black', sans-serif;
          font-size: 28px;
          font-weight: bold;
          color: #FFFF00;
          background: rgba(0,0,0,0.7);
          border: 4px solid #FFF;
          padding: 12px 24px;
          text-shadow: 3px 3px 0 #FF0000, 6px 6px 0 #000;
          animation: wiggle-hard 2s ease-in-out infinite;
        }

        .hands-ascii.ha1 { top: 40%; left: 15%; }
        .hands-ascii.ha2 { top: 50%; right: 15%; }
        .hands-ascii.ha3 { bottom: 20%; left: 30%; }

        .ppt-clipart {
          position: absolute;
          text-align: center;
          animation: float-jank 3s ease-in-out infinite;
        }

        .clipart-box {
          font-family: 'Courier New', monospace;
          font-size: 24px;
          font-weight: bold;
          color: #0000FF;
          background: #FFFF00;
          border: 4px double #000;
          padding: 16px;
          line-height: 1.2;
          text-shadow: 2px 2px 0 #FFF;
          margin-bottom: 8px;
        }

        .clipart-label {
          font-family: 'Arial Black', sans-serif;
          font-size: 14px;
          color: #FFF;
          background: #000080;
          border: 2px solid #FFF;
          padding: 4px 8px;
        }

        .ppt-clipart.pc1 { top: 15%; left: 15%; }
        .ppt-clipart.pc2 { top: 20%; right: 20%; }
        .ppt-clipart.pc3 { bottom: 25%; left: 20%; }
        .ppt-clipart.pc4 { top: 40%; left: 40%; }
        .ppt-clipart.pc5 { top: 50%; right: 35%; }

        .sponge-ascii {
          position: absolute;
          top: 60%;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          animation: spin-jank 4s linear infinite;
        }

        .sponge-label {
          font-family: 'Comic Sans MS', cursive;
          font-size: 16px;
          color: #FFFF00;
          background: #000;
          border: 3px solid #FFFF00;
          padding: 6px 12px;
          margin-top: 8px;
        }

        .lightning-old {
          position: absolute;
          top: 35%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Arial Black', sans-serif;
          font-size: 36px;
          color: #FFFF00;
          text-shadow: 
            0 0 10px #FFFF00,
            0 0 20px #FF0000,
            3px 3px 0 #000;
          animation: blink-old 0.5s infinite;
        }

        .boom-text {
          position: absolute;
          bottom: 35%;
          left: 25%;
          font-family: 'Impact', sans-serif;
          font-size: 40px;
          color: #FF0000;
          text-shadow: 
            3px 3px 0 #FFFF00,
            6px 6px 0 #000;
          animation: pulse-jank 1s ease-in-out infinite;
        }

        .cd-clipart {
          position: absolute;
          bottom: 40%;
          right: 25%;
          text-align: center;
          animation: spin-jank 3s linear infinite;
        }

        .cd-circle {
          font-size: 64px;
          color: #C0C0C0;
          text-shadow: 3px 3px 0 #000;
        }

        .cd-label {
          font-family: 'Arial Black', sans-serif;
          font-size: 14px;
          color: #000;
          background: #C0C0C0;
          border: 2px solid #000;
          padding: 4px 8px;
          margin-top: 8px;
        }

        /* OFFICE BACKGROUND - MEME CORPORATIVO */
        .chaos-symbol {
          position: absolute;
          font-size: 40px;
          font-weight: bold;
          animation: chaos-spin 2s linear infinite;
        }

        .chaos-symbol.cs1 { top: 5%; left: 5%; color: #FF0000; }
        .chaos-symbol.cs2 { top: 10%; right: 10%; color: #FF7F00; }
        .chaos-symbol.cs3 { bottom: 15%; left: 15%; color: #FFFF00; }
        .chaos-symbol.cs4 { bottom: 20%; right: 20%; color: #00FF00; }
        .chaos-symbol.cs5 { top: 25%; left: 25%; color: #0000FF; }
        .chaos-symbol.cs6 { top: 30%; right: 30%; color: #4B0082; }
        .chaos-symbol.cs7 { top: 35%; left: 35%; color: #9400D3; }
        .chaos-symbol.cs8 { top: 40%; right: 40%; color: #FF00FF; }
        .chaos-symbol.cs9 { bottom: 30%; left: 40%; color: #00FFFF; }
        .chaos-symbol.cs10 { bottom: 35%; right: 35%; color: #FF1493; }

        @keyframes chaos-spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.5); }
          100% { transform: rotate(360deg) scale(1); }
        }

        .ascii-object {
          position: absolute;
          text-align: center;
          animation: wiggle-hard 2s ease-in-out infinite;
        }

        .ascii-object.ao1 {
          top: 50%;
          left: 20%;
        }

        .ascii-object.ao2 {
          top: 50%;
          right: 20%;
        }

        .ascii-object pre {
          font-family: 'Courier New', monospace;
          font-size: 24px;
          color: #FFD700;
          background: rgba(0,0,0,0.8);
          border: 3px solid #FFD700;
          padding: 12px;
          margin: 0 0 8px 0;
        }

        .ascii-object div {
          font-family: 'Arial Black', sans-serif;
          font-size: 14px;
          color: #000;
          background: #FFD700;
          border: 2px solid #000;
          padding: 4px 8px;
        }

        .emoji-old {
          position: absolute;
          font-family: 'Courier New', monospace;
          font-size: 48px;
          font-weight: bold;
          animation: pulse-jank 2s ease-in-out infinite;
        }

        .emoji-old.eo1 {
          top: 15%;
          left: 50%;
          color: #FFFF00;
          text-shadow: 4px 4px 0 #000;
        }

        .emoji-old.eo2 {
          top: 65%;
          left: 30%;
          color: #FF00FF;
          text-shadow: 4px 4px 0 #000;
        }

        .emoji-old.eo3 {
          bottom: 15%;
          right: 30%;
          color: #00FFFF;
          text-shadow: 4px 4px 0 #000;
        }

        .money-old {
          position: absolute;
          font-family: 'Arial Black', sans-serif;
          font-size: 36px;
          animation: float-jank 3s ease-in-out infinite;
        }

        .money-old.mo1 {
          top: 20%;
          left: 15%;
          color: #00FF00;
          text-shadow: 3px 3px 0 #000;
        }

        .money-old.mo2 {
          bottom: 25%;
          right: 15%;
          color: #FFD700;
          text-shadow: 3px 3px 0 #000;
        }

        .money-old.mo3 {
          top: 45%;
          left: 5%;
          color: #FF0000;
          text-shadow: 3px 3px 0 #000;
        }

        /* WORDART TITLE */
        .wordart-title-huge {
          font-family: 'Impact', 'Arial Black', sans-serif;
          font-size: 52px;
          font-weight: bold;
          color: #FF0000;
          background: linear-gradient(45deg, #FF0000, #FF7F00, #FFFF00, #00FF00, #0000FF, #4B0082, #9400D3);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          -webkit-text-stroke: 4px #000;
          filter: drop-shadow(5px 5px 0 #FFF) drop-shadow(8px 8px 0 #000);
          animation: rainbow-pulse 3s linear infinite;
          z-index: 20;
          position: relative;
          text-align: center;
          transform: rotate(-2deg);
        }

        @keyframes rainbow-pulse {
          0%, 100% { transform: rotate(-2deg) scale(1); }
          50% { transform: rotate(2deg) scale(1.05); }
        }

        /* WORDART MENSAGEM */
        .wordart-message-container {
          z-index: 15;
          position: relative;
          max-width: 90%;
          margin: 0 auto;
        }

        .wordart-floating-line {
          font-family: 'Impact', 'Arial Black', sans-serif;
          font-weight: bold;
          text-align: center;
          margin: 16px 0;
          position: relative;
          z-index: 15;
          padding: 12px 20px;
          animation: float-gentle 3s ease-in-out infinite;
        }

        @keyframes float-gentle {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }

        /* ESTILO 1: ROSA-AMARELO outline GROSSO */
        .wordart-line-1 {
          font-size: 32px;
          color: #FF1493;
          background: linear-gradient(135deg, #FF1493, #FFD700, #FF1493);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          -webkit-text-stroke: 4px #000;
          filter: drop-shadow(4px 4px 0 #FFF) drop-shadow(7px 7px 0 #000);
          transform: rotate(-1deg);
        }

        /* ESTILO 2: AZUL 3D sombra múltipla */
        .wordart-line-2 {
          font-size: 30px;
          color: #00CED1;
          text-shadow: 
            2px 2px 0 #0000FF,
            4px 4px 0 #000080,
            6px 6px 0 #000,
            8px 8px 20px rgba(0,0,0,0.8);
          transform: rotate(1deg);
        }

        /* ESTILO 3: LARANJA-VERMELHO bevel outline branco */
        .wordart-line-3 {
          font-size: 34px;
          background: linear-gradient(90deg, #FF4500, #FF8C00, #FFD700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          -webkit-text-stroke: 5px #FFF;
          filter: drop-shadow(5px 5px 0 #000) drop-shadow(8px 8px 10px rgba(255,0,0,0.8));
          transform: rotate(-2deg);
        }

        /* ESTILO 4: VERDE-CIANO glow pulsante */
        .wordart-line-4 {
          font-size: 31px;
          color: #00FF00;
          text-shadow: 
            0 0 10px #00FF00,
            0 0 20px #00FFFF,
            0 0 30px #00FFFF,
            3px 3px 0 #000,
            5px 5px 0 #000,
            7px 7px 20px rgba(0,255,255,0.9);
          transform: rotate(2deg);
          animation: glow-pulse-old 2s ease-in-out infinite;
        }

        @keyframes glow-pulse-old {
          0%, 100% {
            text-shadow: 
              0 0 10px #00FF00,
              0 0 20px #00FFFF,
              0 0 30px #00FFFF,
              3px 3px 0 #000,
              5px 5px 0 #000,
              7px 7px 20px rgba(0,255,255,0.9);
          }
          50% {
            text-shadow: 
              0 0 20px #00FF00,
              0 0 40px #00FFFF,
              0 0 60px #00FFFF,
              3px 3px 0 #000,
              5px 5px 0 #000,
              7px 7px 30px rgba(0,255,255,1);
          }
        }

        /* SELO CORPORATIVO */
        .corporate-seal {
          position: absolute;
          bottom: 8%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Arial Black', sans-serif;
          font-size: 20px;
          font-weight: bold;
          color: #000;
          background: #FFD700;
          border: 5px double #000;
          padding: 12px 24px;
          box-shadow: 
            5px 5px 0 rgba(0,0,0,0.5),
            inset 0 0 0 3px #FFF;
          z-index: 20;
          animation: pulse-jank 3s ease-in-out infinite;
        }

        /* GIF ELEMENTS */
        .gif-elements-more {
          position: absolute;
          bottom: 15px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-around;
          pointer-events: none;
          z-index: 10;
        }

        .gif-element {
          font-size: 36px;
          color: #FF00FF;
          text-shadow: 2px 2px 0 #FFFF00, 4px 4px 0 #000;
          animation: float-jank 2s ease-in-out infinite;
        }

        .gif-element:nth-child(1) { animation-delay: 0s; }
        .gif-element:nth-child(2) { animation-delay: 0.5s; }
        .gif-element:nth-child(3) { animation-delay: 1s; }
        .gif-element:nth-child(4) { animation-delay: 1.5s; }

        /* TEXT CONTAINER */
        .browser-content:has(.cartao-novo) { min-height: 0; }
        .cartao-novo { display: flex; justify-content: center; align-items: center; background: #808080; padding: 12px; min-height: 320px; }
        .cartao-img { width: 100%; max-width: 640px; height: auto; display: block; box-shadow: 4px 4px 0 #000; }
        .cartao-carregando { font-family: 'Courier New', monospace; color: #fff; font-size: 14px; }
        .text-container {
          padding: 40px;
          max-width: 800px;
          margin: 0 auto;
        }

        .text-header {
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 2px solid #0054E3;
        }

        .text-content {
          font-family: 'Verdana', sans-serif;
          font-size: 15px;
          line-height: 1.8;
          color: #333;
          background: #f5f5f5;
          padding: 24px;
          border: 2px inset #999;
        }

        /* CONTROL PANEL */
        .control-panel {
          background: linear-gradient(to bottom, #ECE9D8, #D4D0C8);
          border: 4px outset #fff;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
        }

        .control-section {
          margin-bottom: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid #999;
        }

        .control-label {
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 8px;
          color: #000;
        }

        .radio-button {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: #fff;
          border: 2px outset #999;
          cursor: pointer;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 13px;
        }

        .radio-button input[type="radio"] {
          appearance: none;
          width: 14px;
          height: 14px;
          border: 2px inset #999;
          border-radius: 50%;
          background: #fff;
          cursor: pointer;
          position: relative;
        }

        .radio-button input[type="radio"]:checked::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #000080;
        }

        .bg-button {
          padding: 6px 12px;
          background: linear-gradient(to bottom, #fff, #f0f0f0);
          border: 2px outset #999;
          cursor: pointer;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 12px;
          transition: all 0.1s;
        }

        .bg-button:hover {
          filter: brightness(1.1);
        }

        .bg-button:active {
          border-style: inset;
        }

        .bg-button.active {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          color: white;
          border-color: #0054E3;
        }

        .action-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 12px;
          margin-top: 16px;
        }

        /* HISTORY PANEL */
        .constrangimento {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          padding-bottom: 16px;
          border-bottom: 2px groove #999;
        }
        .constrangimento .control-label { margin: 0; }
        .constrangimento-barra {
          display: grid;
          grid-template-columns: repeat(10, minmax(0, 1fr));
          gap: 2px;
          height: 22px;
          padding: 2px;
          background: #fff;
          border: 2px inset #999;
        }
        .constrangimento-barra span { background: transparent; }
        .constrangimento-barra span.cheio {
          background: linear-gradient(to bottom, #ff6b6b, #c00000);
        }
        .constrangimento-nota {
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 14px;
          white-space: nowrap;
        }
        @media (max-width: 600px) {
          .constrangimento { grid-template-columns: minmax(0, 1fr); }
          .constrangimento-nota { white-space: normal; }
        }
        .history-panel {
          margin-top: 16px;
          background: #fff;
          border: 2px groove #999;
          border-radius: 4px;
          overflow: hidden;
        }

        .history-header {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          color: white;
          padding: 8px 12px;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-weight: bold;
          font-size: 13px;
        }

        .history-content {
          padding: 16px;
          max-height: 300px;
          overflow-y: auto;
        }

        .history-item {
          padding: 12px;
          background: #f5f5f5;
          border: 1px solid #ddd;
          margin-bottom: 8px;
          border-radius: 4px;
        }

        .history-item-label {
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 11px;
          font-weight: bold;
          color: #666;
          margin-bottom: 4px;
        }

        .history-item-text {
          font-family: 'Arial', sans-serif;
          font-size: 12px;
          color: #333;
        }

        .history-empty {
          text-align: center;
          padding: 40px 20px;
          color: #666;
          font-family: 'Arial', sans-serif;
          font-size: 13px;
        }

        /* LANGUAGE SELECTOR */
        .language-selector {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 16px;
        }

        .lang-button {
          padding: 6px 12px;
          background: linear-gradient(to bottom, #fff, #f0f0f0);
          border: 2px outset #999;
          cursor: pointer;
          font-family: 'MS Sans Serif', Arial, sans-serif;
          font-size: 12px;
          transition: all 0.1s;
        }

        .lang-button:hover {
          filter: brightness(1.1);
        }

        .lang-button:active {
          border-style: inset;
        }

        .lang-button.active {
          background: linear-gradient(to bottom, #0054E3, #0033AA);
          color: white;
          border-color: #0054E3;
        }

        /* ANIMATIONS */
        @keyframes rainbow-scroll {
          0% { background-position: 0% 0%; }
          100% { background-position: 400% 0%; }
        }

        /* MARCAS D'ÁGUA E ELEMENTOS MAL CORTADOS */
        .watermark-dolphins {
          position: absolute;
          bottom: 15px;
          right: 20px;
          font-size: 10px;
          font-family: Arial;
          color: rgba(255,255,255,0.6);
          transform: rotate(-2deg);
          pointer-events: none;
        }

        .watermark-dolphins-2 {
          position: absolute;
          top: 12px;
          left: 8px;
          font-size: 9px;
          font-family: Verdana;
          color: rgba(0,0,0,0.3);
          pointer-events: none;
        }

        .white-border-crop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 30px;
          background: white;
          opacity: 0.7;
          pointer-events: none;
        }

        .leaked-ui-bar {
          position: absolute;
          top: 3px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255,255,255,0.9);
          border: 1px solid #ccc;
          padding: 2px 8px;
          font-size: 9px;
          color: #333;
          pointer-events: none;
          box-shadow: 1px 1px 2px rgba(0,0,0,0.2);
        }

        .lost-emoji {
          position: absolute;
          top: 40%;
          right: 12%;
          font-size: 42px;
          animation: float-jank 3s ease-in-out infinite;
          pointer-events: none;
        }

        .lost-emoji-2 {
          position: absolute;
          bottom: 35%;
          left: 18%;
          font-size: 38px;
          animation: pulse-jank 2.5s ease-in-out infinite;
          pointer-events: none;
        }

        .unfinished-text {
          position: absolute;
          bottom: 45px;
          left: 25px;
          font-family: 'Comic Sans MS', cursive;
          font-size: 14px;
          color: #FF1493;
          font-weight: bold;
          text-shadow: 1px 1px 0 #FFF, 2px 2px 0 #000;
          pointer-events: none;
          opacity: 0.8;
        }

        .watermark-workplace {
          position: absolute;
          bottom: 8px;
          left: 15px;
          font-size: 9px;
          font-family: Tahoma;
          color: rgba(255,255,255,0.5);
          transform: rotate(1deg);
          pointer-events: none;
        }

        .screenshot-bar {
          position: absolute;
          top: 0;
          right: 0;
          background: #F0F0F0;
          border-left: 1px solid #999;
          border-bottom: 1px solid #999;
          padding: 3px 6px;
          font-size: 8px;
          font-family: 'MS Sans Serif';
          color: #000;
          pointer-events: none;
        }

        .jpeg-artifact {
          position: absolute;
          top: 20%;
          right: 5%;
          width: 80px;
          height: 60px;
          background: repeating-linear-gradient(
            0deg,
            rgba(0,0,0,0.1) 0px,
            rgba(0,0,0,0.1) 2px,
            transparent 2px,
            transparent 4px
          );
          pointer-events: none;
          opacity: 0.4;
        }

        .meme-2012 {
          position: absolute;
          top: 15%;
          left: 10%;
          font-family: Impact, sans-serif;
          font-size: 18px;
          color: white;
          text-shadow: 
            -2px -2px 0 #000,  
            2px -2px 0 #000,
            -2px 2px 0 #000,
            2px 2px 0 #000;
          pointer-events: none;
          text-transform: uppercase;
        }

        .watermark-ppt {
          position: absolute;
          bottom: 20px;
          right: 25px;
          font-size: 10px;
          font-family: Calibri;
          color: rgba(0,0,0,0.25);
          pointer-events: none;
        }

        .cropped-element {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 48px;
          opacity: 0.6;
          pointer-events: none;
          overflow: hidden;
          height: 25px;
        }

        .windows-alert {
          position: absolute;
          top: 50px;
          right: 30px;
          background: #ECE9D8;
          border: 2px solid #0054E3;
          border-bottom-color: #003C74;
          border-right-color: #003C74;
          padding: 8px;
          font-size: 10px;
          font-family: 'MS Sans Serif';
          box-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          pointer-events: none;
        }

        .watermark-office {
          position: absolute;
          top: 8px;
          right: 12px;
          font-size: 8px;
          font-family: Verdana;
          color: rgba(255,255,255,0.4);
          transform: rotate(-5deg);
          pointer-events: none;
        }

        .old-emoji-ascii {
          position: absolute;
          bottom: 25%;
          right: 20%;
          font-family: 'Courier New', monospace;
          font-size: 16px;
          color: #000;
          background: rgba(255,255,255,0.8);
          padding: 4px;
          pointer-events: none;
        }

        .ui-leftover {
          position: absolute;
          top: 5px;
          left: 5px;
          background: white;
          border: 1px solid #ccc;
          padding: 2px 5px;
          font-size: 8px;
          font-family: Tahoma;
          color: #666;
          pointer-events: none;
        }

        .compression-block {
          position: absolute;
          bottom: 30%;
          left: 8%;
          width: 60px;
          height: 60px;
          background: repeating-linear-gradient(
            45deg,
            rgba(255,0,0,0.1) 0px,
            rgba(255,0,0,0.1) 3px,
            rgba(0,255,0,0.1) 3px,
            rgba(0,255,0,0.1) 6px,
            rgba(0,0,255,0.1) 6px,
            rgba(0,0,255,0.1) 9px
          );
          pointer-events: none;
          opacity: 0.6;
        }
      `})]})}function a0(){const[r,u]=W.useState("splash"),[s,f]=W.useState(null),[d,h]=W.useState(""),[b,j]=W.useState(2),[x,k]=W.useState("natal");W.useEffect(()=>{if(r==="splash"){const E=setTimeout(()=>{u("choice")},11e3);return()=>clearTimeout(E)}if(r==="generating"){const E=setTimeout(()=>{u("result")},1800);return()=>clearTimeout(E)}},[r]);const N=E=>{const F={...E,ocasiao:E.ocasiao??x};ed("gerar"),j(um(F.vibeCheck)),f(F),h(gm(F)),u("generating")},T=()=>{u("choice"),f(null),h("")};return c.jsxs(c.Fragment,{children:[r!=="splash"&&c.jsx(n0,{}),r==="splash"&&c.jsx(hp,{}),r==="choice"&&c.jsx(ym,{ocasiao:x,onOcasiaoChange:k,onQuickSetup:()=>{qc(),u("quick-setup")},onFullSetup:()=>{qc(),u("full-setup")}}),r==="quick-setup"&&c.jsx(jm,{ocasiao:x,onGenerate:N,onBack:()=>u("choice")}),r==="full-setup"&&c.jsx(Cm,{ocasiao:x,onGenerate:N,onBack:()=>u("choice")}),r==="generating"&&c.jsx(Em,{acidLevel:b}),r==="result"&&c.jsx(r0,{message:d,messageData:s,onRegenerate:E=>N(E||s),onRestart:T})]})}ap();pp.createRoot(document.getElementById("root")).render(c.jsx(ip.StrictMode,{children:c.jsx(a0,{})}));
