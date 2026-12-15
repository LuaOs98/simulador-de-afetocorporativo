(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))p(d);new MutationObserver(d=>{for(const g of d)if(g.type==="childList")for(const S of g.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&p(S)}).observe(document,{childList:!0,subtree:!0});function s(d){const g={};return d.integrity&&(g.integrity=d.integrity),d.referrerPolicy&&(g.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?g.credentials="include":d.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function p(d){if(d.ep)return;d.ep=!0;const g=s(d);fetch(d.href,g)}})();function kc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Wi={exports:{}},To={},Gi={exports:{}},ie={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ac;function Df(){if(ac)return ie;ac=1;var r=Symbol.for("react.element"),u=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),S=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),T=Symbol.iterator;function E(x){return x===null||typeof x!="object"?null:(x=T&&x[T]||x["@@iterator"],typeof x=="function"?x:null)}var P={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,B={};function q(x,z,re){this.props=x,this.context=z,this.refs=B,this.updater=re||P}q.prototype.isReactComponent={},q.prototype.setState=function(x,z){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,z,"setState")},q.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function te(){}te.prototype=q.prototype;function Z(x,z,re){this.props=x,this.context=z,this.refs=B,this.updater=re||P}var se=Z.prototype=new te;se.constructor=Z,R(se,q.prototype),se.isPureReactComponent=!0;var ne=Array.isArray,X=Object.prototype.hasOwnProperty,J={current:null},me={key:!0,ref:!0,__self:!0,__source:!0};function ae(x,z,re){var le,de={},fe=null,ve=null;if(z!=null)for(le in z.ref!==void 0&&(ve=z.ref),z.key!==void 0&&(fe=""+z.key),z)X.call(z,le)&&!me.hasOwnProperty(le)&&(de[le]=z[le]);var he=arguments.length-2;if(he===1)de.children=re;else if(1<he){for(var ke=Array(he),nt=0;nt<he;nt++)ke[nt]=arguments[nt+2];de.children=ke}if(x&&x.defaultProps)for(le in he=x.defaultProps,he)de[le]===void 0&&(de[le]=he[le]);return{$$typeof:r,type:x,key:fe,ref:ve,props:de,_owner:J.current}}function oe(x,z){return{$$typeof:r,type:x.type,key:z,ref:x.ref,props:x.props,_owner:x._owner}}function be(x){return typeof x=="object"&&x!==null&&x.$$typeof===r}function ue(x){var z={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(re){return z[re]})}var st=/\/+/g;function Qe(x,z){return typeof x=="object"&&x!==null&&x.key!=null?ue(""+x.key):z.toString(36)}function ee(x,z,re,le,de){var fe=typeof x;(fe==="undefined"||fe==="boolean")&&(x=null);var ve=!1;if(x===null)ve=!0;else switch(fe){case"string":case"number":ve=!0;break;case"object":switch(x.$$typeof){case r:case u:ve=!0}}if(ve)return ve=x,de=de(ve),x=le===""?"."+Qe(ve,0):le,ne(de)?(re="",x!=null&&(re=x.replace(st,"$&/")+"/"),ee(de,z,re,"",function(nt){return nt})):de!=null&&(be(de)&&(de=oe(de,re+(!de.key||ve&&ve.key===de.key?"":(""+de.key).replace(st,"$&/")+"/")+x)),z.push(de)),1;if(ve=0,le=le===""?".":le+":",ne(x))for(var he=0;he<x.length;he++){fe=x[he];var ke=le+Qe(fe,he);ve+=ee(fe,z,re,ke,de)}else if(ke=E(x),typeof ke=="function")for(x=ke.call(x),he=0;!(fe=x.next()).done;)fe=fe.value,ke=le+Qe(fe,he++),ve+=ee(fe,z,re,ke,de);else if(fe==="object")throw z=String(x),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ve}function xe(x,z,re){if(x==null)return x;var le=[],de=0;return ee(x,le,"","",function(fe){return z.call(re,fe,de++)}),le}function Ye(x){if(x._status===-1){var z=x._result;z=z(),z.then(function(re){(x._status===0||x._status===-1)&&(x._status=1,x._result=re)},function(re){(x._status===0||x._status===-1)&&(x._status=2,x._result=re)}),x._status===-1&&(x._status=0,x._result=z)}if(x._status===1)return x._result.default;throw x._result}var Ne={current:null},D={transition:null},G={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:D,ReactCurrentOwner:J};function I(){throw Error("act(...) is not supported in production builds of React.")}return ie.Children={map:xe,forEach:function(x,z,re){xe(x,function(){z.apply(this,arguments)},re)},count:function(x){var z=0;return xe(x,function(){z++}),z},toArray:function(x){return xe(x,function(z){return z})||[]},only:function(x){if(!be(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},ie.Component=q,ie.Fragment=s,ie.Profiler=d,ie.PureComponent=Z,ie.StrictMode=p,ie.Suspense=v,ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,ie.act=I,ie.cloneElement=function(x,z,re){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var le=R({},x.props),de=x.key,fe=x.ref,ve=x._owner;if(z!=null){if(z.ref!==void 0&&(fe=z.ref,ve=J.current),z.key!==void 0&&(de=""+z.key),x.type&&x.type.defaultProps)var he=x.type.defaultProps;for(ke in z)X.call(z,ke)&&!me.hasOwnProperty(ke)&&(le[ke]=z[ke]===void 0&&he!==void 0?he[ke]:z[ke])}var ke=arguments.length-2;if(ke===1)le.children=re;else if(1<ke){he=Array(ke);for(var nt=0;nt<ke;nt++)he[nt]=arguments[nt+2];le.children=he}return{$$typeof:r,type:x.type,key:de,ref:fe,props:le,_owner:ve}},ie.createContext=function(x){return x={$$typeof:S,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:g,_context:x},x.Consumer=x},ie.createElement=ae,ie.createFactory=function(x){var z=ae.bind(null,x);return z.type=x,z},ie.createRef=function(){return{current:null}},ie.forwardRef=function(x){return{$$typeof:j,render:x}},ie.isValidElement=be,ie.lazy=function(x){return{$$typeof:N,_payload:{_status:-1,_result:x},_init:Ye}},ie.memo=function(x,z){return{$$typeof:k,type:x,compare:z===void 0?null:z}},ie.startTransition=function(x){var z=D.transition;D.transition={};try{x()}finally{D.transition=z}},ie.unstable_act=I,ie.useCallback=function(x,z){return Ne.current.useCallback(x,z)},ie.useContext=function(x){return Ne.current.useContext(x)},ie.useDebugValue=function(){},ie.useDeferredValue=function(x){return Ne.current.useDeferredValue(x)},ie.useEffect=function(x,z){return Ne.current.useEffect(x,z)},ie.useId=function(){return Ne.current.useId()},ie.useImperativeHandle=function(x,z,re){return Ne.current.useImperativeHandle(x,z,re)},ie.useInsertionEffect=function(x,z){return Ne.current.useInsertionEffect(x,z)},ie.useLayoutEffect=function(x,z){return Ne.current.useLayoutEffect(x,z)},ie.useMemo=function(x,z){return Ne.current.useMemo(x,z)},ie.useReducer=function(x,z,re){return Ne.current.useReducer(x,z,re)},ie.useRef=function(x){return Ne.current.useRef(x)},ie.useState=function(x){return Ne.current.useState(x)},ie.useSyncExternalStore=function(x,z,re){return Ne.current.useSyncExternalStore(x,z,re)},ie.useTransition=function(){return Ne.current.useTransition()},ie.version="18.3.1",ie}var ic;function os(){return ic||(ic=1,Gi.exports=Df()),Gi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sc;function Of(){if(sc)return To;sc=1;var r=os(),u=Symbol.for("react.element"),s=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function S(j,v,k){var N,T={},E=null,P=null;k!==void 0&&(E=""+k),v.key!==void 0&&(E=""+v.key),v.ref!==void 0&&(P=v.ref);for(N in v)p.call(v,N)&&!g.hasOwnProperty(N)&&(T[N]=v[N]);if(j&&j.defaultProps)for(N in v=j.defaultProps,v)T[N]===void 0&&(T[N]=v[N]);return{$$typeof:u,type:j,key:E,ref:P,props:T,_owner:d.current}}return To.Fragment=s,To.jsx=S,To.jsxs=S,To}var lc;function Lf(){return lc||(lc=1,Wi.exports=Of()),Wi.exports}var c=Lf(),Y=os();const If=kc(Y);var Qr={},Yi={exports:{}},tt={},Ki={exports:{}},Xi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uc;function Bf(){return uc||(uc=1,(function(r){function u(D,G){var I=D.length;D.push(G);e:for(;0<I;){var x=I-1>>>1,z=D[x];if(0<d(z,G))D[x]=G,D[I]=z,I=x;else break e}}function s(D){return D.length===0?null:D[0]}function p(D){if(D.length===0)return null;var G=D[0],I=D.pop();if(I!==G){D[0]=I;e:for(var x=0,z=D.length,re=z>>>1;x<re;){var le=2*(x+1)-1,de=D[le],fe=le+1,ve=D[fe];if(0>d(de,I))fe<z&&0>d(ve,de)?(D[x]=ve,D[fe]=I,x=fe):(D[x]=de,D[le]=I,x=le);else if(fe<z&&0>d(ve,I))D[x]=ve,D[fe]=I,x=fe;else break e}}return G}function d(D,G){var I=D.sortIndex-G.sortIndex;return I!==0?I:D.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;r.unstable_now=function(){return g.now()}}else{var S=Date,j=S.now();r.unstable_now=function(){return S.now()-j}}var v=[],k=[],N=1,T=null,E=3,P=!1,R=!1,B=!1,q=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,Z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function se(D){for(var G=s(k);G!==null;){if(G.callback===null)p(k);else if(G.startTime<=D)p(k),G.sortIndex=G.expirationTime,u(v,G);else break;G=s(k)}}function ne(D){if(B=!1,se(D),!R)if(s(v)!==null)R=!0,Ye(X);else{var G=s(k);G!==null&&Ne(ne,G.startTime-D)}}function X(D,G){R=!1,B&&(B=!1,te(ae),ae=-1),P=!0;var I=E;try{for(se(G),T=s(v);T!==null&&(!(T.expirationTime>G)||D&&!ue());){var x=T.callback;if(typeof x=="function"){T.callback=null,E=T.priorityLevel;var z=x(T.expirationTime<=G);G=r.unstable_now(),typeof z=="function"?T.callback=z:T===s(v)&&p(v),se(G)}else p(v);T=s(v)}if(T!==null)var re=!0;else{var le=s(k);le!==null&&Ne(ne,le.startTime-G),re=!1}return re}finally{T=null,E=I,P=!1}}var J=!1,me=null,ae=-1,oe=5,be=-1;function ue(){return!(r.unstable_now()-be<oe)}function st(){if(me!==null){var D=r.unstable_now();be=D;var G=!0;try{G=me(!0,D)}finally{G?Qe():(J=!1,me=null)}}else J=!1}var Qe;if(typeof Z=="function")Qe=function(){Z(st)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,xe=ee.port2;ee.port1.onmessage=st,Qe=function(){xe.postMessage(null)}}else Qe=function(){q(st,0)};function Ye(D){me=D,J||(J=!0,Qe())}function Ne(D,G){ae=q(function(){D(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_continueExecution=function(){R||P||(R=!0,Ye(X))},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return s(v)},r.unstable_next=function(D){switch(E){case 1:case 2:case 3:var G=3;break;default:G=E}var I=E;E=G;try{return D()}finally{E=I}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(D,G){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var I=E;E=D;try{return G()}finally{E=I}},r.unstable_scheduleCallback=function(D,G,I){var x=r.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?x+I:x):I=x,D){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=I+z,D={id:N++,callback:G,priorityLevel:D,startTime:I,expirationTime:z,sortIndex:-1},I>x?(D.sortIndex=I,u(k,D),s(v)===null&&D===s(k)&&(B?(te(ae),ae=-1):B=!0,Ne(ne,I-x))):(D.sortIndex=z,u(v,D),R||P||(R=!0,Ye(X))),D},r.unstable_shouldYield=ue,r.unstable_wrapCallback=function(D){var G=E;return function(){var I=E;E=G;try{return D.apply(this,arguments)}finally{E=I}}}})(Xi)),Xi}var cc;function Hf(){return cc||(cc=1,Ki.exports=Bf()),Ki.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dc;function Vf(){if(dc)return tt;dc=1;var r=os(),u=Hf();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,d={};function g(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(d[e]=t,e=0;e<t.length;e++)p.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},T={};function E(e){return v.call(T,e)?!0:v.call(N,e)?!1:k.test(e)?T[e]=!0:(N[e]=!0,!1)}function P(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function R(e,t,n,o){if(t===null||typeof t>"u"||P(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function B(e,t,n,o,a,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){q[e]=new B(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];q[t]=new B(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){q[e]=new B(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){q[e]=new B(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){q[e]=new B(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){q[e]=new B(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){q[e]=new B(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){q[e]=new B(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){q[e]=new B(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function Z(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,Z);q[t]=new B(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,Z);q[t]=new B(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,Z);q[t]=new B(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){q[e]=new B(e,1,!1,e.toLowerCase(),null,!1,!1)}),q.xlinkHref=new B("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){q[e]=new B(e,1,!1,e.toLowerCase(),null,!0,!0)});function se(e,t,n,o){var a=q.hasOwnProperty(t)?q[t]:null;(a!==null?a.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(R(t,n,a,o)&&(n=null),o||a===null?E(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,o=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var ne=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,X=Symbol.for("react.element"),J=Symbol.for("react.portal"),me=Symbol.for("react.fragment"),ae=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),be=Symbol.for("react.provider"),ue=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Ne=Symbol.for("react.offscreen"),D=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var I=Object.assign,x;function z(e){if(x===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var re=!1;function le(e,t){if(!e||re)return"";re=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var o=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){o=w}e.call(t.prototype)}else{try{throw Error()}catch(w){o=w}e()}}catch(w){if(w&&o&&typeof w.stack=="string"){for(var a=w.stack.split(`
`),i=o.stack.split(`
`),l=a.length-1,f=i.length-1;1<=l&&0<=f&&a[l]!==i[f];)f--;for(;1<=l&&0<=f;l--,f--)if(a[l]!==i[f]){if(l!==1||f!==1)do if(l--,f--,0>f||a[l]!==i[f]){var m=`
`+a[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=f);break}}}finally{re=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?z(e):""}function de(e){switch(e.tag){case 5:return z(e.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return e=le(e.type,!1),e;case 11:return e=le(e.type.render,!1),e;case 1:return e=le(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case me:return"Fragment";case J:return"Portal";case oe:return"Profiler";case ae:return"StrictMode";case Qe:return"Suspense";case ee:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ue:return(e.displayName||"Context")+".Consumer";case be:return(e._context.displayName||"Context")+".Provider";case st:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function ve(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===ae?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function nt(e){var t=ke(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){o=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(l){o=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function qo(e){e._valueTracker||(e._valueTracker=nt(e))}function ds(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=ke(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Do(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ea(e,t){var n=t.checked;return I({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function fs(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=he(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ps(e,t){t=t.checked,t!=null&&se(e,"checked",t,!1)}function ta(e,t){ps(e,t);var n=he(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?na(e,t.type,n):t.hasOwnProperty("defaultValue")&&na(e,t.type,he(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ms(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function na(e,t,n){(t!=="number"||Do(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Gn=Array.isArray;function wn(e,t,n,o){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&o&&(e[n].defaultSelected=!0)}else{for(n=""+he(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,o&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function oa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return I({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function hs(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(Gn(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:he(n)}}function gs(e,t){var n=he(t.value),o=he(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function xs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function vs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ra(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?vs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Oo,ys=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Oo=Oo||document.createElement("div"),Oo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Oo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Kn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ic=["Webkit","ms","Moz","O"];Object.keys(Kn).forEach(function(e){Ic.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Kn[t]=Kn[e]})});function bs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Kn.hasOwnProperty(e)&&Kn[e]?(""+t).trim():t+"px"}function ws(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,a=bs(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,a):e[n]=a}}var Bc=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function aa(e,t){if(t){if(Bc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function ia(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sa=null;function la(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ua=null,Sn=null,kn=null;function Ss(e){if(e=yo(e)){if(typeof ua!="function")throw Error(s(280));var t=e.stateNode;t&&(t=sr(t),ua(e.stateNode,e.type,t))}}function ks(e){Sn?kn?kn.push(e):kn=[e]:Sn=e}function js(){if(Sn){var e=Sn,t=kn;if(kn=Sn=null,Ss(e),t)for(e=0;e<t.length;e++)Ss(t[e])}}function Cs(e,t){return e(t)}function Es(){}var ca=!1;function Ns(e,t,n){if(ca)return e(t,n);ca=!0;try{return Cs(e,t,n)}finally{ca=!1,(Sn!==null||kn!==null)&&(Es(),js())}}function Xn(e,t){var n=e.stateNode;if(n===null)return null;var o=sr(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var da=!1;if(j)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){da=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{da=!1}function Hc(e,t,n,o,a,i,l,f,m){var w=Array.prototype.slice.call(arguments,3);try{t.apply(n,w)}catch(M){this.onError(M)}}var Zn=!1,Lo=null,Io=!1,fa=null,Vc={onError:function(e){Zn=!0,Lo=e}};function $c(e,t,n,o,a,i,l,f,m){Zn=!1,Lo=null,Hc.apply(Vc,arguments)}function Uc(e,t,n,o,a,i,l,f,m){if($c.apply(this,arguments),Zn){if(Zn){var w=Lo;Zn=!1,Lo=null}else throw Error(s(198));Io||(Io=!0,fa=w)}}function sn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Fs(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function zs(e){if(sn(e)!==e)throw Error(s(188))}function Qc(e){var t=e.alternate;if(!t){if(t=sn(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,o=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(o=a.return,o!==null){n=o;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return zs(a),e;if(i===o)return zs(a),t;i=i.sibling}throw Error(s(188))}if(n.return!==o.return)n=a,o=i;else{for(var l=!1,f=a.child;f;){if(f===n){l=!0,n=a,o=i;break}if(f===o){l=!0,o=a,n=i;break}f=f.sibling}if(!l){for(f=i.child;f;){if(f===n){l=!0,n=i,o=a;break}if(f===o){l=!0,o=i,n=a;break}f=f.sibling}if(!l)throw Error(s(189))}}if(n.alternate!==o)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function Ms(e){return e=Qc(e),e!==null?As(e):null}function As(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=As(e);if(t!==null)return t;e=e.sibling}return null}var Ps=u.unstable_scheduleCallback,_s=u.unstable_cancelCallback,Wc=u.unstable_shouldYield,Gc=u.unstable_requestPaint,Me=u.unstable_now,Yc=u.unstable_getCurrentPriorityLevel,pa=u.unstable_ImmediatePriority,Ts=u.unstable_UserBlockingPriority,Bo=u.unstable_NormalPriority,Kc=u.unstable_LowPriority,Rs=u.unstable_IdlePriority,Ho=null,St=null;function Xc(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Ho,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:ed,Jc=Math.log,Zc=Math.LN2;function ed(e){return e>>>=0,e===0?32:31-(Jc(e)/Zc|0)|0}var Vo=64,$o=4194304;function eo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Uo(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,a=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var f=l&~a;f!==0?o=eo(f):(i&=l,i!==0&&(o=eo(i)))}else l=n&~a,l!==0?o=eo(l):i!==0&&(o=eo(i));if(o===0)return 0;if(t!==0&&t!==o&&(t&a)===0&&(a=o&-o,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if((o&4)!==0&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-ht(t),a=1<<n,o|=e[n],t&=~a;return o}function td(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nd(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-ht(i),f=1<<l,m=a[l];m===-1?((f&n)===0||(f&o)!==0)&&(a[l]=td(f,t)):m<=t&&(e.expiredLanes|=f),i&=~f}}function ma(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function qs(){var e=Vo;return Vo<<=1,(Vo&4194240)===0&&(Vo=64),e}function ha(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function to(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function od(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-ht(n),i=1<<a;t[a]=0,o[a]=-1,e[a]=-1,n&=~i}}function ga(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-ht(n),a=1<<o;a&t|e[o]&t&&(e[o]|=t),n&=~a}}var ge=0;function Ds(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Os,xa,Ls,Is,Bs,va=!1,Qo=[],Lt=null,It=null,Bt=null,no=new Map,oo=new Map,Ht=[],rd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hs(e,t){switch(e){case"focusin":case"focusout":Lt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":no.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":oo.delete(t.pointerId)}}function ro(e,t,n,o,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:i,targetContainers:[a]},t!==null&&(t=yo(t),t!==null&&xa(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function ad(e,t,n,o,a){switch(t){case"focusin":return Lt=ro(Lt,e,t,n,o,a),!0;case"dragenter":return It=ro(It,e,t,n,o,a),!0;case"mouseover":return Bt=ro(Bt,e,t,n,o,a),!0;case"pointerover":var i=a.pointerId;return no.set(i,ro(no.get(i)||null,e,t,n,o,a)),!0;case"gotpointercapture":return i=a.pointerId,oo.set(i,ro(oo.get(i)||null,e,t,n,o,a)),!0}return!1}function Vs(e){var t=ln(e.target);if(t!==null){var n=sn(t);if(n!==null){if(t=n.tag,t===13){if(t=Fs(n),t!==null){e.blockedOn=t,Bs(e.priority,function(){Ls(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Wo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ba(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);sa=o,n.target.dispatchEvent(o),sa=null}else return t=yo(n),t!==null&&xa(t),e.blockedOn=n,!1;t.shift()}return!0}function $s(e,t,n){Wo(e)&&n.delete(t)}function id(){va=!1,Lt!==null&&Wo(Lt)&&(Lt=null),It!==null&&Wo(It)&&(It=null),Bt!==null&&Wo(Bt)&&(Bt=null),no.forEach($s),oo.forEach($s)}function ao(e,t){e.blockedOn===t&&(e.blockedOn=null,va||(va=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,id)))}function io(e){function t(a){return ao(a,e)}if(0<Qo.length){ao(Qo[0],e);for(var n=1;n<Qo.length;n++){var o=Qo[n];o.blockedOn===e&&(o.blockedOn=null)}}for(Lt!==null&&ao(Lt,e),It!==null&&ao(It,e),Bt!==null&&ao(Bt,e),no.forEach(t),oo.forEach(t),n=0;n<Ht.length;n++)o=Ht[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<Ht.length&&(n=Ht[0],n.blockedOn===null);)Vs(n),n.blockedOn===null&&Ht.shift()}var jn=ne.ReactCurrentBatchConfig,Go=!0;function sd(e,t,n,o){var a=ge,i=jn.transition;jn.transition=null;try{ge=1,ya(e,t,n,o)}finally{ge=a,jn.transition=i}}function ld(e,t,n,o){var a=ge,i=jn.transition;jn.transition=null;try{ge=4,ya(e,t,n,o)}finally{ge=a,jn.transition=i}}function ya(e,t,n,o){if(Go){var a=ba(e,t,n,o);if(a===null)Da(e,t,o,Yo,n),Hs(e,o);else if(ad(a,e,t,n,o))o.stopPropagation();else if(Hs(e,o),t&4&&-1<rd.indexOf(e)){for(;a!==null;){var i=yo(a);if(i!==null&&Os(i),i=ba(e,t,n,o),i===null&&Da(e,t,o,Yo,n),i===a)break;a=i}a!==null&&o.stopPropagation()}else Da(e,t,o,null,n)}}var Yo=null;function ba(e,t,n,o){if(Yo=null,e=la(o),e=ln(e),e!==null)if(t=sn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Fs(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Yo=e,null}function Us(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Yc()){case pa:return 1;case Ts:return 4;case Bo:case Kc:return 16;case Rs:return 536870912;default:return 16}default:return 16}}var Vt=null,wa=null,Ko=null;function Qs(){if(Ko)return Ko;var e,t=wa,n=t.length,o,a="value"in Vt?Vt.value:Vt.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var l=n-e;for(o=1;o<=l&&t[n-o]===a[i-o];o++);return Ko=a.slice(e,1<o?1-o:void 0)}function Xo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Jo(){return!0}function Ws(){return!1}function ot(e){function t(n,o,a,i,l){this._reactName=n,this._targetInst=a,this.type=o,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Jo:Ws,this.isPropagationStopped=Ws,this}return I(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Jo)},persist:function(){},isPersistent:Jo}),t}var Cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=ot(Cn),so=I({},Cn,{view:0,detail:0}),ud=ot(so),ka,ja,lo,Zo=I({},so,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lo&&(lo&&e.type==="mousemove"?(ka=e.screenX-lo.screenX,ja=e.screenY-lo.screenY):ja=ka=0,lo=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:ja}}),Gs=ot(Zo),cd=I({},Zo,{dataTransfer:0}),dd=ot(cd),fd=I({},so,{relatedTarget:0}),Ca=ot(fd),pd=I({},Cn,{animationName:0,elapsedTime:0,pseudoElement:0}),md=ot(pd),hd=I({},Cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gd=ot(hd),xd=I({},Cn,{data:0}),Ys=ot(xd),vd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bd[e])?!!t[e]:!1}function Ea(){return wd}var Sd=I({},so,{key:function(e){if(e.key){var t=vd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ea,charCode:function(e){return e.type==="keypress"?Xo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kd=ot(Sd),jd=I({},Zo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ks=ot(jd),Cd=I({},so,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ea}),Ed=ot(Cd),Nd=I({},Cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fd=ot(Nd),zd=I({},Zo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Md=ot(zd),Ad=[9,13,27,32],Na=j&&"CompositionEvent"in window,uo=null;j&&"documentMode"in document&&(uo=document.documentMode);var Pd=j&&"TextEvent"in window&&!uo,Xs=j&&(!Na||uo&&8<uo&&11>=uo),Js=" ",Zs=!1;function el(e,t){switch(e){case"keyup":return Ad.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var En=!1;function _d(e,t){switch(e){case"compositionend":return tl(t);case"keypress":return t.which!==32?null:(Zs=!0,Js);case"textInput":return e=t.data,e===Js&&Zs?null:e;default:return null}}function Td(e,t){if(En)return e==="compositionend"||!Na&&el(e,t)?(e=Qs(),Ko=wa=Vt=null,En=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xs&&t.locale!=="ko"?null:t.data;default:return null}}var Rd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Rd[e.type]:t==="textarea"}function ol(e,t,n,o){ks(o),t=rr(t,"onChange"),0<t.length&&(n=new Sa("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var co=null,fo=null;function qd(e){wl(e,0)}function er(e){var t=An(e);if(ds(t))return e}function Dd(e,t){if(e==="change")return t}var rl=!1;if(j){var Fa;if(j){var za="oninput"in document;if(!za){var al=document.createElement("div");al.setAttribute("oninput","return;"),za=typeof al.oninput=="function"}Fa=za}else Fa=!1;rl=Fa&&(!document.documentMode||9<document.documentMode)}function il(){co&&(co.detachEvent("onpropertychange",sl),fo=co=null)}function sl(e){if(e.propertyName==="value"&&er(fo)){var t=[];ol(t,fo,e,la(e)),Ns(qd,t)}}function Od(e,t,n){e==="focusin"?(il(),co=t,fo=n,co.attachEvent("onpropertychange",sl)):e==="focusout"&&il()}function Ld(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return er(fo)}function Id(e,t){if(e==="click")return er(t)}function Bd(e,t){if(e==="input"||e==="change")return er(t)}function Hd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:Hd;function po(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var a=n[o];if(!v.call(t,a)||!gt(e[a],t[a]))return!1}return!0}function ll(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ul(e,t){var n=ll(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ll(n)}}function cl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?cl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function dl(){for(var e=window,t=Do();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Do(e.document)}return t}function Ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Vd(e){var t=dl(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&cl(n.ownerDocument.documentElement,n)){if(o!==null&&Ma(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,i=Math.min(o.start,a);o=o.end===void 0?i:Math.min(o.end,a),!e.extend&&i>o&&(a=o,o=i,i=a),a=ul(n,i);var l=ul(n,o);a&&l&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>o?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var $d=j&&"documentMode"in document&&11>=document.documentMode,Nn=null,Aa=null,mo=null,Pa=!1;function fl(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pa||Nn==null||Nn!==Do(o)||(o=Nn,"selectionStart"in o&&Ma(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),mo&&po(mo,o)||(mo=o,o=rr(Aa,"onSelect"),0<o.length&&(t=new Sa("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=Nn)))}function tr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Fn={animationend:tr("Animation","AnimationEnd"),animationiteration:tr("Animation","AnimationIteration"),animationstart:tr("Animation","AnimationStart"),transitionend:tr("Transition","TransitionEnd")},_a={},pl={};j&&(pl=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function nr(e){if(_a[e])return _a[e];if(!Fn[e])return e;var t=Fn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in pl)return _a[e]=t[n];return e}var ml=nr("animationend"),hl=nr("animationiteration"),gl=nr("animationstart"),xl=nr("transitionend"),vl=new Map,yl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $t(e,t){vl.set(e,t),g(t,[e])}for(var Ta=0;Ta<yl.length;Ta++){var Ra=yl[Ta],Ud=Ra.toLowerCase(),Qd=Ra[0].toUpperCase()+Ra.slice(1);$t(Ud,"on"+Qd)}$t(ml,"onAnimationEnd"),$t(hl,"onAnimationIteration"),$t(gl,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(xl,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wd=new Set("cancel close invalid load scroll toggle".split(" ").concat(ho));function bl(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,Uc(o,t,void 0,e),e.currentTarget=null}function wl(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],a=o.event;o=o.listeners;e:{var i=void 0;if(t)for(var l=o.length-1;0<=l;l--){var f=o[l],m=f.instance,w=f.currentTarget;if(f=f.listener,m!==i&&a.isPropagationStopped())break e;bl(a,f,w),i=m}else for(l=0;l<o.length;l++){if(f=o[l],m=f.instance,w=f.currentTarget,f=f.listener,m!==i&&a.isPropagationStopped())break e;bl(a,f,w),i=m}}}if(Io)throw e=fa,Io=!1,fa=null,e}function we(e,t){var n=t[Va];n===void 0&&(n=t[Va]=new Set);var o=e+"__bubble";n.has(o)||(Sl(t,e,2,!1),n.add(o))}function qa(e,t,n){var o=0;t&&(o|=4),Sl(n,e,o,t)}var or="_reactListening"+Math.random().toString(36).slice(2);function go(e){if(!e[or]){e[or]=!0,p.forEach(function(n){n!=="selectionchange"&&(Wd.has(n)||qa(n,!1,e),qa(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[or]||(t[or]=!0,qa("selectionchange",!1,t))}}function Sl(e,t,n,o){switch(Us(t)){case 1:var a=sd;break;case 4:a=ld;break;default:a=ya}n=a.bind(null,t,n,e),a=void 0,!da||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),o?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Da(e,t,n,o,a){var i=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var l=o.tag;if(l===3||l===4){var f=o.stateNode.containerInfo;if(f===a||f.nodeType===8&&f.parentNode===a)break;if(l===4)for(l=o.return;l!==null;){var m=l.tag;if((m===3||m===4)&&(m=l.stateNode.containerInfo,m===a||m.nodeType===8&&m.parentNode===a))return;l=l.return}for(;f!==null;){if(l=ln(f),l===null)return;if(m=l.tag,m===5||m===6){o=i=l;continue e}f=f.parentNode}}o=o.return}Ns(function(){var w=i,M=la(n),A=[];e:{var F=vl.get(e);if(F!==void 0){var O=Sa,H=e;switch(e){case"keypress":if(Xo(n)===0)break e;case"keydown":case"keyup":O=kd;break;case"focusin":H="focus",O=Ca;break;case"focusout":H="blur",O=Ca;break;case"beforeblur":case"afterblur":O=Ca;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Gs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=dd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Ed;break;case ml:case hl:case gl:O=md;break;case xl:O=Fd;break;case"scroll":O=ud;break;case"wheel":O=Md;break;case"copy":case"cut":case"paste":O=gd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Ks}var V=(t&4)!==0,Ae=!V&&e==="scroll",y=V?F!==null?F+"Capture":null:F;V=[];for(var h=w,b;h!==null;){b=h;var _=b.stateNode;if(b.tag===5&&_!==null&&(b=_,y!==null&&(_=Xn(h,y),_!=null&&V.push(xo(h,_,b)))),Ae)break;h=h.return}0<V.length&&(F=new O(F,H,null,n,M),A.push({event:F,listeners:V}))}}if((t&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",F&&n!==sa&&(H=n.relatedTarget||n.fromElement)&&(ln(H)||H[Mt]))break e;if((O||F)&&(F=M.window===M?M:(F=M.ownerDocument)?F.defaultView||F.parentWindow:window,O?(H=n.relatedTarget||n.toElement,O=w,H=H?ln(H):null,H!==null&&(Ae=sn(H),H!==Ae||H.tag!==5&&H.tag!==6)&&(H=null)):(O=null,H=w),O!==H)){if(V=Gs,_="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(V=Ks,_="onPointerLeave",y="onPointerEnter",h="pointer"),Ae=O==null?F:An(O),b=H==null?F:An(H),F=new V(_,h+"leave",O,n,M),F.target=Ae,F.relatedTarget=b,_=null,ln(M)===w&&(V=new V(y,h+"enter",H,n,M),V.target=b,V.relatedTarget=Ae,_=V),Ae=_,O&&H)t:{for(V=O,y=H,h=0,b=V;b;b=zn(b))h++;for(b=0,_=y;_;_=zn(_))b++;for(;0<h-b;)V=zn(V),h--;for(;0<b-h;)y=zn(y),b--;for(;h--;){if(V===y||y!==null&&V===y.alternate)break t;V=zn(V),y=zn(y)}V=null}else V=null;O!==null&&kl(A,F,O,V,!1),H!==null&&Ae!==null&&kl(A,Ae,H,V,!0)}}e:{if(F=w?An(w):window,O=F.nodeName&&F.nodeName.toLowerCase(),O==="select"||O==="input"&&F.type==="file")var $=Dd;else if(nl(F))if(rl)$=Bd;else{$=Ld;var Q=Od}else(O=F.nodeName)&&O.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&($=Id);if($&&($=$(e,w))){ol(A,$,n,M);break e}Q&&Q(e,F,w),e==="focusout"&&(Q=F._wrapperState)&&Q.controlled&&F.type==="number"&&na(F,"number",F.value)}switch(Q=w?An(w):window,e){case"focusin":(nl(Q)||Q.contentEditable==="true")&&(Nn=Q,Aa=w,mo=null);break;case"focusout":mo=Aa=Nn=null;break;case"mousedown":Pa=!0;break;case"contextmenu":case"mouseup":case"dragend":Pa=!1,fl(A,n,M);break;case"selectionchange":if($d)break;case"keydown":case"keyup":fl(A,n,M)}var W;if(Na)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else En?el(e,n)&&(K="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(K="onCompositionStart");K&&(Xs&&n.locale!=="ko"&&(En||K!=="onCompositionStart"?K==="onCompositionEnd"&&En&&(W=Qs()):(Vt=M,wa="value"in Vt?Vt.value:Vt.textContent,En=!0)),Q=rr(w,K),0<Q.length&&(K=new Ys(K,e,null,n,M),A.push({event:K,listeners:Q}),W?K.data=W:(W=tl(n),W!==null&&(K.data=W)))),(W=Pd?_d(e,n):Td(e,n))&&(w=rr(w,"onBeforeInput"),0<w.length&&(M=new Ys("onBeforeInput","beforeinput",null,n,M),A.push({event:M,listeners:w}),M.data=W))}wl(A,t)})}function xo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rr(e,t){for(var n=t+"Capture",o=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Xn(e,n),i!=null&&o.unshift(xo(e,i,a)),i=Xn(e,t),i!=null&&o.push(xo(e,i,a))),e=e.return}return o}function zn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function kl(e,t,n,o,a){for(var i=t._reactName,l=[];n!==null&&n!==o;){var f=n,m=f.alternate,w=f.stateNode;if(m!==null&&m===o)break;f.tag===5&&w!==null&&(f=w,a?(m=Xn(n,i),m!=null&&l.unshift(xo(n,m,f))):a||(m=Xn(n,i),m!=null&&l.push(xo(n,m,f)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Gd=/\r\n?/g,Yd=/\u0000|\uFFFD/g;function jl(e){return(typeof e=="string"?e:""+e).replace(Gd,`
`).replace(Yd,"")}function ar(e,t,n){if(t=jl(t),jl(e)!==t&&n)throw Error(s(425))}function ir(){}var Oa=null,La=null;function Ia(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ba=typeof setTimeout=="function"?setTimeout:void 0,Kd=typeof clearTimeout=="function"?clearTimeout:void 0,Cl=typeof Promise=="function"?Promise:void 0,Xd=typeof queueMicrotask=="function"?queueMicrotask:typeof Cl<"u"?function(e){return Cl.resolve(null).then(e).catch(Jd)}:Ba;function Jd(e){setTimeout(function(){throw e})}function Ha(e,t){var n=t,o=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(o===0){e.removeChild(a),io(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=a}while(n);io(t)}function Ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function El(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Mn=Math.random().toString(36).slice(2),kt="__reactFiber$"+Mn,vo="__reactProps$"+Mn,Mt="__reactContainer$"+Mn,Va="__reactEvents$"+Mn,Zd="__reactListeners$"+Mn,ef="__reactHandles$"+Mn;function ln(e){var t=e[kt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Mt]||n[kt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=El(e);e!==null;){if(n=e[kt])return n;e=El(e)}return t}e=n,n=e.parentNode}return null}function yo(e){return e=e[kt]||e[Mt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function An(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function sr(e){return e[vo]||null}var $a=[],Pn=-1;function Qt(e){return{current:e}}function Se(e){0>Pn||(e.current=$a[Pn],$a[Pn]=null,Pn--)}function ye(e,t){Pn++,$a[Pn]=e.current,e.current=t}var Wt={},He=Qt(Wt),Ke=Qt(!1),un=Wt;function _n(e,t){var n=e.type.contextTypes;if(!n)return Wt;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in n)a[i]=t[i];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Xe(e){return e=e.childContextTypes,e!=null}function lr(){Se(Ke),Se(He)}function Nl(e,t,n){if(He.current!==Wt)throw Error(s(168));ye(He,t),ye(Ke,n)}function Fl(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var a in o)if(!(a in t))throw Error(s(108,ve(e)||"Unknown",a));return I({},n,o)}function ur(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wt,un=He.current,ye(He,e),ye(Ke,Ke.current),!0}function zl(e,t,n){var o=e.stateNode;if(!o)throw Error(s(169));n?(e=Fl(e,t,un),o.__reactInternalMemoizedMergedChildContext=e,Se(Ke),Se(He),ye(He,e)):Se(Ke),ye(Ke,n)}var At=null,cr=!1,Ua=!1;function Ml(e){At===null?At=[e]:At.push(e)}function tf(e){cr=!0,Ml(e)}function Gt(){if(!Ua&&At!==null){Ua=!0;var e=0,t=ge;try{var n=At;for(ge=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}At=null,cr=!1}catch(a){throw At!==null&&(At=At.slice(e+1)),Ps(pa,Gt),a}finally{ge=t,Ua=!1}}return null}var Tn=[],Rn=0,dr=null,fr=0,lt=[],ut=0,cn=null,Pt=1,_t="";function dn(e,t){Tn[Rn++]=fr,Tn[Rn++]=dr,dr=e,fr=t}function Al(e,t,n){lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=cn,cn=e;var o=Pt;e=_t;var a=32-ht(o)-1;o&=~(1<<a),n+=1;var i=32-ht(t)+a;if(30<i){var l=a-a%5;i=(o&(1<<l)-1).toString(32),o>>=l,a-=l,Pt=1<<32-ht(t)+a|n<<a|o,_t=i+e}else Pt=1<<i|n<<a|o,_t=e}function Qa(e){e.return!==null&&(dn(e,1),Al(e,1,0))}function Wa(e){for(;e===dr;)dr=Tn[--Rn],Tn[Rn]=null,fr=Tn[--Rn],Tn[Rn]=null;for(;e===cn;)cn=lt[--ut],lt[ut]=null,_t=lt[--ut],lt[ut]=null,Pt=lt[--ut],lt[ut]=null}var rt=null,at=null,je=!1,xt=null;function Pl(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function _l(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,at=Ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=cn!==null?{id:Pt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rt=e,at=null,!0):!1;default:return!1}}function Ga(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ya(e){if(je){var t=at;if(t){var n=t;if(!_l(e,t)){if(Ga(e))throw Error(s(418));t=Ut(n.nextSibling);var o=rt;t&&_l(e,t)?Pl(o,n):(e.flags=e.flags&-4097|2,je=!1,rt=e)}}else{if(Ga(e))throw Error(s(418));e.flags=e.flags&-4097|2,je=!1,rt=e}}}function Tl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function pr(e){if(e!==rt)return!1;if(!je)return Tl(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ia(e.type,e.memoizedProps)),t&&(t=at)){if(Ga(e))throw Rl(),Error(s(418));for(;t;)Pl(e,t),t=Ut(t.nextSibling)}if(Tl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){at=Ut(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}at=null}}else at=rt?Ut(e.stateNode.nextSibling):null;return!0}function Rl(){for(var e=at;e;)e=Ut(e.nextSibling)}function qn(){at=rt=null,je=!1}function Ka(e){xt===null?xt=[e]:xt.push(e)}var nf=ne.ReactCurrentBatchConfig;function bo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var o=n.stateNode}if(!o)throw Error(s(147,e));var a=o,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var f=a.refs;l===null?delete f[i]:f[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function mr(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ql(e){var t=e._init;return t(e._payload)}function Dl(e){function t(y,h){if(e){var b=y.deletions;b===null?(y.deletions=[h],y.flags|=16):b.push(h)}}function n(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function o(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function a(y,h){return y=nn(y,h),y.index=0,y.sibling=null,y}function i(y,h,b){return y.index=b,e?(b=y.alternate,b!==null?(b=b.index,b<h?(y.flags|=2,h):b):(y.flags|=2,h)):(y.flags|=1048576,h)}function l(y){return e&&y.alternate===null&&(y.flags|=2),y}function f(y,h,b,_){return h===null||h.tag!==6?(h=Bi(b,y.mode,_),h.return=y,h):(h=a(h,b),h.return=y,h)}function m(y,h,b,_){var $=b.type;return $===me?M(y,h,b.props.children,_,b.key):h!==null&&(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&ql($)===h.type)?(_=a(h,b.props),_.ref=bo(y,h,b),_.return=y,_):(_=Or(b.type,b.key,b.props,null,y.mode,_),_.ref=bo(y,h,b),_.return=y,_)}function w(y,h,b,_){return h===null||h.tag!==4||h.stateNode.containerInfo!==b.containerInfo||h.stateNode.implementation!==b.implementation?(h=Hi(b,y.mode,_),h.return=y,h):(h=a(h,b.children||[]),h.return=y,h)}function M(y,h,b,_,$){return h===null||h.tag!==7?(h=yn(b,y.mode,_,$),h.return=y,h):(h=a(h,b),h.return=y,h)}function A(y,h,b){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Bi(""+h,y.mode,b),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case X:return b=Or(h.type,h.key,h.props,null,y.mode,b),b.ref=bo(y,null,h),b.return=y,b;case J:return h=Hi(h,y.mode,b),h.return=y,h;case Ye:var _=h._init;return A(y,_(h._payload),b)}if(Gn(h)||G(h))return h=yn(h,y.mode,b,null),h.return=y,h;mr(y,h)}return null}function F(y,h,b,_){var $=h!==null?h.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return $!==null?null:f(y,h,""+b,_);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case X:return b.key===$?m(y,h,b,_):null;case J:return b.key===$?w(y,h,b,_):null;case Ye:return $=b._init,F(y,h,$(b._payload),_)}if(Gn(b)||G(b))return $!==null?null:M(y,h,b,_,null);mr(y,b)}return null}function O(y,h,b,_,$){if(typeof _=="string"&&_!==""||typeof _=="number")return y=y.get(b)||null,f(h,y,""+_,$);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case X:return y=y.get(_.key===null?b:_.key)||null,m(h,y,_,$);case J:return y=y.get(_.key===null?b:_.key)||null,w(h,y,_,$);case Ye:var Q=_._init;return O(y,h,b,Q(_._payload),$)}if(Gn(_)||G(_))return y=y.get(b)||null,M(h,y,_,$,null);mr(h,_)}return null}function H(y,h,b,_){for(var $=null,Q=null,W=h,K=h=0,Oe=null;W!==null&&K<b.length;K++){W.index>K?(Oe=W,W=null):Oe=W.sibling;var pe=F(y,W,b[K],_);if(pe===null){W===null&&(W=Oe);break}e&&W&&pe.alternate===null&&t(y,W),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe,W=Oe}if(K===b.length)return n(y,W),je&&dn(y,K),$;if(W===null){for(;K<b.length;K++)W=A(y,b[K],_),W!==null&&(h=i(W,h,K),Q===null?$=W:Q.sibling=W,Q=W);return je&&dn(y,K),$}for(W=o(y,W);K<b.length;K++)Oe=O(W,y,K,b[K],_),Oe!==null&&(e&&Oe.alternate!==null&&W.delete(Oe.key===null?K:Oe.key),h=i(Oe,h,K),Q===null?$=Oe:Q.sibling=Oe,Q=Oe);return e&&W.forEach(function(on){return t(y,on)}),je&&dn(y,K),$}function V(y,h,b,_){var $=G(b);if(typeof $!="function")throw Error(s(150));if(b=$.call(b),b==null)throw Error(s(151));for(var Q=$=null,W=h,K=h=0,Oe=null,pe=b.next();W!==null&&!pe.done;K++,pe=b.next()){W.index>K?(Oe=W,W=null):Oe=W.sibling;var on=F(y,W,pe.value,_);if(on===null){W===null&&(W=Oe);break}e&&W&&on.alternate===null&&t(y,W),h=i(on,h,K),Q===null?$=on:Q.sibling=on,Q=on,W=Oe}if(pe.done)return n(y,W),je&&dn(y,K),$;if(W===null){for(;!pe.done;K++,pe=b.next())pe=A(y,pe.value,_),pe!==null&&(h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return je&&dn(y,K),$}for(W=o(y,W);!pe.done;K++,pe=b.next())pe=O(W,y,K,pe.value,_),pe!==null&&(e&&pe.alternate!==null&&W.delete(pe.key===null?K:pe.key),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return e&&W.forEach(function(qf){return t(y,qf)}),je&&dn(y,K),$}function Ae(y,h,b,_){if(typeof b=="object"&&b!==null&&b.type===me&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case X:e:{for(var $=b.key,Q=h;Q!==null;){if(Q.key===$){if($=b.type,$===me){if(Q.tag===7){n(y,Q.sibling),h=a(Q,b.props.children),h.return=y,y=h;break e}}else if(Q.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&ql($)===Q.type){n(y,Q.sibling),h=a(Q,b.props),h.ref=bo(y,Q,b),h.return=y,y=h;break e}n(y,Q);break}else t(y,Q);Q=Q.sibling}b.type===me?(h=yn(b.props.children,y.mode,_,b.key),h.return=y,y=h):(_=Or(b.type,b.key,b.props,null,y.mode,_),_.ref=bo(y,h,b),_.return=y,y=_)}return l(y);case J:e:{for(Q=b.key;h!==null;){if(h.key===Q)if(h.tag===4&&h.stateNode.containerInfo===b.containerInfo&&h.stateNode.implementation===b.implementation){n(y,h.sibling),h=a(h,b.children||[]),h.return=y,y=h;break e}else{n(y,h);break}else t(y,h);h=h.sibling}h=Hi(b,y.mode,_),h.return=y,y=h}return l(y);case Ye:return Q=b._init,Ae(y,h,Q(b._payload),_)}if(Gn(b))return H(y,h,b,_);if(G(b))return V(y,h,b,_);mr(y,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,h!==null&&h.tag===6?(n(y,h.sibling),h=a(h,b),h.return=y,y=h):(n(y,h),h=Bi(b,y.mode,_),h.return=y,y=h),l(y)):n(y,h)}return Ae}var Dn=Dl(!0),Ol=Dl(!1),hr=Qt(null),gr=null,On=null,Xa=null;function Ja(){Xa=On=gr=null}function Za(e){var t=hr.current;Se(hr),e._currentValue=t}function ei(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function Ln(e,t){gr=e,Xa=On=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Xa!==e)if(e={context:e,memoizedValue:t,next:null},On===null){if(gr===null)throw Error(s(308));On=e,gr.dependencies={lanes:0,firstContext:e}}else On=On.next=e;return t}var fn=null;function ti(e){fn===null?fn=[e]:fn.push(e)}function Ll(e,t,n,o){var a=t.interleaved;return a===null?(n.next=n,ti(t)):(n.next=a.next,a.next=n),t.interleaved=n,Tt(e,o)}function Tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Yt=!1;function ni(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Il(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kt(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ce&2)!==0){var a=o.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),o.pending=t,Tt(e,n)}return a=o.interleaved,a===null?(t.next=t,ti(o)):(t.next=a.next,a.next=t),o.interleaved=t,Tt(e,n)}function xr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,ga(e,n)}}function Bl(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?a=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:o.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function vr(e,t,n,o){var a=e.updateQueue;Yt=!1;var i=a.firstBaseUpdate,l=a.lastBaseUpdate,f=a.shared.pending;if(f!==null){a.shared.pending=null;var m=f,w=m.next;m.next=null,l===null?i=w:l.next=w,l=m;var M=e.alternate;M!==null&&(M=M.updateQueue,f=M.lastBaseUpdate,f!==l&&(f===null?M.firstBaseUpdate=w:f.next=w,M.lastBaseUpdate=m))}if(i!==null){var A=a.baseState;l=0,M=w=m=null,f=i;do{var F=f.lane,O=f.eventTime;if((o&F)===F){M!==null&&(M=M.next={eventTime:O,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var H=e,V=f;switch(F=t,O=n,V.tag){case 1:if(H=V.payload,typeof H=="function"){A=H.call(O,A,F);break e}A=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=V.payload,F=typeof H=="function"?H.call(O,A,F):H,F==null)break e;A=I({},A,F);break e;case 2:Yt=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,F=a.effects,F===null?a.effects=[f]:F.push(f))}else O={eventTime:O,lane:F,tag:f.tag,payload:f.payload,callback:f.callback,next:null},M===null?(w=M=O,m=A):M=M.next=O,l|=F;if(f=f.next,f===null){if(f=a.shared.pending,f===null)break;F=f,f=F.next,F.next=null,a.lastBaseUpdate=F,a.shared.pending=null}}while(!0);if(M===null&&(m=A),a.baseState=m,a.firstBaseUpdate=w,a.lastBaseUpdate=M,t=a.shared.interleaved,t!==null){a=t;do l|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);hn|=l,e.lanes=l,e.memoizedState=A}}function Hl(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],a=o.callback;if(a!==null){if(o.callback=null,o=n,typeof a!="function")throw Error(s(191,a));a.call(o)}}}var wo={},jt=Qt(wo),So=Qt(wo),ko=Qt(wo);function pn(e){if(e===wo)throw Error(s(174));return e}function oi(e,t){switch(ye(ko,t),ye(So,e),ye(jt,wo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ra(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ra(t,e)}Se(jt),ye(jt,t)}function In(){Se(jt),Se(So),Se(ko)}function Vl(e){pn(ko.current);var t=pn(jt.current),n=ra(t,e.type);t!==n&&(ye(So,e),ye(jt,n))}function ri(e){So.current===e&&(Se(jt),Se(So))}var Ce=Qt(0);function yr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ai=[];function ii(){for(var e=0;e<ai.length;e++)ai[e]._workInProgressVersionPrimary=null;ai.length=0}var br=ne.ReactCurrentDispatcher,si=ne.ReactCurrentBatchConfig,mn=0,Ee=null,Te=null,qe=null,wr=!1,jo=!1,Co=0,of=0;function Ve(){throw Error(s(321))}function li(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!gt(e[n],t[n]))return!1;return!0}function ui(e,t,n,o,a,i){if(mn=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,br.current=e===null||e.memoizedState===null?lf:uf,e=n(o,a),jo){i=0;do{if(jo=!1,Co=0,25<=i)throw Error(s(301));i+=1,qe=Te=null,t.updateQueue=null,br.current=cf,e=n(o,a)}while(jo)}if(br.current=jr,t=Te!==null&&Te.next!==null,mn=0,qe=Te=Ee=null,wr=!1,t)throw Error(s(300));return e}function ci(){var e=Co!==0;return Co=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qe===null?Ee.memoizedState=qe=e:qe=qe.next=e,qe}function dt(){if(Te===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=qe===null?Ee.memoizedState:qe.next;if(t!==null)qe=t,Te=e;else{if(e===null)throw Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},qe===null?Ee.memoizedState=qe=e:qe=qe.next=e}return qe}function Eo(e,t){return typeof t=="function"?t(e):t}function di(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var o=Te,a=o.baseQueue,i=n.pending;if(i!==null){if(a!==null){var l=a.next;a.next=i.next,i.next=l}o.baseQueue=a=i,n.pending=null}if(a!==null){i=a.next,o=o.baseState;var f=l=null,m=null,w=i;do{var M=w.lane;if((mn&M)===M)m!==null&&(m=m.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),o=w.hasEagerState?w.eagerState:e(o,w.action);else{var A={lane:M,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};m===null?(f=m=A,l=o):m=m.next=A,Ee.lanes|=M,hn|=M}w=w.next}while(w!==null&&w!==i);m===null?l=o:m.next=f,gt(o,t.memoizedState)||(Je=!0),t.memoizedState=o,t.baseState=l,t.baseQueue=m,n.lastRenderedState=o}if(e=n.interleaved,e!==null){a=e;do i=a.lane,Ee.lanes|=i,hn|=i,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function fi(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var o=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var l=a=a.next;do i=e(i,l.action),l=l.next;while(l!==a);gt(i,t.memoizedState)||(Je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,o]}function $l(){}function Ul(e,t){var n=Ee,o=dt(),a=t(),i=!gt(o.memoizedState,a);if(i&&(o.memoizedState=a,Je=!0),o=o.queue,pi(Gl.bind(null,n,o,e),[e]),o.getSnapshot!==t||i||qe!==null&&qe.memoizedState.tag&1){if(n.flags|=2048,No(9,Wl.bind(null,n,o,a,t),void 0,null),De===null)throw Error(s(349));(mn&30)!==0||Ql(n,t,a)}return a}function Ql(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wl(e,t,n,o){t.value=n,t.getSnapshot=o,Yl(t)&&Kl(e)}function Gl(e,t,n){return n(function(){Yl(t)&&Kl(e)})}function Yl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gt(e,n)}catch{return!0}}function Kl(e){var t=Tt(e,1);t!==null&&wt(t,e,1,-1)}function Xl(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Eo,lastRenderedState:e},t.queue=e,e=e.dispatch=sf.bind(null,Ee,e),[t.memoizedState,e]}function No(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function Jl(){return dt().memoizedState}function Sr(e,t,n,o){var a=Ct();Ee.flags|=e,a.memoizedState=No(1|t,n,void 0,o===void 0?null:o)}function kr(e,t,n,o){var a=dt();o=o===void 0?null:o;var i=void 0;if(Te!==null){var l=Te.memoizedState;if(i=l.destroy,o!==null&&li(o,l.deps)){a.memoizedState=No(t,n,i,o);return}}Ee.flags|=e,a.memoizedState=No(1|t,n,i,o)}function Zl(e,t){return Sr(8390656,8,e,t)}function pi(e,t){return kr(2048,8,e,t)}function eu(e,t){return kr(4,2,e,t)}function tu(e,t){return kr(4,4,e,t)}function nu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ou(e,t,n){return n=n!=null?n.concat([e]):null,kr(4,4,nu.bind(null,t,e),n)}function mi(){}function ru(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&li(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function au(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&li(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function iu(e,t,n){return(mn&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=n):(gt(n,t)||(n=qs(),Ee.lanes|=n,hn|=n,e.baseState=!0),t)}function rf(e,t){var n=ge;ge=n!==0&&4>n?n:4,e(!0);var o=si.transition;si.transition={};try{e(!1),t()}finally{ge=n,si.transition=o}}function su(){return dt().memoizedState}function af(e,t,n){var o=en(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},lu(e))uu(t,n);else if(n=Ll(e,t,n,o),n!==null){var a=Ge();wt(n,e,o,a),cu(n,t,o)}}function sf(e,t,n){var o=en(e),a={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(lu(e))uu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,f=i(l,n);if(a.hasEagerState=!0,a.eagerState=f,gt(f,l)){var m=t.interleaved;m===null?(a.next=a,ti(t)):(a.next=m.next,m.next=a),t.interleaved=a;return}}catch{}finally{}n=Ll(e,t,a,o),n!==null&&(a=Ge(),wt(n,e,o,a),cu(n,t,o))}}function lu(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function uu(e,t){jo=wr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function cu(e,t,n){if((n&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,ga(e,n)}}var jr={readContext:ct,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},lf={readContext:ct,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Zl,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Sr(4194308,4,nu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Sr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Sr(4,2,e,t)},useMemo:function(e,t){var n=Ct();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Ct();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=af.bind(null,Ee,e),[o.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:Xl,useDebugValue:mi,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=Xl(!1),t=e[0];return e=rf.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=Ee,a=Ct();if(je){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),De===null)throw Error(s(349));(mn&30)!==0||Ql(o,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,Zl(Gl.bind(null,o,i,e),[e]),o.flags|=2048,No(9,Wl.bind(null,o,i,n,t),void 0,null),n},useId:function(){var e=Ct(),t=De.identifierPrefix;if(je){var n=_t,o=Pt;n=(o&~(1<<32-ht(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=Co++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=of++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},uf={readContext:ct,useCallback:ru,useContext:ct,useEffect:pi,useImperativeHandle:ou,useInsertionEffect:eu,useLayoutEffect:tu,useMemo:au,useReducer:di,useRef:Jl,useState:function(){return di(Eo)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return iu(t,Te.memoizedState,e)},useTransition:function(){var e=di(Eo)[0],t=dt().memoizedState;return[e,t]},useMutableSource:$l,useSyncExternalStore:Ul,useId:su,unstable_isNewReconciler:!1},cf={readContext:ct,useCallback:ru,useContext:ct,useEffect:pi,useImperativeHandle:ou,useInsertionEffect:eu,useLayoutEffect:tu,useMemo:au,useReducer:fi,useRef:Jl,useState:function(){return fi(Eo)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return Te===null?t.memoizedState=e:iu(t,Te.memoizedState,e)},useTransition:function(){var e=fi(Eo)[0],t=dt().memoizedState;return[e,t]},useMutableSource:$l,useSyncExternalStore:Ul,useId:su,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=I({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function hi(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:I({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cr={isMounted:function(e){return(e=e._reactInternals)?sn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Ge(),a=en(e),i=Rt(o,a);i.payload=t,n!=null&&(i.callback=n),t=Kt(e,i,a),t!==null&&(wt(t,e,a,o),xr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Ge(),a=en(e),i=Rt(o,a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Kt(e,i,a),t!==null&&(wt(t,e,a,o),xr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ge(),o=en(e),a=Rt(n,o);a.tag=2,t!=null&&(a.callback=t),t=Kt(e,a,o),t!==null&&(wt(t,e,o,n),xr(t,e,o))}};function du(e,t,n,o,a,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,i,l):t.prototype&&t.prototype.isPureReactComponent?!po(n,o)||!po(a,i):!0}function fu(e,t,n){var o=!1,a=Wt,i=t.contextType;return typeof i=="object"&&i!==null?i=ct(i):(a=Xe(t)?un:He.current,o=t.contextTypes,i=(o=o!=null)?_n(e,a):Wt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Cr,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function pu(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&Cr.enqueueReplaceState(t,t.state,null)}function gi(e,t,n,o){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},ni(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=ct(i):(i=Xe(t)?un:He.current,a.context=_n(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(hi(e,t,i,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Cr.enqueueReplaceState(a,a.state,null),vr(e,n,a,o),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Bn(e,t){try{var n="",o=t;do n+=de(o),o=o.return;while(o);var a=n}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function xi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function vi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var df=typeof WeakMap=="function"?WeakMap:Map;function mu(e,t,n){n=Rt(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){Pr||(Pr=!0,_i=o),vi(e,t)},n}function hu(e,t,n){n=Rt(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var a=t.value;n.payload=function(){return o(a)},n.callback=function(){vi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){vi(e,t),typeof o!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function gu(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new df;var a=new Set;o.set(t,a)}else a=o.get(t),a===void 0&&(a=new Set,o.set(t,a));a.has(n)||(a.add(n),e=Cf.bind(null,e,t,n),t.then(e,e))}function xu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function vu(e,t,n,o,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Rt(-1,1),t.tag=2,Kt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var ff=ne.ReactCurrentOwner,Je=!1;function We(e,t,n,o){t.child=e===null?Ol(t,null,n,o):Dn(t,e.child,n,o)}function yu(e,t,n,o,a){n=n.render;var i=t.ref;return Ln(t,a),o=ui(e,t,n,o,i,a),n=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qt(e,t,a)):(je&&n&&Qa(t),t.flags|=1,We(e,t,o,a),t.child)}function bu(e,t,n,o,a){if(e===null){var i=n.type;return typeof i=="function"&&!Ii(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,wu(e,t,i,o,a)):(e=Or(n.type,null,o,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&a)===0){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:po,n(l,o)&&e.ref===t.ref)return qt(e,t,a)}return t.flags|=1,e=nn(i,o),e.ref=t.ref,e.return=t,t.child=e}function wu(e,t,n,o,a){if(e!==null){var i=e.memoizedProps;if(po(i,o)&&e.ref===t.ref)if(Je=!1,t.pendingProps=o=i,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,qt(e,t,a)}return yi(e,t,n,o,a)}function Su(e,t,n){var o=t.pendingProps,a=o.children,i=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ye(Vn,it),it|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ye(Vn,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=i!==null?i.baseLanes:n,ye(Vn,it),it|=o}else i!==null?(o=i.baseLanes|n,t.memoizedState=null):o=n,ye(Vn,it),it|=o;return We(e,t,a,n),t.child}function ku(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function yi(e,t,n,o,a){var i=Xe(n)?un:He.current;return i=_n(t,i),Ln(t,a),n=ui(e,t,n,o,i,a),o=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qt(e,t,a)):(je&&o&&Qa(t),t.flags|=1,We(e,t,n,a),t.child)}function ju(e,t,n,o,a){if(Xe(n)){var i=!0;ur(t)}else i=!1;if(Ln(t,a),t.stateNode===null)Nr(e,t),fu(t,n,o),gi(t,n,o,a),o=!0;else if(e===null){var l=t.stateNode,f=t.memoizedProps;l.props=f;var m=l.context,w=n.contextType;typeof w=="object"&&w!==null?w=ct(w):(w=Xe(n)?un:He.current,w=_n(t,w));var M=n.getDerivedStateFromProps,A=typeof M=="function"||typeof l.getSnapshotBeforeUpdate=="function";A||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==o||m!==w)&&pu(t,l,o,w),Yt=!1;var F=t.memoizedState;l.state=F,vr(t,o,l,a),m=t.memoizedState,f!==o||F!==m||Ke.current||Yt?(typeof M=="function"&&(hi(t,n,M,o),m=t.memoizedState),(f=Yt||du(t,n,f,o,F,m,w))?(A||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=m),l.props=o,l.state=m,l.context=w,o=f):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{l=t.stateNode,Il(e,t),f=t.memoizedProps,w=t.type===t.elementType?f:vt(t.type,f),l.props=w,A=t.pendingProps,F=l.context,m=n.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Xe(n)?un:He.current,m=_n(t,m));var O=n.getDerivedStateFromProps;(M=typeof O=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f!==A||F!==m)&&pu(t,l,o,m),Yt=!1,F=t.memoizedState,l.state=F,vr(t,o,l,a);var H=t.memoizedState;f!==A||F!==H||Ke.current||Yt?(typeof O=="function"&&(hi(t,n,O,o),H=t.memoizedState),(w=Yt||du(t,n,w,o,F,H,m)||!1)?(M||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(o,H,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(o,H,m)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||f===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=H),l.props=o,l.state=H,l.context=m,o=w):(typeof l.componentDidUpdate!="function"||f===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),o=!1)}return bi(e,t,n,o,i,a)}function bi(e,t,n,o,a,i){ku(e,t);var l=(t.flags&128)!==0;if(!o&&!l)return a&&zl(t,n,!1),qt(e,t,i);o=t.stateNode,ff.current=t;var f=l&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&l?(t.child=Dn(t,e.child,null,i),t.child=Dn(t,null,f,i)):We(e,t,f,i),t.memoizedState=o.state,a&&zl(t,n,!0),t.child}function Cu(e){var t=e.stateNode;t.pendingContext?Nl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Nl(e,t.context,!1),oi(e,t.containerInfo)}function Eu(e,t,n,o,a){return qn(),Ka(a),t.flags|=256,We(e,t,n,o),t.child}var wi={dehydrated:null,treeContext:null,retryLane:0};function Si(e){return{baseLanes:e,cachePool:null,transitions:null}}function Nu(e,t,n){var o=t.pendingProps,a=Ce.current,i=!1,l=(t.flags&128)!==0,f;if((f=l)||(f=e!==null&&e.memoizedState===null?!1:(a&2)!==0),f?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),ye(Ce,a&1),e===null)return Ya(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=o.children,e=o.fallback,i?(o=t.mode,i=t.child,l={mode:"hidden",children:l},(o&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Lr(l,o,0,null),e=yn(e,o,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Si(n),t.memoizedState=wi,e):ki(t,l));if(a=e.memoizedState,a!==null&&(f=a.dehydrated,f!==null))return pf(e,t,l,o,f,a,n);if(i){i=o.fallback,l=t.mode,a=e.child,f=a.sibling;var m={mode:"hidden",children:o.children};return(l&1)===0&&t.child!==a?(o=t.child,o.childLanes=0,o.pendingProps=m,t.deletions=null):(o=nn(a,m),o.subtreeFlags=a.subtreeFlags&14680064),f!==null?i=nn(f,i):(i=yn(i,l,n,null),i.flags|=2),i.return=t,o.return=t,o.sibling=i,t.child=o,o=i,i=t.child,l=e.child.memoizedState,l=l===null?Si(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=wi,o}return i=e.child,e=i.sibling,o=nn(i,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function ki(e,t){return t=Lr({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Er(e,t,n,o){return o!==null&&Ka(o),Dn(t,e.child,null,n),e=ki(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pf(e,t,n,o,a,i,l){if(n)return t.flags&256?(t.flags&=-257,o=xi(Error(s(422))),Er(e,t,l,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=o.fallback,a=t.mode,o=Lr({mode:"visible",children:o.children},a,0,null),i=yn(i,a,l,null),i.flags|=2,o.return=t,i.return=t,o.sibling=i,t.child=o,(t.mode&1)!==0&&Dn(t,e.child,null,l),t.child.memoizedState=Si(l),t.memoizedState=wi,i);if((t.mode&1)===0)return Er(e,t,l,null);if(a.data==="$!"){if(o=a.nextSibling&&a.nextSibling.dataset,o)var f=o.dgst;return o=f,i=Error(s(419)),o=xi(i,o,void 0),Er(e,t,l,o)}if(f=(l&e.childLanes)!==0,Je||f){if(o=De,o!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(o.suspendedLanes|l))!==0?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Tt(e,a),wt(o,e,a,-1))}return Li(),o=xi(Error(s(421))),Er(e,t,l,o)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Ef.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,at=Ut(a.nextSibling),rt=t,je=!0,xt=null,e!==null&&(lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=cn,Pt=e.id,_t=e.overflow,cn=t),t=ki(t,o.children),t.flags|=4096,t)}function Fu(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),ei(e.return,t,n)}function ji(e,t,n,o,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=o,i.tail=n,i.tailMode=a)}function zu(e,t,n){var o=t.pendingProps,a=o.revealOrder,i=o.tail;if(We(e,t,o.children,n),o=Ce.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Fu(e,n,t);else if(e.tag===19)Fu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(ye(Ce,o),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&yr(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),ji(t,!1,a,n,i);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&yr(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}ji(t,!0,n,null,i);break;case"together":ji(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Nr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),hn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=nn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=nn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function mf(e,t,n){switch(t.tag){case 3:Cu(t),qn();break;case 5:Vl(t);break;case 1:Xe(t.type)&&ur(t);break;case 4:oi(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,a=t.memoizedProps.value;ye(hr,o._currentValue),o._currentValue=a;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(ye(Ce,Ce.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Nu(e,t,n):(ye(Ce,Ce.current&1),e=qt(e,t,n),e!==null?e.sibling:null);ye(Ce,Ce.current&1);break;case 19:if(o=(n&t.childLanes)!==0,(e.flags&128)!==0){if(o)return zu(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ye(Ce,Ce.current),o)break;return null;case 22:case 23:return t.lanes=0,Su(e,t,n)}return qt(e,t,n)}var Mu,Ci,Au,Pu;Mu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ci=function(){},Au=function(e,t,n,o){var a=e.memoizedProps;if(a!==o){e=t.stateNode,pn(jt.current);var i=null;switch(n){case"input":a=ea(e,a),o=ea(e,o),i=[];break;case"select":a=I({},a,{value:void 0}),o=I({},o,{value:void 0}),i=[];break;case"textarea":a=oa(e,a),o=oa(e,o),i=[];break;default:typeof a.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=ir)}aa(n,o);var l;n=null;for(w in a)if(!o.hasOwnProperty(w)&&a.hasOwnProperty(w)&&a[w]!=null)if(w==="style"){var f=a[w];for(l in f)f.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(d.hasOwnProperty(w)?i||(i=[]):(i=i||[]).push(w,null));for(w in o){var m=o[w];if(f=a!=null?a[w]:void 0,o.hasOwnProperty(w)&&m!==f&&(m!=null||f!=null))if(w==="style")if(f){for(l in f)!f.hasOwnProperty(l)||m&&m.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in m)m.hasOwnProperty(l)&&f[l]!==m[l]&&(n||(n={}),n[l]=m[l])}else n||(i||(i=[]),i.push(w,n)),n=m;else w==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,f=f?f.__html:void 0,m!=null&&f!==m&&(i=i||[]).push(w,m)):w==="children"?typeof m!="string"&&typeof m!="number"||(i=i||[]).push(w,""+m):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(d.hasOwnProperty(w)?(m!=null&&w==="onScroll"&&we("scroll",e),i||f===m||(i=[])):(i=i||[]).push(w,m))}n&&(i=i||[]).push("style",n);var w=i;(t.updateQueue=w)&&(t.flags|=4)}},Pu=function(e,t,n,o){n!==o&&(t.flags|=4)};function Fo(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,o|=a.subtreeFlags&14680064,o|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,o|=a.subtreeFlags,o|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function hf(e,t,n){var o=t.pendingProps;switch(Wa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return Xe(t.type)&&lr(),$e(t),null;case 3:return o=t.stateNode,In(),Se(Ke),Se(He),ii(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(pr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(qi(xt),xt=null))),Ci(e,t),$e(t),null;case 5:ri(t);var a=pn(ko.current);if(n=t.type,e!==null&&t.stateNode!=null)Au(e,t,n,o,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(s(166));return $e(t),null}if(e=pn(jt.current),pr(t)){o=t.stateNode,n=t.type;var i=t.memoizedProps;switch(o[kt]=t,o[vo]=i,e=(t.mode&1)!==0,n){case"dialog":we("cancel",o),we("close",o);break;case"iframe":case"object":case"embed":we("load",o);break;case"video":case"audio":for(a=0;a<ho.length;a++)we(ho[a],o);break;case"source":we("error",o);break;case"img":case"image":case"link":we("error",o),we("load",o);break;case"details":we("toggle",o);break;case"input":fs(o,i),we("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!i.multiple},we("invalid",o);break;case"textarea":hs(o,i),we("invalid",o)}aa(n,i),a=null;for(var l in i)if(i.hasOwnProperty(l)){var f=i[l];l==="children"?typeof f=="string"?o.textContent!==f&&(i.suppressHydrationWarning!==!0&&ar(o.textContent,f,e),a=["children",f]):typeof f=="number"&&o.textContent!==""+f&&(i.suppressHydrationWarning!==!0&&ar(o.textContent,f,e),a=["children",""+f]):d.hasOwnProperty(l)&&f!=null&&l==="onScroll"&&we("scroll",o)}switch(n){case"input":qo(o),ms(o,i,!0);break;case"textarea":qo(o),xs(o);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(o.onclick=ir)}o=a,t.updateQueue=o,o!==null&&(t.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=vs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=l.createElement(n,{is:o.is}):(e=l.createElement(n),n==="select"&&(l=e,o.multiple?l.multiple=!0:o.size&&(l.size=o.size))):e=l.createElementNS(e,n),e[kt]=t,e[vo]=o,Mu(e,t,!1,!1),t.stateNode=e;e:{switch(l=ia(n,o),n){case"dialog":we("cancel",e),we("close",e),a=o;break;case"iframe":case"object":case"embed":we("load",e),a=o;break;case"video":case"audio":for(a=0;a<ho.length;a++)we(ho[a],e);a=o;break;case"source":we("error",e),a=o;break;case"img":case"image":case"link":we("error",e),we("load",e),a=o;break;case"details":we("toggle",e),a=o;break;case"input":fs(e,o),a=ea(e,o),we("invalid",e);break;case"option":a=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},a=I({},o,{value:void 0}),we("invalid",e);break;case"textarea":hs(e,o),a=oa(e,o),we("invalid",e);break;default:a=o}aa(n,a),f=a;for(i in f)if(f.hasOwnProperty(i)){var m=f[i];i==="style"?ws(e,m):i==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&ys(e,m)):i==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&Yn(e,m):typeof m=="number"&&Yn(e,""+m):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?m!=null&&i==="onScroll"&&we("scroll",e):m!=null&&se(e,i,m,l))}switch(n){case"input":qo(e),ms(e,o,!1);break;case"textarea":qo(e),xs(e);break;case"option":o.value!=null&&e.setAttribute("value",""+he(o.value));break;case"select":e.multiple=!!o.multiple,i=o.value,i!=null?wn(e,!!o.multiple,i,!1):o.defaultValue!=null&&wn(e,!!o.multiple,o.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ir)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)Pu(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(s(166));if(n=pn(ko.current),pn(jt.current),pr(t)){if(o=t.stateNode,n=t.memoizedProps,o[kt]=t,(i=o.nodeValue!==n)&&(e=rt,e!==null))switch(e.tag){case 3:ar(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ar(o.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[kt]=t,t.stateNode=o}return $e(t),null;case 13:if(Se(Ce),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Rl(),qn(),t.flags|=98560,i=!1;else if(i=pr(t),o!==null&&o.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[kt]=t}else qn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else xt!==null&&(qi(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?Re===0&&(Re=3):Li())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return In(),Ci(e,t),e===null&&go(t.stateNode.containerInfo),$e(t),null;case 10:return Za(t.type._context),$e(t),null;case 17:return Xe(t.type)&&lr(),$e(t),null;case 19:if(Se(Ce),i=t.memoizedState,i===null)return $e(t),null;if(o=(t.flags&128)!==0,l=i.rendering,l===null)if(o)Fo(i,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=yr(e),l!==null){for(t.flags|=128,Fo(i,!1),o=l.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)i=n,e=o,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ye(Ce,Ce.current&1|2),t.child}e=e.sibling}i.tail!==null&&Me()>$n&&(t.flags|=128,o=!0,Fo(i,!1),t.lanes=4194304)}else{if(!o)if(e=yr(l),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Fo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!je)return $e(t),null}else 2*Me()-i.renderingStartTime>$n&&n!==1073741824&&(t.flags|=128,o=!0,Fo(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Me(),t.sibling=null,n=Ce.current,ye(Ce,o?n&1|2:n&1),t):($e(t),null);case 22:case 23:return Oi(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(it&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function gf(e,t){switch(Wa(t),t.tag){case 1:return Xe(t.type)&&lr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return In(),Se(Ke),Se(He),ii(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ri(t),null;case 13:if(Se(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));qn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(Ce),null;case 4:return In(),null;case 10:return Za(t.type._context),null;case 22:case 23:return Oi(),null;case 24:return null;default:return null}}var Fr=!1,Ue=!1,xf=typeof WeakSet=="function"?WeakSet:Set,L=null;function Hn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){Fe(e,t,o)}else n.current=null}function Ei(e,t,n){try{n()}catch(o){Fe(e,t,o)}}var _u=!1;function vf(e,t){if(Oa=Go,e=dl(),Ma(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var a=o.anchorOffset,i=o.focusNode;o=o.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,f=-1,m=-1,w=0,M=0,A=e,F=null;t:for(;;){for(var O;A!==n||a!==0&&A.nodeType!==3||(f=l+a),A!==i||o!==0&&A.nodeType!==3||(m=l+o),A.nodeType===3&&(l+=A.nodeValue.length),(O=A.firstChild)!==null;)F=A,A=O;for(;;){if(A===e)break t;if(F===n&&++w===a&&(f=l),F===i&&++M===o&&(m=l),(O=A.nextSibling)!==null)break;A=F,F=A.parentNode}A=O}n=f===-1||m===-1?null:{start:f,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(La={focusedElem:e,selectionRange:n},Go=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var H=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(H!==null){var V=H.memoizedProps,Ae=H.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?V:vt(t.type,V),Ae);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var b=t.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(_){Fe(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return H=_u,_u=!1,H}function zo(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var a=o=o.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ei(t,n,i)}a=a.next}while(a!==o)}}function zr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function Ni(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Tu(e){var t=e.alternate;t!==null&&(e.alternate=null,Tu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[vo],delete t[Va],delete t[Zd],delete t[ef])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ru(e){return e.tag===5||e.tag===3||e.tag===4}function qu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ru(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fi(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ir));else if(o!==4&&(e=e.child,e!==null))for(Fi(e,t,n),e=e.sibling;e!==null;)Fi(e,t,n),e=e.sibling}function zi(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(zi(e,t,n),e=e.sibling;e!==null;)zi(e,t,n),e=e.sibling}var Le=null,yt=!1;function Xt(e,t,n){for(n=n.child;n!==null;)Du(e,t,n),n=n.sibling}function Du(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Ho,n)}catch{}switch(n.tag){case 5:Ue||Hn(n,t);case 6:var o=Le,a=yt;Le=null,Xt(e,t,n),Le=o,yt=a,Le!==null&&(yt?(e=Le,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Le.removeChild(n.stateNode));break;case 18:Le!==null&&(yt?(e=Le,n=n.stateNode,e.nodeType===8?Ha(e.parentNode,n):e.nodeType===1&&Ha(e,n),io(e)):Ha(Le,n.stateNode));break;case 4:o=Le,a=yt,Le=n.stateNode.containerInfo,yt=!0,Xt(e,t,n),Le=o,yt=a;break;case 0:case 11:case 14:case 15:if(!Ue&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){a=o=o.next;do{var i=a,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Ei(n,t,l),a=a.next}while(a!==o)}Xt(e,t,n);break;case 1:if(!Ue&&(Hn(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(f){Fe(n,t,f)}Xt(e,t,n);break;case 21:Xt(e,t,n);break;case 22:n.mode&1?(Ue=(o=Ue)||n.memoizedState!==null,Xt(e,t,n),Ue=o):Xt(e,t,n);break;default:Xt(e,t,n)}}function Ou(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new xf),t.forEach(function(o){var a=Nf.bind(null,e,o);n.has(o)||(n.add(o),o.then(a,a))})}}function bt(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var a=n[o];try{var i=e,l=t,f=l;e:for(;f!==null;){switch(f.tag){case 5:Le=f.stateNode,yt=!1;break e;case 3:Le=f.stateNode.containerInfo,yt=!0;break e;case 4:Le=f.stateNode.containerInfo,yt=!0;break e}f=f.return}if(Le===null)throw Error(s(160));Du(i,l,a),Le=null,yt=!1;var m=a.alternate;m!==null&&(m.return=null),a.return=null}catch(w){Fe(a,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Lu(t,e),t=t.sibling}function Lu(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(bt(t,e),Et(e),o&4){try{zo(3,e,e.return),zr(3,e)}catch(V){Fe(e,e.return,V)}try{zo(5,e,e.return)}catch(V){Fe(e,e.return,V)}}break;case 1:bt(t,e),Et(e),o&512&&n!==null&&Hn(n,n.return);break;case 5:if(bt(t,e),Et(e),o&512&&n!==null&&Hn(n,n.return),e.flags&32){var a=e.stateNode;try{Yn(a,"")}catch(V){Fe(e,e.return,V)}}if(o&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,f=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{f==="input"&&i.type==="radio"&&i.name!=null&&ps(a,i),ia(f,l);var w=ia(f,i);for(l=0;l<m.length;l+=2){var M=m[l],A=m[l+1];M==="style"?ws(a,A):M==="dangerouslySetInnerHTML"?ys(a,A):M==="children"?Yn(a,A):se(a,M,A,w)}switch(f){case"input":ta(a,i);break;case"textarea":gs(a,i);break;case"select":var F=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var O=i.value;O!=null?wn(a,!!i.multiple,O,!1):F!==!!i.multiple&&(i.defaultValue!=null?wn(a,!!i.multiple,i.defaultValue,!0):wn(a,!!i.multiple,i.multiple?[]:"",!1))}a[vo]=i}catch(V){Fe(e,e.return,V)}}break;case 6:if(bt(t,e),Et(e),o&4){if(e.stateNode===null)throw Error(s(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(V){Fe(e,e.return,V)}}break;case 3:if(bt(t,e),Et(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{io(t.containerInfo)}catch(V){Fe(e,e.return,V)}break;case 4:bt(t,e),Et(e);break;case 13:bt(t,e),Et(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Pi=Me())),o&4&&Ou(e);break;case 22:if(M=n!==null&&n.memoizedState!==null,e.mode&1?(Ue=(w=Ue)||M,bt(t,e),Ue=w):bt(t,e),Et(e),o&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!M&&(e.mode&1)!==0)for(L=e,M=e.child;M!==null;){for(A=L=M;L!==null;){switch(F=L,O=F.child,F.tag){case 0:case 11:case 14:case 15:zo(4,F,F.return);break;case 1:Hn(F,F.return);var H=F.stateNode;if(typeof H.componentWillUnmount=="function"){o=F,n=F.return;try{t=o,H.props=t.memoizedProps,H.state=t.memoizedState,H.componentWillUnmount()}catch(V){Fe(o,n,V)}}break;case 5:Hn(F,F.return);break;case 22:if(F.memoizedState!==null){Hu(A);continue}}O!==null?(O.return=F,L=O):Hu(A)}M=M.sibling}e:for(M=null,A=e;;){if(A.tag===5){if(M===null){M=A;try{a=A.stateNode,w?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(f=A.stateNode,m=A.memoizedProps.style,l=m!=null&&m.hasOwnProperty("display")?m.display:null,f.style.display=bs("display",l))}catch(V){Fe(e,e.return,V)}}}else if(A.tag===6){if(M===null)try{A.stateNode.nodeValue=w?"":A.memoizedProps}catch(V){Fe(e,e.return,V)}}else if((A.tag!==22&&A.tag!==23||A.memoizedState===null||A===e)&&A.child!==null){A.child.return=A,A=A.child;continue}if(A===e)break e;for(;A.sibling===null;){if(A.return===null||A.return===e)break e;M===A&&(M=null),A=A.return}M===A&&(M=null),A.sibling.return=A.return,A=A.sibling}}break;case 19:bt(t,e),Et(e),o&4&&Ou(e);break;case 21:break;default:bt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ru(n)){var o=n;break e}n=n.return}throw Error(s(160))}switch(o.tag){case 5:var a=o.stateNode;o.flags&32&&(Yn(a,""),o.flags&=-33);var i=qu(e);zi(e,i,a);break;case 3:case 4:var l=o.stateNode.containerInfo,f=qu(e);Fi(e,f,l);break;default:throw Error(s(161))}}catch(m){Fe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yf(e,t,n){L=e,Iu(e)}function Iu(e,t,n){for(var o=(e.mode&1)!==0;L!==null;){var a=L,i=a.child;if(a.tag===22&&o){var l=a.memoizedState!==null||Fr;if(!l){var f=a.alternate,m=f!==null&&f.memoizedState!==null||Ue;f=Fr;var w=Ue;if(Fr=l,(Ue=m)&&!w)for(L=a;L!==null;)l=L,m=l.child,l.tag===22&&l.memoizedState!==null?Vu(a):m!==null?(m.return=l,L=m):Vu(a);for(;i!==null;)L=i,Iu(i),i=i.sibling;L=a,Fr=f,Ue=w}Bu(e)}else(a.subtreeFlags&8772)!==0&&i!==null?(i.return=a,L=i):Bu(e)}}function Bu(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||zr(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Ue)if(n===null)o.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:vt(t.type,n.memoizedProps);o.componentDidUpdate(a,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Hl(t,i,o);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Hl(t,l,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var M=w.memoizedState;if(M!==null){var A=M.dehydrated;A!==null&&io(A)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ue||t.flags&512&&Ni(t)}catch(F){Fe(t,t.return,F)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function Hu(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function Vu(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{zr(4,t)}catch(m){Fe(t,n,m)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var a=t.return;try{o.componentDidMount()}catch(m){Fe(t,a,m)}}var i=t.return;try{Ni(t)}catch(m){Fe(t,i,m)}break;case 5:var l=t.return;try{Ni(t)}catch(m){Fe(t,l,m)}}}catch(m){Fe(t,t.return,m)}if(t===e){L=null;break}var f=t.sibling;if(f!==null){f.return=t.return,L=f;break}L=t.return}}var bf=Math.ceil,Mr=ne.ReactCurrentDispatcher,Mi=ne.ReactCurrentOwner,ft=ne.ReactCurrentBatchConfig,ce=0,De=null,Pe=null,Ie=0,it=0,Vn=Qt(0),Re=0,Mo=null,hn=0,Ar=0,Ai=0,Ao=null,Ze=null,Pi=0,$n=1/0,Dt=null,Pr=!1,_i=null,Jt=null,_r=!1,Zt=null,Tr=0,Po=0,Ti=null,Rr=-1,qr=0;function Ge(){return(ce&6)!==0?Me():Rr!==-1?Rr:Rr=Me()}function en(e){return(e.mode&1)===0?1:(ce&2)!==0&&Ie!==0?Ie&-Ie:nf.transition!==null?(qr===0&&(qr=qs()),qr):(e=ge,e!==0||(e=window.event,e=e===void 0?16:Us(e.type)),e)}function wt(e,t,n,o){if(50<Po)throw Po=0,Ti=null,Error(s(185));to(e,n,o),((ce&2)===0||e!==De)&&(e===De&&((ce&2)===0&&(Ar|=n),Re===4&&tn(e,Ie)),et(e,o),n===1&&ce===0&&(t.mode&1)===0&&($n=Me()+500,cr&&Gt()))}function et(e,t){var n=e.callbackNode;nd(e,t);var o=Uo(e,e===De?Ie:0);if(o===0)n!==null&&_s(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&_s(n),t===1)e.tag===0?tf(Uu.bind(null,e)):Ml(Uu.bind(null,e)),Xd(function(){(ce&6)===0&&Gt()}),n=null;else{switch(Ds(o)){case 1:n=pa;break;case 4:n=Ts;break;case 16:n=Bo;break;case 536870912:n=Rs;break;default:n=Bo}n=Zu(n,$u.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function $u(e,t){if(Rr=-1,qr=0,(ce&6)!==0)throw Error(s(327));var n=e.callbackNode;if(Un()&&e.callbackNode!==n)return null;var o=Uo(e,e===De?Ie:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Dr(e,o);else{t=o;var a=ce;ce|=2;var i=Wu();(De!==e||Ie!==t)&&(Dt=null,$n=Me()+500,xn(e,t));do try{kf();break}catch(f){Qu(e,f)}while(!0);Ja(),Mr.current=i,ce=a,Pe!==null?t=0:(De=null,Ie=0,t=Re)}if(t!==0){if(t===2&&(a=ma(e),a!==0&&(o=a,t=Ri(e,a))),t===1)throw n=Mo,xn(e,0),tn(e,o),et(e,Me()),n;if(t===6)tn(e,o);else{if(a=e.current.alternate,(o&30)===0&&!wf(a)&&(t=Dr(e,o),t===2&&(i=ma(e),i!==0&&(o=i,t=Ri(e,i))),t===1))throw n=Mo,xn(e,0),tn(e,o),et(e,Me()),n;switch(e.finishedWork=a,e.finishedLanes=o,t){case 0:case 1:throw Error(s(345));case 2:vn(e,Ze,Dt);break;case 3:if(tn(e,o),(o&130023424)===o&&(t=Pi+500-Me(),10<t)){if(Uo(e,0)!==0)break;if(a=e.suspendedLanes,(a&o)!==o){Ge(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ba(vn.bind(null,e,Ze,Dt),t);break}vn(e,Ze,Dt);break;case 4:if(tn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,a=-1;0<o;){var l=31-ht(o);i=1<<l,l=t[l],l>a&&(a=l),o&=~i}if(o=a,o=Me()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*bf(o/1960))-o,10<o){e.timeoutHandle=Ba(vn.bind(null,e,Ze,Dt),o);break}vn(e,Ze,Dt);break;case 5:vn(e,Ze,Dt);break;default:throw Error(s(329))}}}return et(e,Me()),e.callbackNode===n?$u.bind(null,e):null}function Ri(e,t){var n=Ao;return e.current.memoizedState.isDehydrated&&(xn(e,t).flags|=256),e=Dr(e,t),e!==2&&(t=Ze,Ze=n,t!==null&&qi(t)),e}function qi(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function wf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var a=n[o],i=a.getSnapshot;a=a.value;try{if(!gt(i(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tn(e,t){for(t&=~Ai,t&=~Ar,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),o=1<<n;e[n]=-1,t&=~o}}function Uu(e){if((ce&6)!==0)throw Error(s(327));Un();var t=Uo(e,0);if((t&1)===0)return et(e,Me()),null;var n=Dr(e,t);if(e.tag!==0&&n===2){var o=ma(e);o!==0&&(t=o,n=Ri(e,o))}if(n===1)throw n=Mo,xn(e,0),tn(e,t),et(e,Me()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,vn(e,Ze,Dt),et(e,Me()),null}function Di(e,t){var n=ce;ce|=1;try{return e(t)}finally{ce=n,ce===0&&($n=Me()+500,cr&&Gt())}}function gn(e){Zt!==null&&Zt.tag===0&&(ce&6)===0&&Un();var t=ce;ce|=1;var n=ft.transition,o=ge;try{if(ft.transition=null,ge=1,e)return e()}finally{ge=o,ft.transition=n,ce=t,(ce&6)===0&&Gt()}}function Oi(){it=Vn.current,Se(Vn)}function xn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Kd(n)),Pe!==null)for(n=Pe.return;n!==null;){var o=n;switch(Wa(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&lr();break;case 3:In(),Se(Ke),Se(He),ii();break;case 5:ri(o);break;case 4:In();break;case 13:Se(Ce);break;case 19:Se(Ce);break;case 10:Za(o.type._context);break;case 22:case 23:Oi()}n=n.return}if(De=e,Pe=e=nn(e.current,null),Ie=it=t,Re=0,Mo=null,Ai=Ar=hn=0,Ze=Ao=null,fn!==null){for(t=0;t<fn.length;t++)if(n=fn[t],o=n.interleaved,o!==null){n.interleaved=null;var a=o.next,i=n.pending;if(i!==null){var l=i.next;i.next=a,o.next=l}n.pending=o}fn=null}return e}function Qu(e,t){do{var n=Pe;try{if(Ja(),br.current=jr,wr){for(var o=Ee.memoizedState;o!==null;){var a=o.queue;a!==null&&(a.pending=null),o=o.next}wr=!1}if(mn=0,qe=Te=Ee=null,jo=!1,Co=0,Mi.current=null,n===null||n.return===null){Re=1,Mo=t,Pe=null;break}e:{var i=e,l=n.return,f=n,m=t;if(t=Ie,f.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=m,M=f,A=M.tag;if((M.mode&1)===0&&(A===0||A===11||A===15)){var F=M.alternate;F?(M.updateQueue=F.updateQueue,M.memoizedState=F.memoizedState,M.lanes=F.lanes):(M.updateQueue=null,M.memoizedState=null)}var O=xu(l);if(O!==null){O.flags&=-257,vu(O,l,f,i,t),O.mode&1&&gu(i,w,t),t=O,m=w;var H=t.updateQueue;if(H===null){var V=new Set;V.add(m),t.updateQueue=V}else H.add(m);break e}else{if((t&1)===0){gu(i,w,t),Li();break e}m=Error(s(426))}}else if(je&&f.mode&1){var Ae=xu(l);if(Ae!==null){(Ae.flags&65536)===0&&(Ae.flags|=256),vu(Ae,l,f,i,t),Ka(Bn(m,f));break e}}i=m=Bn(m,f),Re!==4&&(Re=2),Ao===null?Ao=[i]:Ao.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=mu(i,m,t);Bl(i,y);break e;case 1:f=m;var h=i.type,b=i.stateNode;if((i.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Jt===null||!Jt.has(b)))){i.flags|=65536,t&=-t,i.lanes|=t;var _=hu(i,f,t);Bl(i,_);break e}}i=i.return}while(i!==null)}Yu(n)}catch($){t=$,Pe===n&&n!==null&&(Pe=n=n.return);continue}break}while(!0)}function Wu(){var e=Mr.current;return Mr.current=jr,e===null?jr:e}function Li(){(Re===0||Re===3||Re===2)&&(Re=4),De===null||(hn&268435455)===0&&(Ar&268435455)===0||tn(De,Ie)}function Dr(e,t){var n=ce;ce|=2;var o=Wu();(De!==e||Ie!==t)&&(Dt=null,xn(e,t));do try{Sf();break}catch(a){Qu(e,a)}while(!0);if(Ja(),ce=n,Mr.current=o,Pe!==null)throw Error(s(261));return De=null,Ie=0,Re}function Sf(){for(;Pe!==null;)Gu(Pe)}function kf(){for(;Pe!==null&&!Wc();)Gu(Pe)}function Gu(e){var t=Ju(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Yu(e):Pe=t,Mi.current=null}function Yu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=hf(n,t,it),n!==null){Pe=n;return}}else{if(n=gf(n,t),n!==null){n.flags&=32767,Pe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Pe=null;return}}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);Re===0&&(Re=5)}function vn(e,t,n){var o=ge,a=ft.transition;try{ft.transition=null,ge=1,jf(e,t,n,o)}finally{ft.transition=a,ge=o}return null}function jf(e,t,n,o){do Un();while(Zt!==null);if((ce&6)!==0)throw Error(s(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(od(e,i),e===De&&(Pe=De=null,Ie=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||_r||(_r=!0,Zu(Bo,function(){return Un(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=ft.transition,ft.transition=null;var l=ge;ge=1;var f=ce;ce|=4,Mi.current=null,vf(e,n),Lu(n,e),Vd(La),Go=!!Oa,La=Oa=null,e.current=n,yf(n),Gc(),ce=f,ge=l,ft.transition=i}else e.current=n;if(_r&&(_r=!1,Zt=e,Tr=a),i=e.pendingLanes,i===0&&(Jt=null),Xc(n.stateNode),et(e,Me()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],o(a.value,{componentStack:a.stack,digest:a.digest});if(Pr)throw Pr=!1,e=_i,_i=null,e;return(Tr&1)!==0&&e.tag!==0&&Un(),i=e.pendingLanes,(i&1)!==0?e===Ti?Po++:(Po=0,Ti=e):Po=0,Gt(),null}function Un(){if(Zt!==null){var e=Ds(Tr),t=ft.transition,n=ge;try{if(ft.transition=null,ge=16>e?16:e,Zt===null)var o=!1;else{if(e=Zt,Zt=null,Tr=0,(ce&6)!==0)throw Error(s(331));var a=ce;for(ce|=4,L=e.current;L!==null;){var i=L,l=i.child;if((L.flags&16)!==0){var f=i.deletions;if(f!==null){for(var m=0;m<f.length;m++){var w=f[m];for(L=w;L!==null;){var M=L;switch(M.tag){case 0:case 11:case 15:zo(8,M,i)}var A=M.child;if(A!==null)A.return=M,L=A;else for(;L!==null;){M=L;var F=M.sibling,O=M.return;if(Tu(M),M===w){L=null;break}if(F!==null){F.return=O,L=F;break}L=O}}}var H=i.alternate;if(H!==null){var V=H.child;if(V!==null){H.child=null;do{var Ae=V.sibling;V.sibling=null,V=Ae}while(V!==null)}}L=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,L=l;else e:for(;L!==null;){if(i=L,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:zo(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,L=y;break e}L=i.return}}var h=e.current;for(L=h;L!==null;){l=L;var b=l.child;if((l.subtreeFlags&2064)!==0&&b!==null)b.return=l,L=b;else e:for(l=h;L!==null;){if(f=L,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:zr(9,f)}}catch($){Fe(f,f.return,$)}if(f===l){L=null;break e}var _=f.sibling;if(_!==null){_.return=f.return,L=_;break e}L=f.return}}if(ce=a,Gt(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Ho,e)}catch{}o=!0}return o}finally{ge=n,ft.transition=t}}return!1}function Ku(e,t,n){t=Bn(n,t),t=mu(e,t,1),e=Kt(e,t,1),t=Ge(),e!==null&&(to(e,1,t),et(e,t))}function Fe(e,t,n){if(e.tag===3)Ku(e,e,n);else for(;t!==null;){if(t.tag===3){Ku(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Jt===null||!Jt.has(o))){e=Bn(n,e),e=hu(t,e,1),t=Kt(t,e,1),e=Ge(),t!==null&&(to(t,1,e),et(t,e));break}}t=t.return}}function Cf(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&n,De===e&&(Ie&n)===n&&(Re===4||Re===3&&(Ie&130023424)===Ie&&500>Me()-Pi?xn(e,0):Ai|=n),et(e,t)}function Xu(e,t){t===0&&((e.mode&1)===0?t=1:(t=$o,$o<<=1,($o&130023424)===0&&($o=4194304)));var n=Ge();e=Tt(e,t),e!==null&&(to(e,t,n),et(e,n))}function Ef(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Xu(e,n)}function Nf(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(s(314))}o!==null&&o.delete(t),Xu(e,n)}var Ju;Ju=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)Je=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Je=!1,mf(e,t,n);Je=(e.flags&131072)!==0}else Je=!1,je&&(t.flags&1048576)!==0&&Al(t,fr,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Nr(e,t),e=t.pendingProps;var a=_n(t,He.current);Ln(t,n),a=ui(null,t,o,e,a,n);var i=ci();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(o)?(i=!0,ur(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ni(t),a.updater=Cr,t.stateNode=a,a._reactInternals=t,gi(t,o,e,n),t=bi(null,t,o,!0,i,n)):(t.tag=0,je&&i&&Qa(t),We(null,t,a,n),t=t.child),t;case 16:o=t.elementType;e:{switch(Nr(e,t),e=t.pendingProps,a=o._init,o=a(o._payload),t.type=o,a=t.tag=zf(o),e=vt(o,e),a){case 0:t=yi(null,t,o,e,n);break e;case 1:t=ju(null,t,o,e,n);break e;case 11:t=yu(null,t,o,e,n);break e;case 14:t=bu(null,t,o,vt(o.type,e),n);break e}throw Error(s(306,o,""))}return t;case 0:return o=t.type,a=t.pendingProps,a=t.elementType===o?a:vt(o,a),yi(e,t,o,a,n);case 1:return o=t.type,a=t.pendingProps,a=t.elementType===o?a:vt(o,a),ju(e,t,o,a,n);case 3:e:{if(Cu(t),e===null)throw Error(s(387));o=t.pendingProps,i=t.memoizedState,a=i.element,Il(e,t),vr(t,o,null,n);var l=t.memoizedState;if(o=l.element,i.isDehydrated)if(i={element:o,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=Bn(Error(s(423)),t),t=Eu(e,t,o,n,a);break e}else if(o!==a){a=Bn(Error(s(424)),t),t=Eu(e,t,o,n,a);break e}else for(at=Ut(t.stateNode.containerInfo.firstChild),rt=t,je=!0,xt=null,n=Ol(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qn(),o===a){t=qt(e,t,n);break e}We(e,t,o,n)}t=t.child}return t;case 5:return Vl(t),e===null&&Ya(t),o=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,l=a.children,Ia(o,a)?l=null:i!==null&&Ia(o,i)&&(t.flags|=32),ku(e,t),We(e,t,l,n),t.child;case 6:return e===null&&Ya(t),null;case 13:return Nu(e,t,n);case 4:return oi(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Dn(t,null,o,n):We(e,t,o,n),t.child;case 11:return o=t.type,a=t.pendingProps,a=t.elementType===o?a:vt(o,a),yu(e,t,o,a,n);case 7:return We(e,t,t.pendingProps,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,a=t.pendingProps,i=t.memoizedProps,l=a.value,ye(hr,o._currentValue),o._currentValue=l,i!==null)if(gt(i.value,l)){if(i.children===a.children&&!Ke.current){t=qt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var f=i.dependencies;if(f!==null){l=i.child;for(var m=f.firstContext;m!==null;){if(m.context===o){if(i.tag===1){m=Rt(-1,n&-n),m.tag=2;var w=i.updateQueue;if(w!==null){w=w.shared;var M=w.pending;M===null?m.next=m:(m.next=M.next,M.next=m),w.pending=m}}i.lanes|=n,m=i.alternate,m!==null&&(m.lanes|=n),ei(i.return,n,t),f.lanes|=n;break}m=m.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(s(341));l.lanes|=n,f=l.alternate,f!==null&&(f.lanes|=n),ei(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}We(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,o=t.pendingProps.children,Ln(t,n),a=ct(a),o=o(a),t.flags|=1,We(e,t,o,n),t.child;case 14:return o=t.type,a=vt(o,t.pendingProps),a=vt(o.type,a),bu(e,t,o,a,n);case 15:return wu(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,a=t.pendingProps,a=t.elementType===o?a:vt(o,a),Nr(e,t),t.tag=1,Xe(o)?(e=!0,ur(t)):e=!1,Ln(t,n),fu(t,o,a),gi(t,o,a,n),bi(null,t,o,!0,e,n);case 19:return zu(e,t,n);case 22:return Su(e,t,n)}throw Error(s(156,t.tag))};function Zu(e,t){return Ps(e,t)}function Ff(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,o){return new Ff(e,t,n,o)}function Ii(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zf(e){if(typeof e=="function")return Ii(e)?1:0;if(e!=null){if(e=e.$$typeof,e===st)return 11;if(e===xe)return 14}return 2}function nn(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Or(e,t,n,o,a,i){var l=2;if(o=e,typeof e=="function")Ii(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case me:return yn(n.children,a,i,t);case ae:l=8,a|=8;break;case oe:return e=pt(12,n,t,a|2),e.elementType=oe,e.lanes=i,e;case Qe:return e=pt(13,n,t,a),e.elementType=Qe,e.lanes=i,e;case ee:return e=pt(19,n,t,a),e.elementType=ee,e.lanes=i,e;case Ne:return Lr(n,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case be:l=10;break e;case ue:l=9;break e;case st:l=11;break e;case xe:l=14;break e;case Ye:l=16,o=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=pt(l,n,t,a),t.elementType=e,t.type=o,t.lanes=i,t}function yn(e,t,n,o){return e=pt(7,e,o,t),e.lanes=n,e}function Lr(e,t,n,o){return e=pt(22,e,o,t),e.elementType=Ne,e.lanes=n,e.stateNode={isHidden:!1},e}function Bi(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function Hi(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Mf(e,t,n,o,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ha(0),this.expirationTimes=ha(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ha(0),this.identifierPrefix=o,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Vi(e,t,n,o,a,i,l,f,m){return e=new Mf(e,t,n,f,m),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ni(i),e}function Af(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:J,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function ec(e){if(!e)return Wt;e=e._reactInternals;e:{if(sn(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(Xe(n))return Fl(e,n,t)}return t}function tc(e,t,n,o,a,i,l,f,m){return e=Vi(n,o,!0,e,a,i,l,f,m),e.context=ec(null),n=e.current,o=Ge(),a=en(n),i=Rt(o,a),i.callback=t??null,Kt(n,i,a),e.current.lanes=a,to(e,a,o),et(e,o),e}function Ir(e,t,n,o){var a=t.current,i=Ge(),l=en(a);return n=ec(n),t.context===null?t.context=n:t.pendingContext=n,t=Rt(i,l),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=Kt(a,t,l),e!==null&&(wt(e,a,l,i),xr(e,a,l)),l}function Br(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function nc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $i(e,t){nc(e,t),(e=e.alternate)&&nc(e,t)}function Pf(){return null}var oc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ui(e){this._internalRoot=e}Hr.prototype.render=Ui.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Ir(e,t,null,null)},Hr.prototype.unmount=Ui.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gn(function(){Ir(null,e,null,null)}),t[Mt]=null}};function Hr(e){this._internalRoot=e}Hr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Is();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ht.length&&t!==0&&t<Ht[n].priority;n++);Ht.splice(n,0,e),n===0&&Vs(e)}};function Qi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function rc(){}function _f(e,t,n,o,a){if(a){if(typeof o=="function"){var i=o;o=function(){var w=Br(l);i.call(w)}}var l=tc(t,o,e,0,null,!1,!1,"",rc);return e._reactRootContainer=l,e[Mt]=l.current,go(e.nodeType===8?e.parentNode:e),gn(),l}for(;a=e.lastChild;)e.removeChild(a);if(typeof o=="function"){var f=o;o=function(){var w=Br(m);f.call(w)}}var m=Vi(e,0,!1,null,null,!1,!1,"",rc);return e._reactRootContainer=m,e[Mt]=m.current,go(e.nodeType===8?e.parentNode:e),gn(function(){Ir(t,m,n,o)}),m}function $r(e,t,n,o,a){var i=n._reactRootContainer;if(i){var l=i;if(typeof a=="function"){var f=a;a=function(){var m=Br(l);f.call(m)}}Ir(t,l,e,a)}else l=_f(n,t,e,a,o);return Br(l)}Os=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=eo(t.pendingLanes);n!==0&&(ga(t,n|1),et(t,Me()),(ce&6)===0&&($n=Me()+500,Gt()))}break;case 13:gn(function(){var o=Tt(e,1);if(o!==null){var a=Ge();wt(o,e,1,a)}}),$i(e,1)}},xa=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var n=Ge();wt(t,e,134217728,n)}$i(e,134217728)}},Ls=function(e){if(e.tag===13){var t=en(e),n=Tt(e,t);if(n!==null){var o=Ge();wt(n,e,t,o)}$i(e,t)}},Is=function(){return ge},Bs=function(e,t){var n=ge;try{return ge=e,t()}finally{ge=n}},ua=function(e,t,n){switch(t){case"input":if(ta(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var a=sr(o);if(!a)throw Error(s(90));ds(o),ta(o,a)}}}break;case"textarea":gs(e,n);break;case"select":t=n.value,t!=null&&wn(e,!!n.multiple,t,!1)}},Cs=Di,Es=gn;var Tf={usingClientEntryPoint:!1,Events:[yo,An,sr,ks,js,Di]},_o={findFiberByHostInstance:ln,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Rf={bundleType:_o.bundleType,version:_o.version,rendererPackageName:_o.rendererPackageName,rendererConfig:_o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ms(e),e===null?null:e.stateNode},findFiberByHostInstance:_o.findFiberByHostInstance||Pf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ur=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ur.isDisabled&&Ur.supportsFiber)try{Ho=Ur.inject(Rf),St=Ur}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tf,tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qi(t))throw Error(s(200));return Af(e,t,null,n)},tt.createRoot=function(e,t){if(!Qi(e))throw Error(s(299));var n=!1,o="",a=oc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Vi(e,1,!1,null,null,n,!1,o,a),e[Mt]=t.current,go(e.nodeType===8?e.parentNode:e),new Ui(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Ms(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return gn(e)},tt.hydrate=function(e,t,n){if(!Vr(t))throw Error(s(200));return $r(null,e,t,!0,n)},tt.hydrateRoot=function(e,t,n){if(!Qi(e))throw Error(s(405));var o=n!=null&&n.hydratedSources||null,a=!1,i="",l=oc;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=tc(t,null,e,1,n??null,a,!1,i,l),e[Mt]=t.current,go(e),o)for(e=0;e<o.length;e++)n=o[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new Hr(t)},tt.render=function(e,t,n){if(!Vr(t))throw Error(s(200));return $r(null,e,t,!1,n)},tt.unmountComponentAtNode=function(e){if(!Vr(e))throw Error(s(40));return e._reactRootContainer?(gn(function(){$r(null,null,e,!1,function(){e._reactRootContainer=null,e[Mt]=null})}),!0):!1},tt.unstable_batchedUpdates=Di,tt.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!Vr(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return $r(e,t,n,!1,o)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var fc;function $f(){if(fc)return Yi.exports;fc=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Yi.exports=Vf(),Yi.exports}var pc;function Uf(){if(pc)return Qr;pc=1;var r=$f();return Qr.createRoot=r.createRoot,Qr.hydrateRoot=r.hydrateRoot,Qr}var Qf=Uf();const Wf=kc(Qf),Gf=["aviso","atualizar","historico","bloco-notas"];function ze({nome:r,tamanho:u=16,className:s,style:p}){return c.jsx("img",{src:`./icones/${r}.png`,alt:"","aria-hidden":"true",width:u,height:u,className:s,style:{imageRendering:u>=32||Gf.includes(r)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...p}})}function Yf(){const[r,u]=Y.useState(0),[s,p]=Y.useState(0),[d,g]=Y.useState(!0),[S,j]=Y.useState(!0),[v,k]=Y.useState("pt"),N=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return Y.useEffect(()=>{const T=setInterval(()=>{u(q=>q>=100?(clearInterval(T),100):q+1)},100),E=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],P=setInterval(()=>{u(q=>{const te=E.find(Z=>q>=Z.progress&&s<Z.index);return te&&p(te.index),q})},100),R=setInterval(()=>{g(q=>!q)},300),B=setInterval(()=>{j(q=>!q)},500);return()=>{clearInterval(T),clearInterval(P),clearInterval(R),clearInterval(B)}},[s]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>k("pt"),className:`lang-button ${v==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>k("en"),className:`lang-button ${v==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:N[s]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${r}%`}})}),c.jsxs("div",{className:`progress-percentage ${S?"visible":"invisible"}`,children:[r,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(ze,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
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
 */const Kf=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Xf=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,s,p)=>p?p.toUpperCase():s.toLowerCase()),mc=r=>{const u=Xf(r);return u.charAt(0).toUpperCase()+u.slice(1)},jc=(...r)=>r.filter((u,s,p)=>!!u&&u.trim()!==""&&p.indexOf(u)===s).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=Y.forwardRef(({color:r="currentColor",size:u=24,strokeWidth:s=2,absoluteStrokeWidth:p,className:d="",children:g,iconNode:S,...j},v)=>Y.createElement("svg",{ref:v,...Jf,width:u,height:u,stroke:r,strokeWidth:p?Number(s)*24/Number(u):s,className:jc("lucide",d),...j},[...S.map(([k,N])=>Y.createElement(k,N)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=(r,u)=>{const s=Y.forwardRef(({className:p,...d},g)=>Y.createElement(Zf,{ref:g,iconNode:u,className:jc(`lucide-${Kf(mc(r))}`,`lucide-${r}`,p),...d}));return s.displayName=mc(r),s};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Cc=Be("arrow-left",ep);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],np=Be("battery",tp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],rs=Be("check",op);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],ap=Be("coffee",rp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],sp=Be("copy",ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],up=Be("handshake",lp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],dp=Be("history",cp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],pp=Be("image",fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],as=Be("loader-circle",mp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],gp=Be("pen-tool",hp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],vp=Be("refresh-cw",xp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],bp=Be("shuffle",yp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],an=Be("sparkles",wp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],kp=Be("triangle-alert",Sp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],Cp=Be("wand-sparkles",jp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ec=Be("x",Ep);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Fp=Be("zap",Np);function zp(r,u,s){if(!r||!(Math.random()>.4))return null;if(r==="tech")if(u>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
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
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const Nc={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:r=>`★ PARABÉNS, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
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
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(r,u)=>zp(r,u==="a"?80:u==="m"?50:20)},Mp={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},Ap={id:"natal",nome:"Natal",emoji:"🎄",titulo:r=>`★ FELIZ NATAL, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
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
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(r,u)=>{const s=Mp[r];return s?s[Math.floor(Math.random()*s.length)]:null}},Pp=["seg"],_p=["ter","qua","qui"],Tp=["sex"],Rp=["sab","dom"],Nt=r=>({t:r,d:Pp}),rn=r=>({t:r,d:_p}),Ft=r=>({t:r,d:Tp}),zt=r=>({t:r,d:Rp}),qp={seg:"BOA SEGUNDA",ter:"BOA TERÇA",qua:"BOA QUARTA",qui:"BOA QUINTA",sex:"BOA SEXTA",sab:"BOM SÁBADO",dom:"BOM DOMINGO"},Dp={id:"bomdia",nome:"Bom dia",emoji:"☕",semNome:!0,titulo:(r,u)=>u!=null&&u.dia&&(u.sorte??Math.random())<.5?`★ ${qp[u.dia]}! ★`:"★ BOM DIA, TIME! ★",vibes:{"gratidao-maxima":{cumprimento:["Bom dia, time!","Bom dia, pessoal!",Nt("Boa segunda, time!"),Ft("Boa sexta, pessoal!"),zt("Bom fim de semana, time!")],abertura:[Nt("A segunda chegou sem pedir licença, mas a gente chegou junto."),Nt("Começando a semana com a energia de quem já tomou dois cafés."),rn("Mais um dia de semana pra gente fazer caber no calendário."),rn("Meio de semana é o topo do morro, daqui pra frente é descida."),Ft("Sexta, aquele dia em que todo mundo fica um pouquinho mais gentil no chat."),Ft("Chegamos na sexta, e chegamos inteiros (quase)."),"Passando pra desejar um dia leve antes da primeira call.",zt("Passando só pra desejar um fim de semana longe do notebook."),zt("Sim, é fim de semana. Não, ninguém precisa responder.")],reconhecimento:["Valeu por fazer as manhãs daqui serem menos cinzas que a previsão do tempo.",'Que bom dividir a rotina com gente que responde "bom dia" de volta.',"Valeu por empurrar junto, mesmo quando a pauta não ajuda.","Trabalhar com vocês é a parte boa do expediente (e do café da copa)."],comentario:[],fecho:["Que o dia seja leve e as reuniões, curtas.","Bora com tudo, mas com calma.","Bom trabalho pra todos nós."],piada:["E que hoje ninguém precise lembrar de {p}.","Um abraço especial pra quem ainda fala de {p}."]},"humor-acido":{cumprimento:["Bom dia.","Bom dia (ou quase).","Bom dia (dentro do possível)."],abertura:[Nt("Segunda-feira, essa reunião recorrente que ninguém consegue recusar."),Nt("Voltamos. Não por escolha, mas voltamos."),rn("Já estamos no meio da semana, e a pauta de segunda segue em aberto."),rn("Hoje é aquele dia da semana que ninguém lembra o nome."),Ft('Hoje é sexta, então qualquer "rapidinho" depois das 16h será tratado como ameaça.'),Ft('Sexta-feira: o dia em que o status muda pra "ausente" mais cedo.'),"Pra quem já abriu o e-mail e se arrependeu: força.",zt("Se você está lendo isso no fim de semana, a gente precisa conversar."),zt("Sim, é fim de semana. Não, isso não é uma demanda.")],reconhecimento:["Câmera opcional, café obrigatório.",'Lembrando que "alinhamento rápido" segue sem data pra acabar.',"Que bom que somos resilientes. Pelo menos é o que diz a avaliação de desempenho.","O Teams já está piscando. A gente finge que não viu por mais cinco minutos."],comentario:[],fecho:["Sobrevivam.","Nos vemos na próxima reunião que podia ser um e-mail.","Seguimos."],piada:["Ninguém aguenta mais falar de {p}, mas cá estamos.","Pauta do dia: {p}. De novo."]},"powerpoint-autoajuda":{cumprimento:["Bom dia, guerreiros!","Bom dia, time campeão!","Bom dia, vencedores!","Bom dia, legendários!",zt("Bom fim de semana, campeões!")],abertura:[Nt("Toda segunda é uma página em branco."),Nt("Nova semana, novas oportunidades de abrir chamado."),rn("O meio da semana é onde os fortes se revelam."),rn("Hoje não é segunda nem sexta, e isso também é uma conquista."),Ft("A sexta é o prêmio de quem não desistiu na terça."),Ft("Sexta-feira: a prova de que todo esforço tem recompensa (às 18h)."),"Lembre-se: quem acorda cedo encontra a impressora ainda funcionando.",zt("O sucesso não descansa no fim de semana. Vocês, sim."),zt("Fim de semana é pra recarregar as baterias (e o notebook, pra segunda).")],reconhecimento:["Toda página em branco vem com 47 e-mails não lidos em cima.","Acredite no seu potencial e no seu carregador de notebook.","Cada tarefa concluída é um degrau. Cada reunião remarcada também.","O sucesso é uma jornada, e hoje a jornada começa às 8h."],comentario:[],fecho:["Gratidão. Foco. Café.","Você é maior que o seu backlog.","Bora brilhar (com moderação)."],piada:["Lembre-se: até {p} pode ser uma oportunidade.","Seja como {p}: resiliente."]},"estritamente-profissional":{cumprimento:["Prezados(as), bom dia.","Bom dia a todos.",Nt("Prezados(as), boa segunda."),Ft("Prezados(as), boa sexta.")],abertura:[Nt("Informamos que a semana teve início às 8h."),Nt("A segunda-feira foi iniciada conforme o calendário corporativo."),rn("Seguimos em andamento com a semana vigente."),rn("Registramos mais um dia útil em curso."),Ft("Conforme alinhado, a sexta-feira foi confirmada."),Ft("Comunicamos o encerramento iminente da semana."),"Segue saudação matinal, conforme combinado.",zt("Esta mensagem foi enviada fora do horário comercial e dispensa resposta até segunda."),zt("Comunicamos que hoje não é dia útil.")],reconhecimento:["Seguimos à disposição (e com sono).","Pede-se que ninguém marque nada às 17h.","Eventuais dúvidas sobre o dia podem ser encaminhadas ao café.","Esta mensagem dispensa resposta, mas aceita figurinha."],comentario:[],fecho:["Atenciosamente, a gestão do bom dia.","Sem mais para o momento.","Cordialmente."],piada:["Pauta pendente: {p}.","Registramos, para fins de histórico: {p}."]}},passivoAgressivo:["Esta mensagem também vale pra quem lê e não responde.","Reforçando o bom dia de ontem, que ficou sem resposta.","Vi que muita gente visualizou o bom dia de ontem. Que bom que estão todos bem.","Lembrando que bom dia é uma via de mão dupla.","Um salve até pra quem chega às 10h dizendo que estava em outra call.","Seguimos aguardando o retorno daquele e-mail. Sem pressão."],ps:["P.S.: Repasse este bom dia pra 10 colegas ou sua próxima reunião vai atrasar.","P.S.: Quem não responder com um bom dia vai cair na pesquisa de clima.","P.S.: Este bom dia foi aprovado em três instâncias.","P.S.: Quem ignorar esta corrente vai pegar todos os sinais vermelhos no caminho pro trabalho.","P.S.: Mensagem enviada do meu celular corporativo. Desculpe qualquer afeto.","P.S.: Esta corrente começou em 2003 e nunca foi quebrada. Não seja você.","P.S.: Encaminhe pros seus 5 contatos mais produtivos e receba um feedback positivo até sexta.","P.S.: Quem quebrar esta corrente vai ligar a câmera sem querer na próxima call.","P.S.: Este bom dia vale como presença na daily.","P.S.: Leia em voz alta pra ativar a energia positiva do escritório.","P.S.: Não precisa responder. Mas a gente vai reparar.","P.S.: Quem repassar até as 9h ganha uma reunião a menos na semana.","P.S.: Imprima e cole no monitor. Funciona melhor que post-it.","P.S.: Uma colega ignorou este bom dia e teve a planilha corrompida. Verdade.","P.S.: Bom dia não se agradece, se repassa.","P.S.: Responda com um sol pra confirmar que está online.","P.S.: Esta mensagem se autodestrói às 12h, junto com a sua vontade de trabalhar."],departamento:()=>null},Fc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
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
Seguimos juntos.`]}];function Op(r){return Fc.find(u=>u.id===r)}function Lp(r){const u=Op(r);return u?u.label:""}const zc=[Nc,Ap,Dp],Ip=["dom","seg","ter","qua","qui","sex","sab"];function Mc(){return Ip[new Date().getDay()]}function Jr(r){return zc.find(u=>u.id===r)??Nc}const Ac={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function is(r){return r&&r in Ac?r:"gratidao-maxima"}function Bp(r){return Ac[is(r)]}function Hp(r){return r<34?"b":r<67?"m":"a"}function Vp(r=50){return r<34?"minimo":r<67?"medio":"maximo"}const Pc="afeto:recentes";function _c(){try{return JSON.parse(localStorage.getItem(Pc)||"[]")}catch{return[]}}function hc(r){try{localStorage.setItem(Pc,JSON.stringify([...r,..._c()].slice(0,24)))}catch{}}function $p(r){return typeof r=="string"?r:r.t}function Up(r,u,s){return typeof r=="string"?!0:!(r.i&&!r.i.includes(u)||r.d&&s&&!r.d.includes(s))}function Qp(r,u,s,p){const d=r.filter(v=>Up(v,u,p)).map($p);if(d.length===0)return null;const g=d.filter(v=>!s.has(v)),S=g.length?g:d,j=S[Math.floor(Math.random()*S.length)];return s.add(j),j}function gc(r,u){const s=(u.modo??"time")!=="eu",p=u.departamento&&u.departamento!=="geral"?`, do time de ${Lp(u.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return r.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,g,S)=>s?g:S).replace(/\{nome\}/g,u.nome||"colega").replace(/\{dept\}/g,p).replace(/\{o\}/g,u.linguagemInclusiva?"e":"o(a)")}function Wp(r){return r.trim().replace(/[.!?…]+$/,"")}function Gp(r){return/[.!?…)]$/.test(r.trim())?r.trim():`${r.trim()}.`}function Yp(r){var T;const u=Jr(r.ocasiao),s=is(r.vibeCheck),p=u.vibes[s],d=Hp(r.intimidade),g=Vp(r.esforco),S=new Set(_c()),j=[],v=E=>{const P=Qp(E,d,S,r.dia);return P&&j.push(P),P},k=[];if(p.cumprimento&&g==="minimo"){const E=v(p.cumprimento),P=v(p.reconhecimento);return k.push([E,P].filter(Boolean).join(" ")),r.passiveAggressive&&k.push(v(u.passivoAgressivo)),hc(j),k.filter(R=>!!R).map(R=>gc(R,r)).join(`

`)}if(p.cumprimento){const E=v(p.cumprimento.filter(R=>typeof R=="string"||!R.d)),P=v(p.abertura);k.push([E,P].filter(Boolean).join(" "))}else k.push(v(p.abertura));let N=null;if((T=r.piadaInterna)!=null&&T.trim())N=p.piada[Math.floor(Math.random()*p.piada.length)].replace("{p}",Wp(r.piadaInterna));else if(r.departamento&&Math.random()<.5){const E=u.departamento(r.departamento,d);N=E?Gp(E):null}return g!=="minimo"&&k.push(v(p.reconhecimento)),k.push(N),g==="maximo"&&k.push(v(p.comentario)),r.passiveAggressive&&k.push(v(u.passivoAgressivo)),k.push(v(p.fecho)),g==="maximo"&&k.push(v(u.ps)),hc(j),k.filter(E=>!!E).map(E=>gc(E,r)).join(`

`)}function Kp(r){var g;let s=1+(r.esforco??50)/100*5+(100-r.intimidade)/100*3;r.passiveAggressive&&(s+=1),is(r.vibeCheck)==="powerpoint-autoajuda"&&(s+=1),(g=r.piadaInterna)!=null&&g.trim()&&r.intimidade<34&&(s+=1);const p=Math.max(1,Math.min(10,Math.round(s))),d=p<=3?"Socialmente aceitável":p<=5?"Leve desconforto na copa":p<=7?"Vão comentar no café":p<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:p,rotulo:d}}function Xp({onQuickSetup:r,onFullSetup:u,ocasiao:s,onOcasiaoChange:p}){const[d,g]=Y.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>g("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>g("en"),className:`lang-button ${d==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(an,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),zc.map(S=>c.jsxs("label",{className:`ocasiao-option ${s===S.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:S.id,checked:s===S.id,onChange:()=>p(S.id)}),c.jsx("span",{children:S.nome})]},S.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:r,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Fp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:u,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(gp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Jp({label:r,helperText:u,state:s="default",error:p,disabled:d,className:g="",...S}){const j=d||s==="disabled",v=s==="error"||p,k=s==="success",N=s==="loading",T=()=>v?"border-[#CC0000] bg-[#FFE8E8]":k?"border-[#00CC00] bg-[#E8FFE8]":j?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${g}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...S,disabled:j,className:`retro-input ${T()}`}),N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(as,{className:"w-4 h-4 animate-spin text-gray-600"})}),k&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(rs,{className:"w-4 h-4 text-green-600"})}),v&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Ec,{className:"w-4 h-4 text-red-600"})})]}),u&&!p&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),p&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),p]}),c.jsx("style",{children:`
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
      `})]})}function Zp({label:r,helperText:u,value:s,onChange:p,min:d=0,max:g=100,step:S=1,leftIcon:j,rightIcon:v,valueLabel:k,state:N="default",disabled:T=!1,className:E=""}){const P=T||N==="disabled",R=()=>N==="error"?"border-[#CC0000] bg-[#FFE8E8]":N==="success"?"border-[#00CC00] bg-[#E8FFE8]":P?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${E}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),u&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:u}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[j&&c.jsx("div",{className:"flex-shrink-0",children:j}),c.jsx("input",{type:"range",min:d,max:g,step:S,value:s,onChange:B=>p(parseInt(B.target.value)),disabled:P,className:`retro-slider ${R()}`}),v&&c.jsx("div",{className:"flex-shrink-0",children:v})]}),k&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k(s)}),c.jsx("style",{children:`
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
      `})]})}function Qn({children:r,variant:u="primary",state:s="default",disabled:p=!1,loading:d=!1,onClick:g,className:S="",type:j="button"}){const v=p||d||s==="disabled"||s==="loading",k=d?"loading":s,T=(()=>{switch(u){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),E=k==="disabled"||k==="loading"?T.disabled:k==="success"?T.success:k==="error"?T.error:T.default;return c.jsxs("button",{type:j,onClick:v?void 0:g,disabled:v,className:`
        retro-button
        ${E}
        ${v?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${S}
      `,children:[d&&c.jsx(as,{className:"w-4 h-4 animate-spin inline-block mr-2"}),r,c.jsx("style",{children:`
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
      `})]})}function Tc({label:r,value:u,onChange:s,helperText:p,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[r&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:r}),c.jsxs("select",{value:u,onChange:g=>s(g.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),Fc.map(g=>c.jsx("option",{value:g.id,children:g.label},g.id))]}),p&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:p})]})}function em({label:r,helperText:u,options:s,state:p="default",error:d,disabled:g,placeholder:S,className:j="",...v}){const k=g||p==="disabled",N=p==="error"||d,T=p==="success",E=p==="loading",P=()=>N?"border-[#CC0000] bg-[#FFE8E8]":T?"border-[#00CC00] bg-[#E8FFE8]":k?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-dropdown-wrapper ${j}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsxs("select",{...v,disabled:k,className:`retro-select ${P()}`,children:[S&&c.jsx("option",{value:"",disabled:!0,children:S}),s.map(R=>c.jsx("option",{value:R.value,disabled:R.disabled,children:R.label},R.value))]}),E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(as,{className:"w-4 h-4 animate-spin text-gray-600"})}),T&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(rs,{className:"w-4 h-4 text-green-600"})}),N&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Ec,{className:"w-4 h-4 text-red-600"})})]}),u&&!d&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),d&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),d]}),c.jsx("style",{children:`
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
      `})]})}const tm=[{value:"seg",label:"Segunda-feira"},{value:"ter",label:"Terça-feira"},{value:"qua",label:"Quarta-feira"},{value:"qui",label:"Quinta-feira"},{value:"sex",label:"Sexta-feira"},{value:"sab",label:"Sábado"},{value:"dom",label:"Domingo"}];function Rc({value:r,onChange:u}){return c.jsx(em,{label:"Dia da semana:",value:r,onChange:s=>u(s.target.value),options:tm,helperText:"Bom dia de segunda não é bom dia de sexta"})}function nm({ocasiao:r,onGenerate:u,onBack:s}){const p=!!Jr(r).semNome,[d,g]=Y.useState(Mc),[S,j]=Y.useState(""),[v,k]=Y.useState(""),[N,T]=Y.useState(50),[E,P]=Y.useState(!0),[R,B]=Y.useState("pt"),q=()=>{if(p){u({nome:"Time",departamento:v||void 0,intimidade:50,esforco:10,contexto:"time",dia:d});return}if(!S.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}u({nome:S.trim(),departamento:v||void 0,intimidade:N,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>B("pt"),className:`lang-button ${R==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>B("en"),className:`lang-button ${R==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(an,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Cc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:p?"Ficha cadastral do grupo":"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[p?c.jsx(Rc,{value:d,onChange:g}):c.jsx(Jp,{label:"Nome do ser celebrado:",value:S,onChange:te=>j(te.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* — prometemos não usar 'fulano(a)' nem 'Nome'"}),c.jsx(Tc,{label:"Departamento:",value:v,onChange:k,helperText:"Opcional — ajuda a ajustar o tom e as referências da mensagem"}),!p&&c.jsx(Zp,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:N,onChange:T,leftIcon:c.jsx(Cp,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(an,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:te=>te<34?"Apenas crachá":te<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(ze,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Qn,{variant:"lucky",onClick:q,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(an,{className:"w-5 h-5"}),c.jsx(ze,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(an,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function om({ocasiao:r,onGenerate:u,onBack:s}){const p=!!Jr(r).semNome,[d,g]=Y.useState(Mc),[S,j]=Y.useState(""),[v,k]=Y.useState(""),[N,T]=Y.useState(50),[E,P]=Y.useState("gratidao-maxima"),[R,B]=Y.useState("time"),[q,te]=Y.useState(!1),[Z,se]=Y.useState(""),[ne,X]=Y.useState(50),[J,me]=Y.useState(!1),[ae,oe]=Y.useState("pt"),be=()=>{if(!p&&!S.trim()){alert("Por favor, preencha o nome do colega!");return}u({nome:p?"Time":S.trim(),dia:p?d:void 0,departamento:v||void 0,intimidade:p?50:N,vibeCheck:E,modo:R,passiveAggressive:q,piadaInterna:Z.trim(),esforco:ne,linguagemInclusiva:J})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>oe("pt"),className:`lang-button ${ae==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>oe("en"),className:`lang-button ${ae==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(an,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Cc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:p?"Ficha cadastral do grupo":"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),p?"Mensagem pro grupo todo: Teams, zap ou e-mail da equipe. O tom é de Teams em qualquer lugar.":'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),p?c.jsx(Rc,{value:d,onChange:g}):c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:S,onChange:ue=>j(ue.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(Tc,{value:v,onChange:k}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),!p&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx(up,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:N,onChange:ue=>T(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx(ap,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:N<34?"Apenas crachá":N<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:E,onChange:ue=>P(ue.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:ne,onChange:ue=>X(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:ne<34?"0 esforço — só o básico":ne<67?"Médio esforço — me importo, mas tô sem tempo":"Esforço máximo — quero caprichar"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:R==="time",onChange:ue=>B(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:R==="eu",onChange:ue=>B(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:q,onChange:ue=>te(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(kp,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:Z,onChange:ue=>se(ue.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:J,onChange:ue=>me(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(np,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:be,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(an,{className:"w-6 h-6 animate-pulse"}),c.jsx(ze,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(an,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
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
      `})]})}function rm({acidLevel:r}){const[u,s]=Y.useState("");return Y.useEffect(()=>{const p={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=p[r]||p[2],g=d[Math.floor(Math.random()*d.length)];s(g)},[r]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((p,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(ze,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(ze,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:u}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:r===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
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
      `})]})}const Gr=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],Yr={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},am=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],im=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-espanto.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"prison-mike.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-mascara.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"kevin-chili.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"stanley-did-i-stutter.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"kelly-fashion-show.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-careta.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-mao-reuniao.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-fumar.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"andy-parede.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-caderno.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-jim-punho.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"toby-entrevista.webp",modo:"serio",foraDe:"natal",categoria:"the-office"}],C=1080,sm=["bomdia","excursao","meme"];function lm(r){let u=r>>>0;return()=>{u=u+1831565813>>>0;let s=u;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const U=(r,u,s)=>u+r()*(s-u),_e=(r,u)=>u[Math.floor(r()*u.length)];function bn(r){return new Promise((u,s)=>{const p=new Image;p.onload=()=>u(p),p.onerror=s,p.src=r})}async function Zi(r,u,s,p,d){let g=r;for(let S=0;S<p;S++){const j=U(d,.45,.85),v=document.createElement("canvas");v.width=Math.max(24,Math.round(u*j)),v.height=Math.max(24,Math.round(s*j));const k=v.getContext("2d");k.imageSmoothingEnabled=d()>.5,k.drawImage(g,0,0,v.width,v.height),g=await bn(v.toDataURL("image/jpeg",U(d,.05,.35)))}return g}const Ro=r=>u=>{const s=u.createLinearGradient(0,0,0,C);r.forEach((p,d)=>s.addColorStop(d/(r.length-1),p)),u.fillStyle=s,u.fillRect(0,0,C,C)},Ji=(r,u,s)=>(p,d)=>{p.fillStyle=r;for(let g=0;g<u;g++)p.beginPath(),p.arc(d()*C,d()*C,U(d,s[0],s[1]),0,Math.PI*2),p.fill()},xc={comum:[(r,u)=>{Ro(["#ffb347","#ff3d77","#5b1fd6"])(r,u)},(r,u)=>{Ro(["#1257e0","#d4f0ff"])(r,u),Ji("rgba(255,255,255,.85)",9,[40,90])(r,u)},(r,u)=>{const s=r.createRadialGradient(C/2,C/2,40,C/2,C/2,C*.75);s.addColorStop(0,"#fff4fb"),s.addColorStop(.6,"#ff9ad8"),s.addColorStop(1,"#d6249a"),r.fillStyle=s,r.fillRect(0,0,C,C)},(r,u)=>{Ro(["#2b0a52","#ff71ce"])(r,u),r.strokeStyle="rgba(1,205,254,.7)",r.lineWidth=3;for(let s=-C;s<2*C;s+=90)r.beginPath(),r.moveTo(C/2,C*.55),r.lineTo(s,C),r.stroke();for(let s=C*.6;s<C;s+=40+(s-C*.6)/4)r.beginPath(),r.moveTo(0,s),r.lineTo(C,s),r.stroke()}],natal:[(r,u)=>{Ro(["#03051c","#2a3ca8"])(r,u),Ji("#fff",90,[1.5,4])(r,u)},(r,u)=>{Ro(["#9fd3ff","#ffffff"])(r,u),Ji("rgba(255,255,255,.95)",120,[4,10])(r,u)},r=>{r.fillStyle="#b3121b",r.fillRect(0,0,C,C);for(let u=0;u<C;u+=120)r.fillStyle="rgba(29,122,46,.55)",r.fillRect(u,0,60,C),r.fillRect(0,u,C,60),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(u+26,0,6,C),r.fillRect(0,u+26,C,6)}]};function mt(r,u,s=24){return Math.min(Math.max(r,u+s),C-u-s)}function um(r,u,s,p,d,g,S,j){r.save(),r.translate(s+d/2,p+g/2),r.rotate(S),r.fillStyle="rgba(0,0,0,.45)",r.fillRect(-d/2+10,-g/2+10,d,g);const v=[U(j,6,22),U(j,6,22),U(j,6,22),U(j,6,22)];r.fillStyle="#fff",r.fillRect(-d/2-v[3],-g/2-v[0],d+v[1]+v[3],g+v[0]+v[2]),r.drawImage(u,-d/2,-g/2,d,g),j()>.6&&(r.strokeStyle="#000",r.lineWidth=4,r.strokeRect(-d/2,-g/2,d,g)),r.restore()}function ss(r,u,s){const p=[];for(const d of u.split(`
`)){if(!d.trim()){p.push("");continue}let g="";for(const S of d.split(" ")){const j=g?`${g} ${S}`:S;r.measureText(j).width>s&&g?(p.push(g),g=S):g=j}p.push(g)}return p}function cm(r,u,s){r.save();let p=40,d=[];const g=k=>`bold ${k}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(r.font=g(p),d=ss(r,u,820),d.length*p*1.25<600)break;p-=2}while(p>22);const S=d.length*p*1.25;let j=Math.max(250,600-S/2);s()>.5&&(r.save(),r.translate(C/2,j+S/2),r.rotate(U(s,-.03,.03)),r.fillStyle="rgba(255,247,140,.88)",r.fillRect(-450,-S/2-30,900,S+60),r.restore());const v=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];r.textAlign="center",r.textBaseline="top",r.lineJoin="round",d.forEach((k,N)=>{k&&(r.lineWidth=Math.max(5,p/6),r.strokeStyle="#000",r.strokeText(k,C/2,j),r.fillStyle=v[N%v.length],r.fillText(k,C/2,j)),j+=p*1.25}),r.restore()}const vc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function dm(r,u,s){const[p,d,g]=_e(s,vc[u]??vc.aniversario),S=430,j=170,v=U(s,30,C-S-30),k=_e(s,[U(s,200,260),U(s,820,880)]);r.save(),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(v+8,k+8,S,j),r.fillStyle="#d4d0c8",r.fillRect(v,k,S,j),r.strokeStyle="#fff",r.lineWidth=3,r.strokeRect(v+1.5,k+1.5,S-3,j-3);const N=r.createLinearGradient(v,0,v+S,0);N.addColorStop(0,"#0a246a"),N.addColorStop(1,"#a6caf0"),r.fillStyle=N,r.fillRect(v+4,k+4,S-8,30),r.fillStyle="#fff",r.font="bold 18px Tahoma, Verdana, sans-serif",r.textBaseline="middle",r.fillText(p,v+12,k+19),r.fillStyle="#c00",r.beginPath(),r.arc(v+40,k+80,18,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 24px Arial",r.textAlign="center",r.fillText("×",v+40,k+81),r.textAlign="left",r.fillStyle="#000",r.font="19px Tahoma, Verdana, sans-serif",r.fillText(d,v+72,k+70),r.fillText(g,v+72,k+96),r.fillStyle="#d4d0c8",r.fillRect(v+S/2-45,k+j-44,90,32),r.strokeStyle="#000",r.lineWidth=2,r.strokeRect(v+S/2-45,k+j-44,90,32),r.fillStyle="#000",r.textAlign="center",r.fillText("OK",v+S/2,k+j-28),r.restore()}function fm(r,u,s,p){const d=`${s}_${u.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(U(p,2,9))}).jpg`;r.save(),r.font='18px "Courier New", monospace',r.fillStyle="rgba(0,0,0,.55)",r.translate(U(p,20,380),C-24),r.rotate(U(p,-.04,.04)),r.fillText(d,0,0),r.restore()}const yc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"],bomdia:["☕","🌞","🌻"]};async function pm(r){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"'].map(g=>document.fonts.load(g).catch(()=>null)));const u=lm(r.seed),s=document.createElement("canvas");s.width=s.height=C;const p=s.getContext("2d");es.clear(),ls.length=0,Wr=r.ocasiao,ts=r.categoria;const d=r.genero??_e(u,sm);return d==="bomdia"?await jm(p,r,u):d==="excursao"?await Cm(p,r,u):d==="meme"?await zm(p,r,u):await mm(p,r,u),s.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function mm(r,u,s){const p=u.ocasiao==="natal"&&s()>.3?xc.natal:xc.comum;_e(s,p)(r,s);const d=[...Yr[u.vibe??"gratidao-maxima"]??Yr["gratidao-maxima"]];s()>.5&&d.push("sistema");const g=new Set,S=d.map(P=>{const R=Gr.filter(q=>q.modo===P&&!g.has(q.arquivo)),B=_e(s,R.length?R:Gr);return g.add(B.arquivo),B}),j=await Promise.all(S.map(P=>bn(`./achados/${P.arquivo}`).catch(()=>null)));j[0]&&s()>.55&&(r.save(),r.globalAlpha=.3,r.drawImage(j[0],0,0,C,C),r.restore());const v=[[U(s,-60,60),U(s,230,330)],[U(s,C-330,C-200),U(s,220,320)],[U(s,-40,120),U(s,C-360,C-260)],[U(s,C-360,C-220),U(s,C-380,C-240)]];for(let P=0;P<j.length;P++){const R=j[P];if(!R)continue;const B=S[P],q=U(s,200,320)*(s()>.8?1.35:1),te=s()>.75?U(s,.7,1.4):1,Z=q*B.h/B.w*te,se=await Zi(R,B.w,B.h,Math.floor(U(s,2,7)),s),[ne,X]=v[P%v.length],J=mt(ne+q/2,q/2)-q/2,me=mt(X+Z/2,Z/2)-Z/2;um(r,se,J,me,q,Z,U(s,-.08,.08),s)}const k=Math.round(U(s,170,250)),N=document.createElement("canvas");N.width=N.height=k;const T=N.getContext("2d");T.fillStyle="#fff",T.fillRect(0,0,k,k),T.font=`${Math.round(k*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(_e(s,yc[u.ocasiao]??yc.aniversario),k/2,k/2+k*.05);const E=await Zi(N,k,k,Math.floor(U(s,2,4)),s);r.save(),r.translate(U(s,140,C-140),U(s,C-200,C-130)),r.rotate(U(s,-.25,.25)),r.drawImage(E,-k/2,-k/2,k,k),r.restore(),s()>.35&&dm(r,u.ocasiao,s),ns(r,u.titulo,C/2,140,C-80,100,s,U(s,-.07,.05)),cm(r,u.mensagem,s),fm(r,u.nome,u.ocasiao,s)}function hm(r,u,s){const p=document.createElement("canvas");p.width=u,p.height=s;const d=p.getContext("2d");d.drawImage(r,0,0,u,s);const g=d.getImageData(0,0,u,s),S=g.data,j=new Uint8Array(u*s),v=[],k=E=>S[E*4]>228&&S[E*4+1]>228&&S[E*4+2]>228;for(let E=0;E<u;E++)v.push(E,(s-1)*u+E);for(let E=0;E<s;E++)v.push(E*u,E*u+u-1);let N=0;for(;v.length;){const E=v.pop();if(j[E]||!k(E))continue;j[E]=1,S[E*4+3]=0,N++;const P=E%u,R=E/u|0;P>0&&v.push(E-1),P<u-1&&v.push(E+1),R>0&&v.push(E-u),R<s-1&&v.push(E+u)}if(N>u*s*.08)return d.putImageData(g,0,0),p;d.clearRect(0,0,u,s),d.drawImage(r,0,0,u,s),d.globalCompositeOperation="destination-in";const T=d.createRadialGradient(u/2,s/2,Math.min(u,s)*.3,u/2,s/2,Math.min(u,s)*.5);return T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(u/2,s/2),d.scale(u/Math.min(u,s),s/Math.min(u,s)),d.translate(-u/2,-s/2),d.fillStyle=T,d.fillRect(0,0,u,s),d.restore(),d.globalCompositeOperation="source-over",p}function gm(r){const u=r.naturalWidth,s=r.naturalHeight,p=document.createElement("canvas");p.width=u,p.height=s;const d=p.getContext("2d");d.drawImage(r,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,u,s),d.globalCompositeOperation="destination-out";const g=d.createLinearGradient(0,s*.74,0,s);return g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=g,d.fillRect(0,s*.74,u,s*.26),p}async function qc(r,u,s,p){const d=[...p];for(let g=0;g<(u.extras??0)&&d.length;g++){const S=await Wn(s,Ot(u),1);if(!S)continue;const j=U(s,160,210);let v=null;for(const P of[1,.8]){const R=Math.min(240,j*S.h/S.w)*P,B=R*S.w/S.h,te=d.map((Z,se)=>se).sort(()=>s()-.5).find(Z=>vm(mt(d[Z][0],B/2,20),mt(d[Z][1],R/2,20),B,R));if(te!==void 0){v=[mt(d[te][0],B/2,20),mt(d[te][1],R/2,20),B,R],d.splice(te,1);break}}if(!v)continue;const[k,N,T,E]=v;Kr(k,N,T,E),r.save(),r.translate(k,N),r.rotate(U(s,-.1,.1)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=14,r.drawImage(S.im,-T/2,-E/2,T,E),r.restore()}}async function xm(r,u){const s=Gr.filter(S=>u.includes(S.modo)&&S.w>=300),p=_e(r,s.length?s:Gr),d=await bn(`./achados/${p.arquivo}`).catch(()=>null);if(!d)return null;const g=await Zi(d,p.w,p.h,1,r);return{w:p.w,h:p.h,im:hm(g,p.w,p.h)}}const es=new Set;let Wr="",ts;const ls=[];function Kr(r,u,s,p){ls.push({x0:r-s/2,y0:u-p/2,x1:r+s/2,y1:u+p/2})}function vm(r,u,s,p,d=24){return ls.every(g=>r+s/2+d<=g.x0||r-s/2-d>=g.x1||u+p/2+d<=g.y0||u-p/2-d>=g.y1)}async function Wn(r,u,s=1){{const p=im.filter(N=>(!N.ocasiao||N.ocasiao===Wr)&&N.foraDe!==Wr&&!es.has(N.arquivo)),d=ts?p.filter(N=>N.categoria===ts):p,g=d.length?d:p,S=g.filter(N=>N.ocasiao===Wr),j=g.filter(N=>u.includes(N.modo)),v=S.length&&r()<.5?S:j.length?j:g,k=_e(r,v);if(k){es.add(k.arquivo);const N=await bn(`./figurinhas/${k.arquivo}`).catch(()=>null);if(N)return{w:N.naturalWidth,h:N.naturalHeight,im:gm(N)}}}return xm(r,u)}function Ot(r){return Yr[r.vibe??"gratidao-maxima"]??Yr["gratidao-maxima"]}const ym=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function us(r,u){const s=_e(u,ym),p=r.createLinearGradient(0,0,0,C);s.forEach((d,g)=>p.addColorStop(g/(s.length-1),d)),r.fillStyle=p,r.fillRect(0,0,C,C)}const bc=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"}],bm=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function Dc(r,u,s){const p=bc.filter(se=>se.ocasiao==="natal"),d=bc.filter(se=>!se.ocasiao),g=u.ocasiao==="natal"&&s()<.6?p:d,S=_e(s,g),j=await bn(`./fundos/${S.arquivo}`).catch(()=>null);if(!j)return!1;const v=Math.max(C/j.naturalWidth,C/j.naturalHeight),k=j.naturalWidth*v,N=j.naturalHeight*v;r.drawImage(j,(C-k)/2,(C-N)/2,k,N);const T=r.getImageData(0,0,C,C),E=T.data,P=U(s,1.6,2.1),R=1.15;for(let se=0;se<E.length;se+=4){const ne=.299*E[se]+.587*E[se+1]+.114*E[se+2];for(let X=0;X<3;X++){const J=(ne+(E[se+X]-ne)*P-128)*R+128;E[se+X]=J<0?0:J>255?255:J}}r.putImageData(T,0,0);const[B,q]=_e(s,bm),te=r.createLinearGradient(0,0,C*U(s,.3,1),C);te.addColorStop(0,B),te.addColorStop(1,q),r.save(),r.globalCompositeOperation="color",r.globalAlpha=.35,r.fillStyle=te,r.fillRect(0,0,C,C),r.globalCompositeOperation="soft-light",r.globalAlpha=.9,r.fillStyle=te,r.fillRect(0,0,C,C),r.globalCompositeOperation="screen",r.globalAlpha=.18,r.fillStyle=B,r.fillRect(0,0,C,C),r.restore();const Z=r.createRadialGradient(C/2,C*.45,20,C/2,C*.45,C*.55);return Z.addColorStop(0,"rgba(255,255,255,.25)"),Z.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=Z,r.fillRect(0,0,C,C),!0}const Zr=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function cs(r,u,s,p,d,g,S=.14){const j=Math.max(4,Math.round(d*S));r.save(),r.lineJoin="round",r.fillStyle=g.lado,r.strokeStyle=g.borda,r.lineWidth=d/9;for(let E=j;E>=1;E--)r.strokeText(u,s+E*.6,p+E),r.fillText(u,s+E*.6,p+E);const v=r.measureText(u),k=p-(v.actualBoundingBoxAscent||d*.8),N=p+(v.actualBoundingBoxDescent||d*.1),T=r.createLinearGradient(0,k,0,N);g.cores.forEach((E,P)=>T.addColorStop(P/Math.max(1,g.cores.length-1),E)),r.lineWidth=d/9,r.strokeStyle=g.borda,r.strokeText(u,s,p),r.fillStyle=T,r.fillText(u,s,p),r.restore()}function ns(r,u,s,p,d,g,S,j=0){const v=_e(S,Zr);let k=g;const N=T=>`${T}px "Luckiest Guy", Impact, sans-serif`;for(r.save(),r.font=N(k);r.measureText(u).width>d&&k>36;)k-=3,r.font=N(k);return r.translate(s,p),r.rotate(j),r.textAlign="center",r.textBaseline="alphabetic",r.shadowColor="rgba(255,255,255,.55)",r.shadowBlur=30,cs(r,u,0,k*.35,k,v),r.restore(),k}function Xr(r,u,s,p,d,g,S){r.lineJoin="round",r.lineWidth=S,r.strokeStyle=g,r.strokeText(u,s,p),r.fillStyle=d,r.fillText(u,s,p)}function wm(r,u,s,p,d,g,S=Zr[0]){r.save(),r.font=`${g}px "Luckiest Guy", Impact, sans-serif`;const j=r.measureText(u).width;let v=-Math.PI/2-j/d/2;r.textAlign="center",r.textBaseline="middle";for(const k of u){const N=r.measureText(k).width;v+=N/d/2,r.save(),r.translate(s+d*Math.cos(v),p+d*Math.sin(v)),r.rotate(v+Math.PI/2),cs(r,k,0,0,g,S,.1),r.restore(),v+=N/d/2}r.restore()}function Oc(r,u,s,p,d,g,S=1.2){let j=g,v=[];do{if(r.font=s(j),v=ss(r,u,p),v.length*j*S<=d)break;j-=2}while(j>18);return{linhas:v,tam:j,alt:v.length*j*S}}function Sm(r,u,s,p,d,g=0){r.save(),r.translate(s,p),r.rotate(g),r.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(u,0,0),r.restore()}function km(r,u,s,p="rgba(255,255,255,.85)"){r.save(),r.font="bold 20px Arial, sans-serif",r.textAlign="center",r.fillStyle=p,r.fillText(`@simulador_de_afeto / @rh_${u.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,C/2,s),r.restore()}async function jm(r,u,s){if(s()<.55&&await Dc(r,u,s)||us(r,s),s()<.45){const P=await bn("./figurinhas/arco-iris.webp").catch(()=>null);P&&(r.save(),r.globalAlpha=.85,r.drawImage(P,U(s,-200,0),U(s,120,260),C*1.2,C*1.2*(P.naturalHeight/P.naturalWidth)),r.restore())}const d=s()>.5,g=await Wn(s,[Ot(u)[0]]);if(g){const P=U(s,230,290),R=Math.min(C*.5,P*g.h/g.w),B=R*g.w/g.h,q=mt(d?0:C,B/2,U(s,24,44)),te=mt(U(s,.24,.38)*C+R/2,R/2,30);Kr(q,te,B,R),r.save(),r.translate(q,te),r.rotate(U(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.9)",r.shadowBlur=24,r.drawImage(g.im,-B/2,-R/2,B,R),r.restore()}const S=await Wn(s,[Ot(u)[1]],1);if(S){const P=U(s,220,290),R=P*S.w/S.h,B=mt(d?C-U(s,0,60)-R/2:U(s,0,60)+R/2,R/2,30),q=mt(C-P/2-40,P/2,30);Kr(B,q,R,P),r.save(),r.translate(B,q),r.rotate(U(s,-.08,.08)),r.drawImage(S.im,-R/2,-P/2,R,P),r.restore()}await qc(r,u,s,[[0,C*.62],[C,C*.62],[0,C-100],[C,C-100]]);let j=88;for(r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;r.measureText(u.titulo).width>1150&&j>50;)j-=4,r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;wm(r,u.titulo,C/2,840,720,j,_e(s,Zr));const v=P=>`${P}px Lobster, cursive`,{linhas:k,tam:N,alt:T}=Oc(r,u.mensagem,v,640,520,54,1.18);let E=Math.max(300,640-T/2);r.textAlign="center",r.textBaseline="top",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10;for(const P of k)P&&Xr(r,P,C/2,E,"#fff","#1a1a1a",Math.max(6,N/5)),E+=N*1.18;r.restore(),km(r,u,C-18,"rgba(255,255,255,.9)")}const wc={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},bomdia:{destino:()=>["a Daily","das 8h"],data:"TODO DIA ÚTIL",saida:"SAÍDA: 7H45 EM PONTO",parada:"Parada única: café da copa (se ainda tiver)"},aniversario:{destino:r=>["o Parabéns",`de ${r}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function Cm(r,u,s){const p=wc[u.ocasiao]??wc.aniversario,d=u.nome.trim().split(/\s+/)[0]||"Colega";us(r,s),r.fillStyle="#1d4fd8",r.fillRect(0,0,C,140),r.fillStyle="#ffffff",r.fillRect(0,140,C,6),r.font="112px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowOffsetX=5,r.shadowOffsetY=5,r.shadowBlur=4,r.fillStyle="#fff",r.fillText("EXCURSÃO PARA",C/2,76),r.restore();const[g,S]=p.destino(d),j=U(s,-.05,.02);ns(r,g,C/2,215,C-120,84,s,j),ns(r,S,C/2,315,C-120,92,s,j);const v=await Wn(s,[Ot(u)[0],Ot(u)[1]],.9);if(v){const be=Math.min(520,470*v.w/v.h);r.drawImage(v.im,30,390,be,470)}Sm(r,_e(s,["🚌","🚐"]),C-95,280,110,U(s,-.15,.1));const k=470,N=580,T=840,P=u.mensagem.split(/\n\s*\n/).map(oe=>oe.replace(/\n/g," ").trim()).filter(Boolean).map(oe=>`✅ ${oe}`).join(`
`),R=oe=>`bold ${oe}px Arial, Helvetica, sans-serif`,{linhas:B,tam:q,alt:te}=Oc(r,P,R,N-48,350,40,1.22),Z=te+100,se=T-Z;r.save(),r.fillStyle="rgba(255,255,255,.93)",r.strokeStyle="#1d4fd8",r.lineWidth=6,r.beginPath(),r.roundRect(k,se,N,Z,18),r.fill(),r.stroke(),r.fillStyle="#1d4fd8",r.font="40px Anton, Impact, sans-serif",r.textAlign="left",r.textBaseline="top",r.fillText("PROGRAMAÇÃO:",k+24,se+16);let ne=se+72;r.fillStyle="#10204a";const X=await bn("./icones/check.png").catch(()=>null);for(const oe of B){if(r.font=R(q),X&&oe.startsWith("✅ ")){const be=Math.round(q*1.05),ue=r.measureText("✅ ").width;r.imageSmoothingEnabled=!1,r.drawImage(X,k+24,ne-q*.02,be,be),r.imageSmoothingEnabled=!0,r.fillText(oe.slice(2).trimStart(),k+24+Math.max(ue,be+q*.25),ne)}else r.fillText(oe,k+24,ne);ne+=q*1.22}r.restore(),r.fillStyle="#ffd21f",r.fillRect(0,860,C,150),r.fillStyle="#1d4fd8",r.fillRect(520,880,6,110),r.textAlign="center",r.textBaseline="middle",r.font="64px Anton, Impact, sans-serif";let J=64;for(;r.measureText(p.data).width>470&&J>36;)J-=4,r.font=`${J}px Anton, Impact, sans-serif`;Xr(r,p.data,265,912,"#d81b1b","#fff",6),r.font="44px Anton, Impact, sans-serif",r.fillStyle="#10204a",r.fillText("ATÉ E VOLTA",265,975),r.font="46px Anton, Impact, sans-serif",r.fillStyle="#10204a";let me=46;for(;r.measureText(p.saida).width>500&&me>28;)me-=2,r.font=`${me}px Anton, Impact, sans-serif`;r.fillText(p.saida,800,935),r.fillStyle="#ffe98a",r.fillRect(0,1010,C,70),r.fillStyle="#d81b1b",r.fillRect(0,1010,C,4),r.font='bold 28px "Arial Narrow", Arial, sans-serif',r.fillStyle="#b3121b";let ae=28;for(;r.measureText(p.parada).width>C-40&&ae>18;)ae-=1,r.font=`bold ${ae}px "Arial Narrow", Arial, sans-serif`;r.fillText(p.parada,C/2,1046)}function Em(r,u){r.fillStyle="#fff6c8",r.fillRect(0,0,C,C);const s=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let p=0;p<7;p++){const d=U(u,0,C),g=U(u,0,C),S=U(u,300,620),j=r.createRadialGradient(d,g,0,d,g,S);j.addColorStop(0,_e(u,s)),j.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=j,r.fillRect(0,0,C,C)}}function Nm(r,u){const s=U(u,-.6,.6),p=r.createLinearGradient(0,C/2-Math.tan(s)*C/2,C,C/2+Math.tan(s)*C/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,g,S)=>p.addColorStop(g/(S.length-1),d)),r.fillStyle=p,r.fillRect(0,0,C,C)}function Sc(r,u,s){const p=document.createElement("canvas");return p.width=p.height=s,u(p.getContext("2d")),r.createPattern(p,"repeat")}const Lc={glitter:{fonte:r=>`${r}px Lobster, cursive`,desenhar:(r,u,s,p,d,g)=>{const S=_e(g,[["#ff3fa4","#ffd1ec"],["#c04bff","#f1d6ff"],["#ffcc00","#fff6c0"]]),j=Sc(r,v=>{v.fillStyle=S[0],v.fillRect(0,0,24,24);for(let k=0;k<14;k++)v.fillStyle=k%3?S[1]:"#fff",v.fillRect(Math.random()*24,Math.random()*24,2,2)},24);r.save(),r.lineJoin="round",r.shadowColor="rgba(80,0,40,.55)",r.shadowBlur=8,r.shadowOffsetY=4,r.lineWidth=d/5,r.strokeStyle="#fff",r.strokeText(u,s,p),r.shadowColor="transparent",r.lineWidth=d/14,r.strokeStyle="#7a0044",r.strokeText(u,s,p),r.fillStyle=j,r.fillText(u,s,p),r.restore()}},xadrez:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,p,d,g)=>{const[S,j]=_e(g,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),v=Sc(r,k=>{k.fillStyle=S,k.fillRect(0,0,8,8),k.fillStyle=j,k.fillRect(0,0,4,4),k.fillRect(4,4,4,4)},8);r.save(),r.lineJoin="round",r.lineWidth=d/6,r.strokeStyle="#1a1a1a",r.strokeText(u,s+3,p+4),r.strokeText(u,s,p),r.fillStyle=v,r.fillText(u,s,p),r.restore()}},wordart:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,p,d,g)=>cs(r,u,s,p,d,_e(g,Zr),.16)},arcoiris:{fonte:r=>`900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,p,d)=>{const g=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];r.save(),r.textAlign="left";let S=s-r.measureText(u).width/2;r.shadowColor="rgba(255,255,255,.95)",r.shadowBlur=18,[...u].forEach((j,v)=>{r.fillStyle=g[v%g.length],r.fillText(j,S,p),S+=r.measureText(j).width}),r.restore()}},serif:{fonte:r=>`bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,p,d)=>{r.save(),r.shadowColor="#fff",r.shadowBlur=d/3;const g=r.createLinearGradient(0,p-d,0,p);g.addColorStop(0,"#6fa8ff"),g.addColorStop(1,"#2a5bb8"),r.fillStyle=g,r.fillText(u,s,p),r.fillText(u,s,p),r.restore()}},comic:{fonte:r=>`bold ${r}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(r,u,s,p,d)=>Xr(r,u,s,p,"#fff","#111",d/6)},neon:{fonte:r=>`bold ${r}px Arial, Helvetica, sans-serif`,desenhar:(r,u,s,p,d)=>{r.save(),r.shadowColor="#fff200",r.shadowBlur=d/2,r.fillStyle="#fff200",r.fillText(u,s,p),r.fillText(u,s,p),r.shadowBlur=0,r.lineWidth=2,r.strokeStyle="#7a6a00",r.strokeText(u,s,p),r.restore()}},amarelaAzul:{fonte:r=>`italic bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,p,d)=>Xr(r,u,s,p,"#fff200","#0b2cff",d/5)},onda:{fonte:r=>`italic 900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,p,d)=>{r.save(),r.textAlign="left",r.lineJoin="round";let g=s-r.measureText(u).width/2;[...u].forEach((S,j)=>{const v=Math.sin(j/2.2)*d*.12;r.lineWidth=d/6,r.strokeStyle="#fff",r.strokeText(S,g,p+v),r.fillStyle="#1e7bff",r.fillText(S,g,p+v),g+=r.measureText(S).width}),r.restore()}}},Fm=Object.keys(Lc);async function zm(r,u,s){const p=s(),d=p>=.1&&p<.2;p<.1?Em(r,s):d?Nm(r,s):p>=.2&&p<.4&&await Dc(r,u,s)||us(r,s);const g=Fm.filter(X=>!(d&&(X==="neon"||X==="arcoiris"))),S=s()>.5?1:-1,j=[{esq:S>0,y:U(s,.42,.62)},{esq:S<0,y:U(s,.18,.34)}];[await Wn(s,[Ot(u)[0]],.95),await Wn(s,[Ot(u)[1],Ot(u)[2]??Ot(u)[1]],.95)].forEach((X,J)=>{if(!X)return;const me=J===0?U(s,250,300):U(s,210,250),ae=Math.min(C*.5,me*X.h/X.w),oe=ae*X.w/X.h,be=mt(j[J].esq?0:C,oe/2,U(s,20,40)),ue=mt(j[J].y*C+ae/2,ae/2,30);Kr(be,ue,oe,ae),r.save(),r.translate(be,ue),r.rotate(U(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=18,r.drawImage(X.im,-oe/2,-ae/2,oe,ae),r.restore()}),await qc(r,u,s,[[0,C-100],[C,C-100],[0,90],[C,90]]);const k=u.mensagem.split(/\n\s*\n/).map(X=>X.replace(/\n/g," ").trim()).filter(Boolean),N=k.length>2?[k[0],k[k.length-1]]:k,T=`${u.titulo}
${N.join(`
`)}`,E=C-340;let P=84,R=[];const B=X=>`bold ${X}px Arial, sans-serif`;do{if(r.font=B(P),R=ss(r,T,E*.92).filter(Boolean),R.length*P*1.22+P*1.4<=C-150)break;P-=2}while(P>26);let q=-1,te=1/0;R.forEach((X,J)=>{J>0&&X.length<te&&X.length>3&&(te=X.length,q=J)});let Z="";const se=R.length*P*1.22+(q>=0?P*.5:0);let ne=Math.max(70,(C-se)/2-20)+P;r.textAlign="center",r.textBaseline="alphabetic",R.forEach((X,J)=>{let me=J===q?"wordart":_e(s,g.filter(be=>be!==Z&&be!=="wordart"));J===0&&(me=_e(s,["glitter","xadrez","wordart"])),Z=me;const ae=Lc[me];let oe=J===q?Math.round(P*1.5):P;for(J===q&&(ne+=P*.3),r.font=ae.fonte(oe);r.measureText(X).width>E&&oe>18;)oe-=2,r.font=ae.fonte(oe);r.save(),r.translate(C/2,ne),r.rotate(U(s,-.03,.03)),ae.desenhar(r,X,0,0,oe,s),r.restore(),ne+=(J===q?oe:P)*1.22}),r.save(),r.font="italic bold 26px Arial, sans-serif",r.textAlign="right",r.fillStyle="rgba(255,255,255,.8)",r.shadowColor="rgba(0,0,0,.4)",r.shadowBlur=4,r.fillText("afeto",C-24,C*.62),r.restore()}function Mm({message:r,messageData:u,onRegenerate:s,onRestart:p}){const[d,g]=Y.useState("ecard"),[S,j]=Y.useState(!1),[v,k]=Y.useState(!1),[N,T]=Y.useState("pt"),[E,P]=Y.useState(!1),[R,B]=Y.useState(()=>Math.floor(Math.random()*1e9)),[q,te]=Y.useState(null),[Z,se]=Y.useState("sorteio"),[ne,X]=Y.useState("sorteio"),[J,me]=Y.useState(0),ae=Jr(u.ocasiao),oe=Kp(u);Y.useEffect(()=>{let ee=!0;return te(null),pm({ocasiao:ae.id,titulo:ae.titulo(u.nome,{dia:u.dia,sorte:R%97/97}),mensagem:r,vibe:u.vibeCheck,nome:u.nome,seed:R,genero:Z==="sorteio"?void 0:Z,categoria:ne==="sorteio"?void 0:ne,extras:J}).then(xe=>{ee&&te(xe)}).catch(xe=>console.error("Erro ao montar cartão:",xe)),()=>{ee=!1}},[r,R,Z,ne,J,ae.id,u.nome,u.vibeCheck,u.dia]);const be=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r).then(()=>{j(!0),setTimeout(()=>j(!1),2e3)}).catch(()=>{ue()}):ue()},ue=()=>{const ee=document.createElement("textarea");ee.value=r,ee.style.position="fixed",ee.style.left="-999999px",document.body.appendChild(ee),ee.select();try{document.execCommand("copy"),j(!0),setTimeout(()=>j(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+r)}document.body.removeChild(ee)},st=()=>{B(Math.floor(Math.random()*1e9))},Qe=()=>{if(!q||d!=="ecard")return;P(!0);const ee=document.createElement("a"),xe=u.nome.trim().replace(/\s+/g,"_")||"colega";ee.href=q,ee.download=`${ae.id}_${xe}_FINAL(2).jpg`,document.body.appendChild(ee),ee.click(),document.body.removeChild(ee),P(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>T("pt"),className:`lang-button ${N==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>T("en"),className:`lang-button ${N==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(ze,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:p,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>s(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(ze,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(ze,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(ze,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",ae.nome,"\\mensagem_",u.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:q?c.jsx("img",{src:q,alt:`Cartão de ${ae.nome} para ${u.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img"}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",ae.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",u.nome," ",u.departamento&&`(${u.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:r})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":oe.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(ee,xe)=>c.jsx("span",{className:xe<oe.nota?"cheio":""},xe))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[oe.nota,"/10"]})," ",oe.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>g("ecard")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>g("text")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Bom dia de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([ee,xe])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:ee,checked:Z===ee,onChange:()=>se(ee)}),c.jsx("span",{children:xe})]},ee))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...am].map(({id:ee,rotulo:xe})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:ee,checked:ne===ee,onChange:()=>X(ee)}),c.jsx("span",{children:xe})]},ee))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",Z==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([ee,xe])=>c.jsxs("label",{className:"radio-button",style:Z==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:ee,checked:J===ee,disabled:Z==="excursao",onChange:()=>me(ee)}),c.jsx("span",{children:xe})]},ee))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Qn,{variant:"secondary",onClick:be,children:[S?c.jsx(rs,{className:"w-4 h-4 mr-2"}):c.jsx(sp,{className:"w-4 h-4 mr-2"}),S?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Qn,{variant:"secondary",onClick:st,children:[c.jsx(bp,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Qn,{variant:"critical",onClick:()=>s(),children:[c.jsx(vp,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Qn,{variant:"lucky",onClick:Qe,disabled:E||!q,children:[c.jsx(pp,{className:"w-4 h-4 mr-2"}),E?"Baixando...":"Baixar Cartão"]}),c.jsxs(Qn,{variant:"secondary",onClick:()=>k(!v),children:[c.jsx(dp,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),v&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(ze,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(ze,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[r.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(ze,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",u.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Am(){const[r,u]=Y.useState("splash"),[s,p]=Y.useState(null),[d,g]=Y.useState(""),[S,j]=Y.useState(2),[v,k]=Y.useState("natal");Y.useEffect(()=>{if(r==="splash"){const E=setTimeout(()=>{u("choice")},11e3);return()=>clearTimeout(E)}if(r==="generating"){const E=setTimeout(()=>{u("result")},1800);return()=>clearTimeout(E)}},[r]);const N=E=>{const P={...E,ocasiao:E.ocasiao??v};j(Bp(P.vibeCheck)),p(P),g(Yp(P)),u("generating")},T=()=>{u("choice"),p(null),g("")};return c.jsxs(c.Fragment,{children:[r==="splash"&&c.jsx(Yf,{}),r==="choice"&&c.jsx(Xp,{ocasiao:v,onOcasiaoChange:k,onQuickSetup:()=>u("quick-setup"),onFullSetup:()=>u("full-setup")}),r==="quick-setup"&&c.jsx(nm,{ocasiao:v,onGenerate:N,onBack:()=>u("choice")}),r==="full-setup"&&c.jsx(om,{ocasiao:v,onGenerate:N,onBack:()=>u("choice")}),r==="generating"&&c.jsx(rm,{acidLevel:S}),r==="result"&&c.jsx(Mm,{message:d,messageData:s,onRegenerate:E=>N(E||s),onRestart:T})]})}Wf.createRoot(document.getElementById("root")).render(c.jsx(If.StrictMode,{children:c.jsx(Am,{})}));
