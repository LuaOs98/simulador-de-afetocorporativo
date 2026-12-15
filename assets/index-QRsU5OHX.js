(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const S of h.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&f(S)}).observe(document,{childList:!0,subtree:!0});function s(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function f(d){if(d.ep)return;d.ep=!0;const h=s(d);fetch(d.href,h)}})();function Nc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Wi={exports:{}},Tn={},Gi={exports:{}},se={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lc;function Qf(){if(lc)return se;lc=1;var r=Symbol.for("react.element"),u=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),S=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),_=Symbol.iterator;function E(v){return v===null||typeof v!="object"?null:(v=_&&v[_]||v["@@iterator"],typeof v=="function"?v:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,I={};function q(v,z,ie){this.props=v,this.context=z,this.refs=I,this.updater=ie||A}q.prototype.isReactComponent={},q.prototype.setState=function(v,z){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,z,"setState")},q.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function oe(){}oe.prototype=q.prototype;function H(v,z,ie){this.props=v,this.context=z,this.refs=I,this.updater=ie||A}var G=H.prototype=new oe;G.constructor=H,R(G,q.prototype),G.isPureReactComponent=!0;var J=Array.isArray,Y=Object.prototype.hasOwnProperty,te={current:null},me={key:!0,ref:!0,__self:!0,__source:!0};function re(v,z,ie){var le,de={},fe=null,ve=null;if(z!=null)for(le in z.ref!==void 0&&(ve=z.ref),z.key!==void 0&&(fe=""+z.key),z)Y.call(z,le)&&!me.hasOwnProperty(le)&&(de[le]=z[le]);var he=arguments.length-2;if(he===1)de.children=ie;else if(1<he){for(var ke=Array(he),ot=0;ot<he;ot++)ke[ot]=arguments[ot+2];de.children=ke}if(v&&v.defaultProps)for(le in he=v.defaultProps,he)de[le]===void 0&&(de[le]=he[le]);return{$$typeof:r,type:v,key:fe,ref:ve,props:de,_owner:te.current}}function ae(v,z){return{$$typeof:r,type:v.type,key:z,ref:v.ref,props:v.props,_owner:v._owner}}function be(v){return typeof v=="object"&&v!==null&&v.$$typeof===r}function ue(v){var z={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(ie){return z[ie]})}var st=/\/+/g;function Qe(v,z){return typeof v=="object"&&v!==null&&v.key!=null?ue(""+v.key):z.toString(36)}function ne(v,z,ie,le,de){var fe=typeof v;(fe==="undefined"||fe==="boolean")&&(v=null);var ve=!1;if(v===null)ve=!0;else switch(fe){case"string":case"number":ve=!0;break;case"object":switch(v.$$typeof){case r:case u:ve=!0}}if(ve)return ve=v,de=de(ve),v=le===""?"."+Qe(ve,0):le,J(de)?(ie="",v!=null&&(ie=v.replace(st,"$&/")+"/"),ne(de,z,ie,"",function(ot){return ot})):de!=null&&(be(de)&&(de=ae(de,ie+(!de.key||ve&&ve.key===de.key?"":(""+de.key).replace(st,"$&/")+"/")+v)),z.push(de)),1;if(ve=0,le=le===""?".":le+":",J(v))for(var he=0;he<v.length;he++){fe=v[he];var ke=le+Qe(fe,he);ve+=ne(fe,z,ie,ke,de)}else if(ke=E(v),typeof ke=="function")for(v=ke.call(v),he=0;!(fe=v.next()).done;)fe=fe.value,ke=le+Qe(fe,he++),ve+=ne(fe,z,ie,ke,de);else if(fe==="object")throw z=String(v),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ve}function xe(v,z,ie){if(v==null)return v;var le=[],de=0;return ne(v,le,"","",function(fe){return z.call(ie,fe,de++)}),le}function Ye(v){if(v._status===-1){var z=v._result;z=z(),z.then(function(ie){(v._status===0||v._status===-1)&&(v._status=1,v._result=ie)},function(ie){(v._status===0||v._status===-1)&&(v._status=2,v._result=ie)}),v._status===-1&&(v._status=0,v._result=z)}if(v._status===1)return v._result.default;throw v._result}var Ne={current:null},D={transition:null},Z={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:D,ReactCurrentOwner:te};function B(){throw Error("act(...) is not supported in production builds of React.")}return se.Children={map:xe,forEach:function(v,z,ie){xe(v,function(){z.apply(this,arguments)},ie)},count:function(v){var z=0;return xe(v,function(){z++}),z},toArray:function(v){return xe(v,function(z){return z})||[]},only:function(v){if(!be(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},se.Component=q,se.Fragment=s,se.Profiler=d,se.PureComponent=H,se.StrictMode=f,se.Suspense=x,se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,se.act=B,se.cloneElement=function(v,z,ie){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var le=R({},v.props),de=v.key,fe=v.ref,ve=v._owner;if(z!=null){if(z.ref!==void 0&&(fe=z.ref,ve=te.current),z.key!==void 0&&(de=""+z.key),v.type&&v.type.defaultProps)var he=v.type.defaultProps;for(ke in z)Y.call(z,ke)&&!me.hasOwnProperty(ke)&&(le[ke]=z[ke]===void 0&&he!==void 0?he[ke]:z[ke])}var ke=arguments.length-2;if(ke===1)le.children=ie;else if(1<ke){he=Array(ke);for(var ot=0;ot<ke;ot++)he[ot]=arguments[ot+2];le.children=he}return{$$typeof:r,type:v.type,key:de,ref:fe,props:le,_owner:ve}},se.createContext=function(v){return v={$$typeof:S,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:h,_context:v},v.Consumer=v},se.createElement=re,se.createFactory=function(v){var z=re.bind(null,v);return z.type=v,z},se.createRef=function(){return{current:null}},se.forwardRef=function(v){return{$$typeof:j,render:v}},se.isValidElement=be,se.lazy=function(v){return{$$typeof:N,_payload:{_status:-1,_result:v},_init:Ye}},se.memo=function(v,z){return{$$typeof:k,type:v,compare:z===void 0?null:z}},se.startTransition=function(v){var z=D.transition;D.transition={};try{v()}finally{D.transition=z}},se.unstable_act=B,se.useCallback=function(v,z){return Ne.current.useCallback(v,z)},se.useContext=function(v){return Ne.current.useContext(v)},se.useDebugValue=function(){},se.useDeferredValue=function(v){return Ne.current.useDeferredValue(v)},se.useEffect=function(v,z){return Ne.current.useEffect(v,z)},se.useId=function(){return Ne.current.useId()},se.useImperativeHandle=function(v,z,ie){return Ne.current.useImperativeHandle(v,z,ie)},se.useInsertionEffect=function(v,z){return Ne.current.useInsertionEffect(v,z)},se.useLayoutEffect=function(v,z){return Ne.current.useLayoutEffect(v,z)},se.useMemo=function(v,z){return Ne.current.useMemo(v,z)},se.useReducer=function(v,z,ie){return Ne.current.useReducer(v,z,ie)},se.useRef=function(v){return Ne.current.useRef(v)},se.useState=function(v){return Ne.current.useState(v)},se.useSyncExternalStore=function(v,z,ie){return Ne.current.useSyncExternalStore(v,z,ie)},se.useTransition=function(){return Ne.current.useTransition()},se.version="18.3.1",se}var uc;function is(){return uc||(uc=1,Gi.exports=Qf()),Gi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cc;function Wf(){if(cc)return Tn;cc=1;var r=is(),u=Symbol.for("react.element"),s=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function S(j,x,k){var N,_={},E=null,A=null;k!==void 0&&(E=""+k),x.key!==void 0&&(E=""+x.key),x.ref!==void 0&&(A=x.ref);for(N in x)f.call(x,N)&&!h.hasOwnProperty(N)&&(_[N]=x[N]);if(j&&j.defaultProps)for(N in x=j.defaultProps,x)_[N]===void 0&&(_[N]=x[N]);return{$$typeof:u,type:j,key:E,ref:A,props:_,_owner:d.current}}return Tn.Fragment=s,Tn.jsx=S,Tn.jsxs=S,Tn}var dc;function Gf(){return dc||(dc=1,Wi.exports=Wf()),Wi.exports}var c=Gf(),W=is();const Yf=Nc(W);var Wr={},Yi={exports:{}},tt={},Ki={exports:{}},Xi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fc;function Kf(){return fc||(fc=1,(function(r){function u(D,Z){var B=D.length;D.push(Z);e:for(;0<B;){var v=B-1>>>1,z=D[v];if(0<d(z,Z))D[v]=Z,D[B]=z,B=v;else break e}}function s(D){return D.length===0?null:D[0]}function f(D){if(D.length===0)return null;var Z=D[0],B=D.pop();if(B!==Z){D[0]=B;e:for(var v=0,z=D.length,ie=z>>>1;v<ie;){var le=2*(v+1)-1,de=D[le],fe=le+1,ve=D[fe];if(0>d(de,B))fe<z&&0>d(ve,de)?(D[v]=ve,D[fe]=B,v=fe):(D[v]=de,D[le]=B,v=le);else if(fe<z&&0>d(ve,B))D[v]=ve,D[fe]=B,v=fe;else break e}}return Z}function d(D,Z){var B=D.sortIndex-Z.sortIndex;return B!==0?B:D.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;r.unstable_now=function(){return h.now()}}else{var S=Date,j=S.now();r.unstable_now=function(){return S.now()-j}}var x=[],k=[],N=1,_=null,E=3,A=!1,R=!1,I=!1,q=typeof setTimeout=="function"?setTimeout:null,oe=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(D){for(var Z=s(k);Z!==null;){if(Z.callback===null)f(k);else if(Z.startTime<=D)f(k),Z.sortIndex=Z.expirationTime,u(x,Z);else break;Z=s(k)}}function J(D){if(I=!1,G(D),!R)if(s(x)!==null)R=!0,Ye(Y);else{var Z=s(k);Z!==null&&Ne(J,Z.startTime-D)}}function Y(D,Z){R=!1,I&&(I=!1,oe(re),re=-1),A=!0;var B=E;try{for(G(Z),_=s(x);_!==null&&(!(_.expirationTime>Z)||D&&!ue());){var v=_.callback;if(typeof v=="function"){_.callback=null,E=_.priorityLevel;var z=v(_.expirationTime<=Z);Z=r.unstable_now(),typeof z=="function"?_.callback=z:_===s(x)&&f(x),G(Z)}else f(x);_=s(x)}if(_!==null)var ie=!0;else{var le=s(k);le!==null&&Ne(J,le.startTime-Z),ie=!1}return ie}finally{_=null,E=B,A=!1}}var te=!1,me=null,re=-1,ae=5,be=-1;function ue(){return!(r.unstable_now()-be<ae)}function st(){if(me!==null){var D=r.unstable_now();be=D;var Z=!0;try{Z=me(!0,D)}finally{Z?Qe():(te=!1,me=null)}}else te=!1}var Qe;if(typeof H=="function")Qe=function(){H(st)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,xe=ne.port2;ne.port1.onmessage=st,Qe=function(){xe.postMessage(null)}}else Qe=function(){q(st,0)};function Ye(D){me=D,te||(te=!0,Qe())}function Ne(D,Z){re=q(function(){D(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_continueExecution=function(){R||A||(R=!0,Ye(Y))},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ae=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return s(x)},r.unstable_next=function(D){switch(E){case 1:case 2:case 3:var Z=3;break;default:Z=E}var B=E;E=Z;try{return D()}finally{E=B}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(D,Z){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var B=E;E=D;try{return Z()}finally{E=B}},r.unstable_scheduleCallback=function(D,Z,B){var v=r.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?v+B:v):B=v,D){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=B+z,D={id:N++,callback:Z,priorityLevel:D,startTime:B,expirationTime:z,sortIndex:-1},B>v?(D.sortIndex=B,u(k,D),s(x)===null&&D===s(k)&&(I?(oe(re),re=-1):I=!0,Ne(J,B-v))):(D.sortIndex=z,u(x,D),R||A||(R=!0,Ye(Y))),D},r.unstable_shouldYield=ue,r.unstable_wrapCallback=function(D){var Z=E;return function(){var B=E;E=Z;try{return D.apply(this,arguments)}finally{E=B}}}})(Xi)),Xi}var pc;function Xf(){return pc||(pc=1,Ki.exports=Kf()),Ki.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mc;function Jf(){if(mc)return tt;mc=1;var r=is(),u=Xf();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,o=1;o<arguments.length;o++)t+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function h(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},_={};function E(e){return x.call(_,e)?!0:x.call(N,e)?!1:k.test(e)?_[e]=!0:(N[e]=!0,!1)}function A(e,t,o,n){if(o!==null&&o.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:o!==null?!o.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function R(e,t,o,n){if(t===null||typeof t>"u"||A(e,t,o,n))return!0;if(n)return!1;if(o!==null)switch(o.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function I(e,t,o,n,a,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=o,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){q[e]=new I(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];q[t]=new I(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){q[e]=new I(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){q[e]=new I(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){q[e]=new I(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){q[e]=new I(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){q[e]=new I(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){q[e]=new I(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){q[e]=new I(e,5,!1,e.toLowerCase(),null,!1,!1)});var oe=/[\-:]([a-z])/g;function H(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(oe,H);q[t]=new I(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(oe,H);q[t]=new I(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(oe,H);q[t]=new I(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){q[e]=new I(e,1,!1,e.toLowerCase(),null,!1,!1)}),q.xlinkHref=new I("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){q[e]=new I(e,1,!1,e.toLowerCase(),null,!0,!0)});function G(e,t,o,n){var a=q.hasOwnProperty(t)?q[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(R(t,o,a,n)&&(o=null),n||a===null?E(t)&&(o===null?e.removeAttribute(t):e.setAttribute(t,""+o)):a.mustUseProperty?e[a.propertyName]=o===null?a.type===3?!1:"":o:(t=a.attributeName,n=a.attributeNamespace,o===null?e.removeAttribute(t):(a=a.type,o=a===3||a===4&&o===!0?"":""+o,n?e.setAttributeNS(n,t,o):e.setAttribute(t,o))))}var J=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),te=Symbol.for("react.portal"),me=Symbol.for("react.fragment"),re=Symbol.for("react.strict_mode"),ae=Symbol.for("react.profiler"),be=Symbol.for("react.provider"),ue=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Ne=Symbol.for("react.offscreen"),D=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,v;function z(e){if(v===void 0)try{throw Error()}catch(o){var t=o.stack.trim().match(/\n( *(at )?)/);v=t&&t[1]||""}return`
`+v+e}var ie=!1;function le(e,t){if(!e||ie)return"";ie=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var n=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){n=w}e.call(t.prototype)}else{try{throw Error()}catch(w){n=w}e()}}catch(w){if(w&&n&&typeof w.stack=="string"){for(var a=w.stack.split(`
`),i=n.stack.split(`
`),l=a.length-1,p=i.length-1;1<=l&&0<=p&&a[l]!==i[p];)p--;for(;1<=l&&0<=p;l--,p--)if(a[l]!==i[p]){if(l!==1||p!==1)do if(l--,p--,0>p||a[l]!==i[p]){var m=`
`+a[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=p);break}}}finally{ie=!1,Error.prepareStackTrace=o}return(e=e?e.displayName||e.name:"")?z(e):""}function de(e){switch(e.tag){case 5:return z(e.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return e=le(e.type,!1),e;case 11:return e=le(e.type.render,!1),e;case 1:return e=le(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case me:return"Fragment";case te:return"Portal";case ae:return"Profiler";case re:return"StrictMode";case Qe:return"Suspense";case ne:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ue:return(e.displayName||"Context")+".Consumer";case be:return(e._context.displayName||"Context")+".Provider";case st:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function ve(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===re?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ot(e){var t=ke(e)?"checked":"value",o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var a=o.get,i=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){n=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Dn(e){e._valueTracker||(e._valueTracker=ot(e))}function ms(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var o=t.getValue(),n="";return e&&(n=ke(e)?e.checked?"true":"false":e.value),e=n,e!==o?(t.setValue(e),!0):!1}function On(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ea(e,t){var o=t.checked;return B({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??e._wrapperState.initialChecked})}function hs(e,t){var o=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;o=he(t.value!=null?t.value:o),e._wrapperState={initialChecked:n,initialValue:o,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function gs(e,t){t=t.checked,t!=null&&G(e,"checked",t,!1)}function ta(e,t){gs(e,t);var o=he(t.value),n=t.type;if(o!=null)n==="number"?(o===0&&e.value===""||e.value!=o)&&(e.value=""+o):e.value!==""+o&&(e.value=""+o);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?oa(e,t.type,o):t.hasOwnProperty("defaultValue")&&oa(e,t.type,he(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function xs(e,t,o){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,o||t===e.value||(e.value=t),e.defaultValue=t}o=e.name,o!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,o!==""&&(e.name=o)}function oa(e,t,o){(t!=="number"||On(e.ownerDocument)!==e)&&(o==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+o&&(e.defaultValue=""+o))}var Go=Array.isArray;function wo(e,t,o,n){if(e=e.options,t){t={};for(var a=0;a<o.length;a++)t["$"+o[a]]=!0;for(o=0;o<e.length;o++)a=t.hasOwnProperty("$"+e[o].value),e[o].selected!==a&&(e[o].selected=a),a&&n&&(e[o].defaultSelected=!0)}else{for(o=""+he(o),t=null,a=0;a<e.length;a++){if(e[a].value===o){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function na(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return B({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function vs(e,t){var o=t.value;if(o==null){if(o=t.children,t=t.defaultValue,o!=null){if(t!=null)throw Error(s(92));if(Go(o)){if(1<o.length)throw Error(s(93));o=o[0]}t=o}t==null&&(t=""),o=t}e._wrapperState={initialValue:he(o)}}function ys(e,t){var o=he(t.value),n=he(t.defaultValue);o!=null&&(o=""+o,o!==e.value&&(e.value=o),t.defaultValue==null&&e.defaultValue!==o&&(e.defaultValue=o)),n!=null&&(e.defaultValue=""+n)}function bs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ws(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ra(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ws(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var In,Ss=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,o,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,o,n,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(In=In||document.createElement("div"),In.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=In.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yo(e,t){if(t){var o=e.firstChild;if(o&&o===e.lastChild&&o.nodeType===3){o.nodeValue=t;return}}e.textContent=t}var Ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yc=["Webkit","ms","Moz","O"];Object.keys(Ko).forEach(function(e){Yc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ko[t]=Ko[e]})});function ks(e,t,o){return t==null||typeof t=="boolean"||t===""?"":o||typeof t!="number"||t===0||Ko.hasOwnProperty(e)&&Ko[e]?(""+t).trim():t+"px"}function js(e,t){e=e.style;for(var o in t)if(t.hasOwnProperty(o)){var n=o.indexOf("--")===0,a=ks(o,t[o],n);o==="float"&&(o="cssFloat"),n?e.setProperty(o,a):e[o]=a}}var Kc=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function aa(e,t){if(t){if(Kc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function ia(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sa=null;function la(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ua=null,So=null,ko=null;function Cs(e){if(e=yn(e)){if(typeof ua!="function")throw Error(s(280));var t=e.stateNode;t&&(t=lr(t),ua(e.stateNode,e.type,t))}}function Es(e){So?ko?ko.push(e):ko=[e]:So=e}function Ns(){if(So){var e=So,t=ko;if(ko=So=null,Cs(e),t)for(e=0;e<t.length;e++)Cs(t[e])}}function Fs(e,t){return e(t)}function zs(){}var ca=!1;function Ms(e,t,o){if(ca)return e(t,o);ca=!0;try{return Fs(e,t,o)}finally{ca=!1,(So!==null||ko!==null)&&(zs(),Ns())}}function Xo(e,t){var o=e.stateNode;if(o===null)return null;var n=lr(o);if(n===null)return null;o=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(o&&typeof o!="function")throw Error(s(231,t,typeof o));return o}var da=!1;if(j)try{var Jo={};Object.defineProperty(Jo,"passive",{get:function(){da=!0}}),window.addEventListener("test",Jo,Jo),window.removeEventListener("test",Jo,Jo)}catch{da=!1}function Xc(e,t,o,n,a,i,l,p,m){var w=Array.prototype.slice.call(arguments,3);try{t.apply(o,w)}catch(M){this.onError(M)}}var Zo=!1,Ln=null,Bn=!1,fa=null,Jc={onError:function(e){Zo=!0,Ln=e}};function Zc(e,t,o,n,a,i,l,p,m){Zo=!1,Ln=null,Xc.apply(Jc,arguments)}function ed(e,t,o,n,a,i,l,p,m){if(Zc.apply(this,arguments),Zo){if(Zo){var w=Ln;Zo=!1,Ln=null}else throw Error(s(198));Bn||(Bn=!0,fa=w)}}function io(e){var t=e,o=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(o=t.return),e=t.return;while(e)}return t.tag===3?o:null}function As(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ps(e){if(io(e)!==e)throw Error(s(188))}function td(e){var t=e.alternate;if(!t){if(t=io(e),t===null)throw Error(s(188));return t!==e?null:e}for(var o=e,n=t;;){var a=o.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){o=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===o)return Ps(a),e;if(i===n)return Ps(a),t;i=i.sibling}throw Error(s(188))}if(o.return!==n.return)o=a,n=i;else{for(var l=!1,p=a.child;p;){if(p===o){l=!0,o=a,n=i;break}if(p===n){l=!0,n=a,o=i;break}p=p.sibling}if(!l){for(p=i.child;p;){if(p===o){l=!0,o=i,n=a;break}if(p===n){l=!0,n=i,o=a;break}p=p.sibling}if(!l)throw Error(s(189))}}if(o.alternate!==n)throw Error(s(190))}if(o.tag!==3)throw Error(s(188));return o.stateNode.current===o?e:t}function _s(e){return e=td(e),e!==null?Ts(e):null}function Ts(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ts(e);if(t!==null)return t;e=e.sibling}return null}var Rs=u.unstable_scheduleCallback,qs=u.unstable_cancelCallback,od=u.unstable_shouldYield,nd=u.unstable_requestPaint,Me=u.unstable_now,rd=u.unstable_getCurrentPriorityLevel,pa=u.unstable_ImmediatePriority,Ds=u.unstable_UserBlockingPriority,Hn=u.unstable_NormalPriority,ad=u.unstable_LowPriority,Os=u.unstable_IdlePriority,Vn=null,St=null;function id(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Vn,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:ud,sd=Math.log,ld=Math.LN2;function ud(e){return e>>>=0,e===0?32:31-(sd(e)/ld|0)|0}var $n=64,Un=4194304;function en(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Qn(e,t){var o=e.pendingLanes;if(o===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,l=o&268435455;if(l!==0){var p=l&~a;p!==0?n=en(p):(i&=l,i!==0&&(n=en(i)))}else l=o&~a,l!==0?n=en(l):i!==0&&(n=en(i));if(n===0)return 0;if(t!==0&&t!==n&&(t&a)===0&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if((n&4)!==0&&(n|=o&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)o=31-ht(t),a=1<<o,n|=e[o],t&=~a;return n}function cd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dd(e,t){for(var o=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-ht(i),p=1<<l,m=a[l];m===-1?((p&o)===0||(p&n)!==0)&&(a[l]=cd(p,t)):m<=t&&(e.expiredLanes|=p),i&=~p}}function ma(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Is(){var e=$n;return $n<<=1,($n&4194240)===0&&($n=64),e}function ha(e){for(var t=[],o=0;31>o;o++)t.push(e);return t}function tn(e,t,o){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=o}function fd(e,t){var o=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<o;){var a=31-ht(o),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,o&=~i}}function ga(e,t){var o=e.entangledLanes|=t;for(e=e.entanglements;o;){var n=31-ht(o),a=1<<n;a&t|e[n]&t&&(e[n]|=t),o&=~a}}var ge=0;function Ls(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Bs,xa,Hs,Vs,$s,va=!1,Wn=[],It=null,Lt=null,Bt=null,on=new Map,nn=new Map,Ht=[],pd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Us(e,t){switch(e){case"focusin":case"focusout":It=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":on.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nn.delete(t.pointerId)}}function rn(e,t,o,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:o,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=yn(t),t!==null&&xa(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function md(e,t,o,n,a){switch(t){case"focusin":return It=rn(It,e,t,o,n,a),!0;case"dragenter":return Lt=rn(Lt,e,t,o,n,a),!0;case"mouseover":return Bt=rn(Bt,e,t,o,n,a),!0;case"pointerover":var i=a.pointerId;return on.set(i,rn(on.get(i)||null,e,t,o,n,a)),!0;case"gotpointercapture":return i=a.pointerId,nn.set(i,rn(nn.get(i)||null,e,t,o,n,a)),!0}return!1}function Qs(e){var t=so(e.target);if(t!==null){var o=io(t);if(o!==null){if(t=o.tag,t===13){if(t=As(o),t!==null){e.blockedOn=t,$s(e.priority,function(){Hs(o)});return}}else if(t===3&&o.stateNode.current.memoizedState.isDehydrated){e.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var o=ba(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(o===null){o=e.nativeEvent;var n=new o.constructor(o.type,o);sa=n,o.target.dispatchEvent(n),sa=null}else return t=yn(o),t!==null&&xa(t),e.blockedOn=o,!1;t.shift()}return!0}function Ws(e,t,o){Gn(e)&&o.delete(t)}function hd(){va=!1,It!==null&&Gn(It)&&(It=null),Lt!==null&&Gn(Lt)&&(Lt=null),Bt!==null&&Gn(Bt)&&(Bt=null),on.forEach(Ws),nn.forEach(Ws)}function an(e,t){e.blockedOn===t&&(e.blockedOn=null,va||(va=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,hd)))}function sn(e){function t(a){return an(a,e)}if(0<Wn.length){an(Wn[0],e);for(var o=1;o<Wn.length;o++){var n=Wn[o];n.blockedOn===e&&(n.blockedOn=null)}}for(It!==null&&an(It,e),Lt!==null&&an(Lt,e),Bt!==null&&an(Bt,e),on.forEach(t),nn.forEach(t),o=0;o<Ht.length;o++)n=Ht[o],n.blockedOn===e&&(n.blockedOn=null);for(;0<Ht.length&&(o=Ht[0],o.blockedOn===null);)Qs(o),o.blockedOn===null&&Ht.shift()}var jo=J.ReactCurrentBatchConfig,Yn=!0;function gd(e,t,o,n){var a=ge,i=jo.transition;jo.transition=null;try{ge=1,ya(e,t,o,n)}finally{ge=a,jo.transition=i}}function xd(e,t,o,n){var a=ge,i=jo.transition;jo.transition=null;try{ge=4,ya(e,t,o,n)}finally{ge=a,jo.transition=i}}function ya(e,t,o,n){if(Yn){var a=ba(e,t,o,n);if(a===null)Da(e,t,n,Kn,o),Us(e,n);else if(md(a,e,t,o,n))n.stopPropagation();else if(Us(e,n),t&4&&-1<pd.indexOf(e)){for(;a!==null;){var i=yn(a);if(i!==null&&Bs(i),i=ba(e,t,o,n),i===null&&Da(e,t,n,Kn,o),i===a)break;a=i}a!==null&&n.stopPropagation()}else Da(e,t,n,null,o)}}var Kn=null;function ba(e,t,o,n){if(Kn=null,e=la(n),e=so(e),e!==null)if(t=io(e),t===null)e=null;else if(o=t.tag,o===13){if(e=As(t),e!==null)return e;e=null}else if(o===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Kn=e,null}function Gs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rd()){case pa:return 1;case Ds:return 4;case Hn:case ad:return 16;case Os:return 536870912;default:return 16}default:return 16}}var Vt=null,wa=null,Xn=null;function Ys(){if(Xn)return Xn;var e,t=wa,o=t.length,n,a="value"in Vt?Vt.value:Vt.textContent,i=a.length;for(e=0;e<o&&t[e]===a[e];e++);var l=o-e;for(n=1;n<=l&&t[o-n]===a[i-n];n++);return Xn=a.slice(e,1<n?1-n:void 0)}function Jn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Zn(){return!0}function Ks(){return!1}function nt(e){function t(o,n,a,i,l){this._reactName=o,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(o=e[p],this[p]=o?o(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Zn:Ks,this.isPropagationStopped=Ks,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Zn)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Zn)},persist:function(){},isPersistent:Zn}),t}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=nt(Co),ln=B({},Co,{view:0,detail:0}),vd=nt(ln),ka,ja,un,er=B({},ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==un&&(un&&e.type==="mousemove"?(ka=e.screenX-un.screenX,ja=e.screenY-un.screenY):ja=ka=0,un=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:ja}}),Xs=nt(er),yd=B({},er,{dataTransfer:0}),bd=nt(yd),wd=B({},ln,{relatedTarget:0}),Ca=nt(wd),Sd=B({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),kd=nt(Sd),jd=B({},Co,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cd=nt(jd),Ed=B({},Co,{data:0}),Js=nt(Ed),Nd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=zd[e])?!!t[e]:!1}function Ea(){return Md}var Ad=B({},ln,{key:function(e){if(e.key){var t=Nd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Jn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Fd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ea,charCode:function(e){return e.type==="keypress"?Jn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Pd=nt(Ad),_d=B({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zs=nt(_d),Td=B({},ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ea}),Rd=nt(Td),qd=B({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dd=nt(qd),Od=B({},er,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Id=nt(Od),Ld=[9,13,27,32],Na=j&&"CompositionEvent"in window,cn=null;j&&"documentMode"in document&&(cn=document.documentMode);var Bd=j&&"TextEvent"in window&&!cn,el=j&&(!Na||cn&&8<cn&&11>=cn),tl=" ",ol=!1;function nl(e,t){switch(e){case"keyup":return Ld.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Eo=!1;function Hd(e,t){switch(e){case"compositionend":return rl(t);case"keypress":return t.which!==32?null:(ol=!0,tl);case"textInput":return e=t.data,e===tl&&ol?null:e;default:return null}}function Vd(e,t){if(Eo)return e==="compositionend"||!Na&&nl(e,t)?(e=Ys(),Xn=wa=Vt=null,Eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return el&&t.locale!=="ko"?null:t.data;default:return null}}var $d={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function al(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!$d[e.type]:t==="textarea"}function il(e,t,o,n){Es(n),t=ar(t,"onChange"),0<t.length&&(o=new Sa("onChange","change",null,o,n),e.push({event:o,listeners:t}))}var dn=null,fn=null;function Ud(e){jl(e,0)}function tr(e){var t=Ao(e);if(ms(t))return e}function Qd(e,t){if(e==="change")return t}var sl=!1;if(j){var Fa;if(j){var za="oninput"in document;if(!za){var ll=document.createElement("div");ll.setAttribute("oninput","return;"),za=typeof ll.oninput=="function"}Fa=za}else Fa=!1;sl=Fa&&(!document.documentMode||9<document.documentMode)}function ul(){dn&&(dn.detachEvent("onpropertychange",cl),fn=dn=null)}function cl(e){if(e.propertyName==="value"&&tr(fn)){var t=[];il(t,fn,e,la(e)),Ms(Ud,t)}}function Wd(e,t,o){e==="focusin"?(ul(),dn=t,fn=o,dn.attachEvent("onpropertychange",cl)):e==="focusout"&&ul()}function Gd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tr(fn)}function Yd(e,t){if(e==="click")return tr(t)}function Kd(e,t){if(e==="input"||e==="change")return tr(t)}function Xd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:Xd;function pn(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var o=Object.keys(e),n=Object.keys(t);if(o.length!==n.length)return!1;for(n=0;n<o.length;n++){var a=o[n];if(!x.call(t,a)||!gt(e[a],t[a]))return!1}return!0}function dl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fl(e,t){var o=dl(e);e=0;for(var n;o;){if(o.nodeType===3){if(n=e+o.textContent.length,e<=t&&n>=t)return{node:o,offset:t-e};e=n}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=dl(o)}}function pl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ml(){for(var e=window,t=On();t instanceof e.HTMLIFrameElement;){try{var o=typeof t.contentWindow.location.href=="string"}catch{o=!1}if(o)e=t.contentWindow;else break;t=On(e.document)}return t}function Ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Jd(e){var t=ml(),o=e.focusedElem,n=e.selectionRange;if(t!==o&&o&&o.ownerDocument&&pl(o.ownerDocument.documentElement,o)){if(n!==null&&Ma(o)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in o)o.selectionStart=t,o.selectionEnd=Math.min(e,o.value.length);else if(e=(t=o.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=o.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=fl(o,i);var l=fl(o,n);a&&l&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=o;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<t.length;o++)e=t[o],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Zd=j&&"documentMode"in document&&11>=document.documentMode,No=null,Aa=null,mn=null,Pa=!1;function hl(e,t,o){var n=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Pa||No==null||No!==On(n)||(n=No,"selectionStart"in n&&Ma(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),mn&&pn(mn,n)||(mn=n,n=ar(Aa,"onSelect"),0<n.length&&(t=new Sa("onSelect","select",null,t,o),e.push({event:t,listeners:n}),t.target=No)))}function or(e,t){var o={};return o[e.toLowerCase()]=t.toLowerCase(),o["Webkit"+e]="webkit"+t,o["Moz"+e]="moz"+t,o}var Fo={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionend:or("Transition","TransitionEnd")},_a={},gl={};j&&(gl=document.createElement("div").style,"AnimationEvent"in window||(delete Fo.animationend.animation,delete Fo.animationiteration.animation,delete Fo.animationstart.animation),"TransitionEvent"in window||delete Fo.transitionend.transition);function nr(e){if(_a[e])return _a[e];if(!Fo[e])return e;var t=Fo[e],o;for(o in t)if(t.hasOwnProperty(o)&&o in gl)return _a[e]=t[o];return e}var xl=nr("animationend"),vl=nr("animationiteration"),yl=nr("animationstart"),bl=nr("transitionend"),wl=new Map,Sl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $t(e,t){wl.set(e,t),h(t,[e])}for(var Ta=0;Ta<Sl.length;Ta++){var Ra=Sl[Ta],ef=Ra.toLowerCase(),tf=Ra[0].toUpperCase()+Ra.slice(1);$t(ef,"on"+tf)}$t(xl,"onAnimationEnd"),$t(vl,"onAnimationIteration"),$t(yl,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(bl,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),of=new Set("cancel close invalid load scroll toggle".split(" ").concat(hn));function kl(e,t,o){var n=e.type||"unknown-event";e.currentTarget=o,ed(n,t,void 0,e),e.currentTarget=null}function jl(e,t){t=(t&4)!==0;for(var o=0;o<e.length;o++){var n=e[o],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var l=n.length-1;0<=l;l--){var p=n[l],m=p.instance,w=p.currentTarget;if(p=p.listener,m!==i&&a.isPropagationStopped())break e;kl(a,p,w),i=m}else for(l=0;l<n.length;l++){if(p=n[l],m=p.instance,w=p.currentTarget,p=p.listener,m!==i&&a.isPropagationStopped())break e;kl(a,p,w),i=m}}}if(Bn)throw e=fa,Bn=!1,fa=null,e}function we(e,t){var o=t[Va];o===void 0&&(o=t[Va]=new Set);var n=e+"__bubble";o.has(n)||(Cl(t,e,2,!1),o.add(n))}function qa(e,t,o){var n=0;t&&(n|=4),Cl(o,e,n,t)}var rr="_reactListening"+Math.random().toString(36).slice(2);function gn(e){if(!e[rr]){e[rr]=!0,f.forEach(function(o){o!=="selectionchange"&&(of.has(o)||qa(o,!1,e),qa(o,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rr]||(t[rr]=!0,qa("selectionchange",!1,t))}}function Cl(e,t,o,n){switch(Gs(t)){case 1:var a=gd;break;case 4:a=xd;break;default:a=ya}o=a.bind(null,t,o,e),a=void 0,!da||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,o,{capture:!0,passive:a}):e.addEventListener(t,o,!0):a!==void 0?e.addEventListener(t,o,{passive:a}):e.addEventListener(t,o,!1)}function Da(e,t,o,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var p=n.stateNode.containerInfo;if(p===a||p.nodeType===8&&p.parentNode===a)break;if(l===4)for(l=n.return;l!==null;){var m=l.tag;if((m===3||m===4)&&(m=l.stateNode.containerInfo,m===a||m.nodeType===8&&m.parentNode===a))return;l=l.return}for(;p!==null;){if(l=so(p),l===null)return;if(m=l.tag,m===5||m===6){n=i=l;continue e}p=p.parentNode}}n=n.return}Ms(function(){var w=i,M=la(o),P=[];e:{var F=wl.get(e);if(F!==void 0){var O=Sa,V=e;switch(e){case"keypress":if(Jn(o)===0)break e;case"keydown":case"keyup":O=Pd;break;case"focusin":V="focus",O=Ca;break;case"focusout":V="blur",O=Ca;break;case"beforeblur":case"afterblur":O=Ca;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Xs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=bd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Rd;break;case xl:case vl:case yl:O=kd;break;case bl:O=Dd;break;case"scroll":O=vd;break;case"wheel":O=Id;break;case"copy":case"cut":case"paste":O=Cd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Zs}var $=(t&4)!==0,Ae=!$&&e==="scroll",y=$?F!==null?F+"Capture":null:F;$=[];for(var g=w,b;g!==null;){b=g;var T=b.stateNode;if(b.tag===5&&T!==null&&(b=T,y!==null&&(T=Xo(g,y),T!=null&&$.push(xn(g,T,b)))),Ae)break;g=g.return}0<$.length&&(F=new O(F,V,null,o,M),P.push({event:F,listeners:$}))}}if((t&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",F&&o!==sa&&(V=o.relatedTarget||o.fromElement)&&(so(V)||V[Mt]))break e;if((O||F)&&(F=M.window===M?M:(F=M.ownerDocument)?F.defaultView||F.parentWindow:window,O?(V=o.relatedTarget||o.toElement,O=w,V=V?so(V):null,V!==null&&(Ae=io(V),V!==Ae||V.tag!==5&&V.tag!==6)&&(V=null)):(O=null,V=w),O!==V)){if($=Xs,T="onMouseLeave",y="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&($=Zs,T="onPointerLeave",y="onPointerEnter",g="pointer"),Ae=O==null?F:Ao(O),b=V==null?F:Ao(V),F=new $(T,g+"leave",O,o,M),F.target=Ae,F.relatedTarget=b,T=null,so(M)===w&&($=new $(y,g+"enter",V,o,M),$.target=b,$.relatedTarget=Ae,T=$),Ae=T,O&&V)t:{for($=O,y=V,g=0,b=$;b;b=zo(b))g++;for(b=0,T=y;T;T=zo(T))b++;for(;0<g-b;)$=zo($),g--;for(;0<b-g;)y=zo(y),b--;for(;g--;){if($===y||y!==null&&$===y.alternate)break t;$=zo($),y=zo(y)}$=null}else $=null;O!==null&&El(P,F,O,$,!1),V!==null&&Ae!==null&&El(P,Ae,V,$,!0)}}e:{if(F=w?Ao(w):window,O=F.nodeName&&F.nodeName.toLowerCase(),O==="select"||O==="input"&&F.type==="file")var U=Qd;else if(al(F))if(sl)U=Kd;else{U=Gd;var K=Wd}else(O=F.nodeName)&&O.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(U=Yd);if(U&&(U=U(e,w))){il(P,U,o,M);break e}K&&K(e,F,w),e==="focusout"&&(K=F._wrapperState)&&K.controlled&&F.type==="number"&&oa(F,"number",F.value)}switch(K=w?Ao(w):window,e){case"focusin":(al(K)||K.contentEditable==="true")&&(No=K,Aa=w,mn=null);break;case"focusout":mn=Aa=No=null;break;case"mousedown":Pa=!0;break;case"contextmenu":case"mouseup":case"dragend":Pa=!1,hl(P,o,M);break;case"selectionchange":if(Zd)break;case"keydown":case"keyup":hl(P,o,M)}var X;if(Na)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else Eo?nl(e,o)&&(ee="onCompositionEnd"):e==="keydown"&&o.keyCode===229&&(ee="onCompositionStart");ee&&(el&&o.locale!=="ko"&&(Eo||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Eo&&(X=Ys()):(Vt=M,wa="value"in Vt?Vt.value:Vt.textContent,Eo=!0)),K=ar(w,ee),0<K.length&&(ee=new Js(ee,e,null,o,M),P.push({event:ee,listeners:K}),X?ee.data=X:(X=rl(o),X!==null&&(ee.data=X)))),(X=Bd?Hd(e,o):Vd(e,o))&&(w=ar(w,"onBeforeInput"),0<w.length&&(M=new Js("onBeforeInput","beforeinput",null,o,M),P.push({event:M,listeners:w}),M.data=X))}jl(P,t)})}function xn(e,t,o){return{instance:e,listener:t,currentTarget:o}}function ar(e,t){for(var o=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Xo(e,o),i!=null&&n.unshift(xn(e,i,a)),i=Xo(e,t),i!=null&&n.push(xn(e,i,a))),e=e.return}return n}function zo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function El(e,t,o,n,a){for(var i=t._reactName,l=[];o!==null&&o!==n;){var p=o,m=p.alternate,w=p.stateNode;if(m!==null&&m===n)break;p.tag===5&&w!==null&&(p=w,a?(m=Xo(o,i),m!=null&&l.unshift(xn(o,m,p))):a||(m=Xo(o,i),m!=null&&l.push(xn(o,m,p)))),o=o.return}l.length!==0&&e.push({event:t,listeners:l})}var nf=/\r\n?/g,rf=/\u0000|\uFFFD/g;function Nl(e){return(typeof e=="string"?e:""+e).replace(nf,`
`).replace(rf,"")}function ir(e,t,o){if(t=Nl(t),Nl(e)!==t&&o)throw Error(s(425))}function sr(){}var Oa=null,Ia=null;function La(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ba=typeof setTimeout=="function"?setTimeout:void 0,af=typeof clearTimeout=="function"?clearTimeout:void 0,Fl=typeof Promise=="function"?Promise:void 0,sf=typeof queueMicrotask=="function"?queueMicrotask:typeof Fl<"u"?function(e){return Fl.resolve(null).then(e).catch(lf)}:Ba;function lf(e){setTimeout(function(){throw e})}function Ha(e,t){var o=t,n=0;do{var a=o.nextSibling;if(e.removeChild(o),a&&a.nodeType===8)if(o=a.data,o==="/$"){if(n===0){e.removeChild(a),sn(t);return}n--}else o!=="$"&&o!=="$?"&&o!=="$!"||n++;o=a}while(o);sn(t)}function Ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function zl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="$"||o==="$!"||o==="$?"){if(t===0)return e;t--}else o==="/$"&&t++}e=e.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),kt="__reactFiber$"+Mo,vn="__reactProps$"+Mo,Mt="__reactContainer$"+Mo,Va="__reactEvents$"+Mo,uf="__reactListeners$"+Mo,cf="__reactHandles$"+Mo;function so(e){var t=e[kt];if(t)return t;for(var o=e.parentNode;o;){if(t=o[Mt]||o[kt]){if(o=t.alternate,t.child!==null||o!==null&&o.child!==null)for(e=zl(e);e!==null;){if(o=e[kt])return o;e=zl(e)}return t}e=o,o=e.parentNode}return null}function yn(e){return e=e[kt]||e[Mt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ao(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function lr(e){return e[vn]||null}var $a=[],Po=-1;function Qt(e){return{current:e}}function Se(e){0>Po||(e.current=$a[Po],$a[Po]=null,Po--)}function ye(e,t){Po++,$a[Po]=e.current,e.current=t}var Wt={},He=Qt(Wt),Ke=Qt(!1),lo=Wt;function _o(e,t){var o=e.type.contextTypes;if(!o)return Wt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in o)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Xe(e){return e=e.childContextTypes,e!=null}function ur(){Se(Ke),Se(He)}function Ml(e,t,o){if(He.current!==Wt)throw Error(s(168));ye(He,t),ye(Ke,o)}function Al(e,t,o){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return o;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(s(108,ve(e)||"Unknown",a));return B({},o,n)}function cr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wt,lo=He.current,ye(He,e),ye(Ke,Ke.current),!0}function Pl(e,t,o){var n=e.stateNode;if(!n)throw Error(s(169));o?(e=Al(e,t,lo),n.__reactInternalMemoizedMergedChildContext=e,Se(Ke),Se(He),ye(He,e)):Se(Ke),ye(Ke,o)}var At=null,dr=!1,Ua=!1;function _l(e){At===null?At=[e]:At.push(e)}function df(e){dr=!0,_l(e)}function Gt(){if(!Ua&&At!==null){Ua=!0;var e=0,t=ge;try{var o=At;for(ge=1;e<o.length;e++){var n=o[e];do n=n(!0);while(n!==null)}At=null,dr=!1}catch(a){throw At!==null&&(At=At.slice(e+1)),Rs(pa,Gt),a}finally{ge=t,Ua=!1}}return null}var To=[],Ro=0,fr=null,pr=0,lt=[],ut=0,uo=null,Pt=1,_t="";function co(e,t){To[Ro++]=pr,To[Ro++]=fr,fr=e,pr=t}function Tl(e,t,o){lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,uo=e;var n=Pt;e=_t;var a=32-ht(n)-1;n&=~(1<<a),o+=1;var i=32-ht(t)+a;if(30<i){var l=a-a%5;i=(n&(1<<l)-1).toString(32),n>>=l,a-=l,Pt=1<<32-ht(t)+a|o<<a|n,_t=i+e}else Pt=1<<i|o<<a|n,_t=e}function Qa(e){e.return!==null&&(co(e,1),Tl(e,1,0))}function Wa(e){for(;e===fr;)fr=To[--Ro],To[Ro]=null,pr=To[--Ro],To[Ro]=null;for(;e===uo;)uo=lt[--ut],lt[ut]=null,_t=lt[--ut],lt[ut]=null,Pt=lt[--ut],lt[ut]=null}var rt=null,at=null,je=!1,xt=null;function Rl(e,t){var o=pt(5,null,null,0);o.elementType="DELETED",o.stateNode=t,o.return=e,t=e.deletions,t===null?(e.deletions=[o],e.flags|=16):t.push(o)}function ql(e,t){switch(e.tag){case 5:var o=e.type;return t=t.nodeType!==1||o.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,at=Ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(o=uo!==null?{id:Pt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:o,retryLane:1073741824},o=pt(18,null,null,0),o.stateNode=t,o.return=e,e.child=o,rt=e,at=null,!0):!1;default:return!1}}function Ga(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ya(e){if(je){var t=at;if(t){var o=t;if(!ql(e,t)){if(Ga(e))throw Error(s(418));t=Ut(o.nextSibling);var n=rt;t&&ql(e,t)?Rl(n,o):(e.flags=e.flags&-4097|2,je=!1,rt=e)}}else{if(Ga(e))throw Error(s(418));e.flags=e.flags&-4097|2,je=!1,rt=e}}}function Dl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function mr(e){if(e!==rt)return!1;if(!je)return Dl(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!La(e.type,e.memoizedProps)),t&&(t=at)){if(Ga(e))throw Ol(),Error(s(418));for(;t;)Rl(e,t),t=Ut(t.nextSibling)}if(Dl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="/$"){if(t===0){at=Ut(e.nextSibling);break e}t--}else o!=="$"&&o!=="$!"&&o!=="$?"||t++}e=e.nextSibling}at=null}}else at=rt?Ut(e.stateNode.nextSibling):null;return!0}function Ol(){for(var e=at;e;)e=Ut(e.nextSibling)}function qo(){at=rt=null,je=!1}function Ka(e){xt===null?xt=[e]:xt.push(e)}var ff=J.ReactCurrentBatchConfig;function bn(e,t,o){if(e=o.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(s(309));var n=o.stateNode}if(!n)throw Error(s(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var p=a.refs;l===null?delete p[i]:p[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!o._owner)throw Error(s(290,e))}return e}function hr(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Il(e){var t=e._init;return t(e._payload)}function Ll(e){function t(y,g){if(e){var b=y.deletions;b===null?(y.deletions=[g],y.flags|=16):b.push(g)}}function o(y,g){if(!e)return null;for(;g!==null;)t(y,g),g=g.sibling;return null}function n(y,g){for(y=new Map;g!==null;)g.key!==null?y.set(g.key,g):y.set(g.index,g),g=g.sibling;return y}function a(y,g){return y=oo(y,g),y.index=0,y.sibling=null,y}function i(y,g,b){return y.index=b,e?(b=y.alternate,b!==null?(b=b.index,b<g?(y.flags|=2,g):b):(y.flags|=2,g)):(y.flags|=1048576,g)}function l(y){return e&&y.alternate===null&&(y.flags|=2),y}function p(y,g,b,T){return g===null||g.tag!==6?(g=Bi(b,y.mode,T),g.return=y,g):(g=a(g,b),g.return=y,g)}function m(y,g,b,T){var U=b.type;return U===me?M(y,g,b.props.children,T,b.key):g!==null&&(g.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&Il(U)===g.type)?(T=a(g,b.props),T.ref=bn(y,g,b),T.return=y,T):(T=Ir(b.type,b.key,b.props,null,y.mode,T),T.ref=bn(y,g,b),T.return=y,T)}function w(y,g,b,T){return g===null||g.tag!==4||g.stateNode.containerInfo!==b.containerInfo||g.stateNode.implementation!==b.implementation?(g=Hi(b,y.mode,T),g.return=y,g):(g=a(g,b.children||[]),g.return=y,g)}function M(y,g,b,T,U){return g===null||g.tag!==7?(g=yo(b,y.mode,T,U),g.return=y,g):(g=a(g,b),g.return=y,g)}function P(y,g,b){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Bi(""+g,y.mode,b),g.return=y,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Y:return b=Ir(g.type,g.key,g.props,null,y.mode,b),b.ref=bn(y,null,g),b.return=y,b;case te:return g=Hi(g,y.mode,b),g.return=y,g;case Ye:var T=g._init;return P(y,T(g._payload),b)}if(Go(g)||Z(g))return g=yo(g,y.mode,b,null),g.return=y,g;hr(y,g)}return null}function F(y,g,b,T){var U=g!==null?g.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return U!==null?null:p(y,g,""+b,T);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Y:return b.key===U?m(y,g,b,T):null;case te:return b.key===U?w(y,g,b,T):null;case Ye:return U=b._init,F(y,g,U(b._payload),T)}if(Go(b)||Z(b))return U!==null?null:M(y,g,b,T,null);hr(y,b)}return null}function O(y,g,b,T,U){if(typeof T=="string"&&T!==""||typeof T=="number")return y=y.get(b)||null,p(g,y,""+T,U);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:return y=y.get(T.key===null?b:T.key)||null,m(g,y,T,U);case te:return y=y.get(T.key===null?b:T.key)||null,w(g,y,T,U);case Ye:var K=T._init;return O(y,g,b,K(T._payload),U)}if(Go(T)||Z(T))return y=y.get(b)||null,M(g,y,T,U,null);hr(g,T)}return null}function V(y,g,b,T){for(var U=null,K=null,X=g,ee=g=0,Ie=null;X!==null&&ee<b.length;ee++){X.index>ee?(Ie=X,X=null):Ie=X.sibling;var pe=F(y,X,b[ee],T);if(pe===null){X===null&&(X=Ie);break}e&&X&&pe.alternate===null&&t(y,X),g=i(pe,g,ee),K===null?U=pe:K.sibling=pe,K=pe,X=Ie}if(ee===b.length)return o(y,X),je&&co(y,ee),U;if(X===null){for(;ee<b.length;ee++)X=P(y,b[ee],T),X!==null&&(g=i(X,g,ee),K===null?U=X:K.sibling=X,K=X);return je&&co(y,ee),U}for(X=n(y,X);ee<b.length;ee++)Ie=O(X,y,ee,b[ee],T),Ie!==null&&(e&&Ie.alternate!==null&&X.delete(Ie.key===null?ee:Ie.key),g=i(Ie,g,ee),K===null?U=Ie:K.sibling=Ie,K=Ie);return e&&X.forEach(function(no){return t(y,no)}),je&&co(y,ee),U}function $(y,g,b,T){var U=Z(b);if(typeof U!="function")throw Error(s(150));if(b=U.call(b),b==null)throw Error(s(151));for(var K=U=null,X=g,ee=g=0,Ie=null,pe=b.next();X!==null&&!pe.done;ee++,pe=b.next()){X.index>ee?(Ie=X,X=null):Ie=X.sibling;var no=F(y,X,pe.value,T);if(no===null){X===null&&(X=Ie);break}e&&X&&no.alternate===null&&t(y,X),g=i(no,g,ee),K===null?U=no:K.sibling=no,K=no,X=Ie}if(pe.done)return o(y,X),je&&co(y,ee),U;if(X===null){for(;!pe.done;ee++,pe=b.next())pe=P(y,pe.value,T),pe!==null&&(g=i(pe,g,ee),K===null?U=pe:K.sibling=pe,K=pe);return je&&co(y,ee),U}for(X=n(y,X);!pe.done;ee++,pe=b.next())pe=O(X,y,ee,pe.value,T),pe!==null&&(e&&pe.alternate!==null&&X.delete(pe.key===null?ee:pe.key),g=i(pe,g,ee),K===null?U=pe:K.sibling=pe,K=pe);return e&&X.forEach(function(Uf){return t(y,Uf)}),je&&co(y,ee),U}function Ae(y,g,b,T){if(typeof b=="object"&&b!==null&&b.type===me&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Y:e:{for(var U=b.key,K=g;K!==null;){if(K.key===U){if(U=b.type,U===me){if(K.tag===7){o(y,K.sibling),g=a(K,b.props.children),g.return=y,y=g;break e}}else if(K.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&Il(U)===K.type){o(y,K.sibling),g=a(K,b.props),g.ref=bn(y,K,b),g.return=y,y=g;break e}o(y,K);break}else t(y,K);K=K.sibling}b.type===me?(g=yo(b.props.children,y.mode,T,b.key),g.return=y,y=g):(T=Ir(b.type,b.key,b.props,null,y.mode,T),T.ref=bn(y,g,b),T.return=y,y=T)}return l(y);case te:e:{for(K=b.key;g!==null;){if(g.key===K)if(g.tag===4&&g.stateNode.containerInfo===b.containerInfo&&g.stateNode.implementation===b.implementation){o(y,g.sibling),g=a(g,b.children||[]),g.return=y,y=g;break e}else{o(y,g);break}else t(y,g);g=g.sibling}g=Hi(b,y.mode,T),g.return=y,y=g}return l(y);case Ye:return K=b._init,Ae(y,g,K(b._payload),T)}if(Go(b))return V(y,g,b,T);if(Z(b))return $(y,g,b,T);hr(y,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,g!==null&&g.tag===6?(o(y,g.sibling),g=a(g,b),g.return=y,y=g):(o(y,g),g=Bi(b,y.mode,T),g.return=y,y=g),l(y)):o(y,g)}return Ae}var Do=Ll(!0),Bl=Ll(!1),gr=Qt(null),xr=null,Oo=null,Xa=null;function Ja(){Xa=Oo=xr=null}function Za(e){var t=gr.current;Se(gr),e._currentValue=t}function ei(e,t,o){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===o)break;e=e.return}}function Io(e,t){xr=e,Xa=Oo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Xa!==e)if(e={context:e,memoizedValue:t,next:null},Oo===null){if(xr===null)throw Error(s(308));Oo=e,xr.dependencies={lanes:0,firstContext:e}}else Oo=Oo.next=e;return t}var fo=null;function ti(e){fo===null?fo=[e]:fo.push(e)}function Hl(e,t,o,n){var a=t.interleaved;return a===null?(o.next=o,ti(t)):(o.next=a.next,a.next=o),t.interleaved=o,Tt(e,n)}function Tt(e,t){e.lanes|=t;var o=e.alternate;for(o!==null&&(o.lanes|=t),o=e,e=e.return;e!==null;)e.childLanes|=t,o=e.alternate,o!==null&&(o.childLanes|=t),o=e,e=e.return;return o.tag===3?o.stateNode:null}var Yt=!1;function oi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kt(e,t,o){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ce&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,Tt(e,o)}return a=n.interleaved,a===null?(t.next=t,ti(n)):(t.next=a.next,a.next=t),n.interleaved=t,Tt(e,o)}function vr(e,t,o){if(t=t.updateQueue,t!==null&&(t=t.shared,(o&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ga(e,o)}}function $l(e,t){var o=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,o===n)){var a=null,i=null;if(o=o.firstBaseUpdate,o!==null){do{var l={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};i===null?a=i=l:i=i.next=l,o=o.next}while(o!==null);i===null?a=i=t:i=i.next=t}else a=i=t;o={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=o;return}e=o.lastBaseUpdate,e===null?o.firstBaseUpdate=t:e.next=t,o.lastBaseUpdate=t}function yr(e,t,o,n){var a=e.updateQueue;Yt=!1;var i=a.firstBaseUpdate,l=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var m=p,w=m.next;m.next=null,l===null?i=w:l.next=w,l=m;var M=e.alternate;M!==null&&(M=M.updateQueue,p=M.lastBaseUpdate,p!==l&&(p===null?M.firstBaseUpdate=w:p.next=w,M.lastBaseUpdate=m))}if(i!==null){var P=a.baseState;l=0,M=w=m=null,p=i;do{var F=p.lane,O=p.eventTime;if((n&F)===F){M!==null&&(M=M.next={eventTime:O,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var V=e,$=p;switch(F=t,O=o,$.tag){case 1:if(V=$.payload,typeof V=="function"){P=V.call(O,P,F);break e}P=V;break e;case 3:V.flags=V.flags&-65537|128;case 0:if(V=$.payload,F=typeof V=="function"?V.call(O,P,F):V,F==null)break e;P=B({},P,F);break e;case 2:Yt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,F=a.effects,F===null?a.effects=[p]:F.push(p))}else O={eventTime:O,lane:F,tag:p.tag,payload:p.payload,callback:p.callback,next:null},M===null?(w=M=O,m=P):M=M.next=O,l|=F;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;F=p,p=F.next,F.next=null,a.lastBaseUpdate=F,a.shared.pending=null}}while(!0);if(M===null&&(m=P),a.baseState=m,a.firstBaseUpdate=w,a.lastBaseUpdate=M,t=a.shared.interleaved,t!==null){a=t;do l|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);ho|=l,e.lanes=l,e.memoizedState=P}}function Ul(e,t,o){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=o,typeof a!="function")throw Error(s(191,a));a.call(n)}}}var wn={},jt=Qt(wn),Sn=Qt(wn),kn=Qt(wn);function po(e){if(e===wn)throw Error(s(174));return e}function ni(e,t){switch(ye(kn,t),ye(Sn,e),ye(jt,wn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ra(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ra(t,e)}Se(jt),ye(jt,t)}function Lo(){Se(jt),Se(Sn),Se(kn)}function Ql(e){po(kn.current);var t=po(jt.current),o=ra(t,e.type);t!==o&&(ye(Sn,e),ye(jt,o))}function ri(e){Sn.current===e&&(Se(jt),Se(Sn))}var Ce=Qt(0);function br(e){for(var t=e;t!==null;){if(t.tag===13){var o=t.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ai=[];function ii(){for(var e=0;e<ai.length;e++)ai[e]._workInProgressVersionPrimary=null;ai.length=0}var wr=J.ReactCurrentDispatcher,si=J.ReactCurrentBatchConfig,mo=0,Ee=null,Te=null,De=null,Sr=!1,jn=!1,Cn=0,pf=0;function Ve(){throw Error(s(321))}function li(e,t){if(t===null)return!1;for(var o=0;o<t.length&&o<e.length;o++)if(!gt(e[o],t[o]))return!1;return!0}function ui(e,t,o,n,a,i){if(mo=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,wr.current=e===null||e.memoizedState===null?xf:vf,e=o(n,a),jn){i=0;do{if(jn=!1,Cn=0,25<=i)throw Error(s(301));i+=1,De=Te=null,t.updateQueue=null,wr.current=yf,e=o(n,a)}while(jn)}if(wr.current=Cr,t=Te!==null&&Te.next!==null,mo=0,De=Te=Ee=null,Sr=!1,t)throw Error(s(300));return e}function ci(){var e=Cn!==0;return Cn=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?Ee.memoizedState=De=e:De=De.next=e,De}function dt(){if(Te===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=De===null?Ee.memoizedState:De.next;if(t!==null)De=t,Te=e;else{if(e===null)throw Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},De===null?Ee.memoizedState=De=e:De=De.next=e}return De}function En(e,t){return typeof t=="function"?t(e):t}function di(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=Te,a=n.baseQueue,i=o.pending;if(i!==null){if(a!==null){var l=a.next;a.next=i.next,i.next=l}n.baseQueue=a=i,o.pending=null}if(a!==null){i=a.next,n=n.baseState;var p=l=null,m=null,w=i;do{var M=w.lane;if((mo&M)===M)m!==null&&(m=m.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),n=w.hasEagerState?w.eagerState:e(n,w.action);else{var P={lane:M,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};m===null?(p=m=P,l=n):m=m.next=P,Ee.lanes|=M,ho|=M}w=w.next}while(w!==null&&w!==i);m===null?l=n:m.next=p,gt(n,t.memoizedState)||(Je=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=m,o.lastRenderedState=n}if(e=o.interleaved,e!==null){a=e;do i=a.lane,Ee.lanes|=i,ho|=i,a=a.next;while(a!==e)}else a===null&&(o.lanes=0);return[t.memoizedState,o.dispatch]}function fi(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=o.dispatch,a=o.pending,i=t.memoizedState;if(a!==null){o.pending=null;var l=a=a.next;do i=e(i,l.action),l=l.next;while(l!==a);gt(i,t.memoizedState)||(Je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),o.lastRenderedState=i}return[i,n]}function Wl(){}function Gl(e,t){var o=Ee,n=dt(),a=t(),i=!gt(n.memoizedState,a);if(i&&(n.memoizedState=a,Je=!0),n=n.queue,pi(Xl.bind(null,o,n,e),[e]),n.getSnapshot!==t||i||De!==null&&De.memoizedState.tag&1){if(o.flags|=2048,Nn(9,Kl.bind(null,o,n,a,t),void 0,null),Oe===null)throw Error(s(349));(mo&30)!==0||Yl(o,t,a)}return a}function Yl(e,t,o){e.flags|=16384,e={getSnapshot:t,value:o},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(o=t.stores,o===null?t.stores=[e]:o.push(e))}function Kl(e,t,o,n){t.value=o,t.getSnapshot=n,Jl(t)&&Zl(e)}function Xl(e,t,o){return o(function(){Jl(t)&&Zl(e)})}function Jl(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!gt(e,o)}catch{return!0}}function Zl(e){var t=Tt(e,1);t!==null&&wt(t,e,1,-1)}function eu(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:e},t.queue=e,e=e.dispatch=gf.bind(null,Ee,e),[t.memoizedState,e]}function Nn(e,t,o,n){return e={tag:e,create:t,destroy:o,deps:n,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(o=t.lastEffect,o===null?t.lastEffect=e.next=e:(n=o.next,o.next=e,e.next=n,t.lastEffect=e)),e}function tu(){return dt().memoizedState}function kr(e,t,o,n){var a=Ct();Ee.flags|=e,a.memoizedState=Nn(1|t,o,void 0,n===void 0?null:n)}function jr(e,t,o,n){var a=dt();n=n===void 0?null:n;var i=void 0;if(Te!==null){var l=Te.memoizedState;if(i=l.destroy,n!==null&&li(n,l.deps)){a.memoizedState=Nn(t,o,i,n);return}}Ee.flags|=e,a.memoizedState=Nn(1|t,o,i,n)}function ou(e,t){return kr(8390656,8,e,t)}function pi(e,t){return jr(2048,8,e,t)}function nu(e,t){return jr(4,2,e,t)}function ru(e,t){return jr(4,4,e,t)}function au(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function iu(e,t,o){return o=o!=null?o.concat([e]):null,jr(4,4,au.bind(null,t,e),o)}function mi(){}function su(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&li(t,n[1])?n[0]:(o.memoizedState=[e,t],e)}function lu(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&li(t,n[1])?n[0]:(e=e(),o.memoizedState=[e,t],e)}function uu(e,t,o){return(mo&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=o):(gt(o,t)||(o=Is(),Ee.lanes|=o,ho|=o,e.baseState=!0),t)}function mf(e,t){var o=ge;ge=o!==0&&4>o?o:4,e(!0);var n=si.transition;si.transition={};try{e(!1),t()}finally{ge=o,si.transition=n}}function cu(){return dt().memoizedState}function hf(e,t,o){var n=eo(e);if(o={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null},du(e))fu(t,o);else if(o=Hl(e,t,o,n),o!==null){var a=Ge();wt(o,e,n,a),pu(o,t,n)}}function gf(e,t,o){var n=eo(e),a={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null};if(du(e))fu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,p=i(l,o);if(a.hasEagerState=!0,a.eagerState=p,gt(p,l)){var m=t.interleaved;m===null?(a.next=a,ti(t)):(a.next=m.next,m.next=a),t.interleaved=a;return}}catch{}finally{}o=Hl(e,t,a,n),o!==null&&(a=Ge(),wt(o,e,n,a),pu(o,t,n))}}function du(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function fu(e,t){jn=Sr=!0;var o=e.pending;o===null?t.next=t:(t.next=o.next,o.next=t),e.pending=t}function pu(e,t,o){if((o&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ga(e,o)}}var Cr={readContext:ct,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},xf={readContext:ct,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:ou,useImperativeHandle:function(e,t,o){return o=o!=null?o.concat([e]):null,kr(4194308,4,au.bind(null,t,e),o)},useLayoutEffect:function(e,t){return kr(4194308,4,e,t)},useInsertionEffect:function(e,t){return kr(4,2,e,t)},useMemo:function(e,t){var o=Ct();return t=t===void 0?null:t,e=e(),o.memoizedState=[e,t],e},useReducer:function(e,t,o){var n=Ct();return t=o!==void 0?o(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=hf.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:eu,useDebugValue:mi,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=eu(!1),t=e[0];return e=mf.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,o){var n=Ee,a=Ct();if(je){if(o===void 0)throw Error(s(407));o=o()}else{if(o=t(),Oe===null)throw Error(s(349));(mo&30)!==0||Yl(n,t,o)}a.memoizedState=o;var i={value:o,getSnapshot:t};return a.queue=i,ou(Xl.bind(null,n,i,e),[e]),n.flags|=2048,Nn(9,Kl.bind(null,n,i,o,t),void 0,null),o},useId:function(){var e=Ct(),t=Oe.identifierPrefix;if(je){var o=_t,n=Pt;o=(n&~(1<<32-ht(n)-1)).toString(32)+o,t=":"+t+"R"+o,o=Cn++,0<o&&(t+="H"+o.toString(32)),t+=":"}else o=pf++,t=":"+t+"r"+o.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},vf={readContext:ct,useCallback:su,useContext:ct,useEffect:pi,useImperativeHandle:iu,useInsertionEffect:nu,useLayoutEffect:ru,useMemo:lu,useReducer:di,useRef:tu,useState:function(){return di(En)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return uu(t,Te.memoizedState,e)},useTransition:function(){var e=di(En)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Wl,useSyncExternalStore:Gl,useId:cu,unstable_isNewReconciler:!1},yf={readContext:ct,useCallback:su,useContext:ct,useEffect:pi,useImperativeHandle:iu,useInsertionEffect:nu,useLayoutEffect:ru,useMemo:lu,useReducer:fi,useRef:tu,useState:function(){return fi(En)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return Te===null?t.memoizedState=e:uu(t,Te.memoizedState,e)},useTransition:function(){var e=fi(En)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Wl,useSyncExternalStore:Gl,useId:cu,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=B({},t),e=e.defaultProps;for(var o in e)t[o]===void 0&&(t[o]=e[o]);return t}return t}function hi(e,t,o,n){t=e.memoizedState,o=o(n,t),o=o==null?t:B({},t,o),e.memoizedState=o,e.lanes===0&&(e.updateQueue.baseState=o)}var Er={isMounted:function(e){return(e=e._reactInternals)?io(e)===e:!1},enqueueSetState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=Rt(n,a);i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(wt(t,e,a,n),vr(t,e,a))},enqueueReplaceState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=Rt(n,a);i.tag=1,i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(wt(t,e,a,n),vr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var o=Ge(),n=eo(e),a=Rt(o,n);a.tag=2,t!=null&&(a.callback=t),t=Kt(e,a,n),t!==null&&(wt(t,e,n,o),vr(t,e,n))}};function mu(e,t,o,n,a,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,l):t.prototype&&t.prototype.isPureReactComponent?!pn(o,n)||!pn(a,i):!0}function hu(e,t,o){var n=!1,a=Wt,i=t.contextType;return typeof i=="object"&&i!==null?i=ct(i):(a=Xe(t)?lo:He.current,n=t.contextTypes,i=(n=n!=null)?_o(e,a):Wt),t=new t(o,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Er,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function gu(e,t,o,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(o,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(o,n),t.state!==e&&Er.enqueueReplaceState(t,t.state,null)}function gi(e,t,o,n){var a=e.stateNode;a.props=o,a.state=e.memoizedState,a.refs={},oi(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=ct(i):(i=Xe(t)?lo:He.current,a.context=_o(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(hi(e,t,i,o),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Er.enqueueReplaceState(a,a.state,null),yr(e,o,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Bo(e,t){try{var o="",n=t;do o+=de(n),n=n.return;while(n);var a=o}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function xi(e,t,o){return{value:e,source:null,stack:o??null,digest:t??null}}function vi(e,t){try{console.error(t.value)}catch(o){setTimeout(function(){throw o})}}var bf=typeof WeakMap=="function"?WeakMap:Map;function xu(e,t,o){o=Rt(-1,o),o.tag=3,o.payload={element:null};var n=t.value;return o.callback=function(){_r||(_r=!0,_i=n),vi(e,t)},o}function vu(e,t,o){o=Rt(-1,o),o.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;o.payload=function(){return n(a)},o.callback=function(){vi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(o.callback=function(){vi(e,t),typeof n!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),o}function yu(e,t,o){var n=e.pingCache;if(n===null){n=e.pingCache=new bf;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(o)||(a.add(o),e=Tf.bind(null,e,t,o),t.then(e,e))}function bu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function wu(e,t,o,n,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(t=Rt(-1,1),t.tag=2,Kt(o,t,1))),o.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var wf=J.ReactCurrentOwner,Je=!1;function We(e,t,o,n){t.child=e===null?Bl(t,null,o,n):Do(t,e.child,o,n)}function Su(e,t,o,n,a){o=o.render;var i=t.ref;return Io(t,a),n=ui(e,t,o,n,i,a),o=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qt(e,t,a)):(je&&o&&Qa(t),t.flags|=1,We(e,t,n,a),t.child)}function ku(e,t,o,n,a){if(e===null){var i=o.type;return typeof i=="function"&&!Li(i)&&i.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(t.tag=15,t.type=i,ju(e,t,i,n,a)):(e=Ir(o.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&a)===0){var l=i.memoizedProps;if(o=o.compare,o=o!==null?o:pn,o(l,n)&&e.ref===t.ref)return qt(e,t,a)}return t.flags|=1,e=oo(i,n),e.ref=t.ref,e.return=t,t.child=e}function ju(e,t,o,n,a){if(e!==null){var i=e.memoizedProps;if(pn(i,n)&&e.ref===t.ref)if(Je=!1,t.pendingProps=n=i,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,qt(e,t,a)}return yi(e,t,o,n,a)}function Cu(e,t,o){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ye(Vo,it),it|=o;else{if((o&1073741824)===0)return e=i!==null?i.baseLanes|o:o,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ye(Vo,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:o,ye(Vo,it),it|=n}else i!==null?(n=i.baseLanes|o,t.memoizedState=null):n=o,ye(Vo,it),it|=n;return We(e,t,a,o),t.child}function Eu(e,t){var o=t.ref;(e===null&&o!==null||e!==null&&e.ref!==o)&&(t.flags|=512,t.flags|=2097152)}function yi(e,t,o,n,a){var i=Xe(o)?lo:He.current;return i=_o(t,i),Io(t,a),o=ui(e,t,o,n,i,a),n=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qt(e,t,a)):(je&&n&&Qa(t),t.flags|=1,We(e,t,o,a),t.child)}function Nu(e,t,o,n,a){if(Xe(o)){var i=!0;cr(t)}else i=!1;if(Io(t,a),t.stateNode===null)Fr(e,t),hu(t,o,n),gi(t,o,n,a),n=!0;else if(e===null){var l=t.stateNode,p=t.memoizedProps;l.props=p;var m=l.context,w=o.contextType;typeof w=="object"&&w!==null?w=ct(w):(w=Xe(o)?lo:He.current,w=_o(t,w));var M=o.getDerivedStateFromProps,P=typeof M=="function"||typeof l.getSnapshotBeforeUpdate=="function";P||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==n||m!==w)&&gu(t,l,n,w),Yt=!1;var F=t.memoizedState;l.state=F,yr(t,n,l,a),m=t.memoizedState,p!==n||F!==m||Ke.current||Yt?(typeof M=="function"&&(hi(t,o,M,n),m=t.memoizedState),(p=Yt||mu(t,o,p,n,F,m,w))?(P||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=m),l.props=n,l.state=m,l.context=w,n=p):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Vl(e,t),p=t.memoizedProps,w=t.type===t.elementType?p:vt(t.type,p),l.props=w,P=t.pendingProps,F=l.context,m=o.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Xe(o)?lo:He.current,m=_o(t,m));var O=o.getDerivedStateFromProps;(M=typeof O=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==P||F!==m)&&gu(t,l,n,m),Yt=!1,F=t.memoizedState,l.state=F,yr(t,n,l,a);var V=t.memoizedState;p!==P||F!==V||Ke.current||Yt?(typeof O=="function"&&(hi(t,o,O,n),V=t.memoizedState),(w=Yt||mu(t,o,w,n,F,V,m)||!1)?(M||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,V,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,V,m)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=V),l.props=n,l.state=V,l.context=m,n=w):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),n=!1)}return bi(e,t,o,n,i,a)}function bi(e,t,o,n,a,i){Eu(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return a&&Pl(t,o,!1),qt(e,t,i);n=t.stateNode,wf.current=t;var p=l&&typeof o.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=Do(t,e.child,null,i),t.child=Do(t,null,p,i)):We(e,t,p,i),t.memoizedState=n.state,a&&Pl(t,o,!0),t.child}function Fu(e){var t=e.stateNode;t.pendingContext?Ml(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ml(e,t.context,!1),ni(e,t.containerInfo)}function zu(e,t,o,n,a){return qo(),Ka(a),t.flags|=256,We(e,t,o,n),t.child}var wi={dehydrated:null,treeContext:null,retryLane:0};function Si(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mu(e,t,o){var n=t.pendingProps,a=Ce.current,i=!1,l=(t.flags&128)!==0,p;if((p=l)||(p=e!==null&&e.memoizedState===null?!1:(a&2)!==0),p?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),ye(Ce,a&1),e===null)return Ya(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=n.children,e=n.fallback,i?(n=t.mode,i=t.child,l={mode:"hidden",children:l},(n&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Lr(l,n,0,null),e=yo(e,n,o,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Si(o),t.memoizedState=wi,e):ki(t,l));if(a=e.memoizedState,a!==null&&(p=a.dehydrated,p!==null))return Sf(e,t,l,n,p,a,o);if(i){i=n.fallback,l=t.mode,a=e.child,p=a.sibling;var m={mode:"hidden",children:n.children};return(l&1)===0&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=m,t.deletions=null):(n=oo(a,m),n.subtreeFlags=a.subtreeFlags&14680064),p!==null?i=oo(p,i):(i=yo(i,l,o,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,l=e.child.memoizedState,l=l===null?Si(o):{baseLanes:l.baseLanes|o,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~o,t.memoizedState=wi,n}return i=e.child,e=i.sibling,n=oo(i,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=o),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n}function ki(e,t){return t=Lr({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Nr(e,t,o,n){return n!==null&&Ka(n),Do(t,e.child,null,o),e=ki(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sf(e,t,o,n,a,i,l){if(o)return t.flags&256?(t.flags&=-257,n=xi(Error(s(422))),Nr(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=Lr({mode:"visible",children:n.children},a,0,null),i=yo(i,a,l,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,(t.mode&1)!==0&&Do(t,e.child,null,l),t.child.memoizedState=Si(l),t.memoizedState=wi,i);if((t.mode&1)===0)return Nr(e,t,l,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var p=n.dgst;return n=p,i=Error(s(419)),n=xi(i,n,void 0),Nr(e,t,l,n)}if(p=(l&e.childLanes)!==0,Je||p){if(n=Oe,n!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(n.suspendedLanes|l))!==0?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Tt(e,a),wt(n,e,a,-1))}return Ii(),n=xi(Error(s(421))),Nr(e,t,l,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Rf.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,at=Ut(a.nextSibling),rt=t,je=!0,xt=null,e!==null&&(lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,Pt=e.id,_t=e.overflow,uo=t),t=ki(t,n.children),t.flags|=4096,t)}function Au(e,t,o){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ei(e.return,t,o)}function ji(e,t,o,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:o,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=o,i.tailMode=a)}function Pu(e,t,o){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(We(e,t,n.children,o),n=Ce.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Au(e,o,t);else if(e.tag===19)Au(e,o,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(ye(Ce,n),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(o=t.child,a=null;o!==null;)e=o.alternate,e!==null&&br(e)===null&&(a=o),o=o.sibling;o=a,o===null?(a=t.child,t.child=null):(a=o.sibling,o.sibling=null),ji(t,!1,a,o,i);break;case"backwards":for(o=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&br(e)===null){t.child=a;break}e=a.sibling,a.sibling=o,o=a,a=e}ji(t,!0,o,null,i);break;case"together":ji(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Fr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qt(e,t,o){if(e!==null&&(t.dependencies=e.dependencies),ho|=t.lanes,(o&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,o=oo(e,e.pendingProps),t.child=o,o.return=t;e.sibling!==null;)e=e.sibling,o=o.sibling=oo(e,e.pendingProps),o.return=t;o.sibling=null}return t.child}function kf(e,t,o){switch(t.tag){case 3:Fu(t),qo();break;case 5:Ql(t);break;case 1:Xe(t.type)&&cr(t);break;case 4:ni(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;ye(gr,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(ye(Ce,Ce.current&1),t.flags|=128,null):(o&t.child.childLanes)!==0?Mu(e,t,o):(ye(Ce,Ce.current&1),e=qt(e,t,o),e!==null?e.sibling:null);ye(Ce,Ce.current&1);break;case 19:if(n=(o&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Pu(e,t,o);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ye(Ce,Ce.current),n)break;return null;case 22:case 23:return t.lanes=0,Cu(e,t,o)}return qt(e,t,o)}var _u,Ci,Tu,Ru;_u=function(e,t){for(var o=t.child;o!==null;){if(o.tag===5||o.tag===6)e.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ci=function(){},Tu=function(e,t,o,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,po(jt.current);var i=null;switch(o){case"input":a=ea(e,a),n=ea(e,n),i=[];break;case"select":a=B({},a,{value:void 0}),n=B({},n,{value:void 0}),i=[];break;case"textarea":a=na(e,a),n=na(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=sr)}aa(o,n);var l;o=null;for(w in a)if(!n.hasOwnProperty(w)&&a.hasOwnProperty(w)&&a[w]!=null)if(w==="style"){var p=a[w];for(l in p)p.hasOwnProperty(l)&&(o||(o={}),o[l]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(d.hasOwnProperty(w)?i||(i=[]):(i=i||[]).push(w,null));for(w in n){var m=n[w];if(p=a!=null?a[w]:void 0,n.hasOwnProperty(w)&&m!==p&&(m!=null||p!=null))if(w==="style")if(p){for(l in p)!p.hasOwnProperty(l)||m&&m.hasOwnProperty(l)||(o||(o={}),o[l]="");for(l in m)m.hasOwnProperty(l)&&p[l]!==m[l]&&(o||(o={}),o[l]=m[l])}else o||(i||(i=[]),i.push(w,o)),o=m;else w==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,p=p?p.__html:void 0,m!=null&&p!==m&&(i=i||[]).push(w,m)):w==="children"?typeof m!="string"&&typeof m!="number"||(i=i||[]).push(w,""+m):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(d.hasOwnProperty(w)?(m!=null&&w==="onScroll"&&we("scroll",e),i||p===m||(i=[])):(i=i||[]).push(w,m))}o&&(i=i||[]).push("style",o);var w=i;(t.updateQueue=w)&&(t.flags|=4)}},Ru=function(e,t,o,n){o!==n&&(t.flags|=4)};function Fn(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var o=null;t!==null;)t.alternate!==null&&(o=t),t=t.sibling;o===null?e.tail=null:o.sibling=null;break;case"collapsed":o=e.tail;for(var n=null;o!==null;)o.alternate!==null&&(n=o),o=o.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,o=0,n=0;if(t)for(var a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=o,t}function jf(e,t,o){var n=t.pendingProps;switch(Wa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return Xe(t.type)&&ur(),$e(t),null;case 3:return n=t.stateNode,Lo(),Se(Ke),Se(He),ii(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(mr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(qi(xt),xt=null))),Ci(e,t),$e(t),null;case 5:ri(t);var a=po(kn.current);if(o=t.type,e!==null&&t.stateNode!=null)Tu(e,t,o,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(s(166));return $e(t),null}if(e=po(jt.current),mr(t)){n=t.stateNode,o=t.type;var i=t.memoizedProps;switch(n[kt]=t,n[vn]=i,e=(t.mode&1)!==0,o){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(a=0;a<hn.length;a++)we(hn[a],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":hs(n,i),we("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},we("invalid",n);break;case"textarea":vs(n,i),we("invalid",n)}aa(o,i),a=null;for(var l in i)if(i.hasOwnProperty(l)){var p=i[l];l==="children"?typeof p=="string"?n.textContent!==p&&(i.suppressHydrationWarning!==!0&&ir(n.textContent,p,e),a=["children",p]):typeof p=="number"&&n.textContent!==""+p&&(i.suppressHydrationWarning!==!0&&ir(n.textContent,p,e),a=["children",""+p]):d.hasOwnProperty(l)&&p!=null&&l==="onScroll"&&we("scroll",n)}switch(o){case"input":Dn(n),xs(n,i,!0);break;case"textarea":Dn(n),bs(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=sr)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ws(o)),e==="http://www.w3.org/1999/xhtml"?o==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(o,{is:n.is}):(e=l.createElement(o),o==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,o),e[kt]=t,e[vn]=n,_u(e,t,!1,!1),t.stateNode=e;e:{switch(l=ia(o,n),o){case"dialog":we("cancel",e),we("close",e),a=n;break;case"iframe":case"object":case"embed":we("load",e),a=n;break;case"video":case"audio":for(a=0;a<hn.length;a++)we(hn[a],e);a=n;break;case"source":we("error",e),a=n;break;case"img":case"image":case"link":we("error",e),we("load",e),a=n;break;case"details":we("toggle",e),a=n;break;case"input":hs(e,n),a=ea(e,n),we("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=B({},n,{value:void 0}),we("invalid",e);break;case"textarea":vs(e,n),a=na(e,n),we("invalid",e);break;default:a=n}aa(o,a),p=a;for(i in p)if(p.hasOwnProperty(i)){var m=p[i];i==="style"?js(e,m):i==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&Ss(e,m)):i==="children"?typeof m=="string"?(o!=="textarea"||m!=="")&&Yo(e,m):typeof m=="number"&&Yo(e,""+m):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?m!=null&&i==="onScroll"&&we("scroll",e):m!=null&&G(e,i,m,l))}switch(o){case"input":Dn(e),xs(e,n,!1);break;case"textarea":Dn(e),bs(e);break;case"option":n.value!=null&&e.setAttribute("value",""+he(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?wo(e,!!n.multiple,i,!1):n.defaultValue!=null&&wo(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=sr)}switch(o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)Ru(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(o=po(kn.current),po(jt.current),mr(t)){if(n=t.stateNode,o=t.memoizedProps,n[kt]=t,(i=n.nodeValue!==o)&&(e=rt,e!==null))switch(e.tag){case 3:ir(n.nodeValue,o,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ir(n.nodeValue,o,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(o.nodeType===9?o:o.ownerDocument).createTextNode(n),n[kt]=t,t.stateNode=n}return $e(t),null;case 13:if(Se(Ce),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ol(),qo(),t.flags|=98560,i=!1;else if(i=mr(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[kt]=t}else qo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else xt!==null&&(qi(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=o,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?Re===0&&(Re=3):Ii())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return Lo(),Ci(e,t),e===null&&gn(t.stateNode.containerInfo),$e(t),null;case 10:return Za(t.type._context),$e(t),null;case 17:return Xe(t.type)&&ur(),$e(t),null;case 19:if(Se(Ce),i=t.memoizedState,i===null)return $e(t),null;if(n=(t.flags&128)!==0,l=i.rendering,l===null)if(n)Fn(i,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=br(e),l!==null){for(t.flags|=128,Fn(i,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=o,o=t.child;o!==null;)i=o,e=n,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),o=o.sibling;return ye(Ce,Ce.current&1|2),t.child}e=e.sibling}i.tail!==null&&Me()>$o&&(t.flags|=128,n=!0,Fn(i,!1),t.lanes=4194304)}else{if(!n)if(e=br(l),e!==null){if(t.flags|=128,n=!0,o=e.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),Fn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!je)return $e(t),null}else 2*Me()-i.renderingStartTime>$o&&o!==1073741824&&(t.flags|=128,n=!0,Fn(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(o=i.last,o!==null?o.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Me(),t.sibling=null,o=Ce.current,ye(Ce,n?o&1|2:o&1),t):($e(t),null);case 22:case 23:return Oi(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(it&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Cf(e,t){switch(Wa(t),t.tag){case 1:return Xe(t.type)&&ur(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Lo(),Se(Ke),Se(He),ii(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ri(t),null;case 13:if(Se(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));qo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(Ce),null;case 4:return Lo(),null;case 10:return Za(t.type._context),null;case 22:case 23:return Oi(),null;case 24:return null;default:return null}}var zr=!1,Ue=!1,Ef=typeof WeakSet=="function"?WeakSet:Set,L=null;function Ho(e,t){var o=e.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(n){Fe(e,t,n)}else o.current=null}function Ei(e,t,o){try{o()}catch(n){Fe(e,t,n)}}var qu=!1;function Nf(e,t){if(Oa=Yn,e=ml(),Ma(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var l=0,p=-1,m=-1,w=0,M=0,P=e,F=null;t:for(;;){for(var O;P!==o||a!==0&&P.nodeType!==3||(p=l+a),P!==i||n!==0&&P.nodeType!==3||(m=l+n),P.nodeType===3&&(l+=P.nodeValue.length),(O=P.firstChild)!==null;)F=P,P=O;for(;;){if(P===e)break t;if(F===o&&++w===a&&(p=l),F===i&&++M===n&&(m=l),(O=P.nextSibling)!==null)break;P=F,F=P.parentNode}P=O}o=p===-1||m===-1?null:{start:p,end:m}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ia={focusedElem:e,selectionRange:o},Yn=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var V=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(V!==null){var $=V.memoizedProps,Ae=V.memoizedState,y=t.stateNode,g=y.getSnapshotBeforeUpdate(t.elementType===t.type?$:vt(t.type,$),Ae);y.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var b=t.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(T){Fe(t,t.return,T)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return V=qu,qu=!1,V}function zn(e,t,o){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ei(t,o,i)}a=a.next}while(a!==n)}}function Mr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var o=t=t.next;do{if((o.tag&e)===e){var n=o.create;o.destroy=n()}o=o.next}while(o!==t)}}function Ni(e){var t=e.ref;if(t!==null){var o=e.stateNode;switch(e.tag){case 5:e=o;break;default:e=o}typeof t=="function"?t(e):t.current=e}}function Du(e){var t=e.alternate;t!==null&&(e.alternate=null,Du(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[vn],delete t[Va],delete t[uf],delete t[cf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ou(e){return e.tag===5||e.tag===3||e.tag===4}function Iu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ou(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fi(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.nodeType===8?o.parentNode.insertBefore(e,t):o.insertBefore(e,t):(o.nodeType===8?(t=o.parentNode,t.insertBefore(e,o)):(t=o,t.appendChild(e)),o=o._reactRootContainer,o!=null||t.onclick!==null||(t.onclick=sr));else if(n!==4&&(e=e.child,e!==null))for(Fi(e,t,o),e=e.sibling;e!==null;)Fi(e,t,o),e=e.sibling}function zi(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.insertBefore(e,t):o.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(zi(e,t,o),e=e.sibling;e!==null;)zi(e,t,o),e=e.sibling}var Le=null,yt=!1;function Xt(e,t,o){for(o=o.child;o!==null;)Lu(e,t,o),o=o.sibling}function Lu(e,t,o){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Vn,o)}catch{}switch(o.tag){case 5:Ue||Ho(o,t);case 6:var n=Le,a=yt;Le=null,Xt(e,t,o),Le=n,yt=a,Le!==null&&(yt?(e=Le,o=o.stateNode,e.nodeType===8?e.parentNode.removeChild(o):e.removeChild(o)):Le.removeChild(o.stateNode));break;case 18:Le!==null&&(yt?(e=Le,o=o.stateNode,e.nodeType===8?Ha(e.parentNode,o):e.nodeType===1&&Ha(e,o),sn(e)):Ha(Le,o.stateNode));break;case 4:n=Le,a=yt,Le=o.stateNode.containerInfo,yt=!0,Xt(e,t,o),Le=n,yt=a;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=o.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Ei(o,t,l),a=a.next}while(a!==n)}Xt(e,t,o);break;case 1:if(!Ue&&(Ho(o,t),n=o.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=o.memoizedProps,n.state=o.memoizedState,n.componentWillUnmount()}catch(p){Fe(o,t,p)}Xt(e,t,o);break;case 21:Xt(e,t,o);break;case 22:o.mode&1?(Ue=(n=Ue)||o.memoizedState!==null,Xt(e,t,o),Ue=n):Xt(e,t,o);break;default:Xt(e,t,o)}}function Bu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var o=e.stateNode;o===null&&(o=e.stateNode=new Ef),t.forEach(function(n){var a=qf.bind(null,e,n);o.has(n)||(o.add(n),n.then(a,a))})}}function bt(e,t){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var a=o[n];try{var i=e,l=t,p=l;e:for(;p!==null;){switch(p.tag){case 5:Le=p.stateNode,yt=!1;break e;case 3:Le=p.stateNode.containerInfo,yt=!0;break e;case 4:Le=p.stateNode.containerInfo,yt=!0;break e}p=p.return}if(Le===null)throw Error(s(160));Lu(i,l,a),Le=null,yt=!1;var m=a.alternate;m!==null&&(m.return=null),a.return=null}catch(w){Fe(a,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Hu(t,e),t=t.sibling}function Hu(e,t){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(bt(t,e),Et(e),n&4){try{zn(3,e,e.return),Mr(3,e)}catch($){Fe(e,e.return,$)}try{zn(5,e,e.return)}catch($){Fe(e,e.return,$)}}break;case 1:bt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return);break;case 5:if(bt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return),e.flags&32){var a=e.stateNode;try{Yo(a,"")}catch($){Fe(e,e.return,$)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,l=o!==null?o.memoizedProps:i,p=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{p==="input"&&i.type==="radio"&&i.name!=null&&gs(a,i),ia(p,l);var w=ia(p,i);for(l=0;l<m.length;l+=2){var M=m[l],P=m[l+1];M==="style"?js(a,P):M==="dangerouslySetInnerHTML"?Ss(a,P):M==="children"?Yo(a,P):G(a,M,P,w)}switch(p){case"input":ta(a,i);break;case"textarea":ys(a,i);break;case"select":var F=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var O=i.value;O!=null?wo(a,!!i.multiple,O,!1):F!==!!i.multiple&&(i.defaultValue!=null?wo(a,!!i.multiple,i.defaultValue,!0):wo(a,!!i.multiple,i.multiple?[]:"",!1))}a[vn]=i}catch($){Fe(e,e.return,$)}}break;case 6:if(bt(t,e),Et(e),n&4){if(e.stateNode===null)throw Error(s(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch($){Fe(e,e.return,$)}}break;case 3:if(bt(t,e),Et(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{sn(t.containerInfo)}catch($){Fe(e,e.return,$)}break;case 4:bt(t,e),Et(e);break;case 13:bt(t,e),Et(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Pi=Me())),n&4&&Bu(e);break;case 22:if(M=o!==null&&o.memoizedState!==null,e.mode&1?(Ue=(w=Ue)||M,bt(t,e),Ue=w):bt(t,e),Et(e),n&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!M&&(e.mode&1)!==0)for(L=e,M=e.child;M!==null;){for(P=L=M;L!==null;){switch(F=L,O=F.child,F.tag){case 0:case 11:case 14:case 15:zn(4,F,F.return);break;case 1:Ho(F,F.return);var V=F.stateNode;if(typeof V.componentWillUnmount=="function"){n=F,o=F.return;try{t=n,V.props=t.memoizedProps,V.state=t.memoizedState,V.componentWillUnmount()}catch($){Fe(n,o,$)}}break;case 5:Ho(F,F.return);break;case 22:if(F.memoizedState!==null){Uu(P);continue}}O!==null?(O.return=F,L=O):Uu(P)}M=M.sibling}e:for(M=null,P=e;;){if(P.tag===5){if(M===null){M=P;try{a=P.stateNode,w?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(p=P.stateNode,m=P.memoizedProps.style,l=m!=null&&m.hasOwnProperty("display")?m.display:null,p.style.display=ks("display",l))}catch($){Fe(e,e.return,$)}}}else if(P.tag===6){if(M===null)try{P.stateNode.nodeValue=w?"":P.memoizedProps}catch($){Fe(e,e.return,$)}}else if((P.tag!==22&&P.tag!==23||P.memoizedState===null||P===e)&&P.child!==null){P.child.return=P,P=P.child;continue}if(P===e)break e;for(;P.sibling===null;){if(P.return===null||P.return===e)break e;M===P&&(M=null),P=P.return}M===P&&(M=null),P.sibling.return=P.return,P=P.sibling}}break;case 19:bt(t,e),Et(e),n&4&&Bu(e);break;case 21:break;default:bt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var o=e.return;o!==null;){if(Ou(o)){var n=o;break e}o=o.return}throw Error(s(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Yo(a,""),n.flags&=-33);var i=Iu(e);zi(e,i,a);break;case 3:case 4:var l=n.stateNode.containerInfo,p=Iu(e);Fi(e,p,l);break;default:throw Error(s(161))}}catch(m){Fe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ff(e,t,o){L=e,Vu(e)}function Vu(e,t,o){for(var n=(e.mode&1)!==0;L!==null;){var a=L,i=a.child;if(a.tag===22&&n){var l=a.memoizedState!==null||zr;if(!l){var p=a.alternate,m=p!==null&&p.memoizedState!==null||Ue;p=zr;var w=Ue;if(zr=l,(Ue=m)&&!w)for(L=a;L!==null;)l=L,m=l.child,l.tag===22&&l.memoizedState!==null?Qu(a):m!==null?(m.return=l,L=m):Qu(a);for(;i!==null;)L=i,Vu(i),i=i.sibling;L=a,zr=p,Ue=w}$u(e)}else(a.subtreeFlags&8772)!==0&&i!==null?(i.return=a,L=i):$u(e)}}function $u(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var o=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||Mr(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(o===null)n.componentDidMount();else{var a=t.elementType===t.type?o.memoizedProps:vt(t.type,o.memoizedProps);n.componentDidUpdate(a,o.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Ul(t,i,n);break;case 3:var l=t.updateQueue;if(l!==null){if(o=null,t.child!==null)switch(t.child.tag){case 5:o=t.child.stateNode;break;case 1:o=t.child.stateNode}Ul(t,l,o)}break;case 5:var p=t.stateNode;if(o===null&&t.flags&4){o=p;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&o.focus();break;case"img":m.src&&(o.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var M=w.memoizedState;if(M!==null){var P=M.dehydrated;P!==null&&sn(P)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ue||t.flags&512&&Ni(t)}catch(F){Fe(t,t.return,F)}}if(t===e){L=null;break}if(o=t.sibling,o!==null){o.return=t.return,L=o;break}L=t.return}}function Uu(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var o=t.sibling;if(o!==null){o.return=t.return,L=o;break}L=t.return}}function Qu(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var o=t.return;try{Mr(4,t)}catch(m){Fe(t,o,m)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(m){Fe(t,a,m)}}var i=t.return;try{Ni(t)}catch(m){Fe(t,i,m)}break;case 5:var l=t.return;try{Ni(t)}catch(m){Fe(t,l,m)}}}catch(m){Fe(t,t.return,m)}if(t===e){L=null;break}var p=t.sibling;if(p!==null){p.return=t.return,L=p;break}L=t.return}}var zf=Math.ceil,Ar=J.ReactCurrentDispatcher,Mi=J.ReactCurrentOwner,ft=J.ReactCurrentBatchConfig,ce=0,Oe=null,Pe=null,Be=0,it=0,Vo=Qt(0),Re=0,Mn=null,ho=0,Pr=0,Ai=0,An=null,Ze=null,Pi=0,$o=1/0,Dt=null,_r=!1,_i=null,Jt=null,Tr=!1,Zt=null,Rr=0,Pn=0,Ti=null,qr=-1,Dr=0;function Ge(){return(ce&6)!==0?Me():qr!==-1?qr:qr=Me()}function eo(e){return(e.mode&1)===0?1:(ce&2)!==0&&Be!==0?Be&-Be:ff.transition!==null?(Dr===0&&(Dr=Is()),Dr):(e=ge,e!==0||(e=window.event,e=e===void 0?16:Gs(e.type)),e)}function wt(e,t,o,n){if(50<Pn)throw Pn=0,Ti=null,Error(s(185));tn(e,o,n),((ce&2)===0||e!==Oe)&&(e===Oe&&((ce&2)===0&&(Pr|=o),Re===4&&to(e,Be)),et(e,n),o===1&&ce===0&&(t.mode&1)===0&&($o=Me()+500,dr&&Gt()))}function et(e,t){var o=e.callbackNode;dd(e,t);var n=Qn(e,e===Oe?Be:0);if(n===0)o!==null&&qs(o),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(o!=null&&qs(o),t===1)e.tag===0?df(Gu.bind(null,e)):_l(Gu.bind(null,e)),sf(function(){(ce&6)===0&&Gt()}),o=null;else{switch(Ls(n)){case 1:o=pa;break;case 4:o=Ds;break;case 16:o=Hn;break;case 536870912:o=Os;break;default:o=Hn}o=oc(o,Wu.bind(null,e))}e.callbackPriority=t,e.callbackNode=o}}function Wu(e,t){if(qr=-1,Dr=0,(ce&6)!==0)throw Error(s(327));var o=e.callbackNode;if(Uo()&&e.callbackNode!==o)return null;var n=Qn(e,e===Oe?Be:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Or(e,n);else{t=n;var a=ce;ce|=2;var i=Ku();(Oe!==e||Be!==t)&&(Dt=null,$o=Me()+500,xo(e,t));do try{Pf();break}catch(p){Yu(e,p)}while(!0);Ja(),Ar.current=i,ce=a,Pe!==null?t=0:(Oe=null,Be=0,t=Re)}if(t!==0){if(t===2&&(a=ma(e),a!==0&&(n=a,t=Ri(e,a))),t===1)throw o=Mn,xo(e,0),to(e,n),et(e,Me()),o;if(t===6)to(e,n);else{if(a=e.current.alternate,(n&30)===0&&!Mf(a)&&(t=Or(e,n),t===2&&(i=ma(e),i!==0&&(n=i,t=Ri(e,i))),t===1))throw o=Mn,xo(e,0),to(e,n),et(e,Me()),o;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(s(345));case 2:vo(e,Ze,Dt);break;case 3:if(to(e,n),(n&130023424)===n&&(t=Pi+500-Me(),10<t)){if(Qn(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ba(vo.bind(null,e,Ze,Dt),t);break}vo(e,Ze,Dt);break;case 4:if(to(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var l=31-ht(n);i=1<<l,l=t[l],l>a&&(a=l),n&=~i}if(n=a,n=Me()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*zf(n/1960))-n,10<n){e.timeoutHandle=Ba(vo.bind(null,e,Ze,Dt),n);break}vo(e,Ze,Dt);break;case 5:vo(e,Ze,Dt);break;default:throw Error(s(329))}}}return et(e,Me()),e.callbackNode===o?Wu.bind(null,e):null}function Ri(e,t){var o=An;return e.current.memoizedState.isDehydrated&&(xo(e,t).flags|=256),e=Or(e,t),e!==2&&(t=Ze,Ze=o,t!==null&&qi(t)),e}function qi(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function Mf(e){for(var t=e;;){if(t.flags&16384){var o=t.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var n=0;n<o.length;n++){var a=o[n],i=a.getSnapshot;a=a.value;try{if(!gt(i(),a))return!1}catch{return!1}}}if(o=t.child,t.subtreeFlags&16384&&o!==null)o.return=t,t=o;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function to(e,t){for(t&=~Ai,t&=~Pr,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var o=31-ht(t),n=1<<o;e[o]=-1,t&=~n}}function Gu(e){if((ce&6)!==0)throw Error(s(327));Uo();var t=Qn(e,0);if((t&1)===0)return et(e,Me()),null;var o=Or(e,t);if(e.tag!==0&&o===2){var n=ma(e);n!==0&&(t=n,o=Ri(e,n))}if(o===1)throw o=Mn,xo(e,0),to(e,t),et(e,Me()),o;if(o===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,vo(e,Ze,Dt),et(e,Me()),null}function Di(e,t){var o=ce;ce|=1;try{return e(t)}finally{ce=o,ce===0&&($o=Me()+500,dr&&Gt())}}function go(e){Zt!==null&&Zt.tag===0&&(ce&6)===0&&Uo();var t=ce;ce|=1;var o=ft.transition,n=ge;try{if(ft.transition=null,ge=1,e)return e()}finally{ge=n,ft.transition=o,ce=t,(ce&6)===0&&Gt()}}function Oi(){it=Vo.current,Se(Vo)}function xo(e,t){e.finishedWork=null,e.finishedLanes=0;var o=e.timeoutHandle;if(o!==-1&&(e.timeoutHandle=-1,af(o)),Pe!==null)for(o=Pe.return;o!==null;){var n=o;switch(Wa(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&ur();break;case 3:Lo(),Se(Ke),Se(He),ii();break;case 5:ri(n);break;case 4:Lo();break;case 13:Se(Ce);break;case 19:Se(Ce);break;case 10:Za(n.type._context);break;case 22:case 23:Oi()}o=o.return}if(Oe=e,Pe=e=oo(e.current,null),Be=it=t,Re=0,Mn=null,Ai=Pr=ho=0,Ze=An=null,fo!==null){for(t=0;t<fo.length;t++)if(o=fo[t],n=o.interleaved,n!==null){o.interleaved=null;var a=n.next,i=o.pending;if(i!==null){var l=i.next;i.next=a,n.next=l}o.pending=n}fo=null}return e}function Yu(e,t){do{var o=Pe;try{if(Ja(),wr.current=Cr,Sr){for(var n=Ee.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}Sr=!1}if(mo=0,De=Te=Ee=null,jn=!1,Cn=0,Mi.current=null,o===null||o.return===null){Re=1,Mn=t,Pe=null;break}e:{var i=e,l=o.return,p=o,m=t;if(t=Be,p.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=m,M=p,P=M.tag;if((M.mode&1)===0&&(P===0||P===11||P===15)){var F=M.alternate;F?(M.updateQueue=F.updateQueue,M.memoizedState=F.memoizedState,M.lanes=F.lanes):(M.updateQueue=null,M.memoizedState=null)}var O=bu(l);if(O!==null){O.flags&=-257,wu(O,l,p,i,t),O.mode&1&&yu(i,w,t),t=O,m=w;var V=t.updateQueue;if(V===null){var $=new Set;$.add(m),t.updateQueue=$}else V.add(m);break e}else{if((t&1)===0){yu(i,w,t),Ii();break e}m=Error(s(426))}}else if(je&&p.mode&1){var Ae=bu(l);if(Ae!==null){(Ae.flags&65536)===0&&(Ae.flags|=256),wu(Ae,l,p,i,t),Ka(Bo(m,p));break e}}i=m=Bo(m,p),Re!==4&&(Re=2),An===null?An=[i]:An.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=xu(i,m,t);$l(i,y);break e;case 1:p=m;var g=i.type,b=i.stateNode;if((i.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Jt===null||!Jt.has(b)))){i.flags|=65536,t&=-t,i.lanes|=t;var T=vu(i,p,t);$l(i,T);break e}}i=i.return}while(i!==null)}Ju(o)}catch(U){t=U,Pe===o&&o!==null&&(Pe=o=o.return);continue}break}while(!0)}function Ku(){var e=Ar.current;return Ar.current=Cr,e===null?Cr:e}function Ii(){(Re===0||Re===3||Re===2)&&(Re=4),Oe===null||(ho&268435455)===0&&(Pr&268435455)===0||to(Oe,Be)}function Or(e,t){var o=ce;ce|=2;var n=Ku();(Oe!==e||Be!==t)&&(Dt=null,xo(e,t));do try{Af();break}catch(a){Yu(e,a)}while(!0);if(Ja(),ce=o,Ar.current=n,Pe!==null)throw Error(s(261));return Oe=null,Be=0,Re}function Af(){for(;Pe!==null;)Xu(Pe)}function Pf(){for(;Pe!==null&&!od();)Xu(Pe)}function Xu(e){var t=tc(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Ju(e):Pe=t,Mi.current=null}function Ju(e){var t=e;do{var o=t.alternate;if(e=t.return,(t.flags&32768)===0){if(o=jf(o,t,it),o!==null){Pe=o;return}}else{if(o=Cf(o,t),o!==null){o.flags&=32767,Pe=o;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Pe=null;return}}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);Re===0&&(Re=5)}function vo(e,t,o){var n=ge,a=ft.transition;try{ft.transition=null,ge=1,_f(e,t,o,n)}finally{ft.transition=a,ge=n}return null}function _f(e,t,o,n){do Uo();while(Zt!==null);if((ce&6)!==0)throw Error(s(327));o=e.finishedWork;var a=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=o.lanes|o.childLanes;if(fd(e,i),e===Oe&&(Pe=Oe=null,Be=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Tr||(Tr=!0,oc(Hn,function(){return Uo(),null})),i=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||i){i=ft.transition,ft.transition=null;var l=ge;ge=1;var p=ce;ce|=4,Mi.current=null,Nf(e,o),Hu(o,e),Jd(Ia),Yn=!!Oa,Ia=Oa=null,e.current=o,Ff(o),nd(),ce=p,ge=l,ft.transition=i}else e.current=o;if(Tr&&(Tr=!1,Zt=e,Rr=a),i=e.pendingLanes,i===0&&(Jt=null),id(o.stateNode),et(e,Me()),t!==null)for(n=e.onRecoverableError,o=0;o<t.length;o++)a=t[o],n(a.value,{componentStack:a.stack,digest:a.digest});if(_r)throw _r=!1,e=_i,_i=null,e;return(Rr&1)!==0&&e.tag!==0&&Uo(),i=e.pendingLanes,(i&1)!==0?e===Ti?Pn++:(Pn=0,Ti=e):Pn=0,Gt(),null}function Uo(){if(Zt!==null){var e=Ls(Rr),t=ft.transition,o=ge;try{if(ft.transition=null,ge=16>e?16:e,Zt===null)var n=!1;else{if(e=Zt,Zt=null,Rr=0,(ce&6)!==0)throw Error(s(331));var a=ce;for(ce|=4,L=e.current;L!==null;){var i=L,l=i.child;if((L.flags&16)!==0){var p=i.deletions;if(p!==null){for(var m=0;m<p.length;m++){var w=p[m];for(L=w;L!==null;){var M=L;switch(M.tag){case 0:case 11:case 15:zn(8,M,i)}var P=M.child;if(P!==null)P.return=M,L=P;else for(;L!==null;){M=L;var F=M.sibling,O=M.return;if(Du(M),M===w){L=null;break}if(F!==null){F.return=O,L=F;break}L=O}}}var V=i.alternate;if(V!==null){var $=V.child;if($!==null){V.child=null;do{var Ae=$.sibling;$.sibling=null,$=Ae}while($!==null)}}L=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,L=l;else e:for(;L!==null;){if(i=L,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:zn(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,L=y;break e}L=i.return}}var g=e.current;for(L=g;L!==null;){l=L;var b=l.child;if((l.subtreeFlags&2064)!==0&&b!==null)b.return=l,L=b;else e:for(l=g;L!==null;){if(p=L,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Mr(9,p)}}catch(U){Fe(p,p.return,U)}if(p===l){L=null;break e}var T=p.sibling;if(T!==null){T.return=p.return,L=T;break e}L=p.return}}if(ce=a,Gt(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Vn,e)}catch{}n=!0}return n}finally{ge=o,ft.transition=t}}return!1}function Zu(e,t,o){t=Bo(o,t),t=xu(e,t,1),e=Kt(e,t,1),t=Ge(),e!==null&&(tn(e,1,t),et(e,t))}function Fe(e,t,o){if(e.tag===3)Zu(e,e,o);else for(;t!==null;){if(t.tag===3){Zu(t,e,o);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Jt===null||!Jt.has(n))){e=Bo(o,e),e=vu(t,e,1),t=Kt(t,e,1),e=Ge(),t!==null&&(tn(t,1,e),et(t,e));break}}t=t.return}}function Tf(e,t,o){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&o,Oe===e&&(Be&o)===o&&(Re===4||Re===3&&(Be&130023424)===Be&&500>Me()-Pi?xo(e,0):Ai|=o),et(e,t)}function ec(e,t){t===0&&((e.mode&1)===0?t=1:(t=Un,Un<<=1,(Un&130023424)===0&&(Un=4194304)));var o=Ge();e=Tt(e,t),e!==null&&(tn(e,t,o),et(e,o))}function Rf(e){var t=e.memoizedState,o=0;t!==null&&(o=t.retryLane),ec(e,o)}function qf(e,t){var o=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(o=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(s(314))}n!==null&&n.delete(t),ec(e,o)}var tc;tc=function(e,t,o){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)Je=!0;else{if((e.lanes&o)===0&&(t.flags&128)===0)return Je=!1,kf(e,t,o);Je=(e.flags&131072)!==0}else Je=!1,je&&(t.flags&1048576)!==0&&Tl(t,pr,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Fr(e,t),e=t.pendingProps;var a=_o(t,He.current);Io(t,o),a=ui(null,t,n,e,a,o);var i=ci();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(i=!0,cr(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,oi(t),a.updater=Er,t.stateNode=a,a._reactInternals=t,gi(t,n,e,o),t=bi(null,t,n,!0,i,o)):(t.tag=0,je&&i&&Qa(t),We(null,t,a,o),t=t.child),t;case 16:n=t.elementType;e:{switch(Fr(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=Of(n),e=vt(n,e),a){case 0:t=yi(null,t,n,e,o);break e;case 1:t=Nu(null,t,n,e,o);break e;case 11:t=Su(null,t,n,e,o);break e;case 14:t=ku(null,t,n,vt(n.type,e),o);break e}throw Error(s(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),yi(e,t,n,a,o);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Nu(e,t,n,a,o);case 3:e:{if(Fu(t),e===null)throw Error(s(387));n=t.pendingProps,i=t.memoizedState,a=i.element,Vl(e,t),yr(t,n,null,o);var l=t.memoizedState;if(n=l.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=Bo(Error(s(423)),t),t=zu(e,t,n,o,a);break e}else if(n!==a){a=Bo(Error(s(424)),t),t=zu(e,t,n,o,a);break e}else for(at=Ut(t.stateNode.containerInfo.firstChild),rt=t,je=!0,xt=null,o=Bl(t,null,n,o),t.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(qo(),n===a){t=qt(e,t,o);break e}We(e,t,n,o)}t=t.child}return t;case 5:return Ql(t),e===null&&Ya(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,l=a.children,La(n,a)?l=null:i!==null&&La(n,i)&&(t.flags|=32),Eu(e,t),We(e,t,l,o),t.child;case 6:return e===null&&Ya(t),null;case 13:return Mu(e,t,o);case 4:return ni(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Do(t,null,n,o):We(e,t,n,o),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Su(e,t,n,a,o);case 7:return We(e,t,t.pendingProps,o),t.child;case 8:return We(e,t,t.pendingProps.children,o),t.child;case 12:return We(e,t,t.pendingProps.children,o),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,l=a.value,ye(gr,n._currentValue),n._currentValue=l,i!==null)if(gt(i.value,l)){if(i.children===a.children&&!Ke.current){t=qt(e,t,o);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var p=i.dependencies;if(p!==null){l=i.child;for(var m=p.firstContext;m!==null;){if(m.context===n){if(i.tag===1){m=Rt(-1,o&-o),m.tag=2;var w=i.updateQueue;if(w!==null){w=w.shared;var M=w.pending;M===null?m.next=m:(m.next=M.next,M.next=m),w.pending=m}}i.lanes|=o,m=i.alternate,m!==null&&(m.lanes|=o),ei(i.return,o,t),p.lanes|=o;break}m=m.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(s(341));l.lanes|=o,p=l.alternate,p!==null&&(p.lanes|=o),ei(l,o,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}We(e,t,a.children,o),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,Io(t,o),a=ct(a),n=n(a),t.flags|=1,We(e,t,n,o),t.child;case 14:return n=t.type,a=vt(n,t.pendingProps),a=vt(n.type,a),ku(e,t,n,a,o);case 15:return ju(e,t,t.type,t.pendingProps,o);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Fr(e,t),t.tag=1,Xe(n)?(e=!0,cr(t)):e=!1,Io(t,o),hu(t,n,a),gi(t,n,a,o),bi(null,t,n,!0,e,o);case 19:return Pu(e,t,o);case 22:return Cu(e,t,o)}throw Error(s(156,t.tag))};function oc(e,t){return Rs(e,t)}function Df(e,t,o,n){this.tag=e,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,o,n){return new Df(e,t,o,n)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Of(e){if(typeof e=="function")return Li(e)?1:0;if(e!=null){if(e=e.$$typeof,e===st)return 11;if(e===xe)return 14}return 2}function oo(e,t){var o=e.alternate;return o===null?(o=pt(e.tag,t,e.key,e.mode),o.elementType=e.elementType,o.type=e.type,o.stateNode=e.stateNode,o.alternate=e,e.alternate=o):(o.pendingProps=t,o.type=e.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=e.flags&14680064,o.childLanes=e.childLanes,o.lanes=e.lanes,o.child=e.child,o.memoizedProps=e.memoizedProps,o.memoizedState=e.memoizedState,o.updateQueue=e.updateQueue,t=e.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},o.sibling=e.sibling,o.index=e.index,o.ref=e.ref,o}function Ir(e,t,o,n,a,i){var l=2;if(n=e,typeof e=="function")Li(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case me:return yo(o.children,a,i,t);case re:l=8,a|=8;break;case ae:return e=pt(12,o,t,a|2),e.elementType=ae,e.lanes=i,e;case Qe:return e=pt(13,o,t,a),e.elementType=Qe,e.lanes=i,e;case ne:return e=pt(19,o,t,a),e.elementType=ne,e.lanes=i,e;case Ne:return Lr(o,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case be:l=10;break e;case ue:l=9;break e;case st:l=11;break e;case xe:l=14;break e;case Ye:l=16,n=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=pt(l,o,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function yo(e,t,o,n){return e=pt(7,e,n,t),e.lanes=o,e}function Lr(e,t,o,n){return e=pt(22,e,n,t),e.elementType=Ne,e.lanes=o,e.stateNode={isHidden:!1},e}function Bi(e,t,o){return e=pt(6,e,null,t),e.lanes=o,e}function Hi(e,t,o){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=o,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function If(e,t,o,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ha(0),this.expirationTimes=ha(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ha(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Vi(e,t,o,n,a,i,l,p,m){return e=new If(e,t,o,p,m),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},oi(i),e}function Lf(e,t,o){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:te,key:n==null?null:""+n,children:e,containerInfo:t,implementation:o}}function nc(e){if(!e)return Wt;e=e._reactInternals;e:{if(io(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var o=e.type;if(Xe(o))return Al(e,o,t)}return t}function rc(e,t,o,n,a,i,l,p,m){return e=Vi(o,n,!0,e,a,i,l,p,m),e.context=nc(null),o=e.current,n=Ge(),a=eo(o),i=Rt(n,a),i.callback=t??null,Kt(o,i,a),e.current.lanes=a,tn(e,a,n),et(e,n),e}function Br(e,t,o,n){var a=t.current,i=Ge(),l=eo(a);return o=nc(o),t.context===null?t.context=o:t.pendingContext=o,t=Rt(i,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Kt(a,t,l),e!==null&&(wt(e,a,l,i),vr(e,a,l)),l}function Hr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ac(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var o=e.retryLane;e.retryLane=o!==0&&o<t?o:t}}function $i(e,t){ac(e,t),(e=e.alternate)&&ac(e,t)}function Bf(){return null}var ic=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ui(e){this._internalRoot=e}Vr.prototype.render=Ui.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Br(e,t,null,null)},Vr.prototype.unmount=Ui.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;go(function(){Br(null,e,null,null)}),t[Mt]=null}};function Vr(e){this._internalRoot=e}Vr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vs();e={blockedOn:null,target:e,priority:t};for(var o=0;o<Ht.length&&t!==0&&t<Ht[o].priority;o++);Ht.splice(o,0,e),o===0&&Qs(e)}};function Qi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $r(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function sc(){}function Hf(e,t,o,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var w=Hr(l);i.call(w)}}var l=rc(t,n,e,0,null,!1,!1,"",sc);return e._reactRootContainer=l,e[Mt]=l.current,gn(e.nodeType===8?e.parentNode:e),go(),l}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var p=n;n=function(){var w=Hr(m);p.call(w)}}var m=Vi(e,0,!1,null,null,!1,!1,"",sc);return e._reactRootContainer=m,e[Mt]=m.current,gn(e.nodeType===8?e.parentNode:e),go(function(){Br(t,m,o,n)}),m}function Ur(e,t,o,n,a){var i=o._reactRootContainer;if(i){var l=i;if(typeof a=="function"){var p=a;a=function(){var m=Hr(l);p.call(m)}}Br(t,l,e,a)}else l=Hf(o,t,e,a,n);return Hr(l)}Bs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var o=en(t.pendingLanes);o!==0&&(ga(t,o|1),et(t,Me()),(ce&6)===0&&($o=Me()+500,Gt()))}break;case 13:go(function(){var n=Tt(e,1);if(n!==null){var a=Ge();wt(n,e,1,a)}}),$i(e,1)}},xa=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var o=Ge();wt(t,e,134217728,o)}$i(e,134217728)}},Hs=function(e){if(e.tag===13){var t=eo(e),o=Tt(e,t);if(o!==null){var n=Ge();wt(o,e,t,n)}$i(e,t)}},Vs=function(){return ge},$s=function(e,t){var o=ge;try{return ge=e,t()}finally{ge=o}},ua=function(e,t,o){switch(t){case"input":if(ta(e,o),t=o.name,o.type==="radio"&&t!=null){for(o=e;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<o.length;t++){var n=o[t];if(n!==e&&n.form===e.form){var a=lr(n);if(!a)throw Error(s(90));ms(n),ta(n,a)}}}break;case"textarea":ys(e,o);break;case"select":t=o.value,t!=null&&wo(e,!!o.multiple,t,!1)}},Fs=Di,zs=go;var Vf={usingClientEntryPoint:!1,Events:[yn,Ao,lr,Es,Ns,Di]},_n={findFiberByHostInstance:so,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$f={bundleType:_n.bundleType,version:_n.version,rendererPackageName:_n.rendererPackageName,rendererConfig:_n.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:J.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=_s(e),e===null?null:e.stateNode},findFiberByHostInstance:_n.findFiberByHostInstance||Bf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qr.isDisabled&&Qr.supportsFiber)try{Vn=Qr.inject($f),St=Qr}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vf,tt.createPortal=function(e,t){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qi(t))throw Error(s(200));return Lf(e,t,null,o)},tt.createRoot=function(e,t){if(!Qi(e))throw Error(s(299));var o=!1,n="",a=ic;return t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Vi(e,1,!1,null,null,o,!1,n,a),e[Mt]=t.current,gn(e.nodeType===8?e.parentNode:e),new Ui(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=_s(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return go(e)},tt.hydrate=function(e,t,o){if(!$r(t))throw Error(s(200));return Ur(null,e,t,!0,o)},tt.hydrateRoot=function(e,t,o){if(!Qi(e))throw Error(s(405));var n=o!=null&&o.hydratedSources||null,a=!1,i="",l=ic;if(o!=null&&(o.unstable_strictMode===!0&&(a=!0),o.identifierPrefix!==void 0&&(i=o.identifierPrefix),o.onRecoverableError!==void 0&&(l=o.onRecoverableError)),t=rc(t,null,e,1,o??null,a,!1,i,l),e[Mt]=t.current,gn(e),n)for(e=0;e<n.length;e++)o=n[e],a=o._getVersion,a=a(o._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[o,a]:t.mutableSourceEagerHydrationData.push(o,a);return new Vr(t)},tt.render=function(e,t,o){if(!$r(t))throw Error(s(200));return Ur(null,e,t,!1,o)},tt.unmountComponentAtNode=function(e){if(!$r(e))throw Error(s(40));return e._reactRootContainer?(go(function(){Ur(null,null,e,!1,function(){e._reactRootContainer=null,e[Mt]=null})}),!0):!1},tt.unstable_batchedUpdates=Di,tt.unstable_renderSubtreeIntoContainer=function(e,t,o,n){if(!$r(o))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Ur(e,t,o,!1,n)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var hc;function Zf(){if(hc)return Yi.exports;hc=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Yi.exports=Jf(),Yi.exports}var gc;function ep(){if(gc)return Wr;gc=1;var r=Zf();return Wr.createRoot=r.createRoot,Wr.hydrateRoot=r.hydrateRoot,Wr}var tp=ep();const op=Nc(tp),np=["aviso","atualizar","historico","bloco-notas"];function ze({nome:r,tamanho:u=16,className:s,style:f}){return c.jsx("img",{src:`./icones/${r}.png`,alt:"","aria-hidden":"true",width:u,height:u,className:s,style:{imageRendering:u>=32||np.includes(r)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...f}})}function rp(){const[r,u]=W.useState(0),[s,f]=W.useState(0),[d,h]=W.useState(!0),[S,j]=W.useState(!0),[x,k]=W.useState("pt"),N=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return W.useEffect(()=>{const _=setInterval(()=>{u(q=>q>=100?(clearInterval(_),100):q+1)},100),E=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],A=setInterval(()=>{u(q=>{const oe=E.find(H=>q>=H.progress&&s<H.index);return oe&&f(oe.index),q})},100),R=setInterval(()=>{h(q=>!q)},300),I=setInterval(()=>{j(q=>!q)},500);return()=>{clearInterval(_),clearInterval(A),clearInterval(R),clearInterval(I)}},[s]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>k("pt"),className:`lang-button ${x==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>k("en"),className:`lang-button ${x==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:N[s]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${r}%`}})}),c.jsxs("div",{className:`progress-percentage ${S?"visible":"invisible"}`,children:[r,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(ze,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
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
 */const ap=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ip=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,s,f)=>f?f.toUpperCase():s.toLowerCase()),xc=r=>{const u=ip(r);return u.charAt(0).toUpperCase()+u.slice(1)},Fc=(...r)=>r.filter((u,s,f)=>!!u&&u.trim()!==""&&f.indexOf(u)===s).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=W.forwardRef(({color:r="currentColor",size:u=24,strokeWidth:s=2,absoluteStrokeWidth:f,className:d="",children:h,iconNode:S,...j},x)=>W.createElement("svg",{ref:x,...sp,width:u,height:u,stroke:r,strokeWidth:f?Number(s)*24/Number(u):s,className:Fc("lucide",d),...j},[...S.map(([k,N])=>W.createElement(k,N)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=(r,u)=>{const s=W.forwardRef(({className:f,...d},h)=>W.createElement(lp,{ref:h,iconNode:u,className:Fc(`lucide-${ap(xc(r))}`,`lucide-${r}`,f),...d}));return s.displayName=xc(r),s};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],zc=qe("arrow-left",up);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],dp=qe("battery",cp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ss=qe("check",fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],mp=qe("coffee",pp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],gp=qe("copy",hp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],vp=qe("handshake",xp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],bp=qe("history",yp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],Sp=qe("image",wp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],ls=qe("loader-circle",kp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],Cp=qe("pen-tool",jp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Np=qe("refresh-cw",Ep);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],zp=qe("shuffle",Fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ao=qe("sparkles",Mp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Pp=qe("triangle-alert",Ap);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Tp=qe("volume-2",_p);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],qp=qe("volume-x",Rp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],Op=qe("wand-sparkles",Dp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Mc=qe("x",Ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Bp=qe("zap",Lp);function Hp(r,u,s){if(!r||!(Math.random()>.4))return null;if(r==="tech")if(u>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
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
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const Ac={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:r=>`★ PARABÉNS, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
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
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(r,u)=>Hp(r,u==="a"?80:u==="m"?50:20)},Vp={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},$p={id:"natal",nome:"Natal",emoji:"🎄",titulo:r=>`★ FELIZ NATAL, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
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
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(r,u)=>{const s=Vp[r];return s?s[Math.floor(Math.random()*s.length)]:null}},Up=["seg"],Qp=["ter","qua","qui"],Wp=["sex"],Gp=["sab","dom"],Nt=r=>({t:r,d:Up}),ro=r=>({t:r,d:Qp}),Ft=r=>({t:r,d:Wp}),zt=r=>({t:r,d:Gp}),Yp={seg:"BOA SEGUNDA",ter:"BOA TERÇA",qua:"BOA QUARTA",qui:"BOA QUINTA",sex:"BOA SEXTA",sab:"BOM SÁBADO",dom:"BOM DOMINGO"},Kp={id:"bomdia",nome:"Bom dia",emoji:"☕",semNome:!0,titulo:(r,u)=>u!=null&&u.dia&&(u.sorte??Math.random())<.5?`★ ${Yp[u.dia]}! ★`:"★ BOM DIA, TIME! ★",vibes:{"gratidao-maxima":{cumprimento:["Bom dia, time!","Bom dia, pessoal!",Nt("Boa segunda, time!"),Ft("Boa sexta, pessoal!"),zt("Bom fim de semana, time!")],abertura:[Nt("A segunda chegou sem pedir licença, mas a gente chegou junto."),Nt("Começando a semana com a energia de quem já tomou dois cafés."),ro("Mais um dia de semana pra gente fazer caber no calendário."),ro("Meio de semana é o topo do morro, daqui pra frente é descida."),Ft("Sexta, aquele dia em que todo mundo fica um pouquinho mais gentil no chat."),Ft("Chegamos na sexta, e chegamos inteiros (quase)."),"Passando pra desejar um dia leve antes da primeira call.",zt("Passando só pra desejar um fim de semana longe do notebook."),zt("Sim, é fim de semana. Não, ninguém precisa responder.")],reconhecimento:["Valeu por fazer as manhãs daqui serem menos cinzas que a previsão do tempo.",'Que bom dividir a rotina com gente que responde "bom dia" de volta.',"Trabalhar com vocês é a parte boa do expediente (e do café da copa)."],comentario:[],fecho:["Que o dia seja leve e as reuniões, curtas.","Bora com tudo, mas com calma.","Bom trabalho pra todos nós."],piada:["E que hoje ninguém precise lembrar de {p}.","Um abraço especial pra quem ainda fala de {p}."]},"humor-acido":{cumprimento:["Bom dia.","Bom dia (ou quase).","Bom dia (dentro do possível)."],abertura:[Nt("Segunda-feira, essa reunião recorrente que ninguém consegue recusar."),Nt("Voltamos. Não por escolha, mas voltamos."),ro("Já estamos no meio da semana, e a pauta de segunda segue em aberto."),ro("Hoje é aquele dia da semana que ninguém lembra o nome."),Ft('Hoje é sexta, então qualquer "rapidinho" depois das 16h será tratado como ameaça.'),Ft('Sexta-feira: o dia em que o status muda pra "ausente" mais cedo.'),"Pra quem já abriu o e-mail e se arrependeu: força.",zt("Se você está lendo isso no fim de semana, a gente precisa conversar."),zt("Sim, é fim de semana. Não, isso não é uma demanda.")],reconhecimento:["Câmera opcional, café obrigatório.",'Lembrando que "alinhamento rápido" segue sem data pra acabar.',"Que bom que somos resilientes. Pelo menos é o que diz a avaliação de desempenho.","O Teams já está piscando. A gente finge que não viu por mais cinco minutos."],comentario:[],fecho:["Sobrevivam.","Nos vemos na próxima reunião que podia ser um e-mail.","Seguimos."],piada:["Ninguém aguenta mais falar de {p}, mas cá estamos.","Pauta do dia: {p}. De novo."]},"powerpoint-autoajuda":{cumprimento:["Bom dia, guerreiros!","Bom dia, time campeão!","Bom dia, vencedores!","Bom dia, legendários!",zt("Bom fim de semana, campeões!")],abertura:[Nt("Toda segunda é uma página em branco."),Nt("Nova semana, novas oportunidades de abrir chamado."),ro("O meio da semana é onde os fortes se revelam."),ro("Hoje não é segunda nem sexta, e isso também é uma conquista."),Ft("A sexta é o prêmio de quem não desistiu na terça."),Ft("Sexta-feira: a prova de que todo esforço tem recompensa (às 18h)."),"Lembre-se: quem acorda cedo encontra a impressora ainda funcionando.",zt("O sucesso não descansa no fim de semana. Vocês, sim."),zt("Fim de semana é pra recarregar as baterias (e o notebook, pra segunda).")],reconhecimento:["Toda página em branco vem com 47 e-mails não lidos em cima.","Acredite no seu potencial e no seu carregador de notebook.","Cada tarefa concluída é um degrau. Cada reunião remarcada também.","O sucesso é uma jornada, e hoje a jornada começa às 8h."],comentario:[],fecho:["Gratidão. Foco. Café.","Você é maior que o seu backlog.","Bora brilhar (com moderação)."],piada:["Lembre-se: até {p} pode ser uma oportunidade.","Seja como {p}: resiliente."]},"estritamente-profissional":{cumprimento:["Prezados(as), bom dia.","Bom dia a todos.",Nt("Prezados(as), boa segunda."),Ft("Prezados(as), boa sexta.")],abertura:[Nt("Informamos que a semana teve início às 8h."),Nt("A segunda-feira foi iniciada conforme o calendário corporativo."),ro("Seguimos em andamento com a semana vigente."),ro("Registramos mais um dia útil em curso."),Ft("Conforme alinhado, a sexta-feira foi confirmada."),Ft("Comunicamos o encerramento iminente da semana."),"Segue saudação matinal, conforme combinado.",zt("Esta mensagem foi enviada fora do horário comercial e dispensa resposta até segunda."),zt("Comunicamos que hoje não é dia útil.")],reconhecimento:["Seguimos à disposição (e com sono).","Pede-se que ninguém marque nada às 17h.","Eventuais dúvidas sobre o dia podem ser encaminhadas ao café.","Esta mensagem dispensa resposta, mas aceita figurinha."],comentario:[],fecho:["Atenciosamente, a gestão do bom dia.","Sem mais para o momento.","Cordialmente."],piada:["Pauta pendente: {p}.","Registramos, para fins de histórico: {p}."]}},passivoAgressivo:["Esta mensagem também vale pra quem lê e não responde.","Reforçando o bom dia de ontem, que ficou sem resposta.","Vi que muita gente visualizou o bom dia de ontem. Que bom que estão todos bem.","Lembrando que bom dia é uma via de mão dupla.","Um salve até pra quem chega às 10h dizendo que estava em outra call.","Seguimos aguardando o retorno daquele e-mail. Sem pressão."],ps:["P.S.: Repasse este bom dia pra 10 colegas ou sua próxima reunião vai atrasar.","P.S.: Quem não responder com um bom dia vai cair na pesquisa de clima.","P.S.: Este bom dia foi aprovado em três instâncias.","P.S.: Quem ignorar esta corrente vai pegar todos os sinais vermelhos no caminho pro trabalho.","P.S.: Mensagem enviada do meu celular corporativo. Desculpe qualquer afeto.","P.S.: Esta corrente começou em 2003 e nunca foi quebrada. Não seja você.","P.S.: Encaminhe pros seus 5 contatos mais produtivos e receba um feedback positivo até sexta.","P.S.: Quem quebrar esta corrente vai ligar a câmera sem querer na próxima call.","P.S.: Este bom dia vale como presença na daily.","P.S.: Leia em voz alta pra ativar a energia positiva do escritório.","P.S.: Não precisa responder. Mas a gente vai reparar.","P.S.: Quem repassar até as 9h ganha uma reunião a menos na semana.","P.S.: Imprima e cole no monitor. Funciona melhor que post-it.","P.S.: Uma colega ignorou este bom dia e teve a planilha corrompida. Verdade.","P.S.: Bom dia não se agradece, se repassa.","P.S.: Responda com um sol pra confirmar que está online.","P.S.: Esta mensagem se autodestrói às 12h, junto com a sua vontade de trabalhar."],departamento:()=>null},Pc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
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
Seguimos juntos.`]}];function Xp(r){return Pc.find(u=>u.id===r)}function Jp(r){const u=Xp(r);return u?u.label:""}const _c=[Ac,$p,Kp],Zp=["dom","seg","ter","qua","qui","sex","sab"];function Tc(){return Zp[new Date().getDay()]}function qn(r){return _c.find(u=>u.id===r)??Ac}const Rc={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function us(r){return r&&r in Rc?r:"gratidao-maxima"}function em(r){return Rc[us(r)]}function tm(r){return r<34?"b":r<67?"m":"a"}function om(r=50){return r<34?"minimo":r<67?"medio":"maximo"}const qc="afeto:recentes";function Dc(){try{return JSON.parse(localStorage.getItem(qc)||"[]")}catch{return[]}}function vc(r){try{localStorage.setItem(qc,JSON.stringify([...r,...Dc()].slice(0,24)))}catch{}}function Oc(r){return typeof r=="string"?r:r.t}function nm(r,u,s){return typeof r=="string"?!0:!(r.i&&!r.i.includes(u)||r.d&&s&&!r.d.includes(s))}function rm(r,u,s,f){const d=r.filter(x=>nm(x,u,f)).map(Oc);if(d.length===0)return null;const h=d.filter(x=>!s.has(x)),S=h.length?h:d,j=S[Math.floor(Math.random()*S.length)];return s.add(j),j}function yc(r,u){const s=(u.modo??"time")!=="eu",f=u.departamento&&u.departamento!=="geral"?`, do time de ${Jp(u.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return r.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,h,S)=>s?h:S).replace(/\{nome\}/g,u.nome||"colega").replace(/\{dept\}/g,f).replace(/\{o\}/g,u.linguagemInclusiva?"e":"o(a)")}function am(r){return r.trim().replace(/[.!?…]+$/,"")}function im(r){return/[.!?…)]$/.test(r.trim())?r.trim():`${r.trim()}.`}function sm(r){var _;const u=qn(r.ocasiao),s=us(r.vibeCheck),f=u.vibes[s],d=tm(r.intimidade),h=om(r.esforco),S=new Set(Dc()),j=[],x=E=>{const A=rm(E,d,S,r.dia);return A&&j.push(A),A},k=[];if(f.cumprimento&&h==="minimo"){const E=x(f.cumprimento),A=x(f.reconhecimento);return k.push([E,A].filter(Boolean).join(" ")),r.passiveAggressive&&k.push(x(u.passivoAgressivo)),vc(j),k.filter(R=>!!R).map(R=>yc(R,r)).join(`

`)}if(f.cumprimento){const E=x(f.cumprimento.filter(R=>typeof R=="string"||!R.d)),A=x(f.abertura);k.push([E,A].filter(Boolean).join(" "))}else k.push(x(f.abertura));let N=null;if((_=r.piadaInterna)!=null&&_.trim())N=f.piada[Math.floor(Math.random()*f.piada.length)].replace("{p}",am(r.piadaInterna));else if(r.departamento&&Math.random()<.5){const E=u.departamento(r.departamento,d);N=E?im(E):null}return h!=="minimo"&&k.push(x(f.reconhecimento)),k.push(N),h==="maximo"&&k.push(x(f.comentario)),r.passiveAggressive&&k.push(x(u.passivoAgressivo)),k.push(x(f.fecho)),h==="maximo"&&k.push(x(u.ps)),vc(j),k.filter(E=>!!E).map(E=>yc(E,r)).join(`

`)}function lm(r){var h;let s=1+(r.esforco??50)/100*5+(100-r.intimidade)/100*3;r.passiveAggressive&&(s+=1),us(r.vibeCheck)==="powerpoint-autoajuda"&&(s+=1),(h=r.piadaInterna)!=null&&h.trim()&&r.intimidade<34&&(s+=1);const f=Math.max(1,Math.min(10,Math.round(s))),d=f<=3?"Socialmente aceitável":f<=5?"Leve desconforto na copa":f<=7?"Vão comentar no café":f<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:f,rotulo:d}}function um(r,u){const s=qn(r),f=Object.values(s.vibes).flatMap(d=>d.cumprimento??[]).map(Oc).sort((d,h)=>h.length-d.length);for(const d of f)if(u.startsWith(d)){const h=u.slice(d.length).replace(/^\s+/,"");return h?h.charAt(0).toUpperCase()+h.slice(1):u}return u}function cm({onQuickSetup:r,onFullSetup:u,ocasiao:s,onOcasiaoChange:f}){const[d,h]=W.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>h("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>h("en"),className:`lang-button ${d==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),_c.map(S=>c.jsxs("label",{className:`ocasiao-option ${s===S.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:S.id,checked:s===S.id,onChange:()=>f(S.id)}),c.jsx("span",{children:S.nome})]},S.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:r,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Bp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:u,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Cp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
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
      `})]})}function dm({label:r,helperText:u,state:s="default",error:f,disabled:d,className:h="",...S}){const j=d||s==="disabled",x=s==="error"||f,k=s==="success",N=s==="loading",_=()=>x?"border-[#CC0000] bg-[#FFE8E8]":k?"border-[#00CC00] bg-[#E8FFE8]":j?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${h}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...S,disabled:j,className:`retro-input ${_()}`}),N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(ls,{className:"w-4 h-4 animate-spin text-gray-600"})}),k&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(ss,{className:"w-4 h-4 text-green-600"})}),x&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Mc,{className:"w-4 h-4 text-red-600"})})]}),u&&!f&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),f&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),f]}),c.jsx("style",{children:`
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
      `})]})}function fm({label:r,helperText:u,value:s,onChange:f,min:d=0,max:h=100,step:S=1,leftIcon:j,rightIcon:x,valueLabel:k,state:N="default",disabled:_=!1,className:E=""}){const A=_||N==="disabled",R=()=>N==="error"?"border-[#CC0000] bg-[#FFE8E8]":N==="success"?"border-[#00CC00] bg-[#E8FFE8]":A?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${E}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),u&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:u}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[j&&c.jsx("div",{className:"flex-shrink-0",children:j}),c.jsx("input",{type:"range",min:d,max:h,step:S,value:s,onChange:I=>f(parseInt(I.target.value)),disabled:A,className:`retro-slider ${R()}`}),x&&c.jsx("div",{className:"flex-shrink-0",children:x})]}),k&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k(s)}),c.jsx("style",{children:`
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
      `})]})}function Qo({children:r,variant:u="primary",state:s="default",disabled:f=!1,loading:d=!1,onClick:h,className:S="",type:j="button"}){const x=f||d||s==="disabled"||s==="loading",k=d?"loading":s,_=(()=>{switch(u){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),E=k==="disabled"||k==="loading"?_.disabled:k==="success"?_.success:k==="error"?_.error:_.default;return c.jsxs("button",{type:j,onClick:x?void 0:h,disabled:x,className:`
        retro-button
        ${E}
        ${x?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${S}
      `,children:[d&&c.jsx(ls,{className:"w-4 h-4 animate-spin inline-block mr-2"}),r,c.jsx("style",{children:`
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
      `})]})}function Ic({label:r,value:u,onChange:s,helperText:f,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[r&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:r}),c.jsxs("select",{value:u,onChange:h=>s(h.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),Pc.map(h=>c.jsx("option",{value:h.id,children:h.label},h.id))]}),f&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:f})]})}function pm({label:r,helperText:u,options:s,state:f="default",error:d,disabled:h,placeholder:S,className:j="",...x}){const k=h||f==="disabled",N=f==="error"||d,_=f==="success",E=f==="loading",A=()=>N?"border-[#CC0000] bg-[#FFE8E8]":_?"border-[#00CC00] bg-[#E8FFE8]":k?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-dropdown-wrapper ${j}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsxs("select",{...x,disabled:k,className:`retro-select ${A()}`,children:[S&&c.jsx("option",{value:"",disabled:!0,children:S}),s.map(R=>c.jsx("option",{value:R.value,disabled:R.disabled,children:R.label},R.value))]}),E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(ls,{className:"w-4 h-4 animate-spin text-gray-600"})}),_&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(ss,{className:"w-4 h-4 text-green-600"})}),N&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Mc,{className:"w-4 h-4 text-red-600"})})]}),u&&!d&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),d&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),d]}),c.jsx("style",{children:`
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
      `})]})}const mm=[{value:"seg",label:"Segunda-feira"},{value:"ter",label:"Terça-feira"},{value:"qua",label:"Quarta-feira"},{value:"qui",label:"Quinta-feira"},{value:"sex",label:"Sexta-feira"},{value:"sab",label:"Sábado"},{value:"dom",label:"Domingo"}];function Lc({value:r,onChange:u}){return c.jsx(pm,{label:"Dia da semana:",value:r,onChange:s=>u(s.target.value),options:mm,helperText:"Bom dia de segunda não é bom dia de sexta"})}function hm({ocasiao:r,onGenerate:u,onBack:s}){const f=!!qn(r).semNome,[d,h]=W.useState(Tc),[S,j]=W.useState(""),[x,k]=W.useState(""),[N,_]=W.useState(50),[E,A]=W.useState(!0),[R,I]=W.useState("pt"),q=()=>{if(f){u({nome:"Time",departamento:x||void 0,intimidade:50,esforco:10,contexto:"time",dia:d});return}if(!S.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}u({nome:S.trim(),departamento:x||void 0,intimidade:N,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>I("pt"),className:`lang-button ${R==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>I("en"),className:`lang-button ${R==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(zc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:f?"Ficha cadastral do grupo":"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[f?c.jsx(Lc,{value:d,onChange:h}):c.jsx(dm,{label:"Nome do ser celebrado:",value:S,onChange:oe=>j(oe.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* (prometemos não usar 'fulano(a)' nem 'Nome')"}),c.jsx(Ic,{label:"Departamento:",value:x,onChange:k,helperText:"Opcional, mas ajuda a ajustar o tom e as referências da mensagem"}),!f&&c.jsx(fm,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:N,onChange:_,leftIcon:c.jsx(Op,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(ao,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:oe=>oe<34?"Apenas crachá":oe<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(ze,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Qo,{variant:"lucky",onClick:q,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(ao,{className:"w-5 h-5"}),c.jsx(ze,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(ao,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function gm({ocasiao:r,onGenerate:u,onBack:s}){const f=!!qn(r).semNome,[d,h]=W.useState(Tc),[S,j]=W.useState(""),[x,k]=W.useState(""),[N,_]=W.useState(50),[E,A]=W.useState("gratidao-maxima"),[R,I]=W.useState("time"),[q,oe]=W.useState(!1),[H,G]=W.useState(""),[J,Y]=W.useState(50),[te,me]=W.useState(!1),[re,ae]=W.useState("pt"),be=()=>{if(!f&&!S.trim()){alert("Por favor, preencha o nome do colega!");return}u({nome:f?"Time":S.trim(),dia:f?d:void 0,departamento:x||void 0,intimidade:f?50:N,vibeCheck:E,modo:R,passiveAggressive:q,piadaInterna:H.trim(),esforco:J,linguagemInclusiva:te})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>ae("pt"),className:`lang-button ${re==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>ae("en"),className:`lang-button ${re==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(zc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:f?"Ficha cadastral do grupo":"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),f?"Mensagem pro grupo todo: Teams, zap ou e-mail da equipe. O tom é de Teams em qualquer lugar.":'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),f?c.jsx(Lc,{value:d,onChange:h}):c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:S,onChange:ue=>j(ue.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(Ic,{value:x,onChange:k}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx(vp,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:N,onChange:ue=>_(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx(mp,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:N<34?"Apenas crachá":N<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:E,onChange:ue=>A(ue.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:J,onChange:ue=>Y(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:J<34?"0 esforço: só o básico":J<67?"Médio esforço: me importo, mas tô sem tempo":"Esforço máximo: quero caprichar"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:R==="time",onChange:ue=>I(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:R==="eu",onChange:ue=>I(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:q,onChange:ue=>oe(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Pp,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:H,onChange:ue=>G(ue.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:te,onChange:ue=>me(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(dp,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:be,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(ao,{className:"w-6 h-6 animate-pulse"}),c.jsx(ze,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(ao,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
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
      `})]})}function xm({acidLevel:r}){const[u,s]=W.useState("");return W.useEffect(()=>{const f={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=f[r]||f[2],h=d[Math.floor(Math.random()*d.length)];s(h)},[r]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((f,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(ze,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(ze,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:u}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:r===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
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
      `})]})}const Yr=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],Kr={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},vm=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],ym=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-espanto.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"prison-mike.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-mascara.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"kevin-chili.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"stanley-did-i-stutter.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"kelly-fashion-show.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-careta.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-mao-reuniao.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-fumar.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"andy-parede.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-caderno.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-jim-punho.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"toby-entrevista.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-grito.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-desespero.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-choro-contido.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-facepalm.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"}],C=1080,bm=["bomdia","excursao","meme"];function wm(r){let u=r>>>0;return()=>{u=u+1831565813>>>0;let s=u;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const Q=(r,u,s)=>u+r()*(s-u),_e=(r,u)=>u[Math.floor(r()*u.length)];function bo(r){return new Promise((u,s)=>{const f=new Image;f.onload=()=>u(f),f.onerror=s,f.src=r})}async function es(r,u,s,f,d){let h=r;for(let S=0;S<f;S++){const j=Q(d,.45,.85),x=document.createElement("canvas");x.width=Math.max(24,Math.round(u*j)),x.height=Math.max(24,Math.round(s*j));const k=x.getContext("2d");k.imageSmoothingEnabled=d()>.5,k.drawImage(h,0,0,x.width,x.height),h=await bo(x.toDataURL("image/jpeg",Q(d,.05,.35)))}return h}const Rn=r=>u=>{const s=u.createLinearGradient(0,0,0,C);r.forEach((f,d)=>s.addColorStop(d/(r.length-1),f)),u.fillStyle=s,u.fillRect(0,0,C,C)},Ji=(r,u,s)=>(f,d)=>{f.fillStyle=r;for(let h=0;h<u;h++)f.beginPath(),f.arc(d()*C,d()*C,Q(d,s[0],s[1]),0,Math.PI*2),f.fill()},bc={comum:[(r,u)=>{Rn(["#ffb347","#ff3d77","#5b1fd6"])(r,u)},(r,u)=>{Rn(["#1257e0","#d4f0ff"])(r,u),Ji("rgba(255,255,255,.85)",9,[40,90])(r,u)},(r,u)=>{const s=r.createRadialGradient(C/2,C/2,40,C/2,C/2,C*.75);s.addColorStop(0,"#fff4fb"),s.addColorStop(.6,"#ff9ad8"),s.addColorStop(1,"#d6249a"),r.fillStyle=s,r.fillRect(0,0,C,C)},(r,u)=>{Rn(["#2b0a52","#ff71ce"])(r,u),r.strokeStyle="rgba(1,205,254,.7)",r.lineWidth=3;for(let s=-C;s<2*C;s+=90)r.beginPath(),r.moveTo(C/2,C*.55),r.lineTo(s,C),r.stroke();for(let s=C*.6;s<C;s+=40+(s-C*.6)/4)r.beginPath(),r.moveTo(0,s),r.lineTo(C,s),r.stroke()}],natal:[(r,u)=>{Rn(["#03051c","#2a3ca8"])(r,u),Ji("#fff",90,[1.5,4])(r,u)},(r,u)=>{Rn(["#9fd3ff","#ffffff"])(r,u),Ji("rgba(255,255,255,.95)",120,[4,10])(r,u)},r=>{r.fillStyle="#b3121b",r.fillRect(0,0,C,C);for(let u=0;u<C;u+=120)r.fillStyle="rgba(29,122,46,.55)",r.fillRect(u,0,60,C),r.fillRect(0,u,C,60),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(u+26,0,6,C),r.fillRect(0,u+26,C,6)}]};function mt(r,u,s=24){return Math.min(Math.max(r,u+s),C-u-s)}function Sm(r,u,s,f,d,h,S,j){r.save(),r.translate(s+d/2,f+h/2),r.rotate(S),r.fillStyle="rgba(0,0,0,.45)",r.fillRect(-d/2+10,-h/2+10,d,h);const x=[Q(j,6,22),Q(j,6,22),Q(j,6,22),Q(j,6,22)];r.fillStyle="#fff",r.fillRect(-d/2-x[3],-h/2-x[0],d+x[1]+x[3],h+x[0]+x[2]),r.drawImage(u,-d/2,-h/2,d,h),j()>.6&&(r.strokeStyle="#000",r.lineWidth=4,r.strokeRect(-d/2,-h/2,d,h)),r.restore()}function cs(r,u,s){const f=[];for(const d of u.split(`
`)){if(!d.trim()){f.push("");continue}let h="";for(const S of d.split(" ")){const j=h?`${h} ${S}`:S;r.measureText(j).width>s&&h?(f.push(h),h=S):h=j}f.push(h)}return f}function km(r,u,s){r.save();let f=40,d=[];const h=k=>`bold ${k}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(r.font=h(f),d=cs(r,u,820),d.length*f*1.25<600)break;f-=2}while(f>22);const S=d.length*f*1.25;let j=Math.max(250,600-S/2);s()>.5&&(r.save(),r.translate(C/2,j+S/2),r.rotate(Q(s,-.03,.03)),r.fillStyle="rgba(255,247,140,.88)",r.fillRect(-450,-S/2-30,900,S+60),r.restore());const x=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];r.textAlign="center",r.textBaseline="top",r.lineJoin="round",d.forEach((k,N)=>{k&&(r.lineWidth=Math.max(5,f/6),r.strokeStyle="#000",r.strokeText(k,C/2,j),r.fillStyle=x[N%x.length],r.fillText(k,C/2,j)),j+=f*1.25}),r.restore()}const wc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function jm(r,u,s){const[f,d,h]=_e(s,wc[u]??wc.aniversario),S=430,j=170,x=Q(s,30,C-S-30),k=_e(s,[Q(s,200,260),Q(s,820,880)]);r.save(),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(x+8,k+8,S,j),r.fillStyle="#d4d0c8",r.fillRect(x,k,S,j),r.strokeStyle="#fff",r.lineWidth=3,r.strokeRect(x+1.5,k+1.5,S-3,j-3);const N=r.createLinearGradient(x,0,x+S,0);N.addColorStop(0,"#0a246a"),N.addColorStop(1,"#a6caf0"),r.fillStyle=N,r.fillRect(x+4,k+4,S-8,30),r.fillStyle="#fff",r.font="bold 18px Tahoma, Verdana, sans-serif",r.textBaseline="middle",r.fillText(f,x+12,k+19),r.fillStyle="#c00",r.beginPath(),r.arc(x+40,k+80,18,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 24px Arial",r.textAlign="center",r.fillText("×",x+40,k+81),r.textAlign="left",r.fillStyle="#000",r.font="19px Tahoma, Verdana, sans-serif",r.fillText(d,x+72,k+70),r.fillText(h,x+72,k+96),r.fillStyle="#d4d0c8",r.fillRect(x+S/2-45,k+j-44,90,32),r.strokeStyle="#000",r.lineWidth=2,r.strokeRect(x+S/2-45,k+j-44,90,32),r.fillStyle="#000",r.textAlign="center",r.fillText("OK",x+S/2,k+j-28),r.restore()}function Cm(r,u,s,f){const d=`${s}_${u.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(Q(f,2,9))}).jpg`;r.save(),r.font='18px "Courier New", monospace',r.fillStyle="rgba(0,0,0,.55)",r.translate(Q(f,20,380),C-24),r.rotate(Q(f,-.04,.04)),r.fillText(d,0,0),r.restore()}const Sc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"],bomdia:["☕","🌞","🌻"]};async function Em(r){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"'].map(h=>document.fonts.load(h).catch(()=>null)));const u=wm(r.seed),s=document.createElement("canvas");s.width=s.height=C;const f=s.getContext("2d");ts.clear(),ds.length=0,Gr=r.ocasiao,os=r.categoria;const d=r.genero??_e(u,bm);return d==="bomdia"?await Dm(f,r,u):d==="excursao"?await Om(f,r,u):d==="meme"?await Hm(f,r,u):await Nm(f,r,u),s.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function Nm(r,u,s){const f=u.ocasiao==="natal"&&s()>.3?bc.natal:bc.comum;_e(s,f)(r,s);const d=[...Kr[u.vibe??"gratidao-maxima"]??Kr["gratidao-maxima"]];s()>.5&&d.push("sistema");const h=new Set,S=d.map(A=>{const R=Yr.filter(q=>q.modo===A&&!h.has(q.arquivo)),I=_e(s,R.length?R:Yr);return h.add(I.arquivo),I}),j=await Promise.all(S.map(A=>bo(`./achados/${A.arquivo}`).catch(()=>null)));j[0]&&s()>.55&&(r.save(),r.globalAlpha=.3,r.drawImage(j[0],0,0,C,C),r.restore());const x=[[Q(s,-60,60),Q(s,230,330)],[Q(s,C-330,C-200),Q(s,220,320)],[Q(s,-40,120),Q(s,C-360,C-260)],[Q(s,C-360,C-220),Q(s,C-380,C-240)]];for(let A=0;A<j.length;A++){const R=j[A];if(!R)continue;const I=S[A],q=Q(s,200,320)*(s()>.8?1.35:1),oe=s()>.75?Q(s,.7,1.4):1,H=q*I.h/I.w*oe,G=await es(R,I.w,I.h,Math.floor(Q(s,2,7)),s),[J,Y]=x[A%x.length],te=mt(J+q/2,q/2)-q/2,me=mt(Y+H/2,H/2)-H/2;Sm(r,G,te,me,q,H,Q(s,-.08,.08),s)}const k=Math.round(Q(s,170,250)),N=document.createElement("canvas");N.width=N.height=k;const _=N.getContext("2d");_.fillStyle="#fff",_.fillRect(0,0,k,k),_.font=`${Math.round(k*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(_e(s,Sc[u.ocasiao]??Sc.aniversario),k/2,k/2+k*.05);const E=await es(N,k,k,Math.floor(Q(s,2,4)),s);r.save(),r.translate(Q(s,140,C-140),Q(s,C-200,C-130)),r.rotate(Q(s,-.25,.25)),r.drawImage(E,-k/2,-k/2,k,k),r.restore(),s()>.35&&jm(r,u.ocasiao,s),ns(r,u.titulo,C/2,140,C-80,100,s,Q(s,-.07,.05)),km(r,u.mensagem,s),Cm(r,u.nome,u.ocasiao,s)}function Fm(r,u,s){const f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0,u,s);const h=d.getImageData(0,0,u,s),S=h.data,j=new Uint8Array(u*s),x=[],k=E=>S[E*4]>228&&S[E*4+1]>228&&S[E*4+2]>228;for(let E=0;E<u;E++)x.push(E,(s-1)*u+E);for(let E=0;E<s;E++)x.push(E*u,E*u+u-1);let N=0;for(;x.length;){const E=x.pop();if(j[E]||!k(E))continue;j[E]=1,S[E*4+3]=0,N++;const A=E%u,R=E/u|0;A>0&&x.push(E-1),A<u-1&&x.push(E+1),R>0&&x.push(E-u),R<s-1&&x.push(E+u)}if(N>u*s*.08)return d.putImageData(h,0,0),f;d.clearRect(0,0,u,s),d.drawImage(r,0,0,u,s),d.globalCompositeOperation="destination-in";const _=d.createRadialGradient(u/2,s/2,Math.min(u,s)*.3,u/2,s/2,Math.min(u,s)*.5);return _.addColorStop(0,"rgba(0,0,0,1)"),_.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(u/2,s/2),d.scale(u/Math.min(u,s),s/Math.min(u,s)),d.translate(-u/2,-s/2),d.fillStyle=_,d.fillRect(0,0,u,s),d.restore(),d.globalCompositeOperation="source-over",f}function zm(r){const u=r.naturalWidth,s=r.naturalHeight,f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,u,s),d.globalCompositeOperation="destination-out";const h=d.createLinearGradient(0,s*.74,0,s);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=h,d.fillRect(0,s*.74,u,s*.26),f}async function Bc(r,u,s,f){const d=[...f];for(let h=0;h<(u.extras??0)&&d.length;h++){const S=await Wo(s,Ot(u),1);if(!S)continue;const j=Q(s,160,210);let x=null;for(const A of[1,.8]){const R=Math.min(240,j*S.h/S.w)*A,I=R*S.w/S.h,oe=d.map((H,G)=>G).sort(()=>s()-.5).find(H=>Am(mt(d[H][0],I/2,20),mt(d[H][1],R/2,20),I,R));if(oe!==void 0){x=[mt(d[oe][0],I/2,20),mt(d[oe][1],R/2,20),I,R],d.splice(oe,1);break}}if(!x)continue;const[k,N,_,E]=x;Xr(k,N,_,E),r.save(),r.translate(k,N),r.rotate(Q(s,-.1,.1)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=14,r.drawImage(S.im,-_/2,-E/2,_,E),r.restore()}}async function Mm(r,u){const s=Yr.filter(S=>u.includes(S.modo)&&S.w>=300),f=_e(r,s.length?s:Yr),d=await bo(`./achados/${f.arquivo}`).catch(()=>null);if(!d)return null;const h=await es(d,f.w,f.h,1,r);return{w:f.w,h:f.h,im:Fm(h,f.w,f.h)}}const ts=new Set;let Gr="",os;const ds=[];function Xr(r,u,s,f){ds.push({x0:r-s/2,y0:u-f/2,x1:r+s/2,y1:u+f/2})}function Am(r,u,s,f,d=24){return ds.every(h=>r+s/2+d<=h.x0||r-s/2-d>=h.x1||u+f/2+d<=h.y0||u-f/2-d>=h.y1)}async function Wo(r,u,s=1){{const f=ym.filter(N=>(!N.ocasiao||N.ocasiao===Gr)&&N.foraDe!==Gr&&!ts.has(N.arquivo)),d=os?f.filter(N=>N.categoria===os):f,h=d.length?d:f,S=h.filter(N=>N.ocasiao===Gr),j=h.filter(N=>u.includes(N.modo)),x=S.length&&r()<.5?S:j.length?j:h,k=_e(r,x);if(k){ts.add(k.arquivo);const N=await bo(`./figurinhas/${k.arquivo}`).catch(()=>null);if(N)return{w:N.naturalWidth,h:N.naturalHeight,im:zm(N)}}}return Mm(r,u)}function Ot(r){return Kr[r.vibe??"gratidao-maxima"]??Kr["gratidao-maxima"]}const Pm=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function fs(r,u){const s=_e(u,Pm),f=r.createLinearGradient(0,0,0,C);s.forEach((d,h)=>f.addColorStop(h/(s.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}const kc=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"},{arquivo:"office-dwight-grito.jpg",ocasiao:"bomdia"},{arquivo:"office-michael-calma.jpg",ocasiao:"bomdia"},{arquivo:"office-simulado-incendio.jpg",ocasiao:"bomdia"},{arquivo:"office-jim-mesa.jpg",ocasiao:"bomdia"},{arquivo:"office-kelly-tedio.jpg",ocasiao:"bomdia"},{arquivo:"office-reuniao.jpg",ocasiao:"bomdia"},{arquivo:"office-andy-parede.jpg",ocasiao:"bomdia"},{arquivo:"office-angela-gato.jpg",ocasiao:"bomdia"},{arquivo:"office-dwight-fumar.jpg",ocasiao:"bomdia"}],_m=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function Hc(r,u,s){const f=kc.filter(G=>G.ocasiao===u.ocasiao),d=kc.filter(G=>!G.ocasiao),h=f.length&&s()<.6?f:d,S=_e(s,h),j=await bo(`./fundos/${S.arquivo}`).catch(()=>null);if(!j)return!1;const x=Math.max(C/j.naturalWidth,C/j.naturalHeight),k=j.naturalWidth*x,N=j.naturalHeight*x;r.drawImage(j,(C-k)/2,(C-N)/2,k,N);const _=r.getImageData(0,0,C,C),E=_.data,A=Q(s,1.6,2.1),R=1.15;for(let G=0;G<E.length;G+=4){const J=.299*E[G]+.587*E[G+1]+.114*E[G+2];for(let Y=0;Y<3;Y++){const te=(J+(E[G+Y]-J)*A-128)*R+128;E[G+Y]=te<0?0:te>255?255:te}}r.putImageData(_,0,0);const[I,q]=_e(s,_m),oe=r.createLinearGradient(0,0,C*Q(s,.3,1),C);oe.addColorStop(0,I),oe.addColorStop(1,q),r.save(),r.globalCompositeOperation="color",r.globalAlpha=.35,r.fillStyle=oe,r.fillRect(0,0,C,C),r.globalCompositeOperation="soft-light",r.globalAlpha=.9,r.fillStyle=oe,r.fillRect(0,0,C,C),r.globalCompositeOperation="screen",r.globalAlpha=.18,r.fillStyle=I,r.fillRect(0,0,C,C),r.restore();const H=r.createRadialGradient(C/2,C*.45,20,C/2,C*.45,C*.55);return H.addColorStop(0,"rgba(255,255,255,.25)"),H.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=H,r.fillRect(0,0,C,C),!0}const Zr=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function ps(r,u,s,f,d,h,S=.14){const j=Math.max(4,Math.round(d*S));r.save(),r.lineJoin="round",r.fillStyle=h.lado,r.strokeStyle=h.borda,r.lineWidth=d/9;for(let E=j;E>=1;E--)r.strokeText(u,s+E*.6,f+E),r.fillText(u,s+E*.6,f+E);const x=r.measureText(u),k=f-(x.actualBoundingBoxAscent||d*.8),N=f+(x.actualBoundingBoxDescent||d*.1),_=r.createLinearGradient(0,k,0,N);h.cores.forEach((E,A)=>_.addColorStop(A/Math.max(1,h.cores.length-1),E)),r.lineWidth=d/9,r.strokeStyle=h.borda,r.strokeText(u,s,f),r.fillStyle=_,r.fillText(u,s,f),r.restore()}function ns(r,u,s,f,d,h,S,j=0){const x=_e(S,Zr);let k=h;const N=_=>`${_}px "Luckiest Guy", Impact, sans-serif`;for(r.save(),r.font=N(k);r.measureText(u).width>d&&k>36;)k-=3,r.font=N(k);return r.translate(s,f),r.rotate(j),r.textAlign="center",r.textBaseline="alphabetic",r.shadowColor="rgba(255,255,255,.55)",r.shadowBlur=30,ps(r,u,0,k*.35,k,x),r.restore(),k}function Jr(r,u,s,f,d,h,S){r.lineJoin="round",r.lineWidth=S,r.strokeStyle=h,r.strokeText(u,s,f),r.fillStyle=d,r.fillText(u,s,f)}function Tm(r,u,s,f,d,h,S=Zr[0]){r.save(),r.font=`${h}px "Luckiest Guy", Impact, sans-serif`;const j=r.measureText(u).width;let x=-Math.PI/2-j/d/2;r.textAlign="center",r.textBaseline="middle";for(const k of u){const N=r.measureText(k).width;x+=N/d/2,r.save(),r.translate(s+d*Math.cos(x),f+d*Math.sin(x)),r.rotate(x+Math.PI/2),ps(r,k,0,0,h,S,.1),r.restore(),x+=N/d/2}r.restore()}function Vc(r,u,s,f,d,h,S=1.2){let j=h,x=[];do{if(r.font=s(j),x=cs(r,u,f),x.length*j*S<=d)break;j-=2}while(j>18);return{linhas:x,tam:j,alt:x.length*j*S}}function Rm(r,u,s,f,d,h=0){r.save(),r.translate(s,f),r.rotate(h),r.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(u,0,0),r.restore()}function qm(r,u,s,f="rgba(255,255,255,.85)"){r.save(),r.font="bold 20px Arial, sans-serif",r.textAlign="center",r.fillStyle=f,r.fillText(`@simulador_de_afeto / @rh_${u.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,C/2,s),r.restore()}async function Dm(r,u,s){if(s()<.55&&await Hc(r,u,s)||fs(r,s),s()<.45){const A=await bo("./figurinhas/arco-iris.webp").catch(()=>null);A&&(r.save(),r.globalAlpha=.85,r.drawImage(A,Q(s,-200,0),Q(s,120,260),C*1.2,C*1.2*(A.naturalHeight/A.naturalWidth)),r.restore())}const d=s()>.5,h=await Wo(s,[Ot(u)[0]]);if(h){const A=Q(s,230,290),R=Math.min(C*.5,A*h.h/h.w),I=R*h.w/h.h,q=mt(d?0:C,I/2,Q(s,24,44)),oe=mt(Q(s,.24,.38)*C+R/2,R/2,30);Xr(q,oe,I,R),r.save(),r.translate(q,oe),r.rotate(Q(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.9)",r.shadowBlur=24,r.drawImage(h.im,-I/2,-R/2,I,R),r.restore()}const S=await Wo(s,[Ot(u)[1]],1);if(S){const A=Q(s,220,290),R=A*S.w/S.h,I=mt(d?C-Q(s,0,60)-R/2:Q(s,0,60)+R/2,R/2,30),q=mt(C-A/2-40,A/2,30);Xr(I,q,R,A),r.save(),r.translate(I,q),r.rotate(Q(s,-.08,.08)),r.drawImage(S.im,-R/2,-A/2,R,A),r.restore()}await Bc(r,u,s,[[0,C*.62],[C,C*.62],[0,C-100],[C,C-100]]);let j=88;for(r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;r.measureText(u.titulo).width>1150&&j>50;)j-=4,r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;Tm(r,u.titulo,C/2,840,720,j,_e(s,Zr));const x=A=>`${A}px Lobster, cursive`,{linhas:k,tam:N,alt:_}=Vc(r,u.mensagem,x,640,520,54,1.18);let E=Math.max(300,640-_/2);r.textAlign="center",r.textBaseline="top",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10;for(const A of k)A&&Jr(r,A,C/2,E,"#fff","#1a1a1a",Math.max(6,N/5)),E+=N*1.18;r.restore(),qm(r,u,C-18,"rgba(255,255,255,.9)")}const jc={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},bomdia:{destino:()=>["a Daily","das 8h"],data:"TODO DIA ÚTIL",saida:"SAÍDA: 7H45 EM PONTO",parada:"Parada única: café da copa (se ainda tiver)"},aniversario:{destino:r=>["o Parabéns",`de ${r}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function Om(r,u,s){const f=jc[u.ocasiao]??jc.aniversario,d=u.nome.trim().split(/\s+/)[0]||"Colega";fs(r,s),r.fillStyle="#1d4fd8",r.fillRect(0,0,C,140),r.fillStyle="#ffffff",r.fillRect(0,140,C,6),r.font="112px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowOffsetX=5,r.shadowOffsetY=5,r.shadowBlur=4,r.fillStyle="#fff",r.fillText("EXCURSÃO PARA",C/2,76),r.restore();const[h,S]=f.destino(d),j=Q(s,-.05,.02);ns(r,h,C/2,215,C-120,84,s,j),ns(r,S,C/2,315,C-120,92,s,j);const x=await Wo(s,[Ot(u)[0],Ot(u)[1]],.9);if(x){const be=Math.min(520,470*x.w/x.h);r.drawImage(x.im,30,390,be,470)}Rm(r,_e(s,["🚌","🚐"]),C-95,280,110,Q(s,-.15,.1));const k=470,N=580,_=840,A=u.mensagem.split(/\n\s*\n/).map(ae=>ae.replace(/\n/g," ").trim()).filter(Boolean).map(ae=>`✅ ${ae}`).join(`
`),R=ae=>`bold ${ae}px Arial, Helvetica, sans-serif`,{linhas:I,tam:q,alt:oe}=Vc(r,A,R,N-48,350,40,1.22),H=oe+100,G=_-H;r.save(),r.fillStyle="rgba(255,255,255,.93)",r.strokeStyle="#1d4fd8",r.lineWidth=6,r.beginPath(),r.roundRect(k,G,N,H,18),r.fill(),r.stroke(),r.fillStyle="#1d4fd8",r.font="40px Anton, Impact, sans-serif",r.textAlign="left",r.textBaseline="top",r.fillText("PROGRAMAÇÃO:",k+24,G+16);let J=G+72;r.fillStyle="#10204a";const Y=await bo("./icones/check.png").catch(()=>null);for(const ae of I){if(r.font=R(q),Y&&ae.startsWith("✅ ")){const be=Math.round(q*1.05),ue=r.measureText("✅ ").width;r.imageSmoothingEnabled=!1,r.drawImage(Y,k+24,J-q*.02,be,be),r.imageSmoothingEnabled=!0,r.fillText(ae.slice(2).trimStart(),k+24+Math.max(ue,be+q*.25),J)}else r.fillText(ae,k+24,J);J+=q*1.22}r.restore(),r.fillStyle="#ffd21f",r.fillRect(0,860,C,150),r.fillStyle="#1d4fd8",r.fillRect(520,880,6,110),r.textAlign="center",r.textBaseline="middle",r.font="64px Anton, Impact, sans-serif";let te=64;for(;r.measureText(f.data).width>470&&te>36;)te-=4,r.font=`${te}px Anton, Impact, sans-serif`;Jr(r,f.data,265,912,"#d81b1b","#fff",6),r.font="44px Anton, Impact, sans-serif",r.fillStyle="#10204a",r.fillText("ATÉ E VOLTA",265,975),r.font="46px Anton, Impact, sans-serif",r.fillStyle="#10204a";let me=46;for(;r.measureText(f.saida).width>500&&me>28;)me-=2,r.font=`${me}px Anton, Impact, sans-serif`;r.fillText(f.saida,800,935),r.fillStyle="#ffe98a",r.fillRect(0,1010,C,70),r.fillStyle="#d81b1b",r.fillRect(0,1010,C,4),r.font='bold 28px "Arial Narrow", Arial, sans-serif',r.fillStyle="#b3121b";let re=28;for(;r.measureText(f.parada).width>C-40&&re>18;)re-=1,r.font=`bold ${re}px "Arial Narrow", Arial, sans-serif`;r.fillText(f.parada,C/2,1046)}function Im(r,u){r.fillStyle="#fff6c8",r.fillRect(0,0,C,C);const s=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let f=0;f<7;f++){const d=Q(u,0,C),h=Q(u,0,C),S=Q(u,300,620),j=r.createRadialGradient(d,h,0,d,h,S);j.addColorStop(0,_e(u,s)),j.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=j,r.fillRect(0,0,C,C)}}function Lm(r,u){const s=Q(u,-.6,.6),f=r.createLinearGradient(0,C/2-Math.tan(s)*C/2,C,C/2+Math.tan(s)*C/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,h,S)=>f.addColorStop(h/(S.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}function Cc(r,u,s){const f=document.createElement("canvas");return f.width=f.height=s,u(f.getContext("2d")),r.createPattern(f,"repeat")}const $c={glitter:{fonte:r=>`${r}px Lobster, cursive`,desenhar:(r,u,s,f,d,h)=>{const S=_e(h,[["#ff3fa4","#ffd1ec"],["#c04bff","#f1d6ff"],["#ffcc00","#fff6c0"]]),j=Cc(r,x=>{x.fillStyle=S[0],x.fillRect(0,0,24,24);for(let k=0;k<14;k++)x.fillStyle=k%3?S[1]:"#fff",x.fillRect(Math.random()*24,Math.random()*24,2,2)},24);r.save(),r.lineJoin="round",r.shadowColor="rgba(80,0,40,.55)",r.shadowBlur=8,r.shadowOffsetY=4,r.lineWidth=d/5,r.strokeStyle="#fff",r.strokeText(u,s,f),r.shadowColor="transparent",r.lineWidth=d/14,r.strokeStyle="#7a0044",r.strokeText(u,s,f),r.fillStyle=j,r.fillText(u,s,f),r.restore()}},xadrez:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,h)=>{const[S,j]=_e(h,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),x=Cc(r,k=>{k.fillStyle=S,k.fillRect(0,0,8,8),k.fillStyle=j,k.fillRect(0,0,4,4),k.fillRect(4,4,4,4)},8);r.save(),r.lineJoin="round",r.lineWidth=d/6,r.strokeStyle="#1a1a1a",r.strokeText(u,s+3,f+4),r.strokeText(u,s,f),r.fillStyle=x,r.fillText(u,s,f),r.restore()}},wordart:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,h)=>ps(r,u,s,f,d,_e(h,Zr),.16)},arcoiris:{fonte:r=>`900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{const h=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];r.save(),r.textAlign="left";let S=s-r.measureText(u).width/2;r.shadowColor="rgba(255,255,255,.95)",r.shadowBlur=18,[...u].forEach((j,x)=>{r.fillStyle=h[x%h.length],r.fillText(j,S,f),S+=r.measureText(j).width}),r.restore()}},serif:{fonte:r=>`bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff",r.shadowBlur=d/3;const h=r.createLinearGradient(0,f-d,0,f);h.addColorStop(0,"#6fa8ff"),h.addColorStop(1,"#2a5bb8"),r.fillStyle=h,r.fillText(u,s,f),r.fillText(u,s,f),r.restore()}},comic:{fonte:r=>`bold ${r}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(r,u,s,f,d)=>Jr(r,u,s,f,"#fff","#111",d/6)},neon:{fonte:r=>`bold ${r}px Arial, Helvetica, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff200",r.shadowBlur=d/2,r.fillStyle="#fff200",r.fillText(u,s,f),r.fillText(u,s,f),r.shadowBlur=0,r.lineWidth=2,r.strokeStyle="#7a6a00",r.strokeText(u,s,f),r.restore()}},amarelaAzul:{fonte:r=>`italic bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>Jr(r,u,s,f,"#fff200","#0b2cff",d/5)},onda:{fonte:r=>`italic 900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.textAlign="left",r.lineJoin="round";let h=s-r.measureText(u).width/2;[...u].forEach((S,j)=>{const x=Math.sin(j/2.2)*d*.12;r.lineWidth=d/6,r.strokeStyle="#fff",r.strokeText(S,h,f+x),r.fillStyle="#1e7bff",r.fillText(S,h,f+x),h+=r.measureText(S).width}),r.restore()}}},Bm=Object.keys($c);async function Hm(r,u,s){const f=s(),d=f>=.1&&f<.2;f<.1?Im(r,s):d?Lm(r,s):f>=.2&&f<.4&&await Hc(r,u,s)||fs(r,s);const h=Bm.filter(Y=>!(d&&(Y==="neon"||Y==="arcoiris"))),S=s()>.5?1:-1,j=[{esq:S>0,y:Q(s,.42,.62)},{esq:S<0,y:Q(s,.18,.34)}];[await Wo(s,[Ot(u)[0]],.95),await Wo(s,[Ot(u)[1],Ot(u)[2]??Ot(u)[1]],.95)].forEach((Y,te)=>{if(!Y)return;const me=te===0?Q(s,250,300):Q(s,210,250),re=Math.min(C*.5,me*Y.h/Y.w),ae=re*Y.w/Y.h,be=mt(j[te].esq?0:C,ae/2,Q(s,20,40)),ue=mt(j[te].y*C+re/2,re/2,30);Xr(be,ue,ae,re),r.save(),r.translate(be,ue),r.rotate(Q(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=18,r.drawImage(Y.im,-ae/2,-re/2,ae,re),r.restore()}),await Bc(r,u,s,[[0,C-100],[C,C-100],[0,90],[C,90]]);const k=u.mensagem.split(/\n\s*\n/).map(Y=>Y.replace(/\n/g," ").trim()).filter(Boolean),N=k.length>2?[k[0],k[k.length-1]]:k,_=`${u.titulo}
${N.join(`
`)}`,E=C-340;let A=84,R=[];const I=Y=>`bold ${Y}px Arial, sans-serif`;do{if(r.font=I(A),R=cs(r,_,E*.92).filter(Boolean),R.length*A*1.22+A*1.4<=C-150)break;A-=2}while(A>26);let q=-1,oe=1/0;R.forEach((Y,te)=>{te>0&&Y.length<oe&&Y.length>3&&(oe=Y.length,q=te)});let H="";const G=R.length*A*1.22+(q>=0?A*.5:0);let J=Math.max(70,(C-G)/2-20)+A;r.textAlign="center",r.textBaseline="alphabetic",R.forEach((Y,te)=>{let me=te===q?"wordart":_e(s,h.filter(be=>be!==H&&be!=="wordart"));te===0&&(me=_e(s,["glitter","xadrez","wordart"])),H=me;const re=$c[me];let ae=te===q?Math.round(A*1.5):A;for(te===q&&(J+=A*.3),r.font=re.fonte(ae);r.measureText(Y).width>E&&ae>18;)ae-=2,r.font=re.fonte(ae);r.save(),r.translate(C/2,J),r.rotate(Q(s,-.03,.03)),re.desenhar(r,Y,0,0,ae,s),r.restore(),J+=(te===q?ae:A)*1.22}),r.save(),r.font="italic bold 26px Arial, sans-serif",r.textAlign="right",r.fillStyle="rgba(255,255,255,.8)",r.shadowColor="rgba(0,0,0,.4)",r.shadowBlur=4,r.fillText("afeto",C-24,C*.62),r.restore()}const Zi="4iisysmwB_k",Uc=typeof window<"u"&&(window.location.hostname.endsWith("github.io")||window.location.hostname==="localhost"),rs="simulador-vinheta-muda",Vm=4e3,$m=15e3,Um=3e3,Ec=900,as=new Set,Qc=r=>as.forEach(u=>u(r)),Wc=()=>{try{return localStorage.getItem(rs)==="1"}catch{return!1}},Qm=r=>{try{r?localStorage.setItem(rs,"1"):localStorage.removeItem(rs)}catch{}};function Gc(r){!Uc||Wc()||Qc({tipo:"tocar",modo:r})}function Wm(r){Qc({tipo:"parar",modo:r})}function Gm(){const[r,u]=W.useState(null),[s,f]=W.useState(Wc),d=W.useRef(null),h=W.useRef(!1),S=W.useRef(0),j=W.useRef([]),x=W.useRef(null),k=()=>{j.current.forEach(clearTimeout),j.current=[]},N=(H,G)=>{j.current.push(window.setTimeout(G,H))},_=(H,G=[])=>{var J,Y;return(Y=(J=d.current)==null?void 0:J.contentWindow)==null?void 0:Y.postMessage(JSON.stringify({event:"command",func:H,args:G}),"*")},E=()=>{_("seekTo",[0,!0]),_("setVolume",[100]),_("unMute"),_("playVideo"),N(400,()=>_("playVideo")),N(1200,()=>_("playVideo"))},A=H=>{k();const G=()=>{_("pauseVideo"),_("setVolume",[100]),x.current=null,u(null)};if(!H){G();return}const J=9;for(let Y=1;Y<=J;Y++)N(Ec/J*Y,()=>_("setVolume",[Math.round(100*(1-Y/J))]));N(Ec+50,G)},R=H=>{k(),x.current=H,S.current=Date.now(),u(H),h.current?E():N(800,E)};W.useEffect(()=>{const H=G=>{if(G.tipo==="tocar"){if(x.current==="manual")return;R(G.modo),G.modo==="easter"&&N(Um,()=>A(!0)),G.modo==="gerar"&&N($m,()=>A(!0))}else if(!G.modo||G.modo===x.current){const J=G.modo==="gerar"?Math.max(0,Vm-(Date.now()-S.current)):0;k(),N(J,()=>A(!0))}};return as.add(H),()=>{as.delete(H),k()}},[]);const I={position:"fixed",left:12,bottom:12,zIndex:50,display:"flex",alignItems:"center",gap:6,padding:"4px 10px",fontSize:12,fontFamily:"Tahoma, Arial, sans-serif",background:"#c0c0c0",color:"#000",border:"2px outset #fff",cursor:"pointer",textDecoration:"none"};if(!Uc)return c.jsxs("a",{href:`https://www.youtube.com/watch?v=${Zi}`,target:"_blank",rel:"noopener noreferrer",style:I,title:"Abre a vinheta no YouTube",children:[c.jsx(Tp,{size:14})," Vinheta (abre no YouTube)"]});const q=H=>{Qm(H),f(H),H&&r&&A(!1)},oe=typeof window<"u"?encodeURIComponent(window.location.origin):"";return c.jsxs(c.Fragment,{children:[c.jsxs("div",{style:{...I,cursor:"default",gap:10},children:[c.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},title:"Desliga a vinheta do The Office",children:[c.jsx("input",{type:"checkbox",checked:s,onChange:H=>q(H.target.checked)}),"Sem som"]}),r&&c.jsxs("button",{type:"button",onClick:()=>A(!1),style:{display:"flex",alignItems:"center",gap:4,padding:"1px 8px",fontSize:12,background:"#c0c0c0",border:"2px outset #fff",cursor:"pointer"},children:[c.jsx(qp,{size:14})," Parar a vinheta"]})]}),c.jsx("iframe",{ref:d,title:"Vinheta do The Office",src:`https://www.youtube-nocookie.com/embed/${Zi}?enablejsapi=1&playsinline=1&loop=1&playlist=${Zi}&origin=${oe}`,allow:"autoplay; encrypted-media",onLoad:()=>{var H,G;(G=(H=d.current)==null?void 0:H.contentWindow)==null||G.postMessage(JSON.stringify({event:"listening",id:"vinheta"}),"*"),window.setTimeout(()=>{h.current=!0},500)},style:{position:"fixed",width:1,height:1,left:-10,bottom:-10,border:0,opacity:0,pointerEvents:"none"}})]})}function Ym({message:r,messageData:u,onRegenerate:s,onRestart:f}){const[d,h]=W.useState("ecard"),[S,j]=W.useState(!1),[x,k]=W.useState(!1),[N,_]=W.useState("pt"),[E,A]=W.useState(!1),[R,I]=W.useState(()=>Math.floor(Math.random()*1e9)),[q,oe]=W.useState(null),[H,G]=W.useState("sorteio"),[J,Y]=W.useState("sorteio"),[te,me]=W.useState(0),re=qn(u.ocasiao),ae=lm(u);W.useEffect(()=>{let ne=!0;return oe(null),Em({ocasiao:re.id,titulo:re.titulo(u.nome,{dia:u.dia,sorte:R%97/97}),mensagem:re.semNome?um(re.id,r):r,vibe:u.vibeCheck,nome:u.nome,seed:R,genero:H==="sorteio"?void 0:H,categoria:J==="sorteio"?void 0:J,extras:te}).then(xe=>{ne&&oe(xe)}).catch(xe=>console.error("Erro ao montar cartão:",xe)),()=>{ne=!1}},[r,R,H,J,te,re.id,u.nome,u.vibeCheck,u.dia]);const be=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r).then(()=>{j(!0),setTimeout(()=>j(!1),2e3)}).catch(()=>{ue()}):ue()},ue=()=>{const ne=document.createElement("textarea");ne.value=r,ne.style.position="fixed",ne.style.left="-999999px",document.body.appendChild(ne),ne.select();try{document.execCommand("copy"),j(!0),setTimeout(()=>j(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+r)}document.body.removeChild(ne)},st=()=>{I(Math.floor(Math.random()*1e9))},Qe=()=>{if(!q||d!=="ecard")return;A(!0);const ne=document.createElement("a"),xe=u.nome.trim().replace(/\s+/g,"_")||"colega";ne.href=q,ne.download=`${re.id}_${xe}_FINAL(2).jpg`,document.body.appendChild(ne),ne.click(),document.body.removeChild(ne),A(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>_("pt"),className:`lang-button ${N==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>_("en"),className:`lang-button ${N==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(ze,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:f,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>s(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(ze,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(ze,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(ze,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",re.nome,"\\mensagem_",u.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:q?c.jsx("img",{src:q,alt:`Cartão de ${re.nome} para ${u.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img",onLoad:()=>Wm("gerar")}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",re.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",u.nome," ",u.departamento&&`(${u.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:r})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":ae.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(ne,xe)=>c.jsx("span",{className:xe<ae.nota?"cheio":""},xe))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[ae.nota,"/10"]})," ",ae.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>h("ecard")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>h("text")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Cartão de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([ne,xe])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:ne,checked:H===ne,onChange:()=>G(ne)}),c.jsx("span",{children:xe})]},ne))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...vm].map(({id:ne,rotulo:xe})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:ne,checked:J===ne,onChange:()=>{Y(ne),ne==="the-office"&&Gc("easter")}}),c.jsx("span",{children:xe})]},ne))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",H==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([ne,xe])=>c.jsxs("label",{className:"radio-button",style:H==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:ne,checked:te===ne,disabled:H==="excursao",onChange:()=>me(ne)}),c.jsx("span",{children:xe})]},ne))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Qo,{variant:"secondary",onClick:be,children:[S?c.jsx(ss,{className:"w-4 h-4 mr-2"}):c.jsx(gp,{className:"w-4 h-4 mr-2"}),S?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Qo,{variant:"secondary",onClick:st,children:[c.jsx(zp,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Qo,{variant:"critical",onClick:()=>s(),children:[c.jsx(Np,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Qo,{variant:"lucky",onClick:Qe,disabled:E||!q,children:[c.jsx(Sp,{className:"w-4 h-4 mr-2"}),E?"Baixando...":"Baixar Cartão"]}),c.jsxs(Qo,{variant:"secondary",onClick:()=>k(!x),children:[c.jsx(bp,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),x&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(ze,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(ze,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[r.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(ze,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",u.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Km(){const[r,u]=W.useState("splash"),[s,f]=W.useState(null),[d,h]=W.useState(""),[S,j]=W.useState(2),[x,k]=W.useState("natal");W.useEffect(()=>{if(r==="splash"){const E=setTimeout(()=>{u("choice")},11e3);return()=>clearTimeout(E)}if(r==="generating"){const E=setTimeout(()=>{u("result")},1800);return()=>clearTimeout(E)}},[r]);const N=E=>{const A={...E,ocasiao:E.ocasiao??x};Gc("gerar"),j(em(A.vibeCheck)),f(A),h(sm(A)),u("generating")},_=()=>{u("choice"),f(null),h("")};return c.jsxs(c.Fragment,{children:[r!=="splash"&&c.jsx(Gm,{}),r==="splash"&&c.jsx(rp,{}),r==="choice"&&c.jsx(cm,{ocasiao:x,onOcasiaoChange:k,onQuickSetup:()=>u("quick-setup"),onFullSetup:()=>u("full-setup")}),r==="quick-setup"&&c.jsx(hm,{ocasiao:x,onGenerate:N,onBack:()=>u("choice")}),r==="full-setup"&&c.jsx(gm,{ocasiao:x,onGenerate:N,onBack:()=>u("choice")}),r==="generating"&&c.jsx(xm,{acidLevel:S}),r==="result"&&c.jsx(Ym,{message:d,messageData:s,onRegenerate:E=>N(E||s),onRestart:_})]})}op.createRoot(document.getElementById("root")).render(c.jsx(Yf.StrictMode,{children:c.jsx(Km,{})}));
