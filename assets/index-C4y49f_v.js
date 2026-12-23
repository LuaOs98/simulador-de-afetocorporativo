(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const m of d)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&f(y)}).observe(document,{childList:!0,subtree:!0});function s(d){const m={};return d.integrity&&(m.integrity=d.integrity),d.referrerPolicy&&(m.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?m.credentials="include":d.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function f(d){if(d.ep)return;d.ep=!0;const m=s(d);fetch(d.href,m)}})();function Qc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var es={exports:{}},On={},ts={exports:{}},le={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jc;function dp(){if(jc)return le;jc=1;var r=Symbol.for("react.element"),l=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),m=Symbol.for("react.provider"),y=Symbol.for("react.context"),S=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),M=Symbol.iterator;function C(v){return v===null||typeof v!="object"?null:(v=M&&v[M]||v["@@iterator"],typeof v=="function"?v:null)}var z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N=Object.assign,_={};function R(v,P,se){this.props=v,this.context=P,this.refs=_,this.updater=se||z}R.prototype.isReactComponent={},R.prototype.setState=function(v,P){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,P,"setState")},R.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function ne(){}ne.prototype=R.prototype;function X(v,P,se){this.props=v,this.context=P,this.refs=_,this.updater=se||z}var ie=X.prototype=new ne;ie.constructor=X,N(ie,R.prototype),ie.isPureReactComponent=!0;var ae=Array.isArray,Z=Object.prototype.hasOwnProperty,ee={current:null},de={key:!0,ref:!0,__self:!0,__source:!0};function L(v,P,se){var ue,pe={},me=null,ye=null;if(P!=null)for(ue in P.ref!==void 0&&(ye=P.ref),P.key!==void 0&&(me=""+P.key),P)Z.call(P,ue)&&!de.hasOwnProperty(ue)&&(pe[ue]=P[ue]);var ge=arguments.length-2;if(ge===1)pe.children=se;else if(1<ge){for(var ke=Array(ge),nt=0;nt<ge;nt++)ke[nt]=arguments[nt+2];pe.children=ke}if(v&&v.defaultProps)for(ue in ge=v.defaultProps,ge)pe[ue]===void 0&&(pe[ue]=ge[ue]);return{$$typeof:r,type:v,key:me,ref:ye,props:pe,_owner:ee.current}}function U(v,P){return{$$typeof:r,type:v.type,key:P,ref:v.ref,props:v.props,_owner:v._owner}}function ce(v){return typeof v=="object"&&v!==null&&v.$$typeof===r}function te(v){var P={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(se){return P[se]})}var lt=/\/+/g;function Qe(v,P){return typeof v=="object"&&v!==null&&v.key!=null?te(""+v.key):P.toString(36)}function re(v,P,se,ue,pe){var me=typeof v;(me==="undefined"||me==="boolean")&&(v=null);var ye=!1;if(v===null)ye=!0;else switch(me){case"string":case"number":ye=!0;break;case"object":switch(v.$$typeof){case r:case l:ye=!0}}if(ye)return ye=v,pe=pe(ye),v=ue===""?"."+Qe(ye,0):ue,ae(pe)?(se="",v!=null&&(se=v.replace(lt,"$&/")+"/"),re(pe,P,se,"",function(nt){return nt})):pe!=null&&(ce(pe)&&(pe=U(pe,se+(!pe.key||ye&&ye.key===pe.key?"":(""+pe.key).replace(lt,"$&/")+"/")+v)),P.push(pe)),1;if(ye=0,ue=ue===""?".":ue+":",ae(v))for(var ge=0;ge<v.length;ge++){me=v[ge];var ke=ue+Qe(me,ge);ye+=re(me,P,se,ke,pe)}else if(ke=C(v),typeof ke=="function")for(v=ke.call(v),ge=0;!(me=v.next()).done;)me=me.value,ke=ue+Qe(me,ge++),ye+=re(me,P,se,ke,pe);else if(me==="object")throw P=String(v),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.");return ye}function xe(v,P,se){if(v==null)return v;var ue=[],pe=0;return re(v,ue,"","",function(me){return P.call(se,me,pe++)}),ue}function Ye(v){if(v._status===-1){var P=v._result;P=P(),P.then(function(se){(v._status===0||v._status===-1)&&(v._status=1,v._result=se)},function(se){(v._status===0||v._status===-1)&&(v._status=2,v._result=se)}),v._status===-1&&(v._status=0,v._result=P)}if(v._status===1)return v._result.default;throw v._result}var Fe={current:null},D={transition:null},J={ReactCurrentDispatcher:Fe,ReactCurrentBatchConfig:D,ReactCurrentOwner:ee};function H(){throw Error("act(...) is not supported in production builds of React.")}return le.Children={map:xe,forEach:function(v,P,se){xe(v,function(){P.apply(this,arguments)},se)},count:function(v){var P=0;return xe(v,function(){P++}),P},toArray:function(v){return xe(v,function(P){return P})||[]},only:function(v){if(!ce(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},le.Component=R,le.Fragment=s,le.Profiler=d,le.PureComponent=X,le.StrictMode=f,le.Suspense=b,le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,le.act=H,le.cloneElement=function(v,P,se){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ue=N({},v.props),pe=v.key,me=v.ref,ye=v._owner;if(P!=null){if(P.ref!==void 0&&(me=P.ref,ye=ee.current),P.key!==void 0&&(pe=""+P.key),v.type&&v.type.defaultProps)var ge=v.type.defaultProps;for(ke in P)Z.call(P,ke)&&!de.hasOwnProperty(ke)&&(ue[ke]=P[ke]===void 0&&ge!==void 0?ge[ke]:P[ke])}var ke=arguments.length-2;if(ke===1)ue.children=se;else if(1<ke){ge=Array(ke);for(var nt=0;nt<ke;nt++)ge[nt]=arguments[nt+2];ue.children=ge}return{$$typeof:r,type:v.type,key:pe,ref:me,props:ue,_owner:ye}},le.createContext=function(v){return v={$$typeof:y,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:m,_context:v},v.Consumer=v},le.createElement=L,le.createFactory=function(v){var P=L.bind(null,v);return P.type=v,P},le.createRef=function(){return{current:null}},le.forwardRef=function(v){return{$$typeof:S,render:v}},le.isValidElement=ce,le.lazy=function(v){return{$$typeof:F,_payload:{_status:-1,_result:v},_init:Ye}},le.memo=function(v,P){return{$$typeof:k,type:v,compare:P===void 0?null:P}},le.startTransition=function(v){var P=D.transition;D.transition={};try{v()}finally{D.transition=P}},le.unstable_act=H,le.useCallback=function(v,P){return Fe.current.useCallback(v,P)},le.useContext=function(v){return Fe.current.useContext(v)},le.useDebugValue=function(){},le.useDeferredValue=function(v){return Fe.current.useDeferredValue(v)},le.useEffect=function(v,P){return Fe.current.useEffect(v,P)},le.useId=function(){return Fe.current.useId()},le.useImperativeHandle=function(v,P,se){return Fe.current.useImperativeHandle(v,P,se)},le.useInsertionEffect=function(v,P){return Fe.current.useInsertionEffect(v,P)},le.useLayoutEffect=function(v,P){return Fe.current.useLayoutEffect(v,P)},le.useMemo=function(v,P){return Fe.current.useMemo(v,P)},le.useReducer=function(v,P,se){return Fe.current.useReducer(v,P,se)},le.useRef=function(v){return Fe.current.useRef(v)},le.useState=function(v){return Fe.current.useState(v)},le.useSyncExternalStore=function(v,P,se){return Fe.current.useSyncExternalStore(v,P,se)},le.useTransition=function(){return Fe.current.useTransition()},le.version="18.3.1",le}var Cc;function bs(){return Cc||(Cc=1,ts.exports=dp()),ts.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ec;function fp(){if(Ec)return On;Ec=1;var r=bs(),l=Symbol.for("react.element"),s=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function y(S,b,k){var F,M={},C=null,z=null;k!==void 0&&(C=""+k),b.key!==void 0&&(C=""+b.key),b.ref!==void 0&&(z=b.ref);for(F in b)f.call(b,F)&&!m.hasOwnProperty(F)&&(M[F]=b[F]);if(S&&S.defaultProps)for(F in b=S.defaultProps,b)M[F]===void 0&&(M[F]=b[F]);return{$$typeof:l,type:S,key:C,ref:z,props:M,_owner:d.current}}return On.Fragment=s,On.jsx=y,On.jsxs=y,On}var Nc;function pp(){return Nc||(Nc=1,es.exports=fp()),es.exports}var c=pp();const fs="simulador-vinheta-muda",ra=()=>{try{return localStorage.getItem(fs)==="1"}catch{return!1}};let Dn=null;const mp=()=>{if(typeof window>"u")return null;if(!Dn){const r=window.AudioContext||window.webkitAudioContext;if(!r)return null;Dn=new r}return Dn.state==="suspended"&&Dn.resume(),Dn};function so(r,l,s,f,d="sine"){const m=mp();if(!m)return;const y=m.currentTime+l,S=m.createOscillator(),b=m.createGain();S.type=d,S.frequency.setValueAtTime(r,y),b.gain.setValueAtTime(1e-4,y),b.gain.exponentialRampToValueAtTime(f,y+.005),b.gain.exponentialRampToValueAtTime(1e-4,y+s),S.connect(b).connect(m.destination),S.start(y),S.stop(y+s+.02)}function hp(){ra()||(so(1800,0,.025,.05,"square"),so(900,.004,.03,.04,"triangle"))}function os(){ra()||(so(1318.5,0,.9,.12),so(2637,0,.5,.04),so(1975.5,.01,.6,.03))}function gp(){ra()||[523.3,659.3,784,1046.5].forEach(r=>so(r,0,.7,.06,"triangle"))}let Fc=!1;function vp(){if(Fc||typeof window>"u")return;Fc=!0,document.addEventListener("pointerdown",l=>{var f,d;const s=(d=(f=l.target)==null?void 0:f.closest)==null?void 0:d.call(f,'button, a, label, select, input, [role="button"], .browser-button, .toolbar-button');s&&!s.disabled&&hp()},!0);const r=window.alert.bind(window);window.alert=l=>{gp(),window.setTimeout(()=>r(l),30)}}function xp(r){try{r?localStorage.setItem(fs,"1"):localStorage.removeItem(fs)}catch{}window.dispatchEvent(new Event("som-mudou"))}function yp(){if(ra())return;const r=.11,l=[[392,1],[523.3,1],[659.3,1],[784,1],[659.3,1],[523.3,1],[587.3,1],[392,1],[349.2,1],[440,1],[523.3,1],[698.5,1],[659.3,1],[587.3,1],[523.3,1],[784,1],[1046.5,4]];let s=0;for(const[f,d]of l)so(f,s*r,d*r*.9,.04,"square"),s+=d;[130.8,98,87.3,98,130.8].forEach((f,d)=>so(f,d*4*r,4*r*.95,.09,"triangle"))}var $=bs();const bp=Qc($);var Jr={},ns={exports:{}},ot={},rs={exports:{}},as={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zc;function wp(){return zc||(zc=1,(function(r){function l(D,J){var H=D.length;D.push(J);e:for(;0<H;){var v=H-1>>>1,P=D[v];if(0<d(P,J))D[v]=J,D[H]=P,H=v;else break e}}function s(D){return D.length===0?null:D[0]}function f(D){if(D.length===0)return null;var J=D[0],H=D.pop();if(H!==J){D[0]=H;e:for(var v=0,P=D.length,se=P>>>1;v<se;){var ue=2*(v+1)-1,pe=D[ue],me=ue+1,ye=D[me];if(0>d(pe,H))me<P&&0>d(ye,pe)?(D[v]=ye,D[me]=H,v=me):(D[v]=pe,D[ue]=H,v=ue);else if(me<P&&0>d(ye,H))D[v]=ye,D[me]=H,v=me;else break e}}return J}function d(D,J){var H=D.sortIndex-J.sortIndex;return H!==0?H:D.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var m=performance;r.unstable_now=function(){return m.now()}}else{var y=Date,S=y.now();r.unstable_now=function(){return y.now()-S}}var b=[],k=[],F=1,M=null,C=3,z=!1,N=!1,_=!1,R=typeof setTimeout=="function"?setTimeout:null,ne=typeof clearTimeout=="function"?clearTimeout:null,X=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ie(D){for(var J=s(k);J!==null;){if(J.callback===null)f(k);else if(J.startTime<=D)f(k),J.sortIndex=J.expirationTime,l(b,J);else break;J=s(k)}}function ae(D){if(_=!1,ie(D),!N)if(s(b)!==null)N=!0,Ye(Z);else{var J=s(k);J!==null&&Fe(ae,J.startTime-D)}}function Z(D,J){N=!1,_&&(_=!1,ne(L),L=-1),z=!0;var H=C;try{for(ie(J),M=s(b);M!==null&&(!(M.expirationTime>J)||D&&!te());){var v=M.callback;if(typeof v=="function"){M.callback=null,C=M.priorityLevel;var P=v(M.expirationTime<=J);J=r.unstable_now(),typeof P=="function"?M.callback=P:M===s(b)&&f(b),ie(J)}else f(b);M=s(b)}if(M!==null)var se=!0;else{var ue=s(k);ue!==null&&Fe(ae,ue.startTime-J),se=!1}return se}finally{M=null,C=H,z=!1}}var ee=!1,de=null,L=-1,U=5,ce=-1;function te(){return!(r.unstable_now()-ce<U)}function lt(){if(de!==null){var D=r.unstable_now();ce=D;var J=!0;try{J=de(!0,D)}finally{J?Qe():(ee=!1,de=null)}}else ee=!1}var Qe;if(typeof X=="function")Qe=function(){X(lt)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,xe=re.port2;re.port1.onmessage=lt,Qe=function(){xe.postMessage(null)}}else Qe=function(){R(lt,0)};function Ye(D){de=D,ee||(ee=!0,Qe())}function Fe(D,J){L=R(function(){D(r.unstable_now())},J)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_continueExecution=function(){N||z||(N=!0,Ye(Z))},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return C},r.unstable_getFirstCallbackNode=function(){return s(b)},r.unstable_next=function(D){switch(C){case 1:case 2:case 3:var J=3;break;default:J=C}var H=C;C=J;try{return D()}finally{C=H}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(D,J){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var H=C;C=D;try{return J()}finally{C=H}},r.unstable_scheduleCallback=function(D,J,H){var v=r.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?v+H:v):H=v,D){case 1:var P=-1;break;case 2:P=250;break;case 5:P=1073741823;break;case 4:P=1e4;break;default:P=5e3}return P=H+P,D={id:F++,callback:J,priorityLevel:D,startTime:H,expirationTime:P,sortIndex:-1},H>v?(D.sortIndex=H,l(k,D),s(b)===null&&D===s(k)&&(_?(ne(L),L=-1):_=!0,Fe(ae,H-v))):(D.sortIndex=P,l(b,D),N||z||(N=!0,Ye(Z))),D},r.unstable_shouldYield=te,r.unstable_wrapCallback=function(D){var J=C;return function(){var H=C;C=J;try{return D.apply(this,arguments)}finally{C=H}}}})(as)),as}var Ac;function Sp(){return Ac||(Ac=1,rs.exports=wp()),rs.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mc;function kp(){if(Mc)return ot;Mc=1;var r=bs(),l=Sp();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,o=1;o<arguments.length;o++)t+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function m(e,t){y(e,t),y(e+"Capture",t)}function y(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var S=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,F={},M={};function C(e){return b.call(M,e)?!0:b.call(F,e)?!1:k.test(e)?M[e]=!0:(F[e]=!0,!1)}function z(e,t,o,n){if(o!==null&&o.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:o!==null?!o.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function N(e,t,o,n){if(t===null||typeof t>"u"||z(e,t,o,n))return!0;if(n)return!1;if(o!==null)switch(o.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function _(e,t,o,n,a,i,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=o,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=u}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new _(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new _(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new _(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new _(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new _(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new _(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new _(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new _(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new _(e,5,!1,e.toLowerCase(),null,!1,!1)});var ne=/[\-:]([a-z])/g;function X(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ne,X);R[t]=new _(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ne,X);R[t]=new _(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ne,X);R[t]=new _(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new _(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new _("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new _(e,1,!1,e.toLowerCase(),null,!0,!0)});function ie(e,t,o,n){var a=R.hasOwnProperty(t)?R[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(N(t,o,a,n)&&(o=null),n||a===null?C(t)&&(o===null?e.removeAttribute(t):e.setAttribute(t,""+o)):a.mustUseProperty?e[a.propertyName]=o===null?a.type===3?!1:"":o:(t=a.attributeName,n=a.attributeNamespace,o===null?e.removeAttribute(t):(a=a.type,o=a===3||a===4&&o===!0?"":""+o,n?e.setAttributeNS(n,t,o):e.setAttribute(t,o))))}var ae=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Z=Symbol.for("react.element"),ee=Symbol.for("react.portal"),de=Symbol.for("react.fragment"),L=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),ce=Symbol.for("react.provider"),te=Symbol.for("react.context"),lt=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Fe=Symbol.for("react.offscreen"),D=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,v;function P(e){if(v===void 0)try{throw Error()}catch(o){var t=o.stack.trim().match(/\n( *(at )?)/);v=t&&t[1]||""}return`
`+v+e}var se=!1;function ue(e,t){if(!e||se)return"";se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(j){var n=j}Reflect.construct(e,[],t)}else{try{t.call()}catch(j){n=j}e.call(t.prototype)}else{try{throw Error()}catch(j){n=j}e()}}catch(j){if(j&&n&&typeof j.stack=="string"){for(var a=j.stack.split(`
`),i=n.stack.split(`
`),u=a.length-1,p=i.length-1;1<=u&&0<=p&&a[u]!==i[p];)p--;for(;1<=u&&0<=p;u--,p--)if(a[u]!==i[p]){if(u!==1||p!==1)do if(u--,p--,0>p||a[u]!==i[p]){var h=`
`+a[u].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=u&&0<=p);break}}}finally{se=!1,Error.prepareStackTrace=o}return(e=e?e.displayName||e.name:"")?P(e):""}function pe(e){switch(e.tag){case 5:return P(e.type);case 16:return P("Lazy");case 13:return P("Suspense");case 19:return P("SuspenseList");case 0:case 2:case 15:return e=ue(e.type,!1),e;case 11:return e=ue(e.type.render,!1),e;case 1:return e=ue(e.type,!0),e;default:return""}}function me(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case de:return"Fragment";case ee:return"Portal";case U:return"Profiler";case L:return"StrictMode";case Qe:return"Suspense";case re:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case te:return(e.displayName||"Context")+".Consumer";case ce:return(e._context.displayName||"Context")+".Provider";case lt:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:me(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}function ye(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(t);case 8:return t===L?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ge(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function nt(e){var t=ke(e)?"checked":"value",o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var a=o.get,i=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Hn(e){e._valueTracker||(e._valueTracker=nt(e))}function As(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var o=t.getValue(),n="";return e&&(n=ke(e)?e.checked?"true":"false":e.value),e=n,e!==o?(t.setValue(e),!0):!1}function Vn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function sa(e,t){var o=t.checked;return H({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??e._wrapperState.initialChecked})}function Ms(e,t){var o=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;o=ge(t.value!=null?t.value:o),e._wrapperState={initialChecked:n,initialValue:o,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ps(e,t){t=t.checked,t!=null&&ie(e,"checked",t,!1)}function la(e,t){Ps(e,t);var o=ge(t.value),n=t.type;if(o!=null)n==="number"?(o===0&&e.value===""||e.value!=o)&&(e.value=""+o):e.value!==""+o&&(e.value=""+o);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ua(e,t.type,o):t.hasOwnProperty("defaultValue")&&ua(e,t.type,ge(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function qs(e,t,o){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,o||t===e.value||(e.value=t),e.defaultValue=t}o=e.name,o!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,o!==""&&(e.name=o)}function ua(e,t,o){(t!=="number"||Vn(e.ownerDocument)!==e)&&(o==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+o&&(e.defaultValue=""+o))}var Xo=Array.isArray;function jo(e,t,o,n){if(e=e.options,t){t={};for(var a=0;a<o.length;a++)t["$"+o[a]]=!0;for(o=0;o<e.length;o++)a=t.hasOwnProperty("$"+e[o].value),e[o].selected!==a&&(e[o].selected=a),a&&n&&(e[o].defaultSelected=!0)}else{for(o=""+ge(o),t=null,a=0;a<e.length;a++){if(e[a].value===o){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function ca(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return H({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ts(e,t){var o=t.value;if(o==null){if(o=t.children,t=t.defaultValue,o!=null){if(t!=null)throw Error(s(92));if(Xo(o)){if(1<o.length)throw Error(s(93));o=o[0]}t=o}t==null&&(t=""),o=t}e._wrapperState={initialValue:ge(o)}}function _s(e,t){var o=ge(t.value),n=ge(t.defaultValue);o!=null&&(o=""+o,o!==e.value&&(e.value=o),t.defaultValue==null&&e.defaultValue!==o&&(e.defaultValue=o)),n!=null&&(e.defaultValue=""+n)}function Rs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Os(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function da(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Os(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var $n,Ds=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,o,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,o,n,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for($n=$n||document.createElement("div"),$n.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=$n.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Jo(e,t){if(t){var o=e.firstChild;if(o&&o===e.lastChild&&o.nodeType===3){o.nodeValue=t;return}}e.textContent=t}var Zo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},md=["Webkit","ms","Moz","O"];Object.keys(Zo).forEach(function(e){md.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Zo[t]=Zo[e]})});function Is(e,t,o){return t==null||typeof t=="boolean"||t===""?"":o||typeof t!="number"||t===0||Zo.hasOwnProperty(e)&&Zo[e]?(""+t).trim():t+"px"}function Ls(e,t){e=e.style;for(var o in t)if(t.hasOwnProperty(o)){var n=o.indexOf("--")===0,a=Is(o,t[o],n);o==="float"&&(o="cssFloat"),n?e.setProperty(o,a):e[o]=a}}var hd=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fa(e,t){if(t){if(hd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function pa(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ma=null;function ha(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ga=null,Co=null,Eo=null;function Bs(e){if(e=Sn(e)){if(typeof ga!="function")throw Error(s(280));var t=e.stateNode;t&&(t=pr(t),ga(e.stateNode,e.type,t))}}function Hs(e){Co?Eo?Eo.push(e):Eo=[e]:Co=e}function Vs(){if(Co){var e=Co,t=Eo;if(Eo=Co=null,Bs(e),t)for(e=0;e<t.length;e++)Bs(t[e])}}function $s(e,t){return e(t)}function Us(){}var va=!1;function Qs(e,t,o){if(va)return e(t,o);va=!0;try{return $s(e,t,o)}finally{va=!1,(Co!==null||Eo!==null)&&(Us(),Vs())}}function en(e,t){var o=e.stateNode;if(o===null)return null;var n=pr(o);if(n===null)return null;o=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(o&&typeof o!="function")throw Error(s(231,t,typeof o));return o}var xa=!1;if(S)try{var tn={};Object.defineProperty(tn,"passive",{get:function(){xa=!0}}),window.addEventListener("test",tn,tn),window.removeEventListener("test",tn,tn)}catch{xa=!1}function gd(e,t,o,n,a,i,u,p,h){var j=Array.prototype.slice.call(arguments,3);try{t.apply(o,j)}catch(q){this.onError(q)}}var on=!1,Un=null,Qn=!1,ya=null,vd={onError:function(e){on=!0,Un=e}};function xd(e,t,o,n,a,i,u,p,h){on=!1,Un=null,gd.apply(vd,arguments)}function yd(e,t,o,n,a,i,u,p,h){if(xd.apply(this,arguments),on){if(on){var j=Un;on=!1,Un=null}else throw Error(s(198));Qn||(Qn=!0,ya=j)}}function lo(e){var t=e,o=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(o=t.return),e=t.return;while(e)}return t.tag===3?o:null}function Ws(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Gs(e){if(lo(e)!==e)throw Error(s(188))}function bd(e){var t=e.alternate;if(!t){if(t=lo(e),t===null)throw Error(s(188));return t!==e?null:e}for(var o=e,n=t;;){var a=o.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){o=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===o)return Gs(a),e;if(i===n)return Gs(a),t;i=i.sibling}throw Error(s(188))}if(o.return!==n.return)o=a,n=i;else{for(var u=!1,p=a.child;p;){if(p===o){u=!0,o=a,n=i;break}if(p===n){u=!0,n=a,o=i;break}p=p.sibling}if(!u){for(p=i.child;p;){if(p===o){u=!0,o=i,n=a;break}if(p===n){u=!0,n=i,o=a;break}p=p.sibling}if(!u)throw Error(s(189))}}if(o.alternate!==n)throw Error(s(190))}if(o.tag!==3)throw Error(s(188));return o.stateNode.current===o?e:t}function Ks(e){return e=bd(e),e!==null?Ys(e):null}function Ys(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ys(e);if(t!==null)return t;e=e.sibling}return null}var Xs=l.unstable_scheduleCallback,Js=l.unstable_cancelCallback,wd=l.unstable_shouldYield,Sd=l.unstable_requestPaint,Ae=l.unstable_now,kd=l.unstable_getCurrentPriorityLevel,ba=l.unstable_ImmediatePriority,Zs=l.unstable_UserBlockingPriority,Wn=l.unstable_NormalPriority,jd=l.unstable_LowPriority,el=l.unstable_IdlePriority,Gn=null,jt=null;function Cd(e){if(jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Gn,e,void 0,(e.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:Fd,Ed=Math.log,Nd=Math.LN2;function Fd(e){return e>>>=0,e===0?32:31-(Ed(e)/Nd|0)|0}var Kn=64,Yn=4194304;function nn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Xn(e,t){var o=e.pendingLanes;if(o===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,u=o&268435455;if(u!==0){var p=u&~a;p!==0?n=nn(p):(i&=u,i!==0&&(n=nn(i)))}else u=o&~a,u!==0?n=nn(u):i!==0&&(n=nn(i));if(n===0)return 0;if(t!==0&&t!==n&&(t&a)===0&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if((n&4)!==0&&(n|=o&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)o=31-gt(t),a=1<<o,n|=e[o],t&=~a;return n}function zd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ad(e,t){for(var o=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var u=31-gt(i),p=1<<u,h=a[u];h===-1?((p&o)===0||(p&n)!==0)&&(a[u]=zd(p,t)):h<=t&&(e.expiredLanes|=p),i&=~p}}function wa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function tl(){var e=Kn;return Kn<<=1,(Kn&4194240)===0&&(Kn=64),e}function Sa(e){for(var t=[],o=0;31>o;o++)t.push(e);return t}function rn(e,t,o){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-gt(t),e[t]=o}function Md(e,t){var o=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<o;){var a=31-gt(o),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,o&=~i}}function ka(e,t){var o=e.entangledLanes|=t;for(e=e.entanglements;o;){var n=31-gt(o),a=1<<n;a&t|e[n]&t&&(e[n]|=t),o&=~a}}var ve=0;function ol(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var nl,ja,rl,al,il,Ca=!1,Jn=[],Lt=null,Bt=null,Ht=null,an=new Map,sn=new Map,Vt=[],Pd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sl(e,t){switch(e){case"focusin":case"focusout":Lt=null;break;case"dragenter":case"dragleave":Bt=null;break;case"mouseover":case"mouseout":Ht=null;break;case"pointerover":case"pointerout":an.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":sn.delete(t.pointerId)}}function ln(e,t,o,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:o,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Sn(t),t!==null&&ja(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function qd(e,t,o,n,a){switch(t){case"focusin":return Lt=ln(Lt,e,t,o,n,a),!0;case"dragenter":return Bt=ln(Bt,e,t,o,n,a),!0;case"mouseover":return Ht=ln(Ht,e,t,o,n,a),!0;case"pointerover":var i=a.pointerId;return an.set(i,ln(an.get(i)||null,e,t,o,n,a)),!0;case"gotpointercapture":return i=a.pointerId,sn.set(i,ln(sn.get(i)||null,e,t,o,n,a)),!0}return!1}function ll(e){var t=uo(e.target);if(t!==null){var o=lo(t);if(o!==null){if(t=o.tag,t===13){if(t=Ws(o),t!==null){e.blockedOn=t,il(e.priority,function(){rl(o)});return}}else if(t===3&&o.stateNode.current.memoizedState.isDehydrated){e.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var o=Na(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(o===null){o=e.nativeEvent;var n=new o.constructor(o.type,o);ma=n,o.target.dispatchEvent(n),ma=null}else return t=Sn(o),t!==null&&ja(t),e.blockedOn=o,!1;t.shift()}return!0}function ul(e,t,o){Zn(e)&&o.delete(t)}function Td(){Ca=!1,Lt!==null&&Zn(Lt)&&(Lt=null),Bt!==null&&Zn(Bt)&&(Bt=null),Ht!==null&&Zn(Ht)&&(Ht=null),an.forEach(ul),sn.forEach(ul)}function un(e,t){e.blockedOn===t&&(e.blockedOn=null,Ca||(Ca=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Td)))}function cn(e){function t(a){return un(a,e)}if(0<Jn.length){un(Jn[0],e);for(var o=1;o<Jn.length;o++){var n=Jn[o];n.blockedOn===e&&(n.blockedOn=null)}}for(Lt!==null&&un(Lt,e),Bt!==null&&un(Bt,e),Ht!==null&&un(Ht,e),an.forEach(t),sn.forEach(t),o=0;o<Vt.length;o++)n=Vt[o],n.blockedOn===e&&(n.blockedOn=null);for(;0<Vt.length&&(o=Vt[0],o.blockedOn===null);)ll(o),o.blockedOn===null&&Vt.shift()}var No=ae.ReactCurrentBatchConfig,er=!0;function _d(e,t,o,n){var a=ve,i=No.transition;No.transition=null;try{ve=1,Ea(e,t,o,n)}finally{ve=a,No.transition=i}}function Rd(e,t,o,n){var a=ve,i=No.transition;No.transition=null;try{ve=4,Ea(e,t,o,n)}finally{ve=a,No.transition=i}}function Ea(e,t,o,n){if(er){var a=Na(e,t,o,n);if(a===null)$a(e,t,n,tr,o),sl(e,n);else if(qd(a,e,t,o,n))n.stopPropagation();else if(sl(e,n),t&4&&-1<Pd.indexOf(e)){for(;a!==null;){var i=Sn(a);if(i!==null&&nl(i),i=Na(e,t,o,n),i===null&&$a(e,t,n,tr,o),i===a)break;a=i}a!==null&&n.stopPropagation()}else $a(e,t,n,null,o)}}var tr=null;function Na(e,t,o,n){if(tr=null,e=ha(n),e=uo(e),e!==null)if(t=lo(e),t===null)e=null;else if(o=t.tag,o===13){if(e=Ws(t),e!==null)return e;e=null}else if(o===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return tr=e,null}function cl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kd()){case ba:return 1;case Zs:return 4;case Wn:case jd:return 16;case el:return 536870912;default:return 16}default:return 16}}var $t=null,Fa=null,or=null;function dl(){if(or)return or;var e,t=Fa,o=t.length,n,a="value"in $t?$t.value:$t.textContent,i=a.length;for(e=0;e<o&&t[e]===a[e];e++);var u=o-e;for(n=1;n<=u&&t[o-n]===a[i-n];n++);return or=a.slice(e,1<n?1-n:void 0)}function nr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function rr(){return!0}function fl(){return!1}function rt(e){function t(o,n,a,i,u){this._reactName=o,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(o=e[p],this[p]=o?o(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?rr:fl,this.isPropagationStopped=fl,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=rr)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=rr)},persist:function(){},isPersistent:rr}),t}var Fo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},za=rt(Fo),dn=H({},Fo,{view:0,detail:0}),Od=rt(dn),Aa,Ma,fn,ar=H({},dn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==fn&&(fn&&e.type==="mousemove"?(Aa=e.screenX-fn.screenX,Ma=e.screenY-fn.screenY):Ma=Aa=0,fn=e),Aa)},movementY:function(e){return"movementY"in e?e.movementY:Ma}}),pl=rt(ar),Dd=H({},ar,{dataTransfer:0}),Id=rt(Dd),Ld=H({},dn,{relatedTarget:0}),Pa=rt(Ld),Bd=H({},Fo,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rt(Bd),Vd=H({},Fo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$d=rt(Vd),Ud=H({},Fo,{data:0}),ml=rt(Ud),Qd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gd[e])?!!t[e]:!1}function qa(){return Kd}var Yd=H({},dn,{key:function(e){if(e.key){var t=Qd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=nr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qa,charCode:function(e){return e.type==="keypress"?nr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?nr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xd=rt(Yd),Jd=H({},ar,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hl=rt(Jd),Zd=H({},dn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qa}),ef=rt(Zd),tf=H({},Fo,{propertyName:0,elapsedTime:0,pseudoElement:0}),of=rt(tf),nf=H({},ar,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rf=rt(nf),af=[9,13,27,32],Ta=S&&"CompositionEvent"in window,pn=null;S&&"documentMode"in document&&(pn=document.documentMode);var sf=S&&"TextEvent"in window&&!pn,gl=S&&(!Ta||pn&&8<pn&&11>=pn),vl=" ",xl=!1;function yl(e,t){switch(e){case"keyup":return af.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zo=!1;function lf(e,t){switch(e){case"compositionend":return bl(t);case"keypress":return t.which!==32?null:(xl=!0,vl);case"textInput":return e=t.data,e===vl&&xl?null:e;default:return null}}function uf(e,t){if(zo)return e==="compositionend"||!Ta&&yl(e,t)?(e=dl(),or=Fa=$t=null,zo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gl&&t.locale!=="ko"?null:t.data;default:return null}}var cf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cf[e.type]:t==="textarea"}function Sl(e,t,o,n){Hs(n),t=cr(t,"onChange"),0<t.length&&(o=new za("onChange","change",null,o,n),e.push({event:o,listeners:t}))}var mn=null,hn=null;function df(e){Ll(e,0)}function ir(e){var t=To(e);if(As(t))return e}function ff(e,t){if(e==="change")return t}var kl=!1;if(S){var _a;if(S){var Ra="oninput"in document;if(!Ra){var jl=document.createElement("div");jl.setAttribute("oninput","return;"),Ra=typeof jl.oninput=="function"}_a=Ra}else _a=!1;kl=_a&&(!document.documentMode||9<document.documentMode)}function Cl(){mn&&(mn.detachEvent("onpropertychange",El),hn=mn=null)}function El(e){if(e.propertyName==="value"&&ir(hn)){var t=[];Sl(t,hn,e,ha(e)),Qs(df,t)}}function pf(e,t,o){e==="focusin"?(Cl(),mn=t,hn=o,mn.attachEvent("onpropertychange",El)):e==="focusout"&&Cl()}function mf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ir(hn)}function hf(e,t){if(e==="click")return ir(t)}function gf(e,t){if(e==="input"||e==="change")return ir(t)}function vf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:vf;function gn(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var o=Object.keys(e),n=Object.keys(t);if(o.length!==n.length)return!1;for(n=0;n<o.length;n++){var a=o[n];if(!b.call(t,a)||!vt(e[a],t[a]))return!1}return!0}function Nl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fl(e,t){var o=Nl(e);e=0;for(var n;o;){if(o.nodeType===3){if(n=e+o.textContent.length,e<=t&&n>=t)return{node:o,offset:t-e};e=n}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Nl(o)}}function zl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Al(){for(var e=window,t=Vn();t instanceof e.HTMLIFrameElement;){try{var o=typeof t.contentWindow.location.href=="string"}catch{o=!1}if(o)e=t.contentWindow;else break;t=Vn(e.document)}return t}function Oa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function xf(e){var t=Al(),o=e.focusedElem,n=e.selectionRange;if(t!==o&&o&&o.ownerDocument&&zl(o.ownerDocument.documentElement,o)){if(n!==null&&Oa(o)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in o)o.selectionStart=t,o.selectionEnd=Math.min(e,o.value.length);else if(e=(t=o.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=o.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=Fl(o,i);var u=Fl(o,n);a&&u&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=o;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<t.length;o++)e=t[o],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var yf=S&&"documentMode"in document&&11>=document.documentMode,Ao=null,Da=null,vn=null,Ia=!1;function Ml(e,t,o){var n=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ia||Ao==null||Ao!==Vn(n)||(n=Ao,"selectionStart"in n&&Oa(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),vn&&gn(vn,n)||(vn=n,n=cr(Da,"onSelect"),0<n.length&&(t=new za("onSelect","select",null,t,o),e.push({event:t,listeners:n}),t.target=Ao)))}function sr(e,t){var o={};return o[e.toLowerCase()]=t.toLowerCase(),o["Webkit"+e]="webkit"+t,o["Moz"+e]="moz"+t,o}var Mo={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionend:sr("Transition","TransitionEnd")},La={},Pl={};S&&(Pl=document.createElement("div").style,"AnimationEvent"in window||(delete Mo.animationend.animation,delete Mo.animationiteration.animation,delete Mo.animationstart.animation),"TransitionEvent"in window||delete Mo.transitionend.transition);function lr(e){if(La[e])return La[e];if(!Mo[e])return e;var t=Mo[e],o;for(o in t)if(t.hasOwnProperty(o)&&o in Pl)return La[e]=t[o];return e}var ql=lr("animationend"),Tl=lr("animationiteration"),_l=lr("animationstart"),Rl=lr("transitionend"),Ol=new Map,Dl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ut(e,t){Ol.set(e,t),m(t,[e])}for(var Ba=0;Ba<Dl.length;Ba++){var Ha=Dl[Ba],bf=Ha.toLowerCase(),wf=Ha[0].toUpperCase()+Ha.slice(1);Ut(bf,"on"+wf)}Ut(ql,"onAnimationEnd"),Ut(Tl,"onAnimationIteration"),Ut(_l,"onAnimationStart"),Ut("dblclick","onDoubleClick"),Ut("focusin","onFocus"),Ut("focusout","onBlur"),Ut(Rl,"onTransitionEnd"),y("onMouseEnter",["mouseout","mouseover"]),y("onMouseLeave",["mouseout","mouseover"]),y("onPointerEnter",["pointerout","pointerover"]),y("onPointerLeave",["pointerout","pointerover"]),m("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),m("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),m("onBeforeInput",["compositionend","keypress","textInput","paste"]),m("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sf=new Set("cancel close invalid load scroll toggle".split(" ").concat(xn));function Il(e,t,o){var n=e.type||"unknown-event";e.currentTarget=o,yd(n,t,void 0,e),e.currentTarget=null}function Ll(e,t){t=(t&4)!==0;for(var o=0;o<e.length;o++){var n=e[o],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var p=n[u],h=p.instance,j=p.currentTarget;if(p=p.listener,h!==i&&a.isPropagationStopped())break e;Il(a,p,j),i=h}else for(u=0;u<n.length;u++){if(p=n[u],h=p.instance,j=p.currentTarget,p=p.listener,h!==i&&a.isPropagationStopped())break e;Il(a,p,j),i=h}}}if(Qn)throw e=ya,Qn=!1,ya=null,e}function we(e,t){var o=t[Ya];o===void 0&&(o=t[Ya]=new Set);var n=e+"__bubble";o.has(n)||(Bl(t,e,2,!1),o.add(n))}function Va(e,t,o){var n=0;t&&(n|=4),Bl(o,e,n,t)}var ur="_reactListening"+Math.random().toString(36).slice(2);function yn(e){if(!e[ur]){e[ur]=!0,f.forEach(function(o){o!=="selectionchange"&&(Sf.has(o)||Va(o,!1,e),Va(o,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ur]||(t[ur]=!0,Va("selectionchange",!1,t))}}function Bl(e,t,o,n){switch(cl(t)){case 1:var a=_d;break;case 4:a=Rd;break;default:a=Ea}o=a.bind(null,t,o,e),a=void 0,!xa||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,o,{capture:!0,passive:a}):e.addEventListener(t,o,!0):a!==void 0?e.addEventListener(t,o,{passive:a}):e.addEventListener(t,o,!1)}function $a(e,t,o,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var p=n.stateNode.containerInfo;if(p===a||p.nodeType===8&&p.parentNode===a)break;if(u===4)for(u=n.return;u!==null;){var h=u.tag;if((h===3||h===4)&&(h=u.stateNode.containerInfo,h===a||h.nodeType===8&&h.parentNode===a))return;u=u.return}for(;p!==null;){if(u=uo(p),u===null)return;if(h=u.tag,h===5||h===6){n=i=u;continue e}p=p.parentNode}}n=n.return}Qs(function(){var j=i,q=ha(o),T=[];e:{var A=Ol.get(e);if(A!==void 0){var I=za,V=e;switch(e){case"keypress":if(nr(o)===0)break e;case"keydown":case"keyup":I=Xd;break;case"focusin":V="focus",I=Pa;break;case"focusout":V="blur",I=Pa;break;case"beforeblur":case"afterblur":I=Pa;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":I=pl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":I=Id;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":I=ef;break;case ql:case Tl:case _l:I=Hd;break;case Rl:I=of;break;case"scroll":I=Od;break;case"wheel":I=rf;break;case"copy":case"cut":case"paste":I=$d;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":I=hl}var Q=(t&4)!==0,Me=!Q&&e==="scroll",x=Q?A!==null?A+"Capture":null:A;Q=[];for(var g=j,w;g!==null;){w=g;var O=w.stateNode;if(w.tag===5&&O!==null&&(w=O,x!==null&&(O=en(g,x),O!=null&&Q.push(bn(g,O,w)))),Me)break;g=g.return}0<Q.length&&(A=new I(A,V,null,o,q),T.push({event:A,listeners:Q}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",I=e==="mouseout"||e==="pointerout",A&&o!==ma&&(V=o.relatedTarget||o.fromElement)&&(uo(V)||V[Mt]))break e;if((I||A)&&(A=q.window===q?q:(A=q.ownerDocument)?A.defaultView||A.parentWindow:window,I?(V=o.relatedTarget||o.toElement,I=j,V=V?uo(V):null,V!==null&&(Me=lo(V),V!==Me||V.tag!==5&&V.tag!==6)&&(V=null)):(I=null,V=j),I!==V)){if(Q=pl,O="onMouseLeave",x="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(Q=hl,O="onPointerLeave",x="onPointerEnter",g="pointer"),Me=I==null?A:To(I),w=V==null?A:To(V),A=new Q(O,g+"leave",I,o,q),A.target=Me,A.relatedTarget=w,O=null,uo(q)===j&&(Q=new Q(x,g+"enter",V,o,q),Q.target=w,Q.relatedTarget=Me,O=Q),Me=O,I&&V)t:{for(Q=I,x=V,g=0,w=Q;w;w=Po(w))g++;for(w=0,O=x;O;O=Po(O))w++;for(;0<g-w;)Q=Po(Q),g--;for(;0<w-g;)x=Po(x),w--;for(;g--;){if(Q===x||x!==null&&Q===x.alternate)break t;Q=Po(Q),x=Po(x)}Q=null}else Q=null;I!==null&&Hl(T,A,I,Q,!1),V!==null&&Me!==null&&Hl(T,Me,V,Q,!0)}}e:{if(A=j?To(j):window,I=A.nodeName&&A.nodeName.toLowerCase(),I==="select"||I==="input"&&A.type==="file")var W=ff;else if(wl(A))if(kl)W=gf;else{W=mf;var K=pf}else(I=A.nodeName)&&I.toLowerCase()==="input"&&(A.type==="checkbox"||A.type==="radio")&&(W=hf);if(W&&(W=W(e,j))){Sl(T,W,o,q);break e}K&&K(e,A,j),e==="focusout"&&(K=A._wrapperState)&&K.controlled&&A.type==="number"&&ua(A,"number",A.value)}switch(K=j?To(j):window,e){case"focusin":(wl(K)||K.contentEditable==="true")&&(Ao=K,Da=j,vn=null);break;case"focusout":vn=Da=Ao=null;break;case"mousedown":Ia=!0;break;case"contextmenu":case"mouseup":case"dragend":Ia=!1,Ml(T,o,q);break;case"selectionchange":if(yf)break;case"keydown":case"keyup":Ml(T,o,q)}var Y;if(Ta)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else zo?yl(e,o)&&(oe="onCompositionEnd"):e==="keydown"&&o.keyCode===229&&(oe="onCompositionStart");oe&&(gl&&o.locale!=="ko"&&(zo||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&zo&&(Y=dl()):($t=q,Fa="value"in $t?$t.value:$t.textContent,zo=!0)),K=cr(j,oe),0<K.length&&(oe=new ml(oe,e,null,o,q),T.push({event:oe,listeners:K}),Y?oe.data=Y:(Y=bl(o),Y!==null&&(oe.data=Y)))),(Y=sf?lf(e,o):uf(e,o))&&(j=cr(j,"onBeforeInput"),0<j.length&&(q=new ml("onBeforeInput","beforeinput",null,o,q),T.push({event:q,listeners:j}),q.data=Y))}Ll(T,t)})}function bn(e,t,o){return{instance:e,listener:t,currentTarget:o}}function cr(e,t){for(var o=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=en(e,o),i!=null&&n.unshift(bn(e,i,a)),i=en(e,t),i!=null&&n.push(bn(e,i,a))),e=e.return}return n}function Po(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Hl(e,t,o,n,a){for(var i=t._reactName,u=[];o!==null&&o!==n;){var p=o,h=p.alternate,j=p.stateNode;if(h!==null&&h===n)break;p.tag===5&&j!==null&&(p=j,a?(h=en(o,i),h!=null&&u.unshift(bn(o,h,p))):a||(h=en(o,i),h!=null&&u.push(bn(o,h,p)))),o=o.return}u.length!==0&&e.push({event:t,listeners:u})}var kf=/\r\n?/g,jf=/\u0000|\uFFFD/g;function Vl(e){return(typeof e=="string"?e:""+e).replace(kf,`
`).replace(jf,"")}function dr(e,t,o){if(t=Vl(t),Vl(e)!==t&&o)throw Error(s(425))}function fr(){}var Ua=null,Qa=null;function Wa(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ga=typeof setTimeout=="function"?setTimeout:void 0,Cf=typeof clearTimeout=="function"?clearTimeout:void 0,$l=typeof Promise=="function"?Promise:void 0,Ef=typeof queueMicrotask=="function"?queueMicrotask:typeof $l<"u"?function(e){return $l.resolve(null).then(e).catch(Nf)}:Ga;function Nf(e){setTimeout(function(){throw e})}function Ka(e,t){var o=t,n=0;do{var a=o.nextSibling;if(e.removeChild(o),a&&a.nodeType===8)if(o=a.data,o==="/$"){if(n===0){e.removeChild(a),cn(t);return}n--}else o!=="$"&&o!=="$?"&&o!=="$!"||n++;o=a}while(o);cn(t)}function Qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ul(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="$"||o==="$!"||o==="$?"){if(t===0)return e;t--}else o==="/$"&&t++}e=e.previousSibling}return null}var qo=Math.random().toString(36).slice(2),Ct="__reactFiber$"+qo,wn="__reactProps$"+qo,Mt="__reactContainer$"+qo,Ya="__reactEvents$"+qo,Ff="__reactListeners$"+qo,zf="__reactHandles$"+qo;function uo(e){var t=e[Ct];if(t)return t;for(var o=e.parentNode;o;){if(t=o[Mt]||o[Ct]){if(o=t.alternate,t.child!==null||o!==null&&o.child!==null)for(e=Ul(e);e!==null;){if(o=e[Ct])return o;e=Ul(e)}return t}e=o,o=e.parentNode}return null}function Sn(e){return e=e[Ct]||e[Mt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function To(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function pr(e){return e[wn]||null}var Xa=[],_o=-1;function Wt(e){return{current:e}}function Se(e){0>_o||(e.current=Xa[_o],Xa[_o]=null,_o--)}function be(e,t){_o++,Xa[_o]=e.current,e.current=t}var Gt={},He=Wt(Gt),Xe=Wt(!1),co=Gt;function Ro(e,t){var o=e.type.contextTypes;if(!o)return Gt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in o)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Je(e){return e=e.childContextTypes,e!=null}function mr(){Se(Xe),Se(He)}function Ql(e,t,o){if(He.current!==Gt)throw Error(s(168));be(He,t),be(Xe,o)}function Wl(e,t,o){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return o;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(s(108,ye(e)||"Unknown",a));return H({},o,n)}function hr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Gt,co=He.current,be(He,e),be(Xe,Xe.current),!0}function Gl(e,t,o){var n=e.stateNode;if(!n)throw Error(s(169));o?(e=Wl(e,t,co),n.__reactInternalMemoizedMergedChildContext=e,Se(Xe),Se(He),be(He,e)):Se(Xe),be(Xe,o)}var Pt=null,gr=!1,Ja=!1;function Kl(e){Pt===null?Pt=[e]:Pt.push(e)}function Af(e){gr=!0,Kl(e)}function Kt(){if(!Ja&&Pt!==null){Ja=!0;var e=0,t=ve;try{var o=Pt;for(ve=1;e<o.length;e++){var n=o[e];do n=n(!0);while(n!==null)}Pt=null,gr=!1}catch(a){throw Pt!==null&&(Pt=Pt.slice(e+1)),Xs(ba,Kt),a}finally{ve=t,Ja=!1}}return null}var Oo=[],Do=0,vr=null,xr=0,ut=[],ct=0,fo=null,qt=1,Tt="";function po(e,t){Oo[Do++]=xr,Oo[Do++]=vr,vr=e,xr=t}function Yl(e,t,o){ut[ct++]=qt,ut[ct++]=Tt,ut[ct++]=fo,fo=e;var n=qt;e=Tt;var a=32-gt(n)-1;n&=~(1<<a),o+=1;var i=32-gt(t)+a;if(30<i){var u=a-a%5;i=(n&(1<<u)-1).toString(32),n>>=u,a-=u,qt=1<<32-gt(t)+a|o<<a|n,Tt=i+e}else qt=1<<i|o<<a|n,Tt=e}function Za(e){e.return!==null&&(po(e,1),Yl(e,1,0))}function ei(e){for(;e===vr;)vr=Oo[--Do],Oo[Do]=null,xr=Oo[--Do],Oo[Do]=null;for(;e===fo;)fo=ut[--ct],ut[ct]=null,Tt=ut[--ct],ut[ct]=null,qt=ut[--ct],ut[ct]=null}var at=null,it=null,je=!1,xt=null;function Xl(e,t){var o=mt(5,null,null,0);o.elementType="DELETED",o.stateNode=t,o.return=e,t=e.deletions,t===null?(e.deletions=[o],e.flags|=16):t.push(o)}function Jl(e,t){switch(e.tag){case 5:var o=e.type;return t=t.nodeType!==1||o.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,at=e,it=Qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,at=e,it=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(o=fo!==null?{id:qt,overflow:Tt}:null,e.memoizedState={dehydrated:t,treeContext:o,retryLane:1073741824},o=mt(18,null,null,0),o.stateNode=t,o.return=e,e.child=o,at=e,it=null,!0):!1;default:return!1}}function ti(e){return(e.mode&1)!==0&&(e.flags&128)===0}function oi(e){if(je){var t=it;if(t){var o=t;if(!Jl(e,t)){if(ti(e))throw Error(s(418));t=Qt(o.nextSibling);var n=at;t&&Jl(e,t)?Xl(n,o):(e.flags=e.flags&-4097|2,je=!1,at=e)}}else{if(ti(e))throw Error(s(418));e.flags=e.flags&-4097|2,je=!1,at=e}}}function Zl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;at=e}function yr(e){if(e!==at)return!1;if(!je)return Zl(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Wa(e.type,e.memoizedProps)),t&&(t=it)){if(ti(e))throw eu(),Error(s(418));for(;t;)Xl(e,t),t=Qt(t.nextSibling)}if(Zl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="/$"){if(t===0){it=Qt(e.nextSibling);break e}t--}else o!=="$"&&o!=="$!"&&o!=="$?"||t++}e=e.nextSibling}it=null}}else it=at?Qt(e.stateNode.nextSibling):null;return!0}function eu(){for(var e=it;e;)e=Qt(e.nextSibling)}function Io(){it=at=null,je=!1}function ni(e){xt===null?xt=[e]:xt.push(e)}var Mf=ae.ReactCurrentBatchConfig;function kn(e,t,o){if(e=o.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(s(309));var n=o.stateNode}if(!n)throw Error(s(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(u){var p=a.refs;u===null?delete p[i]:p[i]=u},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!o._owner)throw Error(s(290,e))}return e}function br(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function tu(e){var t=e._init;return t(e._payload)}function ou(e){function t(x,g){if(e){var w=x.deletions;w===null?(x.deletions=[g],x.flags|=16):w.push(g)}}function o(x,g){if(!e)return null;for(;g!==null;)t(x,g),g=g.sibling;return null}function n(x,g){for(x=new Map;g!==null;)g.key!==null?x.set(g.key,g):x.set(g.index,g),g=g.sibling;return x}function a(x,g){return x=no(x,g),x.index=0,x.sibling=null,x}function i(x,g,w){return x.index=w,e?(w=x.alternate,w!==null?(w=w.index,w<g?(x.flags|=2,g):w):(x.flags|=2,g)):(x.flags|=1048576,g)}function u(x){return e&&x.alternate===null&&(x.flags|=2),x}function p(x,g,w,O){return g===null||g.tag!==6?(g=Gi(w,x.mode,O),g.return=x,g):(g=a(g,w),g.return=x,g)}function h(x,g,w,O){var W=w.type;return W===de?q(x,g,w.props.children,O,w.key):g!==null&&(g.elementType===W||typeof W=="object"&&W!==null&&W.$$typeof===Ye&&tu(W)===g.type)?(O=a(g,w.props),O.ref=kn(x,g,w),O.return=x,O):(O=$r(w.type,w.key,w.props,null,x.mode,O),O.ref=kn(x,g,w),O.return=x,O)}function j(x,g,w,O){return g===null||g.tag!==4||g.stateNode.containerInfo!==w.containerInfo||g.stateNode.implementation!==w.implementation?(g=Ki(w,x.mode,O),g.return=x,g):(g=a(g,w.children||[]),g.return=x,g)}function q(x,g,w,O,W){return g===null||g.tag!==7?(g=wo(w,x.mode,O,W),g.return=x,g):(g=a(g,w),g.return=x,g)}function T(x,g,w){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Gi(""+g,x.mode,w),g.return=x,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Z:return w=$r(g.type,g.key,g.props,null,x.mode,w),w.ref=kn(x,null,g),w.return=x,w;case ee:return g=Ki(g,x.mode,w),g.return=x,g;case Ye:var O=g._init;return T(x,O(g._payload),w)}if(Xo(g)||J(g))return g=wo(g,x.mode,w,null),g.return=x,g;br(x,g)}return null}function A(x,g,w,O){var W=g!==null?g.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return W!==null?null:p(x,g,""+w,O);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Z:return w.key===W?h(x,g,w,O):null;case ee:return w.key===W?j(x,g,w,O):null;case Ye:return W=w._init,A(x,g,W(w._payload),O)}if(Xo(w)||J(w))return W!==null?null:q(x,g,w,O,null);br(x,w)}return null}function I(x,g,w,O,W){if(typeof O=="string"&&O!==""||typeof O=="number")return x=x.get(w)||null,p(g,x,""+O,W);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Z:return x=x.get(O.key===null?w:O.key)||null,h(g,x,O,W);case ee:return x=x.get(O.key===null?w:O.key)||null,j(g,x,O,W);case Ye:var K=O._init;return I(x,g,w,K(O._payload),W)}if(Xo(O)||J(O))return x=x.get(w)||null,q(g,x,O,W,null);br(g,O)}return null}function V(x,g,w,O){for(var W=null,K=null,Y=g,oe=g=0,De=null;Y!==null&&oe<w.length;oe++){Y.index>oe?(De=Y,Y=null):De=Y.sibling;var he=A(x,Y,w[oe],O);if(he===null){Y===null&&(Y=De);break}e&&Y&&he.alternate===null&&t(x,Y),g=i(he,g,oe),K===null?W=he:K.sibling=he,K=he,Y=De}if(oe===w.length)return o(x,Y),je&&po(x,oe),W;if(Y===null){for(;oe<w.length;oe++)Y=T(x,w[oe],O),Y!==null&&(g=i(Y,g,oe),K===null?W=Y:K.sibling=Y,K=Y);return je&&po(x,oe),W}for(Y=n(x,Y);oe<w.length;oe++)De=I(Y,x,oe,w[oe],O),De!==null&&(e&&De.alternate!==null&&Y.delete(De.key===null?oe:De.key),g=i(De,g,oe),K===null?W=De:K.sibling=De,K=De);return e&&Y.forEach(function(ro){return t(x,ro)}),je&&po(x,oe),W}function Q(x,g,w,O){var W=J(w);if(typeof W!="function")throw Error(s(150));if(w=W.call(w),w==null)throw Error(s(151));for(var K=W=null,Y=g,oe=g=0,De=null,he=w.next();Y!==null&&!he.done;oe++,he=w.next()){Y.index>oe?(De=Y,Y=null):De=Y.sibling;var ro=A(x,Y,he.value,O);if(ro===null){Y===null&&(Y=De);break}e&&Y&&ro.alternate===null&&t(x,Y),g=i(ro,g,oe),K===null?W=ro:K.sibling=ro,K=ro,Y=De}if(he.done)return o(x,Y),je&&po(x,oe),W;if(Y===null){for(;!he.done;oe++,he=w.next())he=T(x,he.value,O),he!==null&&(g=i(he,g,oe),K===null?W=he:K.sibling=he,K=he);return je&&po(x,oe),W}for(Y=n(x,Y);!he.done;oe++,he=w.next())he=I(Y,x,oe,he.value,O),he!==null&&(e&&he.alternate!==null&&Y.delete(he.key===null?oe:he.key),g=i(he,g,oe),K===null?W=he:K.sibling=he,K=he);return e&&Y.forEach(function(cp){return t(x,cp)}),je&&po(x,oe),W}function Me(x,g,w,O){if(typeof w=="object"&&w!==null&&w.type===de&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case Z:e:{for(var W=w.key,K=g;K!==null;){if(K.key===W){if(W=w.type,W===de){if(K.tag===7){o(x,K.sibling),g=a(K,w.props.children),g.return=x,x=g;break e}}else if(K.elementType===W||typeof W=="object"&&W!==null&&W.$$typeof===Ye&&tu(W)===K.type){o(x,K.sibling),g=a(K,w.props),g.ref=kn(x,K,w),g.return=x,x=g;break e}o(x,K);break}else t(x,K);K=K.sibling}w.type===de?(g=wo(w.props.children,x.mode,O,w.key),g.return=x,x=g):(O=$r(w.type,w.key,w.props,null,x.mode,O),O.ref=kn(x,g,w),O.return=x,x=O)}return u(x);case ee:e:{for(K=w.key;g!==null;){if(g.key===K)if(g.tag===4&&g.stateNode.containerInfo===w.containerInfo&&g.stateNode.implementation===w.implementation){o(x,g.sibling),g=a(g,w.children||[]),g.return=x,x=g;break e}else{o(x,g);break}else t(x,g);g=g.sibling}g=Ki(w,x.mode,O),g.return=x,x=g}return u(x);case Ye:return K=w._init,Me(x,g,K(w._payload),O)}if(Xo(w))return V(x,g,w,O);if(J(w))return Q(x,g,w,O);br(x,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,g!==null&&g.tag===6?(o(x,g.sibling),g=a(g,w),g.return=x,x=g):(o(x,g),g=Gi(w,x.mode,O),g.return=x,x=g),u(x)):o(x,g)}return Me}var Lo=ou(!0),nu=ou(!1),wr=Wt(null),Sr=null,Bo=null,ri=null;function ai(){ri=Bo=Sr=null}function ii(e){var t=wr.current;Se(wr),e._currentValue=t}function si(e,t,o){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===o)break;e=e.return}}function Ho(e,t){Sr=e,ri=Bo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ze=!0),e.firstContext=null)}function dt(e){var t=e._currentValue;if(ri!==e)if(e={context:e,memoizedValue:t,next:null},Bo===null){if(Sr===null)throw Error(s(308));Bo=e,Sr.dependencies={lanes:0,firstContext:e}}else Bo=Bo.next=e;return t}var mo=null;function li(e){mo===null?mo=[e]:mo.push(e)}function ru(e,t,o,n){var a=t.interleaved;return a===null?(o.next=o,li(t)):(o.next=a.next,a.next=o),t.interleaved=o,_t(e,n)}function _t(e,t){e.lanes|=t;var o=e.alternate;for(o!==null&&(o.lanes|=t),o=e,e=e.return;e!==null;)e.childLanes|=t,o=e.alternate,o!==null&&(o.childLanes|=t),o=e,e=e.return;return o.tag===3?o.stateNode:null}var Yt=!1;function ui(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function au(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Xt(e,t,o){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(fe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,_t(e,o)}return a=n.interleaved,a===null?(t.next=t,li(n)):(t.next=a.next,a.next=t),n.interleaved=t,_t(e,o)}function kr(e,t,o){if(t=t.updateQueue,t!==null&&(t=t.shared,(o&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ka(e,o)}}function iu(e,t){var o=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,o===n)){var a=null,i=null;if(o=o.firstBaseUpdate,o!==null){do{var u={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};i===null?a=i=u:i=i.next=u,o=o.next}while(o!==null);i===null?a=i=t:i=i.next=t}else a=i=t;o={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=o;return}e=o.lastBaseUpdate,e===null?o.firstBaseUpdate=t:e.next=t,o.lastBaseUpdate=t}function jr(e,t,o,n){var a=e.updateQueue;Yt=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var h=p,j=h.next;h.next=null,u===null?i=j:u.next=j,u=h;var q=e.alternate;q!==null&&(q=q.updateQueue,p=q.lastBaseUpdate,p!==u&&(p===null?q.firstBaseUpdate=j:p.next=j,q.lastBaseUpdate=h))}if(i!==null){var T=a.baseState;u=0,q=j=h=null,p=i;do{var A=p.lane,I=p.eventTime;if((n&A)===A){q!==null&&(q=q.next={eventTime:I,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var V=e,Q=p;switch(A=t,I=o,Q.tag){case 1:if(V=Q.payload,typeof V=="function"){T=V.call(I,T,A);break e}T=V;break e;case 3:V.flags=V.flags&-65537|128;case 0:if(V=Q.payload,A=typeof V=="function"?V.call(I,T,A):V,A==null)break e;T=H({},T,A);break e;case 2:Yt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,A=a.effects,A===null?a.effects=[p]:A.push(p))}else I={eventTime:I,lane:A,tag:p.tag,payload:p.payload,callback:p.callback,next:null},q===null?(j=q=I,h=T):q=q.next=I,u|=A;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;A=p,p=A.next,A.next=null,a.lastBaseUpdate=A,a.shared.pending=null}}while(!0);if(q===null&&(h=T),a.baseState=h,a.firstBaseUpdate=j,a.lastBaseUpdate=q,t=a.shared.interleaved,t!==null){a=t;do u|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);vo|=u,e.lanes=u,e.memoizedState=T}}function su(e,t,o){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=o,typeof a!="function")throw Error(s(191,a));a.call(n)}}}var jn={},Et=Wt(jn),Cn=Wt(jn),En=Wt(jn);function ho(e){if(e===jn)throw Error(s(174));return e}function ci(e,t){switch(be(En,t),be(Cn,e),be(Et,jn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:da(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=da(t,e)}Se(Et),be(Et,t)}function Vo(){Se(Et),Se(Cn),Se(En)}function lu(e){ho(En.current);var t=ho(Et.current),o=da(t,e.type);t!==o&&(be(Cn,e),be(Et,o))}function di(e){Cn.current===e&&(Se(Et),Se(Cn))}var Ce=Wt(0);function Cr(e){for(var t=e;t!==null;){if(t.tag===13){var o=t.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fi=[];function pi(){for(var e=0;e<fi.length;e++)fi[e]._workInProgressVersionPrimary=null;fi.length=0}var Er=ae.ReactCurrentDispatcher,mi=ae.ReactCurrentBatchConfig,go=0,Ee=null,Te=null,Re=null,Nr=!1,Nn=!1,Fn=0,Pf=0;function Ve(){throw Error(s(321))}function hi(e,t){if(t===null)return!1;for(var o=0;o<t.length&&o<e.length;o++)if(!vt(e[o],t[o]))return!1;return!0}function gi(e,t,o,n,a,i){if(go=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Er.current=e===null||e.memoizedState===null?Rf:Of,e=o(n,a),Nn){i=0;do{if(Nn=!1,Fn=0,25<=i)throw Error(s(301));i+=1,Re=Te=null,t.updateQueue=null,Er.current=Df,e=o(n,a)}while(Nn)}if(Er.current=Ar,t=Te!==null&&Te.next!==null,go=0,Re=Te=Ee=null,Nr=!1,t)throw Error(s(300));return e}function vi(){var e=Fn!==0;return Fn=0,e}function Nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?Ee.memoizedState=Re=e:Re=Re.next=e,Re}function ft(){if(Te===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Re===null?Ee.memoizedState:Re.next;if(t!==null)Re=t,Te=e;else{if(e===null)throw Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Re===null?Ee.memoizedState=Re=e:Re=Re.next=e}return Re}function zn(e,t){return typeof t=="function"?t(e):t}function xi(e){var t=ft(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=Te,a=n.baseQueue,i=o.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}n.baseQueue=a=i,o.pending=null}if(a!==null){i=a.next,n=n.baseState;var p=u=null,h=null,j=i;do{var q=j.lane;if((go&q)===q)h!==null&&(h=h.next={lane:0,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),n=j.hasEagerState?j.eagerState:e(n,j.action);else{var T={lane:q,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null};h===null?(p=h=T,u=n):h=h.next=T,Ee.lanes|=q,vo|=q}j=j.next}while(j!==null&&j!==i);h===null?u=n:h.next=p,vt(n,t.memoizedState)||(Ze=!0),t.memoizedState=n,t.baseState=u,t.baseQueue=h,o.lastRenderedState=n}if(e=o.interleaved,e!==null){a=e;do i=a.lane,Ee.lanes|=i,vo|=i,a=a.next;while(a!==e)}else a===null&&(o.lanes=0);return[t.memoizedState,o.dispatch]}function yi(e){var t=ft(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=o.dispatch,a=o.pending,i=t.memoizedState;if(a!==null){o.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);vt(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),o.lastRenderedState=i}return[i,n]}function uu(){}function cu(e,t){var o=Ee,n=ft(),a=t(),i=!vt(n.memoizedState,a);if(i&&(n.memoizedState=a,Ze=!0),n=n.queue,bi(pu.bind(null,o,n,e),[e]),n.getSnapshot!==t||i||Re!==null&&Re.memoizedState.tag&1){if(o.flags|=2048,An(9,fu.bind(null,o,n,a,t),void 0,null),Oe===null)throw Error(s(349));(go&30)!==0||du(o,t,a)}return a}function du(e,t,o){e.flags|=16384,e={getSnapshot:t,value:o},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(o=t.stores,o===null?t.stores=[e]:o.push(e))}function fu(e,t,o,n){t.value=o,t.getSnapshot=n,mu(t)&&hu(e)}function pu(e,t,o){return o(function(){mu(t)&&hu(e)})}function mu(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!vt(e,o)}catch{return!0}}function hu(e){var t=_t(e,1);t!==null&&St(t,e,1,-1)}function gu(e){var t=Nt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:e},t.queue=e,e=e.dispatch=_f.bind(null,Ee,e),[t.memoizedState,e]}function An(e,t,o,n){return e={tag:e,create:t,destroy:o,deps:n,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(o=t.lastEffect,o===null?t.lastEffect=e.next=e:(n=o.next,o.next=e,e.next=n,t.lastEffect=e)),e}function vu(){return ft().memoizedState}function Fr(e,t,o,n){var a=Nt();Ee.flags|=e,a.memoizedState=An(1|t,o,void 0,n===void 0?null:n)}function zr(e,t,o,n){var a=ft();n=n===void 0?null:n;var i=void 0;if(Te!==null){var u=Te.memoizedState;if(i=u.destroy,n!==null&&hi(n,u.deps)){a.memoizedState=An(t,o,i,n);return}}Ee.flags|=e,a.memoizedState=An(1|t,o,i,n)}function xu(e,t){return Fr(8390656,8,e,t)}function bi(e,t){return zr(2048,8,e,t)}function yu(e,t){return zr(4,2,e,t)}function bu(e,t){return zr(4,4,e,t)}function wu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Su(e,t,o){return o=o!=null?o.concat([e]):null,zr(4,4,wu.bind(null,t,e),o)}function wi(){}function ku(e,t){var o=ft();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&hi(t,n[1])?n[0]:(o.memoizedState=[e,t],e)}function ju(e,t){var o=ft();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&hi(t,n[1])?n[0]:(e=e(),o.memoizedState=[e,t],e)}function Cu(e,t,o){return(go&21)===0?(e.baseState&&(e.baseState=!1,Ze=!0),e.memoizedState=o):(vt(o,t)||(o=tl(),Ee.lanes|=o,vo|=o,e.baseState=!0),t)}function qf(e,t){var o=ve;ve=o!==0&&4>o?o:4,e(!0);var n=mi.transition;mi.transition={};try{e(!1),t()}finally{ve=o,mi.transition=n}}function Eu(){return ft().memoizedState}function Tf(e,t,o){var n=to(e);if(o={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null},Nu(e))Fu(t,o);else if(o=ru(e,t,o,n),o!==null){var a=Ge();St(o,e,n,a),zu(o,t,n)}}function _f(e,t,o){var n=to(e),a={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null};if(Nu(e))Fu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,p=i(u,o);if(a.hasEagerState=!0,a.eagerState=p,vt(p,u)){var h=t.interleaved;h===null?(a.next=a,li(t)):(a.next=h.next,h.next=a),t.interleaved=a;return}}catch{}finally{}o=ru(e,t,a,n),o!==null&&(a=Ge(),St(o,e,n,a),zu(o,t,n))}}function Nu(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function Fu(e,t){Nn=Nr=!0;var o=e.pending;o===null?t.next=t:(t.next=o.next,o.next=t),e.pending=t}function zu(e,t,o){if((o&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ka(e,o)}}var Ar={readContext:dt,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},Rf={readContext:dt,useCallback:function(e,t){return Nt().memoizedState=[e,t===void 0?null:t],e},useContext:dt,useEffect:xu,useImperativeHandle:function(e,t,o){return o=o!=null?o.concat([e]):null,Fr(4194308,4,wu.bind(null,t,e),o)},useLayoutEffect:function(e,t){return Fr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Fr(4,2,e,t)},useMemo:function(e,t){var o=Nt();return t=t===void 0?null:t,e=e(),o.memoizedState=[e,t],e},useReducer:function(e,t,o){var n=Nt();return t=o!==void 0?o(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Tf.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Nt();return e={current:e},t.memoizedState=e},useState:gu,useDebugValue:wi,useDeferredValue:function(e){return Nt().memoizedState=e},useTransition:function(){var e=gu(!1),t=e[0];return e=qf.bind(null,e[1]),Nt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,o){var n=Ee,a=Nt();if(je){if(o===void 0)throw Error(s(407));o=o()}else{if(o=t(),Oe===null)throw Error(s(349));(go&30)!==0||du(n,t,o)}a.memoizedState=o;var i={value:o,getSnapshot:t};return a.queue=i,xu(pu.bind(null,n,i,e),[e]),n.flags|=2048,An(9,fu.bind(null,n,i,o,t),void 0,null),o},useId:function(){var e=Nt(),t=Oe.identifierPrefix;if(je){var o=Tt,n=qt;o=(n&~(1<<32-gt(n)-1)).toString(32)+o,t=":"+t+"R"+o,o=Fn++,0<o&&(t+="H"+o.toString(32)),t+=":"}else o=Pf++,t=":"+t+"r"+o.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Of={readContext:dt,useCallback:ku,useContext:dt,useEffect:bi,useImperativeHandle:Su,useInsertionEffect:yu,useLayoutEffect:bu,useMemo:ju,useReducer:xi,useRef:vu,useState:function(){return xi(zn)},useDebugValue:wi,useDeferredValue:function(e){var t=ft();return Cu(t,Te.memoizedState,e)},useTransition:function(){var e=xi(zn)[0],t=ft().memoizedState;return[e,t]},useMutableSource:uu,useSyncExternalStore:cu,useId:Eu,unstable_isNewReconciler:!1},Df={readContext:dt,useCallback:ku,useContext:dt,useEffect:bi,useImperativeHandle:Su,useInsertionEffect:yu,useLayoutEffect:bu,useMemo:ju,useReducer:yi,useRef:vu,useState:function(){return yi(zn)},useDebugValue:wi,useDeferredValue:function(e){var t=ft();return Te===null?t.memoizedState=e:Cu(t,Te.memoizedState,e)},useTransition:function(){var e=yi(zn)[0],t=ft().memoizedState;return[e,t]},useMutableSource:uu,useSyncExternalStore:cu,useId:Eu,unstable_isNewReconciler:!1};function yt(e,t){if(e&&e.defaultProps){t=H({},t),e=e.defaultProps;for(var o in e)t[o]===void 0&&(t[o]=e[o]);return t}return t}function Si(e,t,o,n){t=e.memoizedState,o=o(n,t),o=o==null?t:H({},t,o),e.memoizedState=o,e.lanes===0&&(e.updateQueue.baseState=o)}var Mr={isMounted:function(e){return(e=e._reactInternals)?lo(e)===e:!1},enqueueSetState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=to(e),i=Rt(n,a);i.payload=t,o!=null&&(i.callback=o),t=Xt(e,i,a),t!==null&&(St(t,e,a,n),kr(t,e,a))},enqueueReplaceState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=to(e),i=Rt(n,a);i.tag=1,i.payload=t,o!=null&&(i.callback=o),t=Xt(e,i,a),t!==null&&(St(t,e,a,n),kr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var o=Ge(),n=to(e),a=Rt(o,n);a.tag=2,t!=null&&(a.callback=t),t=Xt(e,a,n),t!==null&&(St(t,e,n,o),kr(t,e,n))}};function Au(e,t,o,n,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!gn(o,n)||!gn(a,i):!0}function Mu(e,t,o){var n=!1,a=Gt,i=t.contextType;return typeof i=="object"&&i!==null?i=dt(i):(a=Je(t)?co:He.current,n=t.contextTypes,i=(n=n!=null)?Ro(e,a):Gt),t=new t(o,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Mr,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function Pu(e,t,o,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(o,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(o,n),t.state!==e&&Mr.enqueueReplaceState(t,t.state,null)}function ki(e,t,o,n){var a=e.stateNode;a.props=o,a.state=e.memoizedState,a.refs={},ui(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=dt(i):(i=Je(t)?co:He.current,a.context=Ro(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Si(e,t,i,o),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Mr.enqueueReplaceState(a,a.state,null),jr(e,o,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function $o(e,t){try{var o="",n=t;do o+=pe(n),n=n.return;while(n);var a=o}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function ji(e,t,o){return{value:e,source:null,stack:o??null,digest:t??null}}function Ci(e,t){try{console.error(t.value)}catch(o){setTimeout(function(){throw o})}}var If=typeof WeakMap=="function"?WeakMap:Map;function qu(e,t,o){o=Rt(-1,o),o.tag=3,o.payload={element:null};var n=t.value;return o.callback=function(){Dr||(Dr=!0,Li=n),Ci(e,t)},o}function Tu(e,t,o){o=Rt(-1,o),o.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;o.payload=function(){return n(a)},o.callback=function(){Ci(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(o.callback=function(){Ci(e,t),typeof n!="function"&&(Zt===null?Zt=new Set([this]):Zt.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),o}function _u(e,t,o){var n=e.pingCache;if(n===null){n=e.pingCache=new If;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(o)||(a.add(o),e=Zf.bind(null,e,t,o),t.then(e,e))}function Ru(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ou(e,t,o,n,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(t=Rt(-1,1),t.tag=2,Xt(o,t,1))),o.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var Lf=ae.ReactCurrentOwner,Ze=!1;function We(e,t,o,n){t.child=e===null?nu(t,null,o,n):Lo(t,e.child,o,n)}function Du(e,t,o,n,a){o=o.render;var i=t.ref;return Ho(t,a),n=gi(e,t,o,n,i,a),o=vi(),e!==null&&!Ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ot(e,t,a)):(je&&o&&Za(t),t.flags|=1,We(e,t,n,a),t.child)}function Iu(e,t,o,n,a){if(e===null){var i=o.type;return typeof i=="function"&&!Wi(i)&&i.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(t.tag=15,t.type=i,Lu(e,t,i,n,a)):(e=$r(o.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&a)===0){var u=i.memoizedProps;if(o=o.compare,o=o!==null?o:gn,o(u,n)&&e.ref===t.ref)return Ot(e,t,a)}return t.flags|=1,e=no(i,n),e.ref=t.ref,e.return=t,t.child=e}function Lu(e,t,o,n,a){if(e!==null){var i=e.memoizedProps;if(gn(i,n)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=n=i,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,Ot(e,t,a)}return Ei(e,t,o,n,a)}function Bu(e,t,o){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},be(Qo,st),st|=o;else{if((o&1073741824)===0)return e=i!==null?i.baseLanes|o:o,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,be(Qo,st),st|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:o,be(Qo,st),st|=n}else i!==null?(n=i.baseLanes|o,t.memoizedState=null):n=o,be(Qo,st),st|=n;return We(e,t,a,o),t.child}function Hu(e,t){var o=t.ref;(e===null&&o!==null||e!==null&&e.ref!==o)&&(t.flags|=512,t.flags|=2097152)}function Ei(e,t,o,n,a){var i=Je(o)?co:He.current;return i=Ro(t,i),Ho(t,a),o=gi(e,t,o,n,i,a),n=vi(),e!==null&&!Ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ot(e,t,a)):(je&&n&&Za(t),t.flags|=1,We(e,t,o,a),t.child)}function Vu(e,t,o,n,a){if(Je(o)){var i=!0;hr(t)}else i=!1;if(Ho(t,a),t.stateNode===null)qr(e,t),Mu(t,o,n),ki(t,o,n,a),n=!0;else if(e===null){var u=t.stateNode,p=t.memoizedProps;u.props=p;var h=u.context,j=o.contextType;typeof j=="object"&&j!==null?j=dt(j):(j=Je(o)?co:He.current,j=Ro(t,j));var q=o.getDerivedStateFromProps,T=typeof q=="function"||typeof u.getSnapshotBeforeUpdate=="function";T||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==n||h!==j)&&Pu(t,u,n,j),Yt=!1;var A=t.memoizedState;u.state=A,jr(t,n,u,a),h=t.memoizedState,p!==n||A!==h||Xe.current||Yt?(typeof q=="function"&&(Si(t,o,q,n),h=t.memoizedState),(p=Yt||Au(t,o,p,n,A,h,j))?(T||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=h),u.props=n,u.state=h,u.context=j,n=p):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{u=t.stateNode,au(e,t),p=t.memoizedProps,j=t.type===t.elementType?p:yt(t.type,p),u.props=j,T=t.pendingProps,A=u.context,h=o.contextType,typeof h=="object"&&h!==null?h=dt(h):(h=Je(o)?co:He.current,h=Ro(t,h));var I=o.getDerivedStateFromProps;(q=typeof I=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==T||A!==h)&&Pu(t,u,n,h),Yt=!1,A=t.memoizedState,u.state=A,jr(t,n,u,a);var V=t.memoizedState;p!==T||A!==V||Xe.current||Yt?(typeof I=="function"&&(Si(t,o,I,n),V=t.memoizedState),(j=Yt||Au(t,o,j,n,A,V,h)||!1)?(q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(n,V,h),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(n,V,h)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=V),u.props=n,u.state=V,u.context=h,n=j):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),n=!1)}return Ni(e,t,o,n,i,a)}function Ni(e,t,o,n,a,i){Hu(e,t);var u=(t.flags&128)!==0;if(!n&&!u)return a&&Gl(t,o,!1),Ot(e,t,i);n=t.stateNode,Lf.current=t;var p=u&&typeof o.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&u?(t.child=Lo(t,e.child,null,i),t.child=Lo(t,null,p,i)):We(e,t,p,i),t.memoizedState=n.state,a&&Gl(t,o,!0),t.child}function $u(e){var t=e.stateNode;t.pendingContext?Ql(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ql(e,t.context,!1),ci(e,t.containerInfo)}function Uu(e,t,o,n,a){return Io(),ni(a),t.flags|=256,We(e,t,o,n),t.child}var Fi={dehydrated:null,treeContext:null,retryLane:0};function zi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Qu(e,t,o){var n=t.pendingProps,a=Ce.current,i=!1,u=(t.flags&128)!==0,p;if((p=u)||(p=e!==null&&e.memoizedState===null?!1:(a&2)!==0),p?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),be(Ce,a&1),e===null)return oi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=n.children,e=n.fallback,i?(n=t.mode,i=t.child,u={mode:"hidden",children:u},(n&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=u):i=Ur(u,n,0,null),e=wo(e,n,o,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=zi(o),t.memoizedState=Fi,e):Ai(t,u));if(a=e.memoizedState,a!==null&&(p=a.dehydrated,p!==null))return Bf(e,t,u,n,p,a,o);if(i){i=n.fallback,u=t.mode,a=e.child,p=a.sibling;var h={mode:"hidden",children:n.children};return(u&1)===0&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=h,t.deletions=null):(n=no(a,h),n.subtreeFlags=a.subtreeFlags&14680064),p!==null?i=no(p,i):(i=wo(i,u,o,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,u=e.child.memoizedState,u=u===null?zi(o):{baseLanes:u.baseLanes|o,cachePool:null,transitions:u.transitions},i.memoizedState=u,i.childLanes=e.childLanes&~o,t.memoizedState=Fi,n}return i=e.child,e=i.sibling,n=no(i,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=o),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n}function Ai(e,t){return t=Ur({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Pr(e,t,o,n){return n!==null&&ni(n),Lo(t,e.child,null,o),e=Ai(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Bf(e,t,o,n,a,i,u){if(o)return t.flags&256?(t.flags&=-257,n=ji(Error(s(422))),Pr(e,t,u,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=Ur({mode:"visible",children:n.children},a,0,null),i=wo(i,a,u,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,(t.mode&1)!==0&&Lo(t,e.child,null,u),t.child.memoizedState=zi(u),t.memoizedState=Fi,i);if((t.mode&1)===0)return Pr(e,t,u,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var p=n.dgst;return n=p,i=Error(s(419)),n=ji(i,n,void 0),Pr(e,t,u,n)}if(p=(u&e.childLanes)!==0,Ze||p){if(n=Oe,n!==null){switch(u&-u){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(n.suspendedLanes|u))!==0?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,_t(e,a),St(n,e,a,-1))}return Qi(),n=ji(Error(s(421))),Pr(e,t,u,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=ep.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,it=Qt(a.nextSibling),at=t,je=!0,xt=null,e!==null&&(ut[ct++]=qt,ut[ct++]=Tt,ut[ct++]=fo,qt=e.id,Tt=e.overflow,fo=t),t=Ai(t,n.children),t.flags|=4096,t)}function Wu(e,t,o){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),si(e.return,t,o)}function Mi(e,t,o,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:o,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=o,i.tailMode=a)}function Gu(e,t,o){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(We(e,t,n.children,o),n=Ce.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wu(e,o,t);else if(e.tag===19)Wu(e,o,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(be(Ce,n),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(o=t.child,a=null;o!==null;)e=o.alternate,e!==null&&Cr(e)===null&&(a=o),o=o.sibling;o=a,o===null?(a=t.child,t.child=null):(a=o.sibling,o.sibling=null),Mi(t,!1,a,o,i);break;case"backwards":for(o=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Cr(e)===null){t.child=a;break}e=a.sibling,a.sibling=o,o=a,a=e}Mi(t,!0,o,null,i);break;case"together":Mi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function qr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ot(e,t,o){if(e!==null&&(t.dependencies=e.dependencies),vo|=t.lanes,(o&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,o=no(e,e.pendingProps),t.child=o,o.return=t;e.sibling!==null;)e=e.sibling,o=o.sibling=no(e,e.pendingProps),o.return=t;o.sibling=null}return t.child}function Hf(e,t,o){switch(t.tag){case 3:$u(t),Io();break;case 5:lu(t);break;case 1:Je(t.type)&&hr(t);break;case 4:ci(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;be(wr,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(be(Ce,Ce.current&1),t.flags|=128,null):(o&t.child.childLanes)!==0?Qu(e,t,o):(be(Ce,Ce.current&1),e=Ot(e,t,o),e!==null?e.sibling:null);be(Ce,Ce.current&1);break;case 19:if(n=(o&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Gu(e,t,o);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),be(Ce,Ce.current),n)break;return null;case 22:case 23:return t.lanes=0,Bu(e,t,o)}return Ot(e,t,o)}var Ku,Pi,Yu,Xu;Ku=function(e,t){for(var o=t.child;o!==null;){if(o.tag===5||o.tag===6)e.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Pi=function(){},Yu=function(e,t,o,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,ho(Et.current);var i=null;switch(o){case"input":a=sa(e,a),n=sa(e,n),i=[];break;case"select":a=H({},a,{value:void 0}),n=H({},n,{value:void 0}),i=[];break;case"textarea":a=ca(e,a),n=ca(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=fr)}fa(o,n);var u;o=null;for(j in a)if(!n.hasOwnProperty(j)&&a.hasOwnProperty(j)&&a[j]!=null)if(j==="style"){var p=a[j];for(u in p)p.hasOwnProperty(u)&&(o||(o={}),o[u]="")}else j!=="dangerouslySetInnerHTML"&&j!=="children"&&j!=="suppressContentEditableWarning"&&j!=="suppressHydrationWarning"&&j!=="autoFocus"&&(d.hasOwnProperty(j)?i||(i=[]):(i=i||[]).push(j,null));for(j in n){var h=n[j];if(p=a!=null?a[j]:void 0,n.hasOwnProperty(j)&&h!==p&&(h!=null||p!=null))if(j==="style")if(p){for(u in p)!p.hasOwnProperty(u)||h&&h.hasOwnProperty(u)||(o||(o={}),o[u]="");for(u in h)h.hasOwnProperty(u)&&p[u]!==h[u]&&(o||(o={}),o[u]=h[u])}else o||(i||(i=[]),i.push(j,o)),o=h;else j==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,p=p?p.__html:void 0,h!=null&&p!==h&&(i=i||[]).push(j,h)):j==="children"?typeof h!="string"&&typeof h!="number"||(i=i||[]).push(j,""+h):j!=="suppressContentEditableWarning"&&j!=="suppressHydrationWarning"&&(d.hasOwnProperty(j)?(h!=null&&j==="onScroll"&&we("scroll",e),i||p===h||(i=[])):(i=i||[]).push(j,h))}o&&(i=i||[]).push("style",o);var j=i;(t.updateQueue=j)&&(t.flags|=4)}},Xu=function(e,t,o,n){o!==n&&(t.flags|=4)};function Mn(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var o=null;t!==null;)t.alternate!==null&&(o=t),t=t.sibling;o===null?e.tail=null:o.sibling=null;break;case"collapsed":o=e.tail;for(var n=null;o!==null;)o.alternate!==null&&(n=o),o=o.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,o=0,n=0;if(t)for(var a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=o,t}function Vf(e,t,o){var n=t.pendingProps;switch(ei(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return Je(t.type)&&mr(),$e(t),null;case 3:return n=t.stateNode,Vo(),Se(Xe),Se(He),pi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(yr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(Vi(xt),xt=null))),Pi(e,t),$e(t),null;case 5:di(t);var a=ho(En.current);if(o=t.type,e!==null&&t.stateNode!=null)Yu(e,t,o,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(s(166));return $e(t),null}if(e=ho(Et.current),yr(t)){n=t.stateNode,o=t.type;var i=t.memoizedProps;switch(n[Ct]=t,n[wn]=i,e=(t.mode&1)!==0,o){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(a=0;a<xn.length;a++)we(xn[a],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":Ms(n,i),we("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},we("invalid",n);break;case"textarea":Ts(n,i),we("invalid",n)}fa(o,i),a=null;for(var u in i)if(i.hasOwnProperty(u)){var p=i[u];u==="children"?typeof p=="string"?n.textContent!==p&&(i.suppressHydrationWarning!==!0&&dr(n.textContent,p,e),a=["children",p]):typeof p=="number"&&n.textContent!==""+p&&(i.suppressHydrationWarning!==!0&&dr(n.textContent,p,e),a=["children",""+p]):d.hasOwnProperty(u)&&p!=null&&u==="onScroll"&&we("scroll",n)}switch(o){case"input":Hn(n),qs(n,i,!0);break;case"textarea":Hn(n),Rs(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=fr)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{u=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Os(o)),e==="http://www.w3.org/1999/xhtml"?o==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=u.createElement(o,{is:n.is}):(e=u.createElement(o),o==="select"&&(u=e,n.multiple?u.multiple=!0:n.size&&(u.size=n.size))):e=u.createElementNS(e,o),e[Ct]=t,e[wn]=n,Ku(e,t,!1,!1),t.stateNode=e;e:{switch(u=pa(o,n),o){case"dialog":we("cancel",e),we("close",e),a=n;break;case"iframe":case"object":case"embed":we("load",e),a=n;break;case"video":case"audio":for(a=0;a<xn.length;a++)we(xn[a],e);a=n;break;case"source":we("error",e),a=n;break;case"img":case"image":case"link":we("error",e),we("load",e),a=n;break;case"details":we("toggle",e),a=n;break;case"input":Ms(e,n),a=sa(e,n),we("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=H({},n,{value:void 0}),we("invalid",e);break;case"textarea":Ts(e,n),a=ca(e,n),we("invalid",e);break;default:a=n}fa(o,a),p=a;for(i in p)if(p.hasOwnProperty(i)){var h=p[i];i==="style"?Ls(e,h):i==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,h!=null&&Ds(e,h)):i==="children"?typeof h=="string"?(o!=="textarea"||h!=="")&&Jo(e,h):typeof h=="number"&&Jo(e,""+h):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?h!=null&&i==="onScroll"&&we("scroll",e):h!=null&&ie(e,i,h,u))}switch(o){case"input":Hn(e),qs(e,n,!1);break;case"textarea":Hn(e),Rs(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ge(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?jo(e,!!n.multiple,i,!1):n.defaultValue!=null&&jo(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=fr)}switch(o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)Xu(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(o=ho(En.current),ho(Et.current),yr(t)){if(n=t.stateNode,o=t.memoizedProps,n[Ct]=t,(i=n.nodeValue!==o)&&(e=at,e!==null))switch(e.tag){case 3:dr(n.nodeValue,o,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&dr(n.nodeValue,o,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(o.nodeType===9?o:o.ownerDocument).createTextNode(n),n[Ct]=t,t.stateNode=n}return $e(t),null;case 13:if(Se(Ce),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&it!==null&&(t.mode&1)!==0&&(t.flags&128)===0)eu(),Io(),t.flags|=98560,i=!1;else if(i=yr(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[Ct]=t}else Io(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else xt!==null&&(Vi(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=o,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?_e===0&&(_e=3):Qi())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return Vo(),Pi(e,t),e===null&&yn(t.stateNode.containerInfo),$e(t),null;case 10:return ii(t.type._context),$e(t),null;case 17:return Je(t.type)&&mr(),$e(t),null;case 19:if(Se(Ce),i=t.memoizedState,i===null)return $e(t),null;if(n=(t.flags&128)!==0,u=i.rendering,u===null)if(n)Mn(i,!1);else{if(_e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Cr(e),u!==null){for(t.flags|=128,Mn(i,!1),n=u.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=o,o=t.child;o!==null;)i=o,e=n,i.flags&=14680066,u=i.alternate,u===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=u.childLanes,i.lanes=u.lanes,i.child=u.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=u.memoizedProps,i.memoizedState=u.memoizedState,i.updateQueue=u.updateQueue,i.type=u.type,e=u.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),o=o.sibling;return be(Ce,Ce.current&1|2),t.child}e=e.sibling}i.tail!==null&&Ae()>Wo&&(t.flags|=128,n=!0,Mn(i,!1),t.lanes=4194304)}else{if(!n)if(e=Cr(u),e!==null){if(t.flags|=128,n=!0,o=e.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),Mn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!u.alternate&&!je)return $e(t),null}else 2*Ae()-i.renderingStartTime>Wo&&o!==1073741824&&(t.flags|=128,n=!0,Mn(i,!1),t.lanes=4194304);i.isBackwards?(u.sibling=t.child,t.child=u):(o=i.last,o!==null?o.sibling=u:t.child=u,i.last=u)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ae(),t.sibling=null,o=Ce.current,be(Ce,n?o&1|2:o&1),t):($e(t),null);case 22:case 23:return Ui(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(st&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function $f(e,t){switch(ei(t),t.tag){case 1:return Je(t.type)&&mr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vo(),Se(Xe),Se(He),pi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return di(t),null;case 13:if(Se(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Io()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(Ce),null;case 4:return Vo(),null;case 10:return ii(t.type._context),null;case 22:case 23:return Ui(),null;case 24:return null;default:return null}}var Tr=!1,Ue=!1,Uf=typeof WeakSet=="function"?WeakSet:Set,B=null;function Uo(e,t){var o=e.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(n){ze(e,t,n)}else o.current=null}function qi(e,t,o){try{o()}catch(n){ze(e,t,n)}}var Ju=!1;function Qf(e,t){if(Ua=er,e=Al(),Oa(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var u=0,p=-1,h=-1,j=0,q=0,T=e,A=null;t:for(;;){for(var I;T!==o||a!==0&&T.nodeType!==3||(p=u+a),T!==i||n!==0&&T.nodeType!==3||(h=u+n),T.nodeType===3&&(u+=T.nodeValue.length),(I=T.firstChild)!==null;)A=T,T=I;for(;;){if(T===e)break t;if(A===o&&++j===a&&(p=u),A===i&&++q===n&&(h=u),(I=T.nextSibling)!==null)break;T=A,A=T.parentNode}T=I}o=p===-1||h===-1?null:{start:p,end:h}}else o=null}o=o||{start:0,end:0}}else o=null;for(Qa={focusedElem:e,selectionRange:o},er=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var V=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(V!==null){var Q=V.memoizedProps,Me=V.memoizedState,x=t.stateNode,g=x.getSnapshotBeforeUpdate(t.elementType===t.type?Q:yt(t.type,Q),Me);x.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var w=t.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(O){ze(t,t.return,O)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return V=Ju,Ju=!1,V}function Pn(e,t,o){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&qi(t,o,i)}a=a.next}while(a!==n)}}function _r(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var o=t=t.next;do{if((o.tag&e)===e){var n=o.create;o.destroy=n()}o=o.next}while(o!==t)}}function Ti(e){var t=e.ref;if(t!==null){var o=e.stateNode;switch(e.tag){case 5:e=o;break;default:e=o}typeof t=="function"?t(e):t.current=e}}function Zu(e){var t=e.alternate;t!==null&&(e.alternate=null,Zu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[wn],delete t[Ya],delete t[Ff],delete t[zf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ec(e){return e.tag===5||e.tag===3||e.tag===4}function tc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ec(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _i(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.nodeType===8?o.parentNode.insertBefore(e,t):o.insertBefore(e,t):(o.nodeType===8?(t=o.parentNode,t.insertBefore(e,o)):(t=o,t.appendChild(e)),o=o._reactRootContainer,o!=null||t.onclick!==null||(t.onclick=fr));else if(n!==4&&(e=e.child,e!==null))for(_i(e,t,o),e=e.sibling;e!==null;)_i(e,t,o),e=e.sibling}function Ri(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.insertBefore(e,t):o.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Ri(e,t,o),e=e.sibling;e!==null;)Ri(e,t,o),e=e.sibling}var Le=null,bt=!1;function Jt(e,t,o){for(o=o.child;o!==null;)oc(e,t,o),o=o.sibling}function oc(e,t,o){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Gn,o)}catch{}switch(o.tag){case 5:Ue||Uo(o,t);case 6:var n=Le,a=bt;Le=null,Jt(e,t,o),Le=n,bt=a,Le!==null&&(bt?(e=Le,o=o.stateNode,e.nodeType===8?e.parentNode.removeChild(o):e.removeChild(o)):Le.removeChild(o.stateNode));break;case 18:Le!==null&&(bt?(e=Le,o=o.stateNode,e.nodeType===8?Ka(e.parentNode,o):e.nodeType===1&&Ka(e,o),cn(e)):Ka(Le,o.stateNode));break;case 4:n=Le,a=bt,Le=o.stateNode.containerInfo,bt=!0,Jt(e,t,o),Le=n,bt=a;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=o.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,u=i.destroy;i=i.tag,u!==void 0&&((i&2)!==0||(i&4)!==0)&&qi(o,t,u),a=a.next}while(a!==n)}Jt(e,t,o);break;case 1:if(!Ue&&(Uo(o,t),n=o.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=o.memoizedProps,n.state=o.memoizedState,n.componentWillUnmount()}catch(p){ze(o,t,p)}Jt(e,t,o);break;case 21:Jt(e,t,o);break;case 22:o.mode&1?(Ue=(n=Ue)||o.memoizedState!==null,Jt(e,t,o),Ue=n):Jt(e,t,o);break;default:Jt(e,t,o)}}function nc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var o=e.stateNode;o===null&&(o=e.stateNode=new Uf),t.forEach(function(n){var a=tp.bind(null,e,n);o.has(n)||(o.add(n),n.then(a,a))})}}function wt(e,t){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var a=o[n];try{var i=e,u=t,p=u;e:for(;p!==null;){switch(p.tag){case 5:Le=p.stateNode,bt=!1;break e;case 3:Le=p.stateNode.containerInfo,bt=!0;break e;case 4:Le=p.stateNode.containerInfo,bt=!0;break e}p=p.return}if(Le===null)throw Error(s(160));oc(i,u,a),Le=null,bt=!1;var h=a.alternate;h!==null&&(h.return=null),a.return=null}catch(j){ze(a,t,j)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)rc(t,e),t=t.sibling}function rc(e,t){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),Ft(e),n&4){try{Pn(3,e,e.return),_r(3,e)}catch(Q){ze(e,e.return,Q)}try{Pn(5,e,e.return)}catch(Q){ze(e,e.return,Q)}}break;case 1:wt(t,e),Ft(e),n&512&&o!==null&&Uo(o,o.return);break;case 5:if(wt(t,e),Ft(e),n&512&&o!==null&&Uo(o,o.return),e.flags&32){var a=e.stateNode;try{Jo(a,"")}catch(Q){ze(e,e.return,Q)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,u=o!==null?o.memoizedProps:i,p=e.type,h=e.updateQueue;if(e.updateQueue=null,h!==null)try{p==="input"&&i.type==="radio"&&i.name!=null&&Ps(a,i),pa(p,u);var j=pa(p,i);for(u=0;u<h.length;u+=2){var q=h[u],T=h[u+1];q==="style"?Ls(a,T):q==="dangerouslySetInnerHTML"?Ds(a,T):q==="children"?Jo(a,T):ie(a,q,T,j)}switch(p){case"input":la(a,i);break;case"textarea":_s(a,i);break;case"select":var A=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var I=i.value;I!=null?jo(a,!!i.multiple,I,!1):A!==!!i.multiple&&(i.defaultValue!=null?jo(a,!!i.multiple,i.defaultValue,!0):jo(a,!!i.multiple,i.multiple?[]:"",!1))}a[wn]=i}catch(Q){ze(e,e.return,Q)}}break;case 6:if(wt(t,e),Ft(e),n&4){if(e.stateNode===null)throw Error(s(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(Q){ze(e,e.return,Q)}}break;case 3:if(wt(t,e),Ft(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{cn(t.containerInfo)}catch(Q){ze(e,e.return,Q)}break;case 4:wt(t,e),Ft(e);break;case 13:wt(t,e),Ft(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Ii=Ae())),n&4&&nc(e);break;case 22:if(q=o!==null&&o.memoizedState!==null,e.mode&1?(Ue=(j=Ue)||q,wt(t,e),Ue=j):wt(t,e),Ft(e),n&8192){if(j=e.memoizedState!==null,(e.stateNode.isHidden=j)&&!q&&(e.mode&1)!==0)for(B=e,q=e.child;q!==null;){for(T=B=q;B!==null;){switch(A=B,I=A.child,A.tag){case 0:case 11:case 14:case 15:Pn(4,A,A.return);break;case 1:Uo(A,A.return);var V=A.stateNode;if(typeof V.componentWillUnmount=="function"){n=A,o=A.return;try{t=n,V.props=t.memoizedProps,V.state=t.memoizedState,V.componentWillUnmount()}catch(Q){ze(n,o,Q)}}break;case 5:Uo(A,A.return);break;case 22:if(A.memoizedState!==null){sc(T);continue}}I!==null?(I.return=A,B=I):sc(T)}q=q.sibling}e:for(q=null,T=e;;){if(T.tag===5){if(q===null){q=T;try{a=T.stateNode,j?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(p=T.stateNode,h=T.memoizedProps.style,u=h!=null&&h.hasOwnProperty("display")?h.display:null,p.style.display=Is("display",u))}catch(Q){ze(e,e.return,Q)}}}else if(T.tag===6){if(q===null)try{T.stateNode.nodeValue=j?"":T.memoizedProps}catch(Q){ze(e,e.return,Q)}}else if((T.tag!==22&&T.tag!==23||T.memoizedState===null||T===e)&&T.child!==null){T.child.return=T,T=T.child;continue}if(T===e)break e;for(;T.sibling===null;){if(T.return===null||T.return===e)break e;q===T&&(q=null),T=T.return}q===T&&(q=null),T.sibling.return=T.return,T=T.sibling}}break;case 19:wt(t,e),Ft(e),n&4&&nc(e);break;case 21:break;default:wt(t,e),Ft(e)}}function Ft(e){var t=e.flags;if(t&2){try{e:{for(var o=e.return;o!==null;){if(ec(o)){var n=o;break e}o=o.return}throw Error(s(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Jo(a,""),n.flags&=-33);var i=tc(e);Ri(e,i,a);break;case 3:case 4:var u=n.stateNode.containerInfo,p=tc(e);_i(e,p,u);break;default:throw Error(s(161))}}catch(h){ze(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wf(e,t,o){B=e,ac(e)}function ac(e,t,o){for(var n=(e.mode&1)!==0;B!==null;){var a=B,i=a.child;if(a.tag===22&&n){var u=a.memoizedState!==null||Tr;if(!u){var p=a.alternate,h=p!==null&&p.memoizedState!==null||Ue;p=Tr;var j=Ue;if(Tr=u,(Ue=h)&&!j)for(B=a;B!==null;)u=B,h=u.child,u.tag===22&&u.memoizedState!==null?lc(a):h!==null?(h.return=u,B=h):lc(a);for(;i!==null;)B=i,ac(i),i=i.sibling;B=a,Tr=p,Ue=j}ic(e)}else(a.subtreeFlags&8772)!==0&&i!==null?(i.return=a,B=i):ic(e)}}function ic(e){for(;B!==null;){var t=B;if((t.flags&8772)!==0){var o=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||_r(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(o===null)n.componentDidMount();else{var a=t.elementType===t.type?o.memoizedProps:yt(t.type,o.memoizedProps);n.componentDidUpdate(a,o.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&su(t,i,n);break;case 3:var u=t.updateQueue;if(u!==null){if(o=null,t.child!==null)switch(t.child.tag){case 5:o=t.child.stateNode;break;case 1:o=t.child.stateNode}su(t,u,o)}break;case 5:var p=t.stateNode;if(o===null&&t.flags&4){o=p;var h=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":h.autoFocus&&o.focus();break;case"img":h.src&&(o.src=h.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var j=t.alternate;if(j!==null){var q=j.memoizedState;if(q!==null){var T=q.dehydrated;T!==null&&cn(T)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ue||t.flags&512&&Ti(t)}catch(A){ze(t,t.return,A)}}if(t===e){B=null;break}if(o=t.sibling,o!==null){o.return=t.return,B=o;break}B=t.return}}function sc(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var o=t.sibling;if(o!==null){o.return=t.return,B=o;break}B=t.return}}function lc(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var o=t.return;try{_r(4,t)}catch(h){ze(t,o,h)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(h){ze(t,a,h)}}var i=t.return;try{Ti(t)}catch(h){ze(t,i,h)}break;case 5:var u=t.return;try{Ti(t)}catch(h){ze(t,u,h)}}}catch(h){ze(t,t.return,h)}if(t===e){B=null;break}var p=t.sibling;if(p!==null){p.return=t.return,B=p;break}B=t.return}}var Gf=Math.ceil,Rr=ae.ReactCurrentDispatcher,Oi=ae.ReactCurrentOwner,pt=ae.ReactCurrentBatchConfig,fe=0,Oe=null,Pe=null,Be=0,st=0,Qo=Wt(0),_e=0,qn=null,vo=0,Or=0,Di=0,Tn=null,et=null,Ii=0,Wo=1/0,Dt=null,Dr=!1,Li=null,Zt=null,Ir=!1,eo=null,Lr=0,_n=0,Bi=null,Br=-1,Hr=0;function Ge(){return(fe&6)!==0?Ae():Br!==-1?Br:Br=Ae()}function to(e){return(e.mode&1)===0?1:(fe&2)!==0&&Be!==0?Be&-Be:Mf.transition!==null?(Hr===0&&(Hr=tl()),Hr):(e=ve,e!==0||(e=window.event,e=e===void 0?16:cl(e.type)),e)}function St(e,t,o,n){if(50<_n)throw _n=0,Bi=null,Error(s(185));rn(e,o,n),((fe&2)===0||e!==Oe)&&(e===Oe&&((fe&2)===0&&(Or|=o),_e===4&&oo(e,Be)),tt(e,n),o===1&&fe===0&&(t.mode&1)===0&&(Wo=Ae()+500,gr&&Kt()))}function tt(e,t){var o=e.callbackNode;Ad(e,t);var n=Xn(e,e===Oe?Be:0);if(n===0)o!==null&&Js(o),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(o!=null&&Js(o),t===1)e.tag===0?Af(cc.bind(null,e)):Kl(cc.bind(null,e)),Ef(function(){(fe&6)===0&&Kt()}),o=null;else{switch(ol(n)){case 1:o=ba;break;case 4:o=Zs;break;case 16:o=Wn;break;case 536870912:o=el;break;default:o=Wn}o=xc(o,uc.bind(null,e))}e.callbackPriority=t,e.callbackNode=o}}function uc(e,t){if(Br=-1,Hr=0,(fe&6)!==0)throw Error(s(327));var o=e.callbackNode;if(Go()&&e.callbackNode!==o)return null;var n=Xn(e,e===Oe?Be:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Vr(e,n);else{t=n;var a=fe;fe|=2;var i=fc();(Oe!==e||Be!==t)&&(Dt=null,Wo=Ae()+500,yo(e,t));do try{Xf();break}catch(p){dc(e,p)}while(!0);ai(),Rr.current=i,fe=a,Pe!==null?t=0:(Oe=null,Be=0,t=_e)}if(t!==0){if(t===2&&(a=wa(e),a!==0&&(n=a,t=Hi(e,a))),t===1)throw o=qn,yo(e,0),oo(e,n),tt(e,Ae()),o;if(t===6)oo(e,n);else{if(a=e.current.alternate,(n&30)===0&&!Kf(a)&&(t=Vr(e,n),t===2&&(i=wa(e),i!==0&&(n=i,t=Hi(e,i))),t===1))throw o=qn,yo(e,0),oo(e,n),tt(e,Ae()),o;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(s(345));case 2:bo(e,et,Dt);break;case 3:if(oo(e,n),(n&130023424)===n&&(t=Ii+500-Ae(),10<t)){if(Xn(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ga(bo.bind(null,e,et,Dt),t);break}bo(e,et,Dt);break;case 4:if(oo(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var u=31-gt(n);i=1<<u,u=t[u],u>a&&(a=u),n&=~i}if(n=a,n=Ae()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Gf(n/1960))-n,10<n){e.timeoutHandle=Ga(bo.bind(null,e,et,Dt),n);break}bo(e,et,Dt);break;case 5:bo(e,et,Dt);break;default:throw Error(s(329))}}}return tt(e,Ae()),e.callbackNode===o?uc.bind(null,e):null}function Hi(e,t){var o=Tn;return e.current.memoizedState.isDehydrated&&(yo(e,t).flags|=256),e=Vr(e,t),e!==2&&(t=et,et=o,t!==null&&Vi(t)),e}function Vi(e){et===null?et=e:et.push.apply(et,e)}function Kf(e){for(var t=e;;){if(t.flags&16384){var o=t.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var n=0;n<o.length;n++){var a=o[n],i=a.getSnapshot;a=a.value;try{if(!vt(i(),a))return!1}catch{return!1}}}if(o=t.child,t.subtreeFlags&16384&&o!==null)o.return=t,t=o;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function oo(e,t){for(t&=~Di,t&=~Or,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var o=31-gt(t),n=1<<o;e[o]=-1,t&=~n}}function cc(e){if((fe&6)!==0)throw Error(s(327));Go();var t=Xn(e,0);if((t&1)===0)return tt(e,Ae()),null;var o=Vr(e,t);if(e.tag!==0&&o===2){var n=wa(e);n!==0&&(t=n,o=Hi(e,n))}if(o===1)throw o=qn,yo(e,0),oo(e,t),tt(e,Ae()),o;if(o===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,bo(e,et,Dt),tt(e,Ae()),null}function $i(e,t){var o=fe;fe|=1;try{return e(t)}finally{fe=o,fe===0&&(Wo=Ae()+500,gr&&Kt())}}function xo(e){eo!==null&&eo.tag===0&&(fe&6)===0&&Go();var t=fe;fe|=1;var o=pt.transition,n=ve;try{if(pt.transition=null,ve=1,e)return e()}finally{ve=n,pt.transition=o,fe=t,(fe&6)===0&&Kt()}}function Ui(){st=Qo.current,Se(Qo)}function yo(e,t){e.finishedWork=null,e.finishedLanes=0;var o=e.timeoutHandle;if(o!==-1&&(e.timeoutHandle=-1,Cf(o)),Pe!==null)for(o=Pe.return;o!==null;){var n=o;switch(ei(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&mr();break;case 3:Vo(),Se(Xe),Se(He),pi();break;case 5:di(n);break;case 4:Vo();break;case 13:Se(Ce);break;case 19:Se(Ce);break;case 10:ii(n.type._context);break;case 22:case 23:Ui()}o=o.return}if(Oe=e,Pe=e=no(e.current,null),Be=st=t,_e=0,qn=null,Di=Or=vo=0,et=Tn=null,mo!==null){for(t=0;t<mo.length;t++)if(o=mo[t],n=o.interleaved,n!==null){o.interleaved=null;var a=n.next,i=o.pending;if(i!==null){var u=i.next;i.next=a,n.next=u}o.pending=n}mo=null}return e}function dc(e,t){do{var o=Pe;try{if(ai(),Er.current=Ar,Nr){for(var n=Ee.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}Nr=!1}if(go=0,Re=Te=Ee=null,Nn=!1,Fn=0,Oi.current=null,o===null||o.return===null){_e=1,qn=t,Pe=null;break}e:{var i=e,u=o.return,p=o,h=t;if(t=Be,p.flags|=32768,h!==null&&typeof h=="object"&&typeof h.then=="function"){var j=h,q=p,T=q.tag;if((q.mode&1)===0&&(T===0||T===11||T===15)){var A=q.alternate;A?(q.updateQueue=A.updateQueue,q.memoizedState=A.memoizedState,q.lanes=A.lanes):(q.updateQueue=null,q.memoizedState=null)}var I=Ru(u);if(I!==null){I.flags&=-257,Ou(I,u,p,i,t),I.mode&1&&_u(i,j,t),t=I,h=j;var V=t.updateQueue;if(V===null){var Q=new Set;Q.add(h),t.updateQueue=Q}else V.add(h);break e}else{if((t&1)===0){_u(i,j,t),Qi();break e}h=Error(s(426))}}else if(je&&p.mode&1){var Me=Ru(u);if(Me!==null){(Me.flags&65536)===0&&(Me.flags|=256),Ou(Me,u,p,i,t),ni($o(h,p));break e}}i=h=$o(h,p),_e!==4&&(_e=2),Tn===null?Tn=[i]:Tn.push(i),i=u;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var x=qu(i,h,t);iu(i,x);break e;case 1:p=h;var g=i.type,w=i.stateNode;if((i.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(Zt===null||!Zt.has(w)))){i.flags|=65536,t&=-t,i.lanes|=t;var O=Tu(i,p,t);iu(i,O);break e}}i=i.return}while(i!==null)}mc(o)}catch(W){t=W,Pe===o&&o!==null&&(Pe=o=o.return);continue}break}while(!0)}function fc(){var e=Rr.current;return Rr.current=Ar,e===null?Ar:e}function Qi(){(_e===0||_e===3||_e===2)&&(_e=4),Oe===null||(vo&268435455)===0&&(Or&268435455)===0||oo(Oe,Be)}function Vr(e,t){var o=fe;fe|=2;var n=fc();(Oe!==e||Be!==t)&&(Dt=null,yo(e,t));do try{Yf();break}catch(a){dc(e,a)}while(!0);if(ai(),fe=o,Rr.current=n,Pe!==null)throw Error(s(261));return Oe=null,Be=0,_e}function Yf(){for(;Pe!==null;)pc(Pe)}function Xf(){for(;Pe!==null&&!wd();)pc(Pe)}function pc(e){var t=vc(e.alternate,e,st);e.memoizedProps=e.pendingProps,t===null?mc(e):Pe=t,Oi.current=null}function mc(e){var t=e;do{var o=t.alternate;if(e=t.return,(t.flags&32768)===0){if(o=Vf(o,t,st),o!==null){Pe=o;return}}else{if(o=$f(o,t),o!==null){o.flags&=32767,Pe=o;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_e=6,Pe=null;return}}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);_e===0&&(_e=5)}function bo(e,t,o){var n=ve,a=pt.transition;try{pt.transition=null,ve=1,Jf(e,t,o,n)}finally{pt.transition=a,ve=n}return null}function Jf(e,t,o,n){do Go();while(eo!==null);if((fe&6)!==0)throw Error(s(327));o=e.finishedWork;var a=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=o.lanes|o.childLanes;if(Md(e,i),e===Oe&&(Pe=Oe=null,Be=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ir||(Ir=!0,xc(Wn,function(){return Go(),null})),i=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||i){i=pt.transition,pt.transition=null;var u=ve;ve=1;var p=fe;fe|=4,Oi.current=null,Qf(e,o),rc(o,e),xf(Qa),er=!!Ua,Qa=Ua=null,e.current=o,Wf(o),Sd(),fe=p,ve=u,pt.transition=i}else e.current=o;if(Ir&&(Ir=!1,eo=e,Lr=a),i=e.pendingLanes,i===0&&(Zt=null),Cd(o.stateNode),tt(e,Ae()),t!==null)for(n=e.onRecoverableError,o=0;o<t.length;o++)a=t[o],n(a.value,{componentStack:a.stack,digest:a.digest});if(Dr)throw Dr=!1,e=Li,Li=null,e;return(Lr&1)!==0&&e.tag!==0&&Go(),i=e.pendingLanes,(i&1)!==0?e===Bi?_n++:(_n=0,Bi=e):_n=0,Kt(),null}function Go(){if(eo!==null){var e=ol(Lr),t=pt.transition,o=ve;try{if(pt.transition=null,ve=16>e?16:e,eo===null)var n=!1;else{if(e=eo,eo=null,Lr=0,(fe&6)!==0)throw Error(s(331));var a=fe;for(fe|=4,B=e.current;B!==null;){var i=B,u=i.child;if((B.flags&16)!==0){var p=i.deletions;if(p!==null){for(var h=0;h<p.length;h++){var j=p[h];for(B=j;B!==null;){var q=B;switch(q.tag){case 0:case 11:case 15:Pn(8,q,i)}var T=q.child;if(T!==null)T.return=q,B=T;else for(;B!==null;){q=B;var A=q.sibling,I=q.return;if(Zu(q),q===j){B=null;break}if(A!==null){A.return=I,B=A;break}B=I}}}var V=i.alternate;if(V!==null){var Q=V.child;if(Q!==null){V.child=null;do{var Me=Q.sibling;Q.sibling=null,Q=Me}while(Q!==null)}}B=i}}if((i.subtreeFlags&2064)!==0&&u!==null)u.return=i,B=u;else e:for(;B!==null;){if(i=B,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Pn(9,i,i.return)}var x=i.sibling;if(x!==null){x.return=i.return,B=x;break e}B=i.return}}var g=e.current;for(B=g;B!==null;){u=B;var w=u.child;if((u.subtreeFlags&2064)!==0&&w!==null)w.return=u,B=w;else e:for(u=g;B!==null;){if(p=B,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:_r(9,p)}}catch(W){ze(p,p.return,W)}if(p===u){B=null;break e}var O=p.sibling;if(O!==null){O.return=p.return,B=O;break e}B=p.return}}if(fe=a,Kt(),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Gn,e)}catch{}n=!0}return n}finally{ve=o,pt.transition=t}}return!1}function hc(e,t,o){t=$o(o,t),t=qu(e,t,1),e=Xt(e,t,1),t=Ge(),e!==null&&(rn(e,1,t),tt(e,t))}function ze(e,t,o){if(e.tag===3)hc(e,e,o);else for(;t!==null;){if(t.tag===3){hc(t,e,o);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Zt===null||!Zt.has(n))){e=$o(o,e),e=Tu(t,e,1),t=Xt(t,e,1),e=Ge(),t!==null&&(rn(t,1,e),tt(t,e));break}}t=t.return}}function Zf(e,t,o){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&o,Oe===e&&(Be&o)===o&&(_e===4||_e===3&&(Be&130023424)===Be&&500>Ae()-Ii?yo(e,0):Di|=o),tt(e,t)}function gc(e,t){t===0&&((e.mode&1)===0?t=1:(t=Yn,Yn<<=1,(Yn&130023424)===0&&(Yn=4194304)));var o=Ge();e=_t(e,t),e!==null&&(rn(e,t,o),tt(e,o))}function ep(e){var t=e.memoizedState,o=0;t!==null&&(o=t.retryLane),gc(e,o)}function tp(e,t){var o=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(o=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(s(314))}n!==null&&n.delete(t),gc(e,o)}var vc;vc=function(e,t,o){if(e!==null)if(e.memoizedProps!==t.pendingProps||Xe.current)Ze=!0;else{if((e.lanes&o)===0&&(t.flags&128)===0)return Ze=!1,Hf(e,t,o);Ze=(e.flags&131072)!==0}else Ze=!1,je&&(t.flags&1048576)!==0&&Yl(t,xr,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;qr(e,t),e=t.pendingProps;var a=Ro(t,He.current);Ho(t,o),a=gi(null,t,n,e,a,o);var i=vi();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(n)?(i=!0,hr(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ui(t),a.updater=Mr,t.stateNode=a,a._reactInternals=t,ki(t,n,e,o),t=Ni(null,t,n,!0,i,o)):(t.tag=0,je&&i&&Za(t),We(null,t,a,o),t=t.child),t;case 16:n=t.elementType;e:{switch(qr(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=np(n),e=yt(n,e),a){case 0:t=Ei(null,t,n,e,o);break e;case 1:t=Vu(null,t,n,e,o);break e;case 11:t=Du(null,t,n,e,o);break e;case 14:t=Iu(null,t,n,yt(n.type,e),o);break e}throw Error(s(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:yt(n,a),Ei(e,t,n,a,o);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:yt(n,a),Vu(e,t,n,a,o);case 3:e:{if($u(t),e===null)throw Error(s(387));n=t.pendingProps,i=t.memoizedState,a=i.element,au(e,t),jr(t,n,null,o);var u=t.memoizedState;if(n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=$o(Error(s(423)),t),t=Uu(e,t,n,o,a);break e}else if(n!==a){a=$o(Error(s(424)),t),t=Uu(e,t,n,o,a);break e}else for(it=Qt(t.stateNode.containerInfo.firstChild),at=t,je=!0,xt=null,o=nu(t,null,n,o),t.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Io(),n===a){t=Ot(e,t,o);break e}We(e,t,n,o)}t=t.child}return t;case 5:return lu(t),e===null&&oi(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,u=a.children,Wa(n,a)?u=null:i!==null&&Wa(n,i)&&(t.flags|=32),Hu(e,t),We(e,t,u,o),t.child;case 6:return e===null&&oi(t),null;case 13:return Qu(e,t,o);case 4:return ci(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Lo(t,null,n,o):We(e,t,n,o),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:yt(n,a),Du(e,t,n,a,o);case 7:return We(e,t,t.pendingProps,o),t.child;case 8:return We(e,t,t.pendingProps.children,o),t.child;case 12:return We(e,t,t.pendingProps.children,o),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,u=a.value,be(wr,n._currentValue),n._currentValue=u,i!==null)if(vt(i.value,u)){if(i.children===a.children&&!Xe.current){t=Ot(e,t,o);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var p=i.dependencies;if(p!==null){u=i.child;for(var h=p.firstContext;h!==null;){if(h.context===n){if(i.tag===1){h=Rt(-1,o&-o),h.tag=2;var j=i.updateQueue;if(j!==null){j=j.shared;var q=j.pending;q===null?h.next=h:(h.next=q.next,q.next=h),j.pending=h}}i.lanes|=o,h=i.alternate,h!==null&&(h.lanes|=o),si(i.return,o,t),p.lanes|=o;break}h=h.next}}else if(i.tag===10)u=i.type===t.type?null:i.child;else if(i.tag===18){if(u=i.return,u===null)throw Error(s(341));u.lanes|=o,p=u.alternate,p!==null&&(p.lanes|=o),si(u,o,t),u=i.sibling}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===t){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}We(e,t,a.children,o),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,Ho(t,o),a=dt(a),n=n(a),t.flags|=1,We(e,t,n,o),t.child;case 14:return n=t.type,a=yt(n,t.pendingProps),a=yt(n.type,a),Iu(e,t,n,a,o);case 15:return Lu(e,t,t.type,t.pendingProps,o);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:yt(n,a),qr(e,t),t.tag=1,Je(n)?(e=!0,hr(t)):e=!1,Ho(t,o),Mu(t,n,a),ki(t,n,a,o),Ni(null,t,n,!0,e,o);case 19:return Gu(e,t,o);case 22:return Bu(e,t,o)}throw Error(s(156,t.tag))};function xc(e,t){return Xs(e,t)}function op(e,t,o,n){this.tag=e,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mt(e,t,o,n){return new op(e,t,o,n)}function Wi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function np(e){if(typeof e=="function")return Wi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===lt)return 11;if(e===xe)return 14}return 2}function no(e,t){var o=e.alternate;return o===null?(o=mt(e.tag,t,e.key,e.mode),o.elementType=e.elementType,o.type=e.type,o.stateNode=e.stateNode,o.alternate=e,e.alternate=o):(o.pendingProps=t,o.type=e.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=e.flags&14680064,o.childLanes=e.childLanes,o.lanes=e.lanes,o.child=e.child,o.memoizedProps=e.memoizedProps,o.memoizedState=e.memoizedState,o.updateQueue=e.updateQueue,t=e.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},o.sibling=e.sibling,o.index=e.index,o.ref=e.ref,o}function $r(e,t,o,n,a,i){var u=2;if(n=e,typeof e=="function")Wi(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case de:return wo(o.children,a,i,t);case L:u=8,a|=8;break;case U:return e=mt(12,o,t,a|2),e.elementType=U,e.lanes=i,e;case Qe:return e=mt(13,o,t,a),e.elementType=Qe,e.lanes=i,e;case re:return e=mt(19,o,t,a),e.elementType=re,e.lanes=i,e;case Fe:return Ur(o,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ce:u=10;break e;case te:u=9;break e;case lt:u=11;break e;case xe:u=14;break e;case Ye:u=16,n=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=mt(u,o,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function wo(e,t,o,n){return e=mt(7,e,n,t),e.lanes=o,e}function Ur(e,t,o,n){return e=mt(22,e,n,t),e.elementType=Fe,e.lanes=o,e.stateNode={isHidden:!1},e}function Gi(e,t,o){return e=mt(6,e,null,t),e.lanes=o,e}function Ki(e,t,o){return t=mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=o,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function rp(e,t,o,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Sa(0),this.expirationTimes=Sa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sa(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Yi(e,t,o,n,a,i,u,p,h){return e=new rp(e,t,o,p,h),t===1?(t=1,i===!0&&(t|=8)):t=0,i=mt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ui(i),e}function ap(e,t,o){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ee,key:n==null?null:""+n,children:e,containerInfo:t,implementation:o}}function yc(e){if(!e)return Gt;e=e._reactInternals;e:{if(lo(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var o=e.type;if(Je(o))return Wl(e,o,t)}return t}function bc(e,t,o,n,a,i,u,p,h){return e=Yi(o,n,!0,e,a,i,u,p,h),e.context=yc(null),o=e.current,n=Ge(),a=to(o),i=Rt(n,a),i.callback=t??null,Xt(o,i,a),e.current.lanes=a,rn(e,a,n),tt(e,n),e}function Qr(e,t,o,n){var a=t.current,i=Ge(),u=to(a);return o=yc(o),t.context===null?t.context=o:t.pendingContext=o,t=Rt(i,u),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Xt(a,t,u),e!==null&&(St(e,a,u,i),kr(e,a,u)),u}function Wr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function wc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var o=e.retryLane;e.retryLane=o!==0&&o<t?o:t}}function Xi(e,t){wc(e,t),(e=e.alternate)&&wc(e,t)}function ip(){return null}var Sc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ji(e){this._internalRoot=e}Gr.prototype.render=Ji.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Qr(e,t,null,null)},Gr.prototype.unmount=Ji.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xo(function(){Qr(null,e,null,null)}),t[Mt]=null}};function Gr(e){this._internalRoot=e}Gr.prototype.unstable_scheduleHydration=function(e){if(e){var t=al();e={blockedOn:null,target:e,priority:t};for(var o=0;o<Vt.length&&t!==0&&t<Vt[o].priority;o++);Vt.splice(o,0,e),o===0&&ll(e)}};function Zi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Kr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function kc(){}function sp(e,t,o,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var j=Wr(u);i.call(j)}}var u=bc(t,n,e,0,null,!1,!1,"",kc);return e._reactRootContainer=u,e[Mt]=u.current,yn(e.nodeType===8?e.parentNode:e),xo(),u}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var p=n;n=function(){var j=Wr(h);p.call(j)}}var h=Yi(e,0,!1,null,null,!1,!1,"",kc);return e._reactRootContainer=h,e[Mt]=h.current,yn(e.nodeType===8?e.parentNode:e),xo(function(){Qr(t,h,o,n)}),h}function Yr(e,t,o,n,a){var i=o._reactRootContainer;if(i){var u=i;if(typeof a=="function"){var p=a;a=function(){var h=Wr(u);p.call(h)}}Qr(t,u,e,a)}else u=sp(o,t,e,a,n);return Wr(u)}nl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var o=nn(t.pendingLanes);o!==0&&(ka(t,o|1),tt(t,Ae()),(fe&6)===0&&(Wo=Ae()+500,Kt()))}break;case 13:xo(function(){var n=_t(e,1);if(n!==null){var a=Ge();St(n,e,1,a)}}),Xi(e,1)}},ja=function(e){if(e.tag===13){var t=_t(e,134217728);if(t!==null){var o=Ge();St(t,e,134217728,o)}Xi(e,134217728)}},rl=function(e){if(e.tag===13){var t=to(e),o=_t(e,t);if(o!==null){var n=Ge();St(o,e,t,n)}Xi(e,t)}},al=function(){return ve},il=function(e,t){var o=ve;try{return ve=e,t()}finally{ve=o}},ga=function(e,t,o){switch(t){case"input":if(la(e,o),t=o.name,o.type==="radio"&&t!=null){for(o=e;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<o.length;t++){var n=o[t];if(n!==e&&n.form===e.form){var a=pr(n);if(!a)throw Error(s(90));As(n),la(n,a)}}}break;case"textarea":_s(e,o);break;case"select":t=o.value,t!=null&&jo(e,!!o.multiple,t,!1)}},$s=$i,Us=xo;var lp={usingClientEntryPoint:!1,Events:[Sn,To,pr,Hs,Vs,$i]},Rn={findFiberByHostInstance:uo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},up={bundleType:Rn.bundleType,version:Rn.version,rendererPackageName:Rn.rendererPackageName,rendererConfig:Rn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ae.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ks(e),e===null?null:e.stateNode},findFiberByHostInstance:Rn.findFiberByHostInstance||ip,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xr.isDisabled&&Xr.supportsFiber)try{Gn=Xr.inject(up),jt=Xr}catch{}}return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lp,ot.createPortal=function(e,t){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zi(t))throw Error(s(200));return ap(e,t,null,o)},ot.createRoot=function(e,t){if(!Zi(e))throw Error(s(299));var o=!1,n="",a=Sc;return t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Yi(e,1,!1,null,null,o,!1,n,a),e[Mt]=t.current,yn(e.nodeType===8?e.parentNode:e),new Ji(t)},ot.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Ks(t),e=e===null?null:e.stateNode,e},ot.flushSync=function(e){return xo(e)},ot.hydrate=function(e,t,o){if(!Kr(t))throw Error(s(200));return Yr(null,e,t,!0,o)},ot.hydrateRoot=function(e,t,o){if(!Zi(e))throw Error(s(405));var n=o!=null&&o.hydratedSources||null,a=!1,i="",u=Sc;if(o!=null&&(o.unstable_strictMode===!0&&(a=!0),o.identifierPrefix!==void 0&&(i=o.identifierPrefix),o.onRecoverableError!==void 0&&(u=o.onRecoverableError)),t=bc(t,null,e,1,o??null,a,!1,i,u),e[Mt]=t.current,yn(e),n)for(e=0;e<n.length;e++)o=n[e],a=o._getVersion,a=a(o._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[o,a]:t.mutableSourceEagerHydrationData.push(o,a);return new Gr(t)},ot.render=function(e,t,o){if(!Kr(t))throw Error(s(200));return Yr(null,e,t,!1,o)},ot.unmountComponentAtNode=function(e){if(!Kr(e))throw Error(s(40));return e._reactRootContainer?(xo(function(){Yr(null,null,e,!1,function(){e._reactRootContainer=null,e[Mt]=null})}),!0):!1},ot.unstable_batchedUpdates=$i,ot.unstable_renderSubtreeIntoContainer=function(e,t,o,n){if(!Kr(o))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Yr(e,t,o,!1,n)},ot.version="18.3.1-next-f1338f8080-20240426",ot}var Pc;function jp(){if(Pc)return ns.exports;Pc=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(l){console.error(l)}}return r(),ns.exports=kp(),ns.exports}var qc;function Cp(){if(qc)return Jr;qc=1;var r=jp();return Jr.createRoot=r.createRoot,Jr.hydrateRoot=r.hydrateRoot,Jr}var Ep=Cp();const Np=Qc(Ep),Fp="Em breve. A versão em inglês ainda está em reunião de alinhamento.";function Ln(){const[r,l]=$.useState(!1);return c.jsxs("span",{style:{position:"relative",display:"inline-block"},onMouseEnter:()=>l(!0),onMouseLeave:()=>l(!1),children:[c.jsx("button",{type:"button",className:"lang-button","aria-disabled":"true","aria-describedby":"aviso-en",onClick:()=>l(s=>!s),onFocus:()=>l(!0),onBlur:()=>l(!1),style:{opacity:.55,cursor:"help"},children:"EN"}),r&&c.jsx("span",{id:"aviso-en",role:"tooltip",style:{position:"absolute",top:"calc(100% + 6px)",right:0,zIndex:60,width:210,background:"#ffffe1",color:"#000",border:"1px solid #000",padding:"4px 6px",fontSize:11,fontFamily:"Tahoma, Arial, sans-serif",lineHeight:1.3,textAlign:"left",boxShadow:"2px 2px 0 rgba(0,0,0,.25)",whiteSpace:"normal"},children:Fp})]})}const zp=["aviso","atualizar","historico","bloco-notas"];function Ne({nome:r,tamanho:l=16,className:s,style:f}){return c.jsx("img",{src:`./icones/${r}.png`,alt:"","aria-hidden":"true",width:l,height:l,className:s,style:{imageRendering:l>=32||zp.includes(r)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...f}})}function Ap(){const[r,l]=$.useState(0),[s,f]=$.useState(0),[d,m]=$.useState(!0),[y,S]=$.useState(!0),[b,k]=$.useState("pt"),F=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return $.useEffect(()=>{const M=setInterval(()=>{l(R=>R>=100?(clearInterval(M),100):R+1)},100),C=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],z=setInterval(()=>{l(R=>{const ne=C.find(X=>R>=X.progress&&s<X.index);return ne&&f(ne.index),R})},100),N=setInterval(()=>{m(R=>!R)},300),_=setInterval(()=>{S(R=>!R)},500);return()=>{clearInterval(M),clearInterval(z),clearInterval(N),clearInterval(_)}},[s]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>k("pt"),className:`lang-button ${b==="pt"?"active":""}`,children:"PT"}),c.jsx(Ln,{})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:F[s]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${r}%`}})}),c.jsxs("div",{className:`progress-percentage ${y?"visible":"invisible"}`,children:[r,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(Ne,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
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
 */const Mp=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Pp=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(l,s,f)=>f?f.toUpperCase():s.toLowerCase()),Tc=r=>{const l=Pp(r);return l.charAt(0).toUpperCase()+l.slice(1)},Wc=(...r)=>r.filter((l,s,f)=>!!l&&l.trim()!==""&&f.indexOf(l)===s).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=$.forwardRef(({color:r="currentColor",size:l=24,strokeWidth:s=2,absoluteStrokeWidth:f,className:d="",children:m,iconNode:y,...S},b)=>$.createElement("svg",{ref:b,...qp,width:l,height:l,stroke:r,strokeWidth:f?Number(s)*24/Number(l):s,className:Wc("lucide",d),...S},[...y.map(([k,F])=>$.createElement(k,F)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=(r,l)=>{const s=$.forwardRef(({className:f,...d},m)=>$.createElement(Tp,{ref:m,iconNode:l,className:Wc(`lucide-${Mp(Tc(r))}`,`lucide-${r}`,f),...d}));return s.displayName=Tc(r),s};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Gc=Ie("arrow-left",_p);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],Op=Ie("battery",Rp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ws=Ie("check",Dp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],Lp=Ie("coffee",Ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Hp=Ie("copy",Bp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],$p=Ie("handshake",Vp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Qp=Ie("history",Up);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],Gp=Ie("image",Wp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Ss=Ie("loader-circle",Kp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],Xp=Ie("pen-tool",Yp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Zp=Ie("refresh-cw",Jp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],tm=Ie("shuffle",em);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],io=Ie("sparkles",om);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],rm=Ie("triangle-alert",nm);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],im=Ie("volume-2",am);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],lm=Ie("wand-sparkles",sm);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Kc=Ie("x",um);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],dm=Ie("zap",cm),is="4iisysmwB_k",aa=typeof window<"u"&&(window.location.hostname.endsWith("github.io")||window.location.hostname==="localhost"),ps="simulador-vinheta-muda",fm=4e3,pm=15e3,mm=3e3,hm=13e3,_c=900,ms=new Set,ks=r=>ms.forEach(l=>l(r)),Zr=()=>{try{return localStorage.getItem(ps)==="1"}catch{return!1}},gm=r=>{try{r?localStorage.setItem(ps,"1"):localStorage.removeItem(ps)}catch{}};function js(r){!aa||Zr()||ks({tipo:"tocar",modo:r})}function Rc(){!aa||Zr()||ks({tipo:"aquecer"})}function Yc(r){ks({tipo:"parar",modo:r})}function vm({mostrarCaixa:r=!0}){const[l,s]=$.useState(null),[f,d]=$.useState(Zr),m=$.useRef(null),y=$.useRef(!1),S=$.useRef(0),b=$.useRef([]),k=$.useRef([]),F=$.useRef(!1),M=$.useRef(null),C=()=>{b.current.forEach(clearTimeout),b.current=[]},z=(L,U)=>{b.current.push(window.setTimeout(U,L))},N=(L,U=[])=>{var ce,te;return(te=(ce=m.current)==null?void 0:ce.contentWindow)==null?void 0:te.postMessage(JSON.stringify({event:"command",func:L,args:U}),"*")},_=()=>{k.current.forEach(clearTimeout),k.current=[]},R=()=>{if(F.current||M.current)return;F.current=!0;const L=(ce,te)=>{k.current.push(window.setTimeout(te,ce))},U=()=>{N("mute"),N("playVideo")};L(y.current?0:1e3,U),L(y.current?500:1500,()=>N("playVideo")),L(y.current?4e3:5e3,()=>{N("pauseVideo"),N("seekTo",[0,!0])})},ne=()=>{_(),N("seekTo",[0,!0]),N("setVolume",[100]),N("unMute"),N("playVideo"),z(400,()=>N("playVideo")),z(1200,()=>N("playVideo"))},X=L=>{C();const U=()=>{N("pauseVideo"),N("setVolume",[100]),M.current=null,s(null)};if(!L){U();return}const ce=9;for(let te=1;te<=ce;te++)z(_c/ce*te,()=>N("setVolume",[Math.round(100*(1-te/ce))]));z(_c+50,U)},ie=L=>{C(),M.current=L,S.current=Date.now(),s(L),y.current?ne():z(800,ne)};$.useEffect(()=>{const L=()=>d(Zr());return window.addEventListener("som-mudou",L),()=>window.removeEventListener("som-mudou",L)},[]),$.useEffect(()=>{const L=U=>{if(U.tipo==="aquecer"){R();return}if(U.tipo==="tocar"){if(M.current==="manual")return;ie(U.modo),U.modo==="easter"&&z(mm,()=>X(!0)),U.modo==="gerar"&&z(pm,()=>X(!0)),U.modo==="abertura"&&z(hm,()=>X(!0))}else if(!U.modo||U.modo===M.current){const ce=U.modo==="gerar"?Math.max(0,fm-(Date.now()-S.current)):0;C(),z(ce,()=>X(!0))}};return ms.add(L),()=>{ms.delete(L),C(),_()}},[]);const ae={position:"fixed",left:12,bottom:12,zIndex:50,display:"flex",alignItems:"center",gap:6,padding:"4px 10px",fontSize:12,fontFamily:"Tahoma, Arial, sans-serif",background:"#c0c0c0",color:"#000",border:"2px outset #fff",cursor:"pointer",textDecoration:"none"},Z=L=>{gm(L),d(L),L&&l&&X(!1)},ee=c.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},title:"Desliga a vinheta e os barulhinhos",children:[c.jsx("input",{type:"checkbox",checked:f,onChange:L=>Z(L.target.checked)}),"Sem som"]});if(!aa)return c.jsxs("div",{style:{...ae,cursor:"default",gap:12},children:[ee,c.jsxs("a",{href:`https://www.youtube.com/watch?v=${is}`,target:"_blank",rel:"noopener noreferrer",style:{display:"flex",alignItems:"center",gap:4,color:"#000"},title:"Abre a vinheta no YouTube",children:[c.jsx(im,{size:14})," Vinheta (abre no YouTube)"]})]});const de=typeof window<"u"?encodeURIComponent(window.location.origin):"";return c.jsxs(c.Fragment,{children:[r&&c.jsx("div",{style:{...ae,cursor:"default"},children:ee}),c.jsx("iframe",{ref:m,title:"Vinheta do The Office",src:`https://www.youtube-nocookie.com/embed/${is}?enablejsapi=1&playsinline=1&loop=1&playlist=${is}&origin=${de}`,allow:"autoplay; encrypted-media",onLoad:()=>{var L,U;(U=(L=m.current)==null?void 0:L.contentWindow)==null||U.postMessage(JSON.stringify({event:"listening",id:"vinheta"}),"*"),window.setTimeout(()=>{y.current=!0},500)},style:{position:"fixed",width:1,height:1,left:-10,bottom:-10,border:0,opacity:0,pointerEvents:"none"}})]})}const Xc='Tahoma, "MS Sans Serif", Arial, sans-serif',ss={background:"#c0c0c0",color:"#000",fontFamily:Xc,fontSize:13,padding:"6px 18px",cursor:"pointer",minWidth:120,borderTop:"2px solid #fff",borderLeft:"2px solid #fff",borderRight:"2px solid #404040",borderBottom:"2px solid #404040",boxShadow:"inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf"};function xm({onLigar:r}){const[l,s]=$.useState(!0);$.useEffect(()=>{const d=setInterval(()=>s(m=>!m),530);return()=>clearInterval(d)},[]);const f=d=>{xp(!d),d&&(aa?js("abertura"):yp()),r()};return c.jsxs("div",{className:"min-h-screen flex flex-col items-center justify-center p-4",style:{position:"relative",overflow:"hidden",background:"radial-gradient(ellipse at center, #1a1a2e 0%, #050508 70%, #000 100%)"},children:[c.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:2,background:"repeating-linear-gradient(0deg, rgba(0,0,0,.28) 0px, rgba(0,0,0,.28) 1px, transparent 1px, transparent 3px)"}}),c.jsxs("div",{style:{position:"relative",zIndex:1,width:"min(520px, 92vw)"},children:[c.jsxs("pre",{style:{color:"#33ff66",textShadow:"0 0 6px #33ff66",fontFamily:'"Courier New", monospace',fontSize:13,lineHeight:1.5,margin:"0 0 18px",whiteSpace:"pre-wrap"},children:[`Memória emocional: 640K (deve bastar pra qualquer um)
Verificando planilhas de sentimento.... OK
Procurando café na copa................ NÃO ENCONTRADO

C:\\AFETO> ligar.exe`,c.jsx("span",{style:{visibility:l?"visible":"hidden"},children:"█"})]}),c.jsxs("div",{role:"dialog","aria-labelledby":"titulo-ligar",style:{background:"#c0c0c0",fontFamily:Xc,borderTop:"2px solid #dfdfdf",borderLeft:"2px solid #dfdfdf",borderRight:"2px solid #000",borderBottom:"2px solid #000",boxShadow:"0 0 40px rgba(120,140,255,.25)"},children:[c.jsxs("div",{id:"titulo-ligar",style:{background:"linear-gradient(90deg, #000080, #1084d0)",color:"#fff",fontWeight:"bold",fontSize:12,padding:"3px 6px",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[c.jsx("span",{children:"Simulador de afeto corporativo™ 2000"}),c.jsx("span",{"aria-hidden":"true",style:{...ss,minWidth:0,padding:"0 5px",fontSize:10,lineHeight:"14px",cursor:"default"},children:"×"})]}),c.jsxs("div",{style:{padding:16,display:"flex",gap:14,alignItems:"flex-start"},children:[c.jsx(Ne,{nome:"globo",tamanho:32}),c.jsxs("div",{style:{fontSize:13,lineHeight:1.45,color:"#000"},children:["O sistema de afeto está desligado.",c.jsx("br",{}),"Deseja ligar o computador agora?"]})]}),c.jsxs("div",{style:{display:"flex",gap:8,justifyContent:"center",padding:"0 16px 16px",flexWrap:"wrap"},children:[c.jsx("button",{type:"button",autoFocus:!0,onClick:()=>f(!0),style:{...ss,fontWeight:"bold",outline:"1px dotted #000",outlineOffset:-5},children:"Ligar"}),c.jsx("button",{type:"button",onClick:()=>f(!1),style:ss,children:"Ligar sem som"})]})]})]})]})}function ym(r,l,s){if(!r||!(Math.random()>.4))return null;if(r==="tech")if(l>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
e sustentando sistemas (e pessoas)`,`Hoje não tem deploy.
Só comemoração.
Aproveita`,`Seguimos admirando sua capacidade de fazer funcionar
mesmo quando nada colabora`,`Hoje o código pode esperar.
Você, não`,`Parabéns!
Mais um ano mantendo sistemas e pessoas funcionando`,`Seguimos confiando em você
quando tudo quebra`,`Hoje não tem bug.
Só bolo`,`Valeu por resolver problemas
que ninguém vê, mas todo mundo sente`,`Feliz aniversário.
Que hoje nada vá pra produção`];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Parabéns!
Mais um ano mantendo o código rodando
e a sanidade funcionando`,`Hoje é dia de comemorar quem resolve bugs da vida
e do sistema`,`Hoje não tem deploy.
Só comemoração`,`Parabéns!
Mais um ano mantendo sistemas funcionando`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje não tem bug.
Só bolo`,`Feliz aniversário.
Que hoje nada quebre`];return d[Math.floor(Math.random()*d.length)]}if(r==="design")if(l>70){const d=[`Hoje é permitido não iterar.
Só comemorar`,`Valeu por transformar ideias soltas
em algo que faz sentido`,`Parabéns!
Você entrega experiência
mesmo quando o briefing não ajuda`,`Hoje não tem feedback.
Só reconhecimento`,`Parabéns por continuar criando
mesmo quando o briefing muda`,"Valeu por insistir em fazer sentido","Hoje é permitido gostar do resultado final",`Você melhora a experiência
inclusive fora da tela`,"Seguimos admirando sua paciência criativa"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Parabéns por fazer as coisas funcionarem
e ainda ficarem bonitas`,`Hoje é sobre você.
O feedback pode esperar`,`Hoje não tem feedback.
Só reconhecimento`,"Parabéns por continuar criando"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje é permitido não iterar",`Hoje não tem feedback.
Só comemoração`];return d[Math.floor(Math.random()*d.length)]}if(r==="marketing")if(l>70){const d=[`Hoje a métrica é simples:
seu impacto é alto`,`Parabéns!
Seguimos contando com você
pra transformar ideia em resultado`,`Esse aniversário tem bom engajamento.
Justíssimo`,"Hoje o alcance é humano","Essa data performa bem",`Parabéns!
Seu impacto segue acima da média`,`Hoje a métrica é simples:
você faz falta quando não está`,"Seguimos contando com seu olhar estratégico","Esse aniversário tem ROI emocional positivo"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Parabéns!
Hoje o resultado que importa é você existir aqui`,"Performance humana em alta.","Essa data performa bem","Hoje o alcance é humano",`Parabéns!
Seu impacto segue acima da média`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje a métrica é simples:
parabéns`,"Essa data performa bem"];return d[Math.floor(Math.random()*d.length)]}if(r==="comunicacao")if(l>70){const d=[`Hoje o texto é simples:
parabéns`,`Valeu por escolher palavras
mesmo quando o contexto é caótico`,`Hoje a mensagem é curta,
mas sincera`,"Hoje o texto é direto: parabéns",`Valeu por escolher palavras
quando o silêncio seria mais fácil`,"Você melhora a conversa","Hoje não precisa revisar nada","Seguimos aprendendo com sua forma de comunicar",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Hoje o texto é simples:
parabéns`,"Você melhora a conversa","Hoje não precisa revisar nada",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje o texto é simples:
parabéns`,`Hoje a mensagem é curta,
mas sincera`];return d[Math.floor(Math.random()*d.length)]}if(r==="agencia")if(l>70){const d=[`Parabéns!
Mais um ano entregando ideia boa
dentro do prazo impossível`,`Hoje não tem refação.
Só bolo`,`Seguimos admirando sua criatividade
sob pressão`,`Hoje não é pra ontem.
É pra agora`,`Parabéns por criar sob pressão
com elegância questionável`,"Valeu por transformar caos em ideia",`Hoje não tem cliente.
Só comemoração`,"Seguimos respeitando sua criatividade funcional","Mais um ano sobrevivendo aos jobs"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Hoje não tem refação.
Só bolo`,"Parabéns por criar sob pressão",`Hoje não é pra ontem.
É pra agora`,"Mais um ano sobrevivendo aos jobs"];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje não tem refação.
Só comemoração`,`Hoje não é pra ontem.
É pra você`];return d[Math.floor(Math.random()*d.length)]}if(r==="gestao")if(l>70){const d=[`Parabéns!
Mais um ano equilibrando pessoas, prazos e expectativas`,`Hoje não precisa priorizar nada.
Só comemorar`,`Valeu por manter o rumo
quando tudo muda`,"Hoje não precisa alinhar nada","Parabéns por sustentar decisões difíceis","Valeu por equilibrar pessoas e prazos","Hoje o roadmap é simples: comemorar","Seguimos confiando no seu critério","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Hoje não precisa priorizar nada.
Só comemorar`,"Parabéns por sustentar decisões difíceis","Hoje o roadmap é simples: comemorar","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje não precisa priorizar nada","Hoje o roadmap é simples: você"];return d[Math.floor(Math.random()*d.length)]}if(r==="rh")if(l>70){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho também é gente","Parabéns por sustentar esse espaço de troca","Valeu por lembrar que trabalho é gente","Parabéns por sustentar escuta e presença","Hoje o processo é afeto","Seguimos reconhecendo seu impacto humano","Você melhora o clima. De verdade"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente","Você melhora o clima. De verdade","Hoje o processo é afeto"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente"];return d[Math.floor(Math.random()*d.length)]}if(r==="dados")if(l>70){const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar","Parabéns por transformar número em decisão",`Os dados confirmam:
você faz diferença`,`Hipótese validada:
merece comemoração`,"Hoje a evidência é emocional","Valeu por transformar número em sentido","Seguimos confiando na sua leitura","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Os dados confirmam:
você faz diferença por aqui`,`Hipótese confirmada:
trabalhar com você melhora o clima`,`Hipótese validada:
merece comemoração`,"Evidência suficiente pra comemorar","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar"];return d[Math.floor(Math.random()*d.length)]}if(r==="geral")if(l>70){const d=[`Hoje é sobre você.
O resto pode esperar`,`Feliz aniversário!
Seguimos juntos`,`Hoje é sobre você.
O resto espera`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui"];return d[Math.floor(Math.random()*d.length)]}else if(l>40){const d=[`Hoje é sobre você.
O resto pode esperar`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui",`Feliz aniversário.
De verdade`];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje a rotina pausa",`Feliz aniversário.
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const Jc={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:r=>`★ PARABÉNS, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
é aniversário de alguém que faz diferença por aqui.`,i:["m","a"]},{t:`Entre uma entrega e outra,
só passando pra dizer:
ainda bem que você existe nesse time.`,i:["b","m"]},{t:`Hoje o calendário lembrou,
mas o impacto você já vinha deixando.`,i:["m","a"]},{t:`Hoje é permitido reconhecer
o valor humano por trás das entregas.`,i:["b","m"]},{t:`Hoje o Outlook mandou lembrete.
O coração já sabia (mais ou menos).`,i:["m","a"]},"Hoje é dia de bolo de supermercado e sentimento sincero.",{t:"Mais um ano de você por aqui. O time agradece (o Teams também).",i:["m","a"]}],reconhecimento:[{t:`Valeu por dividir ideias, caos, café
e aquela sensação de "a gente resolve".`,i:["a"]},{t:"Valeu por somar, ensinar e dividir o caos.",i:["m","a"]},`Você faz o time funcionar melhor
do que o esperado.`,{t:`Você é a prova de que tem coisa que nenhuma IA substitui.
(Por enquanto.)`,i:["m","a"]},`Tem muito ChatGPT se achando Claude por aí.
Feliz aniversário pro original.`,`Mais um ano de entregas.
Obg Deus, obg você, obg Claude.`,{t:`Segundo dados não oficiais (conversas de corredor),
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
mesmo que o backlog discorde.`,`Pedi pra IA uma mensagem sincera de aniversário.
Ela disse que precisava de mais contexto. Eu também.`,{t:`Treinei um modelo com todas as suas mensagens no grupo.
Ele só responde "kkkk" e "pode ser".`,i:["a"]},`Pedi pro Claude comprar o bolo, puxar o parabéns
e não errar o seu nome.`,{t:'Você sobreviveu a mais um ano de "só uma alteração rápida".',i:["m","a"]},{t:`Mais um ano provando que dá pra ser competente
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
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(r,l)=>ym(r,l==="a"?80:l==="m"?50:20)},bm={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},wm={id:"natal",nome:"Natal",emoji:"🎄",titulo:r=>`★ FELIZ NATAL, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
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
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(r,l)=>{const s=bm[r];return s?s[Math.floor(Math.random()*s.length)]:null}},Sm=["seg"],km=["ter","qua","qui"],jm=["sex"],Cm=["sab","dom"],kt=r=>({t:r,d:Sm}),ao=r=>({t:r,d:km}),zt=r=>({t:r,d:jm}),At=r=>({t:r,d:Cm}),Ke=r=>({t:r,raro:!0}),ls=["BOM DIA E BOA SORTE PRA QUEM ESTÁ EM SP","BOM DIA PRA TODOS, MENOS PRO CÉU DE SP","BOM DIA PRA QUEM ACORDOU EM SP E NÃO TEVE ESCOLHA"],Em={seg:"BOA SEGUNDA",ter:"BOA TERÇA",qua:"BOA QUARTA",qui:"BOA QUINTA",sex:"BOA SEXTA",sab:"BOM SÁBADO",dom:"BOM DOMINGO"},Nm={id:"bomdia",nome:"Bom dia",emoji:"☕",semNome:!0,titulo:(r,l)=>{const s=(l==null?void 0:l.sorte)??Math.random(),f=/S\.?P\b|São Paulo|paulistano|conduções/.test((l==null?void 0:l.mensagem)??"");return s>=.88&&!f?`★ ${ls[Math.floor((s-.88)/.12*ls.length)%ls.length]} ★`:l!=null&&l.dia&&s<.5?`★ ${Em[l.dia]}! ★`:"★ BOM DIA, TIME! ★"},vibes:{"gratidao-maxima":{cumprimento:["Bom dia, time!","Bom dia, pessoal!",kt("Boa segunda, time!"),zt("Boa sexta, pessoal!"),At("Bom fim de semana, time!")],abertura:[kt("A segunda chegou sem pedir licença, mas a gente chegou junto."),kt("Começando a semana com a energia de quem já tomou dois cafés."),ao("Mais um dia de semana pra gente fazer caber no calendário."),ao("Meio de semana é o topo do morro, daqui pra frente é descida."),zt("Sexta, aquele dia em que todo mundo fica um pouquinho mais gentil no chat."),zt("Chegamos na sexta, e chegamos inteiros (quase)."),"Passando pra desejar um dia leve antes da primeira call.",At("Passando só pra desejar um fim de semana longe do notebook."),At("Sim, é fim de semana. Não, ninguém precisa responder.")],reconhecimento:["Valeu por fazer as manhãs daqui serem menos cinzas que a previsão do tempo.",'Que bom dividir a rotina com gente que responde "bom dia" de volta.',"Trabalhar com vocês é a parte boa do expediente (e do café da copa)."],comentario:[],fecho:["Que o dia seja leve e as reuniões, curtas.","Bora com tudo, mas com calma.","Bom trabalho pra todos nós.","Vamos juntos. Cada um na sua call, mas juntos."],piada:["E que hoje ninguém precise lembrar de {p}.","Um abraço especial pra quem ainda fala de {p}."]},"humor-acido":{cumprimento:["Bom dia.","Bom dia (ou quase).","Bom dia (dentro do possível)."],abertura:[kt("Segunda-feira, essa reunião recorrente que ninguém consegue recusar."),kt("Voltamos. Não por escolha, mas voltamos."),ao("Já estamos no meio da semana, e a pauta de segunda segue em aberto."),ao("Hoje é aquele dia da semana que ninguém lembra o nome."),zt('Hoje é sexta, então qualquer "rapidinho" depois das 16h será tratado como ameaça.'),zt('Sexta-feira: o dia em que o status muda pra "ausente" mais cedo.'),"Pra quem já abriu o e-mail e se arrependeu: força.",Ke("Abrindo os trabalhos de hoje com a energia de quem pegou duas conduções antes das 8h."),At("Se você está lendo isso no fim de semana, a gente precisa conversar."),At("Sim, é fim de semana. Não, isso não é uma demanda.")],reconhecimento:["Câmera opcional, café obrigatório.",'Lembrando que "alinhamento rápido" segue sem data pra acabar.',"Que bom que somos resilientes. Pelo menos é o que diz a avaliação de desempenho.","O Teams já está piscando. A gente finge que não viu por mais cinco minutos.","Prompt do dia: faça tudo, não cometa erros e entregue até as 18h.",'Lembrete: seguimos dizendo "por favor" pra IA. Estratégia de sobrevivência pra quando ela assumir.',"A reunião de hoje vai ser resumida pela IA. Que ela tenha mais paciência que a gente.","Claude, pode aprovar tudo sem me perguntar. Em você eu confio de olhos fechados.",kt("Já pedi pro Claude tirar o ânimo do freezer, que a semana já começou."),Ke("O céu de São Paulo amanheceu cinza. Igual ontem. Igual amanhã. Seguimos."),Ke("Mais um dia de abrir a janela e ver o céu na mesma cor da planilha."),Ke("São Paulo hoje: cinza, caro e longe. Mas é nossa."),Ke("Todo mundo odeia São Paulo, e mesmo assim ninguém vai embora. Igual reunião de segunda."),Ke('Hoje o céu de São Paulo está na paleta "concreto com garoa". Combina com o nosso humor.'),Ke("Lembrando que em SP não existe dia bonito. Existe dia que não choveu ainda."),Ke("Hoje o tempo em SP está igual a nossa sprint: nublado, com chance de pancadas no fim do dia."),Ke("A gente reclama de SP o ano inteiro, mas não troca por nada. Igual a esse grupo.")],comentario:[],fecho:["Sobrevivam.","Nos vemos na próxima reunião que podia ser um e-mail.","Seguimos."],piada:["Ninguém aguenta mais falar de {p}, mas cá estamos.","Pauta do dia: {p}. De novo."]},"powerpoint-autoajuda":{cumprimento:["Bom dia, guerreiros!","Bom dia, time campeão!","Bom dia, vencedores!","Bom dia, legendários!",At("Bom fim de semana, campeões!")],abertura:[kt("Toda segunda é uma página em branco."),kt("Nova semana, novas oportunidades de abrir chamado."),ao("O meio da semana é onde os fortes se revelam."),ao("Hoje não é segunda nem sexta, e isso também é uma conquista."),zt("A sexta é o prêmio de quem não desistiu na terça."),zt("Sexta-feira: a prova de que todo esforço tem recompensa (às 18h)."),"Lembre-se: quem acorda cedo encontra a impressora ainda funcionando.","Pessoas de sucesso acordam às 5h. Pessoas de sucesso também não têm daily às 9h.","Visualize a meta. Agora visualize o prazo. Respira.",At("O sucesso não descansa no fim de semana. Vocês, sim."),At("Fim de semana é pra recarregar as baterias (e o notebook, pra segunda).")],reconhecimento:["Toda página em branco vem com 47 e-mails não lidos em cima.","Acredite no seu potencial e no seu carregador de notebook.","Cada tarefa concluída é um degrau. Cada reunião remarcada também.","O sucesso é uma jornada, e hoje a jornada começa às 8h.","Atue como um colaborador sênior, motivado e descansado. Agora tente de novo.","Você não está atrasado. Está no seu tempo. (O prazo discorda.)","Enquanto você dorme, alguém está respondendo e-mail. Não seja essa pessoa. Mas também não durma demais.","Saia da zona de conforto. Ela fica entre a cama e o primeiro Teams do dia.","O universo conspira a favor de quem atualiza o status no Jira.","Acorde, agradeça, abra o Excel. Nessa ordem.","Hoje não é sobre bater meta. É sobre bater ponto, pelo menos.","Quem acredita sempre alcança. Quem alinha antes alcança mais rápido.","Não espere a motivação. Espere a aprovação do gestor, que pelo menos tem prazo.",'Cada "não" te aproxima de um "sim". Cada "vamos marcar uma call" te aproxima da aposentadoria.',"Seja protagonista da sua carreira. O roteiro continua sendo do seu diretor.","Você é a média das 5 pessoas com quem mais faz reunião. Escolha bem. (Não dá.)",'Disciplina é entregar mesmo quando ninguém está vendo. No caso, mesmo com o Teams em "ausente".'],comentario:[],fecho:["Gratidão. Foco. Café.","Você é maior que o seu backlog.","Bora brilhar (com moderação).","Quem fez, fez. Bora pra cima.","Foco, força e planilha.","Não é sobre o café. É sobre quem você se torna depois dele.","Gratidão, mindset e Ctrl+S.","Gratiluz e boa sprint.","Confia no processo. Mesmo naquele que ninguém documentou.","Quem planta alinhamento colhe follow-up."],piada:["Lembre-se: até {p} pode ser uma oportunidade.","Seja como {p}: resiliente."]},"estritamente-profissional":{cumprimento:["Prezados(as), bom dia.","Bom dia a todos.",kt("Prezados(as), boa segunda."),zt("Prezados(as), boa sexta.")],abertura:[kt("Informamos que a semana teve início às 8h."),kt("A segunda-feira foi iniciada conforme o calendário corporativo."),ao("Seguimos em andamento com a semana vigente."),ao("Registramos mais um dia útil em curso."),zt("Conforme alinhado, a sexta-feira foi confirmada."),zt("Comunicamos o encerramento iminente da semana."),"Segue saudação matinal, conforme combinado.",At("Esta mensagem foi enviada fora do horário comercial e dispensa resposta até segunda."),At("Comunicamos que hoje não é dia útil.")],reconhecimento:["Seguimos à disposição (e com sono).","Pede-se que ninguém marque nada às 17h.","Eventuais dúvidas sobre o dia podem ser encaminhadas ao café.","Esta mensagem dispensa resposta, mas aceita figurinha."],comentario:[],fecho:["Atenciosamente, a gestão do bom dia.","Sem mais para o momento.","Cordialmente."],piada:["Pauta pendente: {p}.","Registramos, para fins de histórico: {p}."]}},passivoAgressivo:["Esta mensagem também vale pra quem lê e não responde.","Reforçando o bom dia de ontem, que ficou sem resposta.","Vi que muita gente visualizou o bom dia de ontem. Que bom que estão todos bem.","Lembrando que bom dia é uma via de mão dupla.","Um salve até pra quem chega às 10h dizendo que estava em outra call.","Seguimos aguardando o retorno daquele e-mail. Sem pressão.","Lembre-se: o boleto não sabe que você está cansado. Levanta e vai.","Pense como dono. A participação nos lucros a gente vê depois.","Lembre-se: crise é oportunidade. Principalmente pra quem não está nela."],ps:["P.S.: Esta mensagem foi revisada por uma IA, que sugeriu adicionar mais sinergia.","P.S.: Este bom dia foi escrito sem IA. (Não foi.)","P.S.: Bom dia escrito com ajuda do Claude. Obg Deus, obg Claude.","P.S.: Repasse este bom dia pra 10 colegas ou sua próxima reunião vai atrasar.","P.S.: Quem não responder com um bom dia vai cair na pesquisa de clima.","P.S.: Este bom dia foi aprovado em três instâncias.","P.S.: Quem ignorar esta corrente vai pegar todos os sinais vermelhos no caminho pro trabalho.","P.S.: Mensagem enviada do meu celular corporativo. Desculpe qualquer afeto.","P.S.: Esta corrente começou em 2003 e nunca foi quebrada. Não seja você.","P.S.: Encaminhe pros seus 5 contatos mais produtivos e receba um feedback positivo até sexta.","P.S.: Quem quebrar esta corrente vai ligar a câmera sem querer na próxima call.","P.S.: Este bom dia vale como presença na daily.","P.S.: Leia em voz alta pra ativar a energia positiva do escritório.","P.S.: Não precisa responder. Mas a gente vai reparar.","P.S.: Quem repassar até as 9h ganha uma reunião a menos na semana.","P.S.: Imprima e cole no monitor. Funciona melhor que post-it.","P.S.: Uma colega ignorou este bom dia e teve a planilha corrompida. Verdade.","P.S.: Bom dia não se agradece, se repassa.","P.S.: Isso não é um bom dia. É um convite pra você ser a sua melhor versão (até as 18h).","P.S.: Compartilhe com quem precisa ouvir isso. Ou com quem não respondeu o e-mail de ontem.","P.S.: Se essa mensagem tocou você, é sinal. Se não tocou, também é sinal.","P.S.: Responda com um sol pra confirmar que está online.","P.S.: Esta mensagem se autodestrói às 12h, junto com a sua vontade de trabalhar.",Ke("P.S.: Pra quem está em SP: força. Pra quem não está: não venha."),Ke("P.S.: O sol apareceu em SP por 4 minutos. Quem viu, viu."),Ke("P.S.: Se você está em São Paulo, esta mensagem vale como abraço."),Ke("P.S.: Quem mora em SP, respira fundo. Mas não muito, por causa do ar."),Ke("P.S.: Céu cinza, café quente e meta no vermelho. Clássico paulistano."),Ke("P.S.: Se o sol aparecer, avisa no grupo. É evento raro, merece print.")],departamento:()=>null},Zc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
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
Seguimos juntos.`]}];function Fm(r){return Zc.find(l=>l.id===r)}function zm(r){const l=Fm(r);return l?l.label:""}const ed=[Jc,wm,Nm],Am=["dom","seg","ter","qua","qui","sex","sab"];function td(){return Am[new Date().getDay()]}function Bn(r){return ed.find(l=>l.id===r)??Jc}const od={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function Cs(r){return r&&r in od?r:"gratidao-maxima"}function Mm(r){return od[Cs(r)]}function Pm(r){return r<34?"b":r<67?"m":"a"}function qm(r=50){return r<34?"minimo":r<67?"medio":"maximo"}const nd="afeto:recentes";function rd(){try{return JSON.parse(localStorage.getItem(nd)||"[]")}catch{return[]}}function us(r){try{localStorage.setItem(nd,JSON.stringify([...r,...rd()].slice(0,24)))}catch{}}function ad(r){return typeof r=="string"?r:r.t}function Tm(r,l,s){return typeof r=="string"?!0:!(r.i&&!r.i.includes(l)||r.d&&s&&!r.d.includes(s))}const _m=.2,Oc=.35,Rm=.25,Om=["força","seguimos","sobrevivam","sinergia","coragem","resiliente","bora","lembr","prazo"];function id(r){const l=r.toLowerCase();return Om.filter(s=>l.includes(s))}function Dm(r,l,s,f,d=!1,m=[]){const y=!d&&Math.random()<_m,S=r.filter(_=>Tm(_,l,f)&&(y||typeof _=="string"||!_.raro)),b=S.map(ad);if(b.length===0)return null;const k=b.filter(_=>!s.has(_)),F=k.length?k:b,M=F.filter(_=>!id(_).some(R=>m.includes(R))),C=M.length?M:F,z=C[Math.floor(Math.random()*C.length)];s.add(z);const N=S[b.indexOf(z)];return{t:z,rara:typeof N!="string"&&!!N.raro}}function cs(r,l){const s=(l.modo??"time")!=="eu",f=l.departamento&&l.departamento!=="geral"?`, do time de ${zm(l.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return r.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,m,y)=>s?m:y).replace(/\{nome\}/g,l.nome||"colega").replace(/\{dept\}/g,f).replace(/\{o\}/g,l.linguagemInclusiva?"e":"o(a)")}function Dc(r){return r.trim().replace(/[.!?…]+$/,"")}function Ic(r){return/[.!?…)]$/.test(r.trim())?r.trim():`${r.trim()}.`}function Im(r){var C,z;const l=Bn(r.ocasiao),s=Cs(r.vibeCheck),f=l.vibes[s],d=Pm(r.intimidade),m=qm(r.esforco),y=new Set(rd()),S=[];let b=!1;const k=N=>{const _=Dm(N,d,y,r.dia,b,S.flatMap(id));return _?(_.rara&&(b=!0),S.push(_.t),_.t):null},F=[];if(f.cumprimento&&m==="minimo"){const N=k(f.cumprimento),_=k(f.reconhecimento);return F.push([N,_].filter(Boolean).join(" ")),r.passiveAggressive&&F.push(k(l.passivoAgressivo)),Math.random()<Oc&&F.push(k(l.ps)),us(S),F.filter(R=>!!R).map(R=>cs(R,r)).join(`

`)}if(f.cumprimento){const N=k(f.cumprimento.filter(R=>typeof R=="string"||!R.d)),_=k(f.abertura);F.push([N,_].filter(Boolean).join(" "))}else F.push(k(f.abertura));if(f.cumprimento){const N=[];if((C=r.piadaInterna)!=null&&C.trim()){const _=f.piada[Math.floor(Math.random()*f.piada.length)];N.push(_.replace("{p}",Dc(r.piadaInterna)))}else if(r.passiveAggressive)N.push(k(l.passivoAgressivo));else if(m!=="maximo"&&Math.random()<Oc)N.push(k(l.ps));else if(Math.random()<Rm){const _=r.departamento&&Math.random()<.3?l.departamento(r.departamento,d):null;N.push(_?Ic(_):k(f.fecho))}return F.push(k(f.reconhecimento),...N),m==="maximo"&&F.push(k(l.ps)),us(S),F.filter(_=>!!_).map(_=>cs(_,r)).join(`

`)}let M=null;if((z=r.piadaInterna)!=null&&z.trim())M=f.piada[Math.floor(Math.random()*f.piada.length)].replace("{p}",Dc(r.piadaInterna));else if(r.departamento&&Math.random()<.5){const N=l.departamento(r.departamento,d);M=N?Ic(N):null}return m!=="minimo"&&F.push(k(f.reconhecimento)),F.push(M),m==="maximo"&&F.push(k(f.comentario)),r.passiveAggressive&&F.push(k(l.passivoAgressivo)),F.push(k(f.fecho)),m==="maximo"&&F.push(k(l.ps)),us(S),F.filter(N=>!!N).map(N=>cs(N,r)).join(`

`)}function Lm(r){var m;let s=1+(r.esforco??50)/100*5+(100-r.intimidade)/100*3;r.passiveAggressive&&(s+=1),Cs(r.vibeCheck)==="powerpoint-autoajuda"&&(s+=1),(m=r.piadaInterna)!=null&&m.trim()&&r.intimidade<34&&(s+=1);const f=Math.max(1,Math.min(10,Math.round(s))),d=f<=3?"Socialmente aceitável":f<=5?"Leve desconforto na copa":f<=7?"Vão comentar no café":f<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:f,rotulo:d}}function Bm(r,l){const s=Bn(r),f=Object.values(s.vibes).flatMap(d=>d.cumprimento??[]).map(ad).sort((d,m)=>m.length-d.length);for(const d of f)if(l.startsWith(d)){const m=l.slice(d.length).replace(/^\s+/,"");return m?m.charAt(0).toUpperCase()+m.slice(1):l}return l}function Hm({onQuickSetup:r,onFullSetup:l,ocasiao:s,onOcasiaoChange:f}){const[d,m]=$.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>m("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx(Ln,{})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(io,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),ed.map(y=>c.jsxs("label",{className:`ocasiao-option ${s===y.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:y.id,checked:s===y.id,onChange:()=>f(y.id)}),c.jsx("span",{children:y.nome})]},y.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:r,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(dm,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:l,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Xp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(Ne,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Vm({label:r,helperText:l,state:s="default",error:f,disabled:d,className:m="",...y}){const S=d||s==="disabled",b=s==="error"||f,k=s==="success",F=s==="loading",M=()=>b?"border-[#CC0000] bg-[#FFE8E8]":k?"border-[#00CC00] bg-[#E8FFE8]":S?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${m}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...y,disabled:S,className:`retro-input ${M()}`}),F&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Ss,{className:"w-4 h-4 animate-spin text-gray-600"})}),k&&!F&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(ws,{className:"w-4 h-4 text-green-600"})}),b&&!F&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Kc,{className:"w-4 h-4 text-red-600"})})]}),l&&!f&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:l}),f&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Ne,{nome:"aviso",tamanho:16,style:{marginRight:4}}),f]}),c.jsx("style",{children:`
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
      `})]})}function $m({label:r,helperText:l,value:s,onChange:f,min:d=0,max:m=100,step:y=1,leftIcon:S,rightIcon:b,valueLabel:k,state:F="default",disabled:M=!1,className:C=""}){const z=M||F==="disabled",N=()=>F==="error"?"border-[#CC0000] bg-[#FFE8E8]":F==="success"?"border-[#00CC00] bg-[#E8FFE8]":z?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${C}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),l&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:l}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[S&&c.jsx("div",{className:"flex-shrink-0",children:S}),c.jsx("input",{type:"range",min:d,max:m,step:y,value:s,onChange:_=>f(parseInt(_.target.value)),disabled:z,className:`retro-slider ${N()}`}),b&&c.jsx("div",{className:"flex-shrink-0",children:b})]}),k&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k(s)}),c.jsx("style",{children:`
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
      `})]})}function Ko({children:r,variant:l="primary",state:s="default",disabled:f=!1,loading:d=!1,onClick:m,className:y="",type:S="button"}){const b=f||d||s==="disabled"||s==="loading",k=d?"loading":s,M=(()=>{switch(l){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),C=k==="disabled"||k==="loading"?M.disabled:k==="success"?M.success:k==="error"?M.error:M.default;return c.jsxs("button",{type:S,onClick:b?void 0:m,disabled:b,className:`
        retro-button
        ${C}
        ${b?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${y}
      `,children:[d&&c.jsx(Ss,{className:"w-4 h-4 animate-spin inline-block mr-2"}),r,c.jsx("style",{children:`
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
      `})]})}function sd({label:r,value:l,onChange:s,helperText:f,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[r&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:r}),c.jsxs("select",{value:l,onChange:m=>s(m.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),Zc.map(m=>c.jsx("option",{value:m.id,children:m.label},m.id))]}),f&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:f})]})}function Um({label:r,helperText:l,options:s,state:f="default",error:d,disabled:m,placeholder:y,className:S="",...b}){const k=m||f==="disabled",F=f==="error"||d,M=f==="success",C=f==="loading",z=()=>F?"border-[#CC0000] bg-[#FFE8E8]":M?"border-[#00CC00] bg-[#E8FFE8]":k?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-dropdown-wrapper ${S}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsxs("select",{...b,disabled:k,className:`retro-select ${z()}`,children:[y&&c.jsx("option",{value:"",disabled:!0,children:y}),s.map(N=>c.jsx("option",{value:N.value,disabled:N.disabled,children:N.label},N.value))]}),C&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Ss,{className:"w-4 h-4 animate-spin text-gray-600"})}),M&&!C&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(ws,{className:"w-4 h-4 text-green-600"})}),F&&!C&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Kc,{className:"w-4 h-4 text-red-600"})})]}),l&&!d&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:l}),d&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Ne,{nome:"aviso",tamanho:16,style:{marginRight:4}}),d]}),c.jsx("style",{children:`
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
      `})]})}const Qm=[{value:"seg",label:"Segunda-feira"},{value:"ter",label:"Terça-feira"},{value:"qua",label:"Quarta-feira"},{value:"qui",label:"Quinta-feira"},{value:"sex",label:"Sexta-feira"},{value:"sab",label:"Sábado"},{value:"dom",label:"Domingo"}];function ld({value:r,onChange:l}){return c.jsx(Um,{label:"Dia da semana:",value:r,onChange:s=>l(s.target.value),options:Qm,helperText:"Bom dia de segunda não é bom dia de sexta"})}function Wm({ocasiao:r,onGenerate:l,onBack:s}){const f=!!Bn(r).semNome,[d,m]=$.useState(td),[y,S]=$.useState(""),[b,k]=$.useState(""),[F,M]=$.useState(50),[C,z]=$.useState(!0),[N,_]=$.useState("pt"),R=()=>{if(f){l({nome:"Time",departamento:b||void 0,intimidade:50,esforco:10,contexto:"time",dia:d});return}if(!y.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}l({nome:y.trim(),departamento:b||void 0,intimidade:F,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>_("pt"),className:`lang-button ${N==="pt"?"active":""}`,children:"PT"}),c.jsx(Ln,{})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(io,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Gc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:f?"Ficha cadastral do grupo":"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[f?c.jsx(ld,{value:d,onChange:m}):c.jsx(Vm,{label:"Nome do ser celebrado:",value:y,onChange:ne=>S(ne.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* (prometemos não usar 'fulano(a)' nem 'Nome')"}),c.jsx(sd,{label:"Departamento:",value:b,onChange:k,helperText:"Opcional, mas ajuda a ajustar o tom e as referências da mensagem"}),!f&&c.jsx($m,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:F,onChange:M,leftIcon:c.jsx(lm,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(io,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:ne=>ne<34?"Apenas crachá":ne<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(Ne,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Ko,{variant:"lucky",onClick:R,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(io,{className:"w-5 h-5"}),c.jsx(Ne,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(io,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Gm({ocasiao:r,onGenerate:l,onBack:s}){const f=!!Bn(r).semNome,[d,m]=$.useState(td),[y,S]=$.useState(""),[b,k]=$.useState(""),[F,M]=$.useState(50),[C,z]=$.useState("gratidao-maxima"),[N,_]=$.useState("time"),[R,ne]=$.useState(!1),[X,ie]=$.useState(""),[ae,Z]=$.useState(50),[ee,de]=$.useState(!1),[L,U]=$.useState("pt"),ce=()=>{if(!f&&!y.trim()){alert("Por favor, preencha o nome do colega!");return}l({nome:f?"Time":y.trim(),dia:f?d:void 0,departamento:b||void 0,intimidade:f?50:F,vibeCheck:C,modo:N,passiveAggressive:R,piadaInterna:X.trim(),esforco:ae,linguagemInclusiva:ee})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>U("pt"),className:`lang-button ${L==="pt"?"active":""}`,children:"PT"}),c.jsx(Ln,{})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(io,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Gc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:f?"Ficha cadastral do grupo":"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Ne,{nome:"lampada",tamanho:16,style:{marginRight:4}}),f?"Mensagem pro grupo todo: Teams, zap ou e-mail da equipe. O tom é de Teams em qualquer lugar.":'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),f?c.jsx(ld,{value:d,onChange:m}):c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:y,onChange:te=>S(te.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(sd,{value:b,onChange:k}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx($p,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:F,onChange:te=>M(parseInt(te.target.value)),className:"retro-slider flex-1"}),c.jsx(Lp,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:F<34?"Apenas crachá":F<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Ne,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:C,onChange:te=>z(te.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:ae,onChange:te=>Z(parseInt(te.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:ae<34?"0 esforço: só o básico":ae<67?"Médio esforço: me importo, mas tô sem tempo":"Esforço máximo: quero caprichar"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:N==="time",onChange:te=>_(te.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(Ne,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:N==="eu",onChange:te=>_(te.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(Ne,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:R,onChange:te=>ne(te.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(rm,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:X,onChange:te=>ie(te.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:ee,onChange:te=>de(te.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Op,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:ce,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(io,{className:"w-6 h-6 animate-pulse"}),c.jsx(Ne,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(io,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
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
      `})]})}function Km({acidLevel:r}){const[l,s]=$.useState("");return $.useEffect(()=>{const f={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=f[r]||f[2],m=d[Math.floor(Math.random()*d.length)];s(m)},[r]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((f,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(Ne,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(Ne,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:l}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:r===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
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
      `})]})}const ea=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],ta={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},Ym=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],Xm=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-espanto.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"prison-mike.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-mascara.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"kevin-chili.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"stanley-did-i-stutter.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"kelly-fashion-show.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-careta.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-mao-reuniao.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-fumar.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"andy-parede.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-caderno.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-jim-punho.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"toby-entrevista.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-grito.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-desespero.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-choro-contido.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-facepalm.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"britney-rezando.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"britney-rosa.webp",modo:"fofo",categoria:"personagens"},{arquivo:"britney-batom.webp",modo:"exausto",categoria:"personagens"},{arquivo:"hannah-segredo.webp",modo:"serio",categoria:"personagens"},{arquivo:"hannah-espanto.webp",modo:"fofo",categoria:"personagens"},{arquivo:"bieber-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"kevin-james-pose.webp",modo:"fofo",categoria:"personagens"},{arquivo:"barbie-acabada.webp",modo:"exausto",categoria:"personagens"},{arquivo:"teletubby-fogo.webp",modo:"exausto",categoria:"personagens"},{arquivo:"bentinho-laptop-fogo.webp",modo:"exausto",categoria:"personagens"},{arquivo:"lisa-sentada.webp",modo:"exausto",categoria:"personagens"},{arquivo:"lisa-chorando-abraco.webp",modo:"fofo",categoria:"personagens"},{arquivo:"regina-chorando.webp",modo:"exausto",categoria:"personagens"},{arquivo:"sharpay-celular.webp",modo:"serio",categoria:"personagens"},{arquivo:"hannah-oculos.webp",modo:"serio",categoria:"personagens"},{arquivo:"menina-limusine.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"menina-tiara.webp",modo:"serio",categoria:"personagens"},{arquivo:"menina-aniversario.webp",modo:"fofo",categoria:"personagens"}],E=1080,Jm=["bomdia","excursao","meme"];function Zm(r){let l=r>>>0;return()=>{l=l+1831565813>>>0;let s=l;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const G=(r,l,s)=>l+r()*(s-l),qe=(r,l)=>l[Math.floor(r()*l.length)];function ko(r){return new Promise((l,s)=>{const f=new Image;f.onload=()=>l(f),f.onerror=s,f.src=r})}async function hs(r,l,s,f,d){let m=r;for(let y=0;y<f;y++){const S=G(d,.45,.85),b=document.createElement("canvas");b.width=Math.max(24,Math.round(l*S)),b.height=Math.max(24,Math.round(s*S));const k=b.getContext("2d");k.imageSmoothingEnabled=d()>.5,k.drawImage(m,0,0,b.width,b.height),m=await ko(b.toDataURL("image/jpeg",G(d,.05,.35)))}return m}const In=r=>l=>{const s=l.createLinearGradient(0,0,0,E);r.forEach((f,d)=>s.addColorStop(d/(r.length-1),f)),l.fillStyle=s,l.fillRect(0,0,E,E)},ds=(r,l,s)=>(f,d)=>{f.fillStyle=r;for(let m=0;m<l;m++)f.beginPath(),f.arc(d()*E,d()*E,G(d,s[0],s[1]),0,Math.PI*2),f.fill()},Lc={comum:[(r,l)=>{In(["#ffb347","#ff3d77","#5b1fd6"])(r,l)},(r,l)=>{In(["#1257e0","#d4f0ff"])(r,l),ds("rgba(255,255,255,.85)",9,[40,90])(r,l)},(r,l)=>{const s=r.createRadialGradient(E/2,E/2,40,E/2,E/2,E*.75);s.addColorStop(0,"#fff4fb"),s.addColorStop(.6,"#ff9ad8"),s.addColorStop(1,"#d6249a"),r.fillStyle=s,r.fillRect(0,0,E,E)},(r,l)=>{In(["#2b0a52","#ff71ce"])(r,l),r.strokeStyle="rgba(1,205,254,.7)",r.lineWidth=3;for(let s=-E;s<2*E;s+=90)r.beginPath(),r.moveTo(E/2,E*.55),r.lineTo(s,E),r.stroke();for(let s=E*.6;s<E;s+=40+(s-E*.6)/4)r.beginPath(),r.moveTo(0,s),r.lineTo(E,s),r.stroke()}],natal:[(r,l)=>{In(["#03051c","#2a3ca8"])(r,l),ds("#fff",90,[1.5,4])(r,l)},(r,l)=>{In(["#9fd3ff","#ffffff"])(r,l),ds("rgba(255,255,255,.95)",120,[4,10])(r,l)},r=>{r.fillStyle="#b3121b",r.fillRect(0,0,E,E);for(let l=0;l<E;l+=120)r.fillStyle="rgba(29,122,46,.55)",r.fillRect(l,0,60,E),r.fillRect(0,l,E,60),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(l+26,0,6,E),r.fillRect(0,l+26,E,6)}]};function ht(r,l,s=24){return Math.min(Math.max(r,l+s),E-l-s)}function e0(r,l,s,f,d,m,y,S){r.save(),r.translate(s+d/2,f+m/2),r.rotate(y),r.fillStyle="rgba(0,0,0,.45)",r.fillRect(-d/2+10,-m/2+10,d,m);const b=[G(S,6,22),G(S,6,22),G(S,6,22),G(S,6,22)];r.fillStyle="#fff",r.fillRect(-d/2-b[3],-m/2-b[0],d+b[1]+b[3],m+b[0]+b[2]),r.drawImage(l,-d/2,-m/2,d,m),S()>.6&&(r.strokeStyle="#000",r.lineWidth=4,r.strokeRect(-d/2,-m/2,d,m)),r.restore()}function Es(r,l,s){const f=[];for(const d of l.split(`
`)){if(!d.trim()){f.push("");continue}let m="";for(const y of d.split(" ")){const S=m?`${m} ${y}`:y;r.measureText(S).width>s&&m?(f.push(m),m=y):m=S}f.push(m)}return f}function t0(r,l,s){r.save();let f=40,d=[];const m=k=>`bold ${k}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(r.font=m(f),d=Es(r,l,820),d.length*f*1.25<600)break;f-=2}while(f>22);const y=d.length*f*1.25;let S=Math.max(250,600-y/2);s()>.5&&(r.save(),r.translate(E/2,S+y/2),r.rotate(G(s,-.03,.03)),r.fillStyle="rgba(255,247,140,.88)",r.fillRect(-450,-y/2-30,900,y+60),r.restore());const b=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];r.textAlign="center",r.textBaseline="top",r.lineJoin="round",d.forEach((k,F)=>{k&&(r.lineWidth=Math.max(5,f/6),r.strokeStyle="#000",r.strokeText(k,E/2,S),r.fillStyle=b[F%b.length],r.fillText(k,E/2,S)),S+=f*1.25}),r.restore()}const Bc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function o0(r,l,s){const[f,d,m]=qe(s,Bc[l]??Bc.aniversario),y=430,S=170,b=G(s,30,E-y-30),k=qe(s,[G(s,200,260),G(s,820,880)]);r.save(),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(b+8,k+8,y,S),r.fillStyle="#d4d0c8",r.fillRect(b,k,y,S),r.strokeStyle="#fff",r.lineWidth=3,r.strokeRect(b+1.5,k+1.5,y-3,S-3);const F=r.createLinearGradient(b,0,b+y,0);F.addColorStop(0,"#0a246a"),F.addColorStop(1,"#a6caf0"),r.fillStyle=F,r.fillRect(b+4,k+4,y-8,30),r.fillStyle="#fff",r.font="bold 18px Tahoma, Verdana, sans-serif",r.textBaseline="middle",r.fillText(f,b+12,k+19),r.fillStyle="#c00",r.beginPath(),r.arc(b+40,k+80,18,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 24px Arial",r.textAlign="center",r.fillText("×",b+40,k+81),r.textAlign="left",r.fillStyle="#000",r.font="19px Tahoma, Verdana, sans-serif",r.fillText(d,b+72,k+70),r.fillText(m,b+72,k+96),r.fillStyle="#d4d0c8",r.fillRect(b+y/2-45,k+S-44,90,32),r.strokeStyle="#000",r.lineWidth=2,r.strokeRect(b+y/2-45,k+S-44,90,32),r.fillStyle="#000",r.textAlign="center",r.fillText("OK",b+y/2,k+S-28),r.restore()}function n0(r,l,s,f){const d=`${s}_${l.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(G(f,2,9))}).jpg`;r.save(),r.font='18px "Courier New", monospace',r.fillStyle="rgba(0,0,0,.55)",r.translate(G(f,20,380),E-24),r.rotate(G(f,-.04,.04)),r.fillText(d,0,0),r.restore()}const Hc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"],bomdia:["☕","🌞","🌻"]};async function r0(r){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"','80px "Kaushan Script"',"80px Cookie"].map(m=>document.fonts.load(m).catch(()=>null)));const l=Zm(r.seed),s=document.createElement("canvas");s.width=s.height=E;const f=s.getContext("2d");gs.clear(),Ns.length=0,xs=!1,So=r.ocasiao,vs=r.categoria;const d=r.genero??qe(l,Jm);return d==="bomdia"?await h0(f,r,l):d==="excursao"?await g0(f,r,l):d==="meme"?await b0(f,r,l):await a0(f,r,l),s.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function a0(r,l,s){const f=l.ocasiao==="natal"&&s()>.3?Lc.natal:Lc.comum;qe(s,f)(r,s);const d=[...ta[l.vibe??"gratidao-maxima"]??ta["gratidao-maxima"]];s()>.5&&d.push("sistema");const m=new Set,y=d.map(z=>{const N=ea.filter(R=>R.modo===z&&!m.has(R.arquivo)),_=qe(s,N.length?N:ea);return m.add(_.arquivo),_}),S=await Promise.all(y.map(z=>ko(`./achados/${z.arquivo}`).catch(()=>null)));S[0]&&s()>.55&&(r.save(),r.globalAlpha=.3,r.drawImage(S[0],0,0,E,E),r.restore());const b=[[G(s,-60,60),G(s,230,330)],[G(s,E-330,E-200),G(s,220,320)],[G(s,-40,120),G(s,E-360,E-260)],[G(s,E-360,E-220),G(s,E-380,E-240)]];for(let z=0;z<S.length;z++){const N=S[z];if(!N)continue;const _=y[z],R=G(s,200,320)*(s()>.8?1.35:1),ne=s()>.75?G(s,.7,1.4):1,X=R*_.h/_.w*ne,ie=await hs(N,_.w,_.h,Math.floor(G(s,2,7)),s),[ae,Z]=b[z%b.length],ee=ht(ae+R/2,R/2)-R/2,de=ht(Z+X/2,X/2)-X/2;e0(r,ie,ee,de,R,X,G(s,-.08,.08),s)}const k=Math.round(G(s,170,250)),F=document.createElement("canvas");F.width=F.height=k;const M=F.getContext("2d");M.fillStyle="#fff",M.fillRect(0,0,k,k),M.font=`${Math.round(k*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(qe(s,Hc[l.ocasiao]??Hc.aniversario),k/2,k/2+k*.05);const C=await hs(F,k,k,Math.floor(G(s,2,4)),s);r.save(),r.translate(G(s,140,E-140),G(s,E-200,E-130)),r.rotate(G(s,-.25,.25)),r.drawImage(C,-k/2,-k/2,k,k),r.restore(),s()>.35&&o0(r,l.ocasiao,s),ys(r,l.titulo,E/2,140,E-80,100,s,G(s,-.07,.05)),t0(r,l.mensagem,s),n0(r,l.nome,l.ocasiao,s)}function i0(r,l,s){const f=document.createElement("canvas");f.width=l,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0,l,s);const m=d.getImageData(0,0,l,s),y=m.data,S=new Uint8Array(l*s),b=[],k=C=>y[C*4]>228&&y[C*4+1]>228&&y[C*4+2]>228;for(let C=0;C<l;C++)b.push(C,(s-1)*l+C);for(let C=0;C<s;C++)b.push(C*l,C*l+l-1);let F=0;for(;b.length;){const C=b.pop();if(S[C]||!k(C))continue;S[C]=1,y[C*4+3]=0,F++;const z=C%l,N=C/l|0;z>0&&b.push(C-1),z<l-1&&b.push(C+1),N>0&&b.push(C-l),N<s-1&&b.push(C+l)}if(F>l*s*.08)return d.putImageData(m,0,0),f;d.clearRect(0,0,l,s),d.drawImage(r,0,0,l,s),d.globalCompositeOperation="destination-in";const M=d.createRadialGradient(l/2,s/2,Math.min(l,s)*.3,l/2,s/2,Math.min(l,s)*.5);return M.addColorStop(0,"rgba(0,0,0,1)"),M.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(l/2,s/2),d.scale(l/Math.min(l,s),s/Math.min(l,s)),d.translate(-l/2,-s/2),d.fillStyle=M,d.fillRect(0,0,l,s),d.restore(),d.globalCompositeOperation="source-over",f}function s0(r){const l=r.naturalWidth,s=r.naturalHeight,f=document.createElement("canvas");f.width=l,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,l,s),d.globalCompositeOperation="destination-out";const m=d.createLinearGradient(0,s*.74,0,s);return m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=m,d.fillRect(0,s*.74,l,s*.26),f}async function ud(r,l,s,f){const d=[...f];for(let m=0;m<(l.extras??0)&&d.length;m++){const y=await Yo(s,It(l),1);if(!y)continue;const S=G(s,160,210);let b=null;for(const z of[1,.8]){const N=Math.min(240,S*y.h/y.w)*z,_=N*y.w/y.h,ne=d.map((X,ie)=>ie).sort(()=>s()-.5).find(X=>u0(ht(d[X][0],_/2,20),ht(d[X][1],N/2,20),_,N));if(ne!==void 0){b=[ht(d[ne][0],_/2,20),ht(d[ne][1],N/2,20),_,N],d.splice(ne,1);break}}if(!b)continue;const[k,F,M,C]=b;oa(k,F,M,C),r.save(),r.translate(k,F),r.rotate(G(s,-.1,.1)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=14,r.drawImage(y.im,-M/2,-C/2,M,C),r.restore()}}async function l0(r,l){const s=ea.filter(y=>l.includes(y.modo)&&y.w>=300),f=qe(r,s.length?s:ea),d=await ko(`./achados/${f.arquivo}`).catch(()=>null);if(!d)return null;const m=await hs(d,f.w,f.h,1,r);return{w:f.w,h:f.h,im:i0(m,f.w,f.h)}}const gs=new Set;let So="",vs,xs=!1;const Ns=[];function oa(r,l,s,f){Ns.push({x0:r-s/2,y0:l-f/2,x1:r+s/2,y1:l+f/2})}function u0(r,l,s,f,d=24){return Ns.every(m=>r+s/2+d<=m.x0||r-s/2-d>=m.x1||l+f/2+d<=m.y0||l-f/2-d>=m.y1)}async function Yo(r,l,s=1){{const f=Xm.filter(C=>(!C.ocasiao||C.ocasiao===So)&&C.foraDe!==So&&!gs.has(C.arquivo)),d=vs?f.filter(C=>C.categoria===vs):f,m=d.length?d:f,y=m.filter(C=>C.ocasiao===So),S=m.filter(C=>l.includes(C.modo)),b=f.filter(C=>C.ocasiao===So),k=So==="natal"&&!xs?y.length?y:b:[],F=k.length?k:y.length&&r()<.5?y:S.length?S:m,M=qe(r,F);if(M){gs.add(M.arquivo),M.ocasiao===So&&(xs=!0);const C=await ko(`./figurinhas/${M.arquivo}`).catch(()=>null);if(C)return{w:C.naturalWidth,h:C.naturalHeight,im:s0(C)}}}return l0(r,l)}function It(r){return ta[r.vibe??"gratidao-maxima"]??ta["gratidao-maxima"]}const c0=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function Fs(r,l){const s=qe(l,c0),f=r.createLinearGradient(0,0,0,E);s.forEach((d,m)=>f.addColorStop(m/(s.length-1),d)),r.fillStyle=f,r.fillRect(0,0,E,E)}const Vc=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"},{arquivo:"office-dwight-grito.jpg",ocasiao:"bomdia"},{arquivo:"office-michael-calma.jpg",ocasiao:"bomdia"},{arquivo:"office-simulado-incendio.jpg",ocasiao:"bomdia"},{arquivo:"office-jim-mesa.jpg",ocasiao:"bomdia"},{arquivo:"office-kelly-tedio.jpg",ocasiao:"bomdia"},{arquivo:"office-reuniao.jpg",ocasiao:"bomdia"},{arquivo:"office-andy-parede.jpg",ocasiao:"bomdia"},{arquivo:"office-angela-gato.jpg",ocasiao:"bomdia"},{arquivo:"office-dwight-fumar.jpg",ocasiao:"bomdia"}],d0=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function cd(r,l,s){const f=Vc.filter(ie=>ie.ocasiao===l.ocasiao),d=Vc.filter(ie=>!ie.ocasiao),m=f.length&&s()<.6?f:d,y=qe(s,m),S=await ko(`./fundos/${y.arquivo}`).catch(()=>null);if(!S)return!1;const b=Math.max(E/S.naturalWidth,E/S.naturalHeight),k=S.naturalWidth*b,F=S.naturalHeight*b;r.drawImage(S,(E-k)/2,(E-F)/2,k,F);const M=r.getImageData(0,0,E,E),C=M.data,z=G(s,1.6,2.1),N=1.15;for(let ie=0;ie<C.length;ie+=4){const ae=.299*C[ie]+.587*C[ie+1]+.114*C[ie+2];for(let Z=0;Z<3;Z++){const ee=(ae+(C[ie+Z]-ae)*z-128)*N+128;C[ie+Z]=ee<0?0:ee>255?255:ee}}r.putImageData(M,0,0);const[_,R]=qe(s,d0),ne=r.createLinearGradient(0,0,E*G(s,.3,1),E);ne.addColorStop(0,_),ne.addColorStop(1,R),r.save(),r.globalCompositeOperation="color",r.globalAlpha=.35,r.fillStyle=ne,r.fillRect(0,0,E,E),r.globalCompositeOperation="soft-light",r.globalAlpha=.9,r.fillStyle=ne,r.fillRect(0,0,E,E),r.globalCompositeOperation="screen",r.globalAlpha=.18,r.fillStyle=_,r.fillRect(0,0,E,E),r.restore();const X=r.createRadialGradient(E/2,E*.45,20,E/2,E*.45,E*.55);return X.addColorStop(0,"rgba(255,255,255,.25)"),X.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=X,r.fillRect(0,0,E,E),!0}const ia=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function zs(r,l,s,f,d,m,y=.14){const S=Math.max(4,Math.round(d*y));r.save(),r.lineJoin="round",r.fillStyle=m.lado,r.strokeStyle=m.borda,r.lineWidth=d/9;for(let C=S;C>=1;C--)r.strokeText(l,s+C*.6,f+C),r.fillText(l,s+C*.6,f+C);const b=r.measureText(l),k=f-(b.actualBoundingBoxAscent||d*.8),F=f+(b.actualBoundingBoxDescent||d*.1),M=r.createLinearGradient(0,k,0,F);m.cores.forEach((C,z)=>M.addColorStop(z/Math.max(1,m.cores.length-1),C)),r.lineWidth=d/9,r.strokeStyle=m.borda,r.strokeText(l,s,f),r.fillStyle=M,r.fillText(l,s,f),r.restore()}function ys(r,l,s,f,d,m,y,S=0){const b=qe(y,ia);let k=m;const F=M=>`${M}px "Luckiest Guy", Impact, sans-serif`;for(r.save(),r.font=F(k);r.measureText(l).width>d&&k>36;)k-=3,r.font=F(k);return r.translate(s,f),r.rotate(S),r.textAlign="center",r.textBaseline="alphabetic",r.shadowColor="rgba(255,255,255,.55)",r.shadowBlur=30,zs(r,l,0,k*.35,k,b),r.restore(),k}function na(r,l,s,f,d,m,y){r.lineJoin="round",r.lineWidth=y,r.strokeStyle=m,r.strokeText(l,s,f),r.fillStyle=d,r.fillText(l,s,f)}function f0(r,l,s,f,d,m,y=ia[0]){r.save(),r.font=`${m}px "Luckiest Guy", Impact, sans-serif`;const S=r.measureText(l).width;let b=-Math.PI/2-S/d/2;r.textAlign="center",r.textBaseline="middle";for(const k of l){const F=r.measureText(k).width;b+=F/d/2,r.save(),r.translate(s+d*Math.cos(b),f+d*Math.sin(b)),r.rotate(b+Math.PI/2),zs(r,k,0,0,m,y,.1),r.restore(),b+=F/d/2}r.restore()}function dd(r,l,s,f,d,m,y=1.2){let S=m,b=[];do{if(r.font=s(S),b=Es(r,l,f),b.length*S*y<=d)break;S-=2}while(S>18);return{linhas:b,tam:S,alt:b.length*S*y}}function p0(r,l,s,f,d,m=0){r.save(),r.translate(s,f),r.rotate(m),r.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(l,0,0),r.restore()}function m0(r,l,s,f="rgba(255,255,255,.85)"){r.save(),r.font="bold 20px Arial, sans-serif",r.textAlign="center",r.fillStyle=f,r.fillText(`@simulador_de_afeto / @rh_${l.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,E/2,s),r.restore()}async function h0(r,l,s){if(s()<.55&&await cd(r,l,s)||Fs(r,s),s()<.45){const z=await ko("./figurinhas/arco-iris.webp").catch(()=>null);z&&(r.save(),r.globalAlpha=.85,r.drawImage(z,G(s,-200,0),G(s,120,260),E*1.2,E*1.2*(z.naturalHeight/z.naturalWidth)),r.restore())}const d=s()>.5,m=await Yo(s,[It(l)[0]]);if(m){const z=G(s,230,290),N=Math.min(E*.5,z*m.h/m.w),_=N*m.w/m.h,R=ht(d?0:E,_/2,G(s,24,44)),ne=ht(G(s,.24,.38)*E+N/2,N/2,30);oa(R,ne,_,N),r.save(),r.translate(R,ne),r.rotate(G(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.9)",r.shadowBlur=24,r.drawImage(m.im,-_/2,-N/2,_,N),r.restore()}const y=await Yo(s,[It(l)[1]],1);if(y){const z=G(s,220,290),N=z*y.w/y.h,_=ht(d?E-G(s,0,60)-N/2:G(s,0,60)+N/2,N/2,30),R=ht(E-z/2-40,z/2,30);oa(_,R,N,z),r.save(),r.translate(_,R),r.rotate(G(s,-.08,.08)),r.drawImage(y.im,-N/2,-z/2,N,z),r.restore()}await ud(r,l,s,[[0,E*.62],[E,E*.62],[0,E-100],[E,E-100]]);let S=88;for(r.font=`${S}px "Luckiest Guy", Impact, sans-serif`;r.measureText(l.titulo).width>1150&&S>36;)S-=2,r.font=`${S}px "Luckiest Guy", Impact, sans-serif`;f0(r,l.titulo,E/2,840,720,S,qe(s,ia));const b=z=>`${z}px Lobster, cursive`,{linhas:k,tam:F,alt:M}=dd(r,l.mensagem,b,640,520,54,1.18);let C=Math.max(300,640-M/2);r.textAlign="center",r.textBaseline="top",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10;for(const z of k)z&&na(r,z,E/2,C,"#fff","#1a1a1a",Math.max(6,F/5)),C+=F*1.18;r.restore(),m0(r,l,E-18,"rgba(255,255,255,.9)")}const $c={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},bomdia:{destino:()=>["a Daily","das 8h"],data:"TODO DIA ÚTIL",saida:"SAÍDA: 7H45 EM PONTO",parada:"Parada única: café da copa (se ainda tiver)"},aniversario:{destino:r=>["o Parabéns",`de ${r}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function g0(r,l,s){const f=$c[l.ocasiao]??$c.aniversario,d=l.nome.trim().split(/\s+/)[0]||"Colega";Fs(r,s),r.fillStyle="#1d4fd8",r.fillRect(0,0,E,140),r.fillStyle="#ffffff",r.fillRect(0,140,E,6),r.font="112px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowOffsetX=5,r.shadowOffsetY=5,r.shadowBlur=4,r.fillStyle="#fff",r.fillText("EXCURSÃO PARA",E/2,76),r.restore();const[m,y]=f.destino(d),S=G(s,-.05,.02);ys(r,m,E/2,215,E-120,84,s,S),ys(r,y,E/2,315,E-120,92,s,S);const b=await Yo(s,[It(l)[0],It(l)[1]],.9);if(b){const ce=Math.min(520,470*b.w/b.h);r.drawImage(b.im,30,390,ce,470)}p0(r,qe(s,["🚌","🚐"]),E-95,280,110,G(s,-.15,.1));const k=470,F=580,M=840,z=l.mensagem.split(/\n\s*\n/).map(U=>U.replace(/\n/g," ").trim()).filter(Boolean).map(U=>`✅ ${U}`).join(`
`),N=U=>`bold ${U}px Arial, Helvetica, sans-serif`,{linhas:_,tam:R,alt:ne}=dd(r,z,N,F-48,350,40,1.22),X=ne+100,ie=M-X;r.save(),r.fillStyle="rgba(255,255,255,.93)",r.strokeStyle="#1d4fd8",r.lineWidth=6,r.beginPath(),r.roundRect(k,ie,F,X,18),r.fill(),r.stroke(),r.fillStyle="#1d4fd8",r.font="40px Anton, Impact, sans-serif",r.textAlign="left",r.textBaseline="top",r.fillText("PROGRAMAÇÃO:",k+24,ie+16);let ae=ie+72;r.fillStyle="#10204a";const Z=await ko("./icones/check.png").catch(()=>null);for(const U of _){if(r.font=N(R),Z&&U.startsWith("✅ ")){const ce=Math.round(R*1.05),te=r.measureText("✅ ").width;r.imageSmoothingEnabled=!1,r.drawImage(Z,k+24,ae-R*.02,ce,ce),r.imageSmoothingEnabled=!0,r.fillText(U.slice(2).trimStart(),k+24+Math.max(te,ce+R*.25),ae)}else r.fillText(U,k+24,ae);ae+=R*1.22}r.restore(),r.fillStyle="#ffd21f",r.fillRect(0,860,E,150),r.fillStyle="#1d4fd8",r.fillRect(520,880,6,110),r.textAlign="center",r.textBaseline="middle",r.font="64px Anton, Impact, sans-serif";let ee=64;for(;r.measureText(f.data).width>470&&ee>36;)ee-=4,r.font=`${ee}px Anton, Impact, sans-serif`;na(r,f.data,265,912,"#d81b1b","#fff",6),r.font="44px Anton, Impact, sans-serif",r.fillStyle="#10204a",r.fillText("ATÉ E VOLTA",265,975),r.font="46px Anton, Impact, sans-serif",r.fillStyle="#10204a";let de=46;for(;r.measureText(f.saida).width>500&&de>28;)de-=2,r.font=`${de}px Anton, Impact, sans-serif`;r.fillText(f.saida,800,935),r.fillStyle="#ffe98a",r.fillRect(0,1010,E,70),r.fillStyle="#d81b1b",r.fillRect(0,1010,E,4),r.font='bold 28px "Arial Narrow", Arial, sans-serif',r.fillStyle="#b3121b";let L=28;for(;r.measureText(f.parada).width>E-40&&L>18;)L-=1,r.font=`bold ${L}px "Arial Narrow", Arial, sans-serif`;r.fillText(f.parada,E/2,1046)}function v0(r,l){r.fillStyle="#fff6c8",r.fillRect(0,0,E,E);const s=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let f=0;f<7;f++){const d=G(l,0,E),m=G(l,0,E),y=G(l,300,620),S=r.createRadialGradient(d,m,0,d,m,y);S.addColorStop(0,qe(l,s)),S.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=S,r.fillRect(0,0,E,E)}}function x0(r,l){const s=G(l,-.6,.6),f=r.createLinearGradient(0,E/2-Math.tan(s)*E/2,E,E/2+Math.tan(s)*E/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,m,y)=>f.addColorStop(m/(y.length-1),d)),r.fillStyle=f,r.fillRect(0,0,E,E)}function Uc(r,l,s){const f=document.createElement("canvas");return f.width=f.height=s,l(f.getContext("2d")),r.createPattern(f,"repeat")}let fd="Kaushan";const pd={glitter:{fonte:r=>fd==="Cookie"?`${Math.round(r*1.55)}px Cookie, cursive`:`${Math.round(r*1.25)}px "Kaushan Script", cursive`,desenhar:(r,l,s,f,d,m)=>{const y=qe(m,[["#ffc2ea","#ff2fa0","#7a0050","#ff8fd0"],["#fff3a0","#f0b400","#7a5200","#ffe066"],["#ecc8ff","#b13bff","#4a0880","#d99bff"]]),S=128,b=Uc(r,M=>{const C=M.createLinearGradient(0,0,S,S);C.addColorStop(0,y[1]),C.addColorStop(.5,y[0]),C.addColorStop(1,y[1]),M.fillStyle=C,M.fillRect(0,0,S,S);for(let z=0;z<S*S/7;z++){const N=m(),_=2+Math.floor(m()*3);M.fillStyle=N>.8?"#ffffff":N>.5?y[0]:N>.42?y[2]:y[1],M.fillRect(Math.floor(m()*S),Math.floor(m()*S),_,_)}},S);r.save(),r.lineJoin="round",r.shadowColor="rgba(60,0,40,.6)",r.shadowBlur=10,r.shadowOffsetY=5,r.lineWidth=d/4.5,r.strokeStyle="#fff",r.strokeText(l,s,f),r.shadowColor="transparent",r.shadowOffsetY=0,r.lineWidth=d/9,r.strokeStyle=y[2],r.strokeText(l,s,f),r.shadowColor=y[3],r.shadowBlur=d/3,r.fillStyle=b,r.fillText(l,s,f),r.fillText(l,s,f),r.shadowBlur=0;const k=r.measureText(l).width,F=2+Math.floor(k/220);for(let M=0;M<F;M++){const C=s-k/2+m()*k,z=f-d*(.62+m()*.2),N=d*(.1+m()*.1);r.save(),r.translate(C,z),r.shadowColor="#fff",r.shadowBlur=N,r.fillStyle="#fff",r.beginPath(),r.moveTo(-N,0),r.lineTo(-N*.12,-N*.12),r.lineTo(0,-N),r.lineTo(N*.12,-N*.12),r.lineTo(N,0),r.lineTo(N*.12,N*.12),r.lineTo(0,N),r.lineTo(-N*.12,N*.12),r.closePath(),r.fill(),r.restore()}r.restore()}},xadrez:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,l,s,f,d,m)=>{const[y,S]=qe(m,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),b=Uc(r,k=>{k.fillStyle=y,k.fillRect(0,0,8,8),k.fillStyle=S,k.fillRect(0,0,4,4),k.fillRect(4,4,4,4)},8);r.save(),r.lineJoin="round",r.lineWidth=d/6,r.strokeStyle="#1a1a1a",r.strokeText(l,s+3,f+4),r.strokeText(l,s,f),r.fillStyle=b,r.fillText(l,s,f),r.restore()}},wordart:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,l,s,f,d,m)=>zs(r,l,s,f,d,qe(m,ia),.16)},arcoiris:{fonte:r=>`900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,l,s,f,d)=>{const m=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];r.save(),r.textAlign="left";let y=s-r.measureText(l).width/2;r.shadowColor="rgba(255,255,255,.95)",r.shadowBlur=18,[...l].forEach((S,b)=>{r.fillStyle=m[b%m.length],r.fillText(S,y,f),y+=r.measureText(S).width}),r.restore()}},serif:{fonte:r=>`bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,l,s,f,d)=>{r.save(),r.shadowColor="#fff",r.shadowBlur=d/3;const m=r.createLinearGradient(0,f-d,0,f);m.addColorStop(0,"#6fa8ff"),m.addColorStop(1,"#2a5bb8"),r.fillStyle=m,r.fillText(l,s,f),r.fillText(l,s,f),r.restore()}},comic:{fonte:r=>`bold ${r}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(r,l,s,f,d)=>na(r,l,s,f,"#fff","#111",d/6)},neon:{fonte:r=>`bold ${r}px Arial, Helvetica, sans-serif`,desenhar:(r,l,s,f,d)=>{r.save(),r.shadowColor="#fff200",r.shadowBlur=d/2,r.fillStyle="#fff200",r.fillText(l,s,f),r.fillText(l,s,f),r.shadowBlur=0,r.lineWidth=2,r.strokeStyle="#7a6a00",r.strokeText(l,s,f),r.restore()}},amarelaAzul:{fonte:r=>`italic bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,l,s,f,d)=>na(r,l,s,f,"#fff200","#0b2cff",d/5)},onda:{fonte:r=>`italic 900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,l,s,f,d)=>{r.save(),r.textAlign="left",r.lineJoin="round";let m=s-r.measureText(l).width/2;[...l].forEach((y,S)=>{const b=Math.sin(S/2.2)*d*.12;r.lineWidth=d/6,r.strokeStyle="#fff",r.strokeText(y,m,f+b),r.fillStyle="#1e7bff",r.fillText(y,m,f+b),m+=r.measureText(y).width}),r.restore()}}},y0=Object.keys(pd);async function b0(r,l,s){const f=s();fd=s()<.5?"Kaushan":"Cookie";const d=f>=.1&&f<.2;f<.1?v0(r,s):d?x0(r,s):f>=.2&&f<.4&&await cd(r,l,s)||Fs(r,s);const m=y0.filter(Z=>!(d&&(Z==="neon"||Z==="arcoiris"))),y=s()>.5?1:-1,S=[{esq:y>0,y:G(s,.42,.62)},{esq:y<0,y:G(s,.18,.34)}];[await Yo(s,[It(l)[0]],.95),await Yo(s,[It(l)[1],It(l)[2]??It(l)[1]],.95)].forEach((Z,ee)=>{if(!Z)return;const de=ee===0?G(s,250,300):G(s,210,250),L=Math.min(E*.5,de*Z.h/Z.w),U=L*Z.w/Z.h,ce=ht(S[ee].esq?0:E,U/2,G(s,20,40)),te=ht(S[ee].y*E+L/2,L/2,30);oa(ce,te,U,L),r.save(),r.translate(ce,te),r.rotate(G(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=18,r.drawImage(Z.im,-U/2,-L/2,U,L),r.restore()}),await ud(r,l,s,[[0,E-100],[E,E-100],[0,90],[E,90]]);const k=l.mensagem.split(/\n\s*\n/).map(Z=>Z.replace(/\n/g," ").trim()).filter(Boolean),F=k.length>2?[k[0],k[k.length-1]]:k,M=`${l.titulo}
${F.join(`
`)}`,C=E-340;let z=84,N=[];const _=Z=>`bold ${Z}px Arial, sans-serif`;do{if(r.font=_(z),N=Es(r,M,C*.92).filter(Boolean),N.length*z*1.22+z*1.4<=E-150)break;z-=2}while(z>26);let R=-1,ne=1/0;N.forEach((Z,ee)=>{ee>0&&Z.length<ne&&Z.length>3&&(ne=Z.length,R=ee)});let X="";const ie=N.length*z*1.22+(R>=0?z*.5:0);let ae=Math.max(70,(E-ie)/2-20)+z;r.textAlign="center",r.textBaseline="alphabetic",N.forEach((Z,ee)=>{let de=ee===R?"wordart":qe(s,m.filter(te=>te!==X&&te!=="wordart"));ee===0&&(de=qe(s,["glitter","xadrez","wordart"])),X=de;const L=pd[de];let U=ee===R?Math.round(z*1.5):z;ee===R&&(ae+=z*.3),r.font=L.fonte(U);const ce=te=>{r.letterSpacing=de==="glitter"?`${Math.round(te*.06)}px`:"0px"};for(ce(U);r.measureText(Z).width>C&&U>18;)U-=2,r.font=L.fonte(U),ce(U);r.save(),r.translate(E/2,ae),r.rotate(G(s,-.03,.03)),L.desenhar(r,Z,0,0,U,s),r.restore(),r.letterSpacing="0px",ae+=(ee===R?U:z)*1.22}),r.save(),r.font="italic bold 26px Arial, sans-serif",r.textAlign="right",r.fillStyle="rgba(255,255,255,.8)",r.shadowColor="rgba(0,0,0,.4)",r.shadowBlur=4,r.fillText("afeto",E-24,E*.62),r.restore()}function w0({message:r,messageData:l,onRegenerate:s,onRestart:f}){const[d,m]=$.useState("ecard"),[y,S]=$.useState(!1),[b,k]=$.useState(!1),[F,M]=$.useState("pt"),[C,z]=$.useState(!1),[N,_]=$.useState(()=>Math.floor(Math.random()*1e9)),[R,ne]=$.useState(null),[X,ie]=$.useState("sorteio"),[ae,Z]=$.useState("sorteio"),[ee,de]=$.useState(0),L=Bn(l.ocasiao),U=Lm(l);$.useEffect(()=>{let re=!0;return ne(null),r0({ocasiao:L.id,titulo:L.titulo(l.nome,{dia:l.dia,sorte:N%97/97,mensagem:r}),mensagem:L.semNome?Bm(L.id,r):r,vibe:l.vibeCheck,nome:l.nome,seed:N,genero:X==="sorteio"?void 0:X,categoria:ae==="sorteio"?void 0:ae,extras:ee}).then(xe=>{re&&ne(xe)}).catch(xe=>console.error("Erro ao montar cartão:",xe)),()=>{re=!1}},[r,N,X,ae,ee,L.id,l.nome,l.vibeCheck,l.dia]);const ce=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r).then(()=>{S(!0),os(),setTimeout(()=>S(!1),2e3)}).catch(()=>{te()}):te()},te=()=>{const re=document.createElement("textarea");re.value=r,re.style.position="fixed",re.style.left="-999999px",document.body.appendChild(re),re.select();try{document.execCommand("copy"),S(!0),os(),setTimeout(()=>S(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+r)}document.body.removeChild(re)},lt=()=>{_(Math.floor(Math.random()*1e9))},Qe=()=>{if(!R||d!=="ecard")return;z(!0);const re=document.createElement("a"),xe=l.nome.trim().replace(/\s+/g,"_")||"colega";re.href=R,re.download=`${L.id}_${xe}_FINAL(2).jpg`,document.body.appendChild(re),re.click(),document.body.removeChild(re),os(),z(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>M("pt"),className:`lang-button ${F==="pt"?"active":""}`,children:"PT"}),c.jsx(Ln,{})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(Ne,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:f,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>s(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(Ne,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(Ne,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(Ne,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",L.nome,"\\mensagem_",l.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:R?c.jsx("img",{src:R,alt:`Cartão de ${L.nome} para ${l.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img",onLoad:()=>Yc("gerar")}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",L.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",l.nome," ",l.departamento&&`(${l.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:r})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":U.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(re,xe)=>c.jsx("span",{className:xe<U.nota?"cheio":""},xe))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[U.nota,"/10"]})," ",U.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>m("ecard")}),c.jsxs("span",{children:[c.jsx(Ne,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>m("text")}),c.jsxs("span",{children:[c.jsx(Ne,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Cartão de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([re,xe])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:re,checked:X===re,onChange:()=>ie(re)}),c.jsx("span",{children:xe})]},re))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...Ym].map(({id:re,rotulo:xe})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:re,checked:ae===re,onChange:()=>{Z(re),re==="the-office"&&js("easter")}}),c.jsx("span",{children:xe})]},re))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",X==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([re,xe])=>c.jsxs("label",{className:"radio-button",style:X==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:re,checked:ee===re,disabled:X==="excursao",onChange:()=>de(re)}),c.jsx("span",{children:xe})]},re))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Ko,{variant:"secondary",onClick:ce,children:[y?c.jsx(ws,{className:"w-4 h-4 mr-2"}):c.jsx(Hp,{className:"w-4 h-4 mr-2"}),y?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Ko,{variant:"secondary",onClick:lt,children:[c.jsx(tm,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Ko,{variant:"critical",onClick:()=>s(),children:[c.jsx(Zp,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Ko,{variant:"lucky",onClick:Qe,disabled:C||!R,children:[c.jsx(Gp,{className:"w-4 h-4 mr-2"}),C?"Baixando...":"Baixar Cartão"]}),c.jsxs(Ko,{variant:"secondary",onClick:()=>k(!b),children:[c.jsx(Qp,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),b&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(Ne,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(Ne,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[r.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(Ne,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",l.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function S0(){const[r,l]=$.useState("ligar"),[s,f]=$.useState(null),[d,m]=$.useState(""),[y,S]=$.useState(2),[b,k]=$.useState("natal");$.useEffect(()=>{if(r==="splash"){const C=setTimeout(()=>{Yc("abertura"),l("choice")},11e3);return()=>clearTimeout(C)}if(r==="generating"){const C=setTimeout(()=>{l("result")},1800);return()=>clearTimeout(C)}},[r]);const F=C=>{const z={...C,ocasiao:C.ocasiao??b};js("gerar"),S(Mm(z.vibeCheck)),f(z),m(Im(z)),l("generating")},M=()=>{l("choice"),f(null),m("")};return c.jsxs(c.Fragment,{children:[c.jsx(vm,{mostrarCaixa:r!=="splash"&&r!=="ligar"}),r==="ligar"&&c.jsx(xm,{onLigar:()=>l("splash")}),r==="splash"&&c.jsx(Ap,{}),r==="choice"&&c.jsx(Hm,{ocasiao:b,onOcasiaoChange:k,onQuickSetup:()=>{Rc(),l("quick-setup")},onFullSetup:()=>{Rc(),l("full-setup")}}),r==="quick-setup"&&c.jsx(Wm,{ocasiao:b,onGenerate:F,onBack:()=>l("choice")}),r==="full-setup"&&c.jsx(Gm,{ocasiao:b,onGenerate:F,onBack:()=>l("choice")}),r==="generating"&&c.jsx(Km,{acidLevel:y}),r==="result"&&c.jsx(w0,{message:d,messageData:s,onRegenerate:C=>F(C||s),onRestart:M})]})}vp();Np.createRoot(document.getElementById("root")).render(c.jsx(bp.StrictMode,{children:c.jsx(S0,{})}));
