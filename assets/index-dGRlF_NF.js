(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const g of d)if(g.type==="childList")for(const S of g.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&f(S)}).observe(document,{childList:!0,subtree:!0});function s(d){const g={};return d.integrity&&(g.integrity=d.integrity),d.referrerPolicy&&(g.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?g.credentials="include":d.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function f(d){if(d.ep)return;d.ep=!0;const g=s(d);fetch(d.href,g)}})();function Cc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Wi={exports:{}},Tn={},Gi={exports:{}},ie={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ic;function If(){if(ic)return ie;ic=1;var r=Symbol.for("react.element"),u=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),S=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),T=Symbol.iterator;function E(x){return x===null||typeof x!="object"?null:(x=T&&x[T]||x["@@iterator"],typeof x=="function"?x:null)}var P={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,B={};function R(x,z,ae){this.props=x,this.context=z,this.refs=B,this.updater=ae||P}R.prototype.isReactComponent={},R.prototype.setState=function(x,z){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,z,"setState")},R.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function te(){}te.prototype=R.prototype;function Z(x,z,ae){this.props=x,this.context=z,this.refs=B,this.updater=ae||P}var se=Z.prototype=new te;se.constructor=Z,q(se,R.prototype),se.isPureReactComponent=!0;var oe=Array.isArray,X=Object.prototype.hasOwnProperty,J={current:null},me={key:!0,ref:!0,__self:!0,__source:!0};function ne(x,z,ae){var le,de={},fe=null,ve=null;if(z!=null)for(le in z.ref!==void 0&&(ve=z.ref),z.key!==void 0&&(fe=""+z.key),z)X.call(z,le)&&!me.hasOwnProperty(le)&&(de[le]=z[le]);var he=arguments.length-2;if(he===1)de.children=ae;else if(1<he){for(var ke=Array(he),ot=0;ot<he;ot++)ke[ot]=arguments[ot+2];de.children=ke}if(x&&x.defaultProps)for(le in he=x.defaultProps,he)de[le]===void 0&&(de[le]=he[le]);return{$$typeof:r,type:x,key:fe,ref:ve,props:de,_owner:J.current}}function re(x,z){return{$$typeof:r,type:x.type,key:z,ref:x.ref,props:x.props,_owner:x._owner}}function be(x){return typeof x=="object"&&x!==null&&x.$$typeof===r}function ue(x){var z={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(ae){return z[ae]})}var st=/\/+/g;function Qe(x,z){return typeof x=="object"&&x!==null&&x.key!=null?ue(""+x.key):z.toString(36)}function ee(x,z,ae,le,de){var fe=typeof x;(fe==="undefined"||fe==="boolean")&&(x=null);var ve=!1;if(x===null)ve=!0;else switch(fe){case"string":case"number":ve=!0;break;case"object":switch(x.$$typeof){case r:case u:ve=!0}}if(ve)return ve=x,de=de(ve),x=le===""?"."+Qe(ve,0):le,oe(de)?(ae="",x!=null&&(ae=x.replace(st,"$&/")+"/"),ee(de,z,ae,"",function(ot){return ot})):de!=null&&(be(de)&&(de=re(de,ae+(!de.key||ve&&ve.key===de.key?"":(""+de.key).replace(st,"$&/")+"/")+x)),z.push(de)),1;if(ve=0,le=le===""?".":le+":",oe(x))for(var he=0;he<x.length;he++){fe=x[he];var ke=le+Qe(fe,he);ve+=ee(fe,z,ae,ke,de)}else if(ke=E(x),typeof ke=="function")for(x=ke.call(x),he=0;!(fe=x.next()).done;)fe=fe.value,ke=le+Qe(fe,he++),ve+=ee(fe,z,ae,ke,de);else if(fe==="object")throw z=String(x),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ve}function xe(x,z,ae){if(x==null)return x;var le=[],de=0;return ee(x,le,"","",function(fe){return z.call(ae,fe,de++)}),le}function Ye(x){if(x._status===-1){var z=x._result;z=z(),z.then(function(ae){(x._status===0||x._status===-1)&&(x._status=1,x._result=ae)},function(ae){(x._status===0||x._status===-1)&&(x._status=2,x._result=ae)}),x._status===-1&&(x._status=0,x._result=z)}if(x._status===1)return x._result.default;throw x._result}var Ne={current:null},D={transition:null},Y={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:D,ReactCurrentOwner:J};function I(){throw Error("act(...) is not supported in production builds of React.")}return ie.Children={map:xe,forEach:function(x,z,ae){xe(x,function(){z.apply(this,arguments)},ae)},count:function(x){var z=0;return xe(x,function(){z++}),z},toArray:function(x){return xe(x,function(z){return z})||[]},only:function(x){if(!be(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},ie.Component=R,ie.Fragment=s,ie.Profiler=d,ie.PureComponent=Z,ie.StrictMode=f,ie.Suspense=v,ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,ie.act=I,ie.cloneElement=function(x,z,ae){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var le=q({},x.props),de=x.key,fe=x.ref,ve=x._owner;if(z!=null){if(z.ref!==void 0&&(fe=z.ref,ve=J.current),z.key!==void 0&&(de=""+z.key),x.type&&x.type.defaultProps)var he=x.type.defaultProps;for(ke in z)X.call(z,ke)&&!me.hasOwnProperty(ke)&&(le[ke]=z[ke]===void 0&&he!==void 0?he[ke]:z[ke])}var ke=arguments.length-2;if(ke===1)le.children=ae;else if(1<ke){he=Array(ke);for(var ot=0;ot<ke;ot++)he[ot]=arguments[ot+2];le.children=he}return{$$typeof:r,type:x.type,key:de,ref:fe,props:le,_owner:ve}},ie.createContext=function(x){return x={$$typeof:S,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:g,_context:x},x.Consumer=x},ie.createElement=ne,ie.createFactory=function(x){var z=ne.bind(null,x);return z.type=x,z},ie.createRef=function(){return{current:null}},ie.forwardRef=function(x){return{$$typeof:j,render:x}},ie.isValidElement=be,ie.lazy=function(x){return{$$typeof:N,_payload:{_status:-1,_result:x},_init:Ye}},ie.memo=function(x,z){return{$$typeof:k,type:x,compare:z===void 0?null:z}},ie.startTransition=function(x){var z=D.transition;D.transition={};try{x()}finally{D.transition=z}},ie.unstable_act=I,ie.useCallback=function(x,z){return Ne.current.useCallback(x,z)},ie.useContext=function(x){return Ne.current.useContext(x)},ie.useDebugValue=function(){},ie.useDeferredValue=function(x){return Ne.current.useDeferredValue(x)},ie.useEffect=function(x,z){return Ne.current.useEffect(x,z)},ie.useId=function(){return Ne.current.useId()},ie.useImperativeHandle=function(x,z,ae){return Ne.current.useImperativeHandle(x,z,ae)},ie.useInsertionEffect=function(x,z){return Ne.current.useInsertionEffect(x,z)},ie.useLayoutEffect=function(x,z){return Ne.current.useLayoutEffect(x,z)},ie.useMemo=function(x,z){return Ne.current.useMemo(x,z)},ie.useReducer=function(x,z,ae){return Ne.current.useReducer(x,z,ae)},ie.useRef=function(x){return Ne.current.useRef(x)},ie.useState=function(x){return Ne.current.useState(x)},ie.useSyncExternalStore=function(x,z,ae){return Ne.current.useSyncExternalStore(x,z,ae)},ie.useTransition=function(){return Ne.current.useTransition()},ie.version="18.3.1",ie}var sc;function rs(){return sc||(sc=1,Gi.exports=If()),Gi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lc;function Bf(){if(lc)return Tn;lc=1;var r=rs(),u=Symbol.for("react.element"),s=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function S(j,v,k){var N,T={},E=null,P=null;k!==void 0&&(E=""+k),v.key!==void 0&&(E=""+v.key),v.ref!==void 0&&(P=v.ref);for(N in v)f.call(v,N)&&!g.hasOwnProperty(N)&&(T[N]=v[N]);if(j&&j.defaultProps)for(N in v=j.defaultProps,v)T[N]===void 0&&(T[N]=v[N]);return{$$typeof:u,type:j,key:E,ref:P,props:T,_owner:d.current}}return Tn.Fragment=s,Tn.jsx=S,Tn.jsxs=S,Tn}var uc;function Hf(){return uc||(uc=1,Wi.exports=Bf()),Wi.exports}var c=Hf(),G=rs();const Vf=Cc(G);var Wr={},Yi={exports:{}},tt={},Ki={exports:{}},Xi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cc;function $f(){return cc||(cc=1,(function(r){function u(D,Y){var I=D.length;D.push(Y);e:for(;0<I;){var x=I-1>>>1,z=D[x];if(0<d(z,Y))D[x]=Y,D[I]=z,I=x;else break e}}function s(D){return D.length===0?null:D[0]}function f(D){if(D.length===0)return null;var Y=D[0],I=D.pop();if(I!==Y){D[0]=I;e:for(var x=0,z=D.length,ae=z>>>1;x<ae;){var le=2*(x+1)-1,de=D[le],fe=le+1,ve=D[fe];if(0>d(de,I))fe<z&&0>d(ve,de)?(D[x]=ve,D[fe]=I,x=fe):(D[x]=de,D[le]=I,x=le);else if(fe<z&&0>d(ve,I))D[x]=ve,D[fe]=I,x=fe;else break e}}return Y}function d(D,Y){var I=D.sortIndex-Y.sortIndex;return I!==0?I:D.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;r.unstable_now=function(){return g.now()}}else{var S=Date,j=S.now();r.unstable_now=function(){return S.now()-j}}var v=[],k=[],N=1,T=null,E=3,P=!1,q=!1,B=!1,R=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,Z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function se(D){for(var Y=s(k);Y!==null;){if(Y.callback===null)f(k);else if(Y.startTime<=D)f(k),Y.sortIndex=Y.expirationTime,u(v,Y);else break;Y=s(k)}}function oe(D){if(B=!1,se(D),!q)if(s(v)!==null)q=!0,Ye(X);else{var Y=s(k);Y!==null&&Ne(oe,Y.startTime-D)}}function X(D,Y){q=!1,B&&(B=!1,te(ne),ne=-1),P=!0;var I=E;try{for(se(Y),T=s(v);T!==null&&(!(T.expirationTime>Y)||D&&!ue());){var x=T.callback;if(typeof x=="function"){T.callback=null,E=T.priorityLevel;var z=x(T.expirationTime<=Y);Y=r.unstable_now(),typeof z=="function"?T.callback=z:T===s(v)&&f(v),se(Y)}else f(v);T=s(v)}if(T!==null)var ae=!0;else{var le=s(k);le!==null&&Ne(oe,le.startTime-Y),ae=!1}return ae}finally{T=null,E=I,P=!1}}var J=!1,me=null,ne=-1,re=5,be=-1;function ue(){return!(r.unstable_now()-be<re)}function st(){if(me!==null){var D=r.unstable_now();be=D;var Y=!0;try{Y=me(!0,D)}finally{Y?Qe():(J=!1,me=null)}}else J=!1}var Qe;if(typeof Z=="function")Qe=function(){Z(st)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,xe=ee.port2;ee.port1.onmessage=st,Qe=function(){xe.postMessage(null)}}else Qe=function(){R(st,0)};function Ye(D){me=D,J||(J=!0,Qe())}function Ne(D,Y){ne=R(function(){D(r.unstable_now())},Y)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_continueExecution=function(){q||P||(q=!0,Ye(X))},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return s(v)},r.unstable_next=function(D){switch(E){case 1:case 2:case 3:var Y=3;break;default:Y=E}var I=E;E=Y;try{return D()}finally{E=I}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(D,Y){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var I=E;E=D;try{return Y()}finally{E=I}},r.unstable_scheduleCallback=function(D,Y,I){var x=r.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?x+I:x):I=x,D){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=I+z,D={id:N++,callback:Y,priorityLevel:D,startTime:I,expirationTime:z,sortIndex:-1},I>x?(D.sortIndex=I,u(k,D),s(v)===null&&D===s(k)&&(B?(te(ne),ne=-1):B=!0,Ne(oe,I-x))):(D.sortIndex=z,u(v,D),q||P||(q=!0,Ye(X))),D},r.unstable_shouldYield=ue,r.unstable_wrapCallback=function(D){var Y=E;return function(){var I=E;E=Y;try{return D.apply(this,arguments)}finally{E=I}}}})(Xi)),Xi}var dc;function Uf(){return dc||(dc=1,Ki.exports=$f()),Ki.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fc;function Qf(){if(fc)return tt;fc=1;var r=rs(),u=Uf();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,o=1;o<arguments.length;o++)t+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function g(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},T={};function E(e){return v.call(T,e)?!0:v.call(N,e)?!1:k.test(e)?T[e]=!0:(N[e]=!0,!1)}function P(e,t,o,n){if(o!==null&&o.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:o!==null?!o.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function q(e,t,o,n){if(t===null||typeof t>"u"||P(e,t,o,n))return!0;if(n)return!1;if(o!==null)switch(o.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function B(e,t,o,n,a,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=o,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new B(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new B(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new B(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new B(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new B(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new B(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new B(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new B(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new B(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function Z(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,Z);R[t]=new B(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,Z);R[t]=new B(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,Z);R[t]=new B(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new B(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new B("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new B(e,1,!1,e.toLowerCase(),null,!0,!0)});function se(e,t,o,n){var a=R.hasOwnProperty(t)?R[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(q(t,o,a,n)&&(o=null),n||a===null?E(t)&&(o===null?e.removeAttribute(t):e.setAttribute(t,""+o)):a.mustUseProperty?e[a.propertyName]=o===null?a.type===3?!1:"":o:(t=a.attributeName,n=a.attributeNamespace,o===null?e.removeAttribute(t):(a=a.type,o=a===3||a===4&&o===!0?"":""+o,n?e.setAttributeNS(n,t,o):e.setAttribute(t,o))))}var oe=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,X=Symbol.for("react.element"),J=Symbol.for("react.portal"),me=Symbol.for("react.fragment"),ne=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),be=Symbol.for("react.provider"),ue=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Ne=Symbol.for("react.offscreen"),D=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var I=Object.assign,x;function z(e){if(x===void 0)try{throw Error()}catch(o){var t=o.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var ae=!1;function le(e,t){if(!e||ae)return"";ae=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var n=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){n=w}e.call(t.prototype)}else{try{throw Error()}catch(w){n=w}e()}}catch(w){if(w&&n&&typeof w.stack=="string"){for(var a=w.stack.split(`
`),i=n.stack.split(`
`),l=a.length-1,p=i.length-1;1<=l&&0<=p&&a[l]!==i[p];)p--;for(;1<=l&&0<=p;l--,p--)if(a[l]!==i[p]){if(l!==1||p!==1)do if(l--,p--,0>p||a[l]!==i[p]){var m=`
`+a[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=p);break}}}finally{ae=!1,Error.prepareStackTrace=o}return(e=e?e.displayName||e.name:"")?z(e):""}function de(e){switch(e.tag){case 5:return z(e.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return e=le(e.type,!1),e;case 11:return e=le(e.type.render,!1),e;case 1:return e=le(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case me:return"Fragment";case J:return"Portal";case re:return"Profiler";case ne:return"StrictMode";case Qe:return"Suspense";case ee:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ue:return(e.displayName||"Context")+".Consumer";case be:return(e._context.displayName||"Context")+".Provider";case st:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function ve(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===ne?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ot(e){var t=ke(e)?"checked":"value",o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var a=o.get,i=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){n=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Dn(e){e._valueTracker||(e._valueTracker=ot(e))}function fs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var o=t.getValue(),n="";return e&&(n=ke(e)?e.checked?"true":"false":e.value),e=n,e!==o?(t.setValue(e),!0):!1}function On(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ea(e,t){var o=t.checked;return I({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??e._wrapperState.initialChecked})}function ps(e,t){var o=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;o=he(t.value!=null?t.value:o),e._wrapperState={initialChecked:n,initialValue:o,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ms(e,t){t=t.checked,t!=null&&se(e,"checked",t,!1)}function ta(e,t){ms(e,t);var o=he(t.value),n=t.type;if(o!=null)n==="number"?(o===0&&e.value===""||e.value!=o)&&(e.value=""+o):e.value!==""+o&&(e.value=""+o);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?oa(e,t.type,o):t.hasOwnProperty("defaultValue")&&oa(e,t.type,he(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function hs(e,t,o){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,o||t===e.value||(e.value=t),e.defaultValue=t}o=e.name,o!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,o!==""&&(e.name=o)}function oa(e,t,o){(t!=="number"||On(e.ownerDocument)!==e)&&(o==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+o&&(e.defaultValue=""+o))}var Go=Array.isArray;function wo(e,t,o,n){if(e=e.options,t){t={};for(var a=0;a<o.length;a++)t["$"+o[a]]=!0;for(o=0;o<e.length;o++)a=t.hasOwnProperty("$"+e[o].value),e[o].selected!==a&&(e[o].selected=a),a&&n&&(e[o].defaultSelected=!0)}else{for(o=""+he(o),t=null,a=0;a<e.length;a++){if(e[a].value===o){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function na(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return I({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function gs(e,t){var o=t.value;if(o==null){if(o=t.children,t=t.defaultValue,o!=null){if(t!=null)throw Error(s(92));if(Go(o)){if(1<o.length)throw Error(s(93));o=o[0]}t=o}t==null&&(t=""),o=t}e._wrapperState={initialValue:he(o)}}function xs(e,t){var o=he(t.value),n=he(t.defaultValue);o!=null&&(o=""+o,o!==e.value&&(e.value=o),t.defaultValue==null&&e.defaultValue!==o&&(e.defaultValue=o)),n!=null&&(e.defaultValue=""+n)}function vs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ys(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ra(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ys(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ln,bs=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,o,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,o,n,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ln=Ln||document.createElement("div"),Ln.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ln.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yo(e,t){if(t){var o=e.firstChild;if(o&&o===e.lastChild&&o.nodeType===3){o.nodeValue=t;return}}e.textContent=t}var Ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Vc=["Webkit","ms","Moz","O"];Object.keys(Ko).forEach(function(e){Vc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ko[t]=Ko[e]})});function ws(e,t,o){return t==null||typeof t=="boolean"||t===""?"":o||typeof t!="number"||t===0||Ko.hasOwnProperty(e)&&Ko[e]?(""+t).trim():t+"px"}function Ss(e,t){e=e.style;for(var o in t)if(t.hasOwnProperty(o)){var n=o.indexOf("--")===0,a=ws(o,t[o],n);o==="float"&&(o="cssFloat"),n?e.setProperty(o,a):e[o]=a}}var $c=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function aa(e,t){if(t){if($c[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function ia(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sa=null;function la(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ua=null,So=null,ko=null;function ks(e){if(e=yn(e)){if(typeof ua!="function")throw Error(s(280));var t=e.stateNode;t&&(t=lr(t),ua(e.stateNode,e.type,t))}}function js(e){So?ko?ko.push(e):ko=[e]:So=e}function Cs(){if(So){var e=So,t=ko;if(ko=So=null,ks(e),t)for(e=0;e<t.length;e++)ks(t[e])}}function Es(e,t){return e(t)}function Ns(){}var ca=!1;function Fs(e,t,o){if(ca)return e(t,o);ca=!0;try{return Es(e,t,o)}finally{ca=!1,(So!==null||ko!==null)&&(Ns(),Cs())}}function Xo(e,t){var o=e.stateNode;if(o===null)return null;var n=lr(o);if(n===null)return null;o=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(o&&typeof o!="function")throw Error(s(231,t,typeof o));return o}var da=!1;if(j)try{var Jo={};Object.defineProperty(Jo,"passive",{get:function(){da=!0}}),window.addEventListener("test",Jo,Jo),window.removeEventListener("test",Jo,Jo)}catch{da=!1}function Uc(e,t,o,n,a,i,l,p,m){var w=Array.prototype.slice.call(arguments,3);try{t.apply(o,w)}catch(M){this.onError(M)}}var Zo=!1,In=null,Bn=!1,fa=null,Qc={onError:function(e){Zo=!0,In=e}};function Wc(e,t,o,n,a,i,l,p,m){Zo=!1,In=null,Uc.apply(Qc,arguments)}function Gc(e,t,o,n,a,i,l,p,m){if(Wc.apply(this,arguments),Zo){if(Zo){var w=In;Zo=!1,In=null}else throw Error(s(198));Bn||(Bn=!0,fa=w)}}function io(e){var t=e,o=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(o=t.return),e=t.return;while(e)}return t.tag===3?o:null}function zs(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ms(e){if(io(e)!==e)throw Error(s(188))}function Yc(e){var t=e.alternate;if(!t){if(t=io(e),t===null)throw Error(s(188));return t!==e?null:e}for(var o=e,n=t;;){var a=o.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){o=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===o)return Ms(a),e;if(i===n)return Ms(a),t;i=i.sibling}throw Error(s(188))}if(o.return!==n.return)o=a,n=i;else{for(var l=!1,p=a.child;p;){if(p===o){l=!0,o=a,n=i;break}if(p===n){l=!0,n=a,o=i;break}p=p.sibling}if(!l){for(p=i.child;p;){if(p===o){l=!0,o=i,n=a;break}if(p===n){l=!0,n=i,o=a;break}p=p.sibling}if(!l)throw Error(s(189))}}if(o.alternate!==n)throw Error(s(190))}if(o.tag!==3)throw Error(s(188));return o.stateNode.current===o?e:t}function As(e){return e=Yc(e),e!==null?Ps(e):null}function Ps(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ps(e);if(t!==null)return t;e=e.sibling}return null}var _s=u.unstable_scheduleCallback,Ts=u.unstable_cancelCallback,Kc=u.unstable_shouldYield,Xc=u.unstable_requestPaint,Me=u.unstable_now,Jc=u.unstable_getCurrentPriorityLevel,pa=u.unstable_ImmediatePriority,qs=u.unstable_UserBlockingPriority,Hn=u.unstable_NormalPriority,Zc=u.unstable_LowPriority,Rs=u.unstable_IdlePriority,Vn=null,St=null;function ed(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Vn,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:nd,td=Math.log,od=Math.LN2;function nd(e){return e>>>=0,e===0?32:31-(td(e)/od|0)|0}var $n=64,Un=4194304;function en(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Qn(e,t){var o=e.pendingLanes;if(o===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,l=o&268435455;if(l!==0){var p=l&~a;p!==0?n=en(p):(i&=l,i!==0&&(n=en(i)))}else l=o&~a,l!==0?n=en(l):i!==0&&(n=en(i));if(n===0)return 0;if(t!==0&&t!==n&&(t&a)===0&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if((n&4)!==0&&(n|=o&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)o=31-ht(t),a=1<<o,n|=e[o],t&=~a;return n}function rd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ad(e,t){for(var o=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-ht(i),p=1<<l,m=a[l];m===-1?((p&o)===0||(p&n)!==0)&&(a[l]=rd(p,t)):m<=t&&(e.expiredLanes|=p),i&=~p}}function ma(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ds(){var e=$n;return $n<<=1,($n&4194240)===0&&($n=64),e}function ha(e){for(var t=[],o=0;31>o;o++)t.push(e);return t}function tn(e,t,o){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=o}function id(e,t){var o=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<o;){var a=31-ht(o),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,o&=~i}}function ga(e,t){var o=e.entangledLanes|=t;for(e=e.entanglements;o;){var n=31-ht(o),a=1<<n;a&t|e[n]&t&&(e[n]|=t),o&=~a}}var ge=0;function Os(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ls,xa,Is,Bs,Hs,va=!1,Wn=[],Lt=null,It=null,Bt=null,on=new Map,nn=new Map,Ht=[],sd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vs(e,t){switch(e){case"focusin":case"focusout":Lt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":on.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nn.delete(t.pointerId)}}function rn(e,t,o,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:o,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=yn(t),t!==null&&xa(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function ld(e,t,o,n,a){switch(t){case"focusin":return Lt=rn(Lt,e,t,o,n,a),!0;case"dragenter":return It=rn(It,e,t,o,n,a),!0;case"mouseover":return Bt=rn(Bt,e,t,o,n,a),!0;case"pointerover":var i=a.pointerId;return on.set(i,rn(on.get(i)||null,e,t,o,n,a)),!0;case"gotpointercapture":return i=a.pointerId,nn.set(i,rn(nn.get(i)||null,e,t,o,n,a)),!0}return!1}function $s(e){var t=so(e.target);if(t!==null){var o=io(t);if(o!==null){if(t=o.tag,t===13){if(t=zs(o),t!==null){e.blockedOn=t,Hs(e.priority,function(){Is(o)});return}}else if(t===3&&o.stateNode.current.memoizedState.isDehydrated){e.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var o=ba(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(o===null){o=e.nativeEvent;var n=new o.constructor(o.type,o);sa=n,o.target.dispatchEvent(n),sa=null}else return t=yn(o),t!==null&&xa(t),e.blockedOn=o,!1;t.shift()}return!0}function Us(e,t,o){Gn(e)&&o.delete(t)}function ud(){va=!1,Lt!==null&&Gn(Lt)&&(Lt=null),It!==null&&Gn(It)&&(It=null),Bt!==null&&Gn(Bt)&&(Bt=null),on.forEach(Us),nn.forEach(Us)}function an(e,t){e.blockedOn===t&&(e.blockedOn=null,va||(va=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,ud)))}function sn(e){function t(a){return an(a,e)}if(0<Wn.length){an(Wn[0],e);for(var o=1;o<Wn.length;o++){var n=Wn[o];n.blockedOn===e&&(n.blockedOn=null)}}for(Lt!==null&&an(Lt,e),It!==null&&an(It,e),Bt!==null&&an(Bt,e),on.forEach(t),nn.forEach(t),o=0;o<Ht.length;o++)n=Ht[o],n.blockedOn===e&&(n.blockedOn=null);for(;0<Ht.length&&(o=Ht[0],o.blockedOn===null);)$s(o),o.blockedOn===null&&Ht.shift()}var jo=oe.ReactCurrentBatchConfig,Yn=!0;function cd(e,t,o,n){var a=ge,i=jo.transition;jo.transition=null;try{ge=1,ya(e,t,o,n)}finally{ge=a,jo.transition=i}}function dd(e,t,o,n){var a=ge,i=jo.transition;jo.transition=null;try{ge=4,ya(e,t,o,n)}finally{ge=a,jo.transition=i}}function ya(e,t,o,n){if(Yn){var a=ba(e,t,o,n);if(a===null)Da(e,t,n,Kn,o),Vs(e,n);else if(ld(a,e,t,o,n))n.stopPropagation();else if(Vs(e,n),t&4&&-1<sd.indexOf(e)){for(;a!==null;){var i=yn(a);if(i!==null&&Ls(i),i=ba(e,t,o,n),i===null&&Da(e,t,n,Kn,o),i===a)break;a=i}a!==null&&n.stopPropagation()}else Da(e,t,n,null,o)}}var Kn=null;function ba(e,t,o,n){if(Kn=null,e=la(n),e=so(e),e!==null)if(t=io(e),t===null)e=null;else if(o=t.tag,o===13){if(e=zs(t),e!==null)return e;e=null}else if(o===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Kn=e,null}function Qs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Jc()){case pa:return 1;case qs:return 4;case Hn:case Zc:return 16;case Rs:return 536870912;default:return 16}default:return 16}}var Vt=null,wa=null,Xn=null;function Ws(){if(Xn)return Xn;var e,t=wa,o=t.length,n,a="value"in Vt?Vt.value:Vt.textContent,i=a.length;for(e=0;e<o&&t[e]===a[e];e++);var l=o-e;for(n=1;n<=l&&t[o-n]===a[i-n];n++);return Xn=a.slice(e,1<n?1-n:void 0)}function Jn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Zn(){return!0}function Gs(){return!1}function nt(e){function t(o,n,a,i,l){this._reactName=o,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(o=e[p],this[p]=o?o(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Zn:Gs,this.isPropagationStopped=Gs,this}return I(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Zn)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Zn)},persist:function(){},isPersistent:Zn}),t}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=nt(Co),ln=I({},Co,{view:0,detail:0}),fd=nt(ln),ka,ja,un,er=I({},ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==un&&(un&&e.type==="mousemove"?(ka=e.screenX-un.screenX,ja=e.screenY-un.screenY):ja=ka=0,un=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:ja}}),Ys=nt(er),pd=I({},er,{dataTransfer:0}),md=nt(pd),hd=I({},ln,{relatedTarget:0}),Ca=nt(hd),gd=I({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),xd=nt(gd),vd=I({},Co,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yd=nt(vd),bd=I({},Co,{data:0}),Ks=nt(bd),wd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kd[e])?!!t[e]:!1}function Ea(){return jd}var Cd=I({},ln,{key:function(e){if(e.key){var t=wd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Jn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Sd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ea,charCode:function(e){return e.type==="keypress"?Jn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ed=nt(Cd),Nd=I({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xs=nt(Nd),Fd=I({},ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ea}),zd=nt(Fd),Md=I({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ad=nt(Md),Pd=I({},er,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_d=nt(Pd),Td=[9,13,27,32],Na=j&&"CompositionEvent"in window,cn=null;j&&"documentMode"in document&&(cn=document.documentMode);var qd=j&&"TextEvent"in window&&!cn,Js=j&&(!Na||cn&&8<cn&&11>=cn),Zs=" ",el=!1;function tl(e,t){switch(e){case"keyup":return Td.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ol(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Eo=!1;function Rd(e,t){switch(e){case"compositionend":return ol(t);case"keypress":return t.which!==32?null:(el=!0,Zs);case"textInput":return e=t.data,e===Zs&&el?null:e;default:return null}}function Dd(e,t){if(Eo)return e==="compositionend"||!Na&&tl(e,t)?(e=Ws(),Xn=wa=Vt=null,Eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Js&&t.locale!=="ko"?null:t.data;default:return null}}var Od={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Od[e.type]:t==="textarea"}function rl(e,t,o,n){js(n),t=ar(t,"onChange"),0<t.length&&(o=new Sa("onChange","change",null,o,n),e.push({event:o,listeners:t}))}var dn=null,fn=null;function Ld(e){Sl(e,0)}function tr(e){var t=Ao(e);if(fs(t))return e}function Id(e,t){if(e==="change")return t}var al=!1;if(j){var Fa;if(j){var za="oninput"in document;if(!za){var il=document.createElement("div");il.setAttribute("oninput","return;"),za=typeof il.oninput=="function"}Fa=za}else Fa=!1;al=Fa&&(!document.documentMode||9<document.documentMode)}function sl(){dn&&(dn.detachEvent("onpropertychange",ll),fn=dn=null)}function ll(e){if(e.propertyName==="value"&&tr(fn)){var t=[];rl(t,fn,e,la(e)),Fs(Ld,t)}}function Bd(e,t,o){e==="focusin"?(sl(),dn=t,fn=o,dn.attachEvent("onpropertychange",ll)):e==="focusout"&&sl()}function Hd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tr(fn)}function Vd(e,t){if(e==="click")return tr(t)}function $d(e,t){if(e==="input"||e==="change")return tr(t)}function Ud(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:Ud;function pn(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var o=Object.keys(e),n=Object.keys(t);if(o.length!==n.length)return!1;for(n=0;n<o.length;n++){var a=o[n];if(!v.call(t,a)||!gt(e[a],t[a]))return!1}return!0}function ul(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cl(e,t){var o=ul(e);e=0;for(var n;o;){if(o.nodeType===3){if(n=e+o.textContent.length,e<=t&&n>=t)return{node:o,offset:t-e};e=n}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=ul(o)}}function dl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?dl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function fl(){for(var e=window,t=On();t instanceof e.HTMLIFrameElement;){try{var o=typeof t.contentWindow.location.href=="string"}catch{o=!1}if(o)e=t.contentWindow;else break;t=On(e.document)}return t}function Ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Qd(e){var t=fl(),o=e.focusedElem,n=e.selectionRange;if(t!==o&&o&&o.ownerDocument&&dl(o.ownerDocument.documentElement,o)){if(n!==null&&Ma(o)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in o)o.selectionStart=t,o.selectionEnd=Math.min(e,o.value.length);else if(e=(t=o.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=o.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=cl(o,i);var l=cl(o,n);a&&l&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=o;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<t.length;o++)e=t[o],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Wd=j&&"documentMode"in document&&11>=document.documentMode,No=null,Aa=null,mn=null,Pa=!1;function pl(e,t,o){var n=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Pa||No==null||No!==On(n)||(n=No,"selectionStart"in n&&Ma(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),mn&&pn(mn,n)||(mn=n,n=ar(Aa,"onSelect"),0<n.length&&(t=new Sa("onSelect","select",null,t,o),e.push({event:t,listeners:n}),t.target=No)))}function or(e,t){var o={};return o[e.toLowerCase()]=t.toLowerCase(),o["Webkit"+e]="webkit"+t,o["Moz"+e]="moz"+t,o}var Fo={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionend:or("Transition","TransitionEnd")},_a={},ml={};j&&(ml=document.createElement("div").style,"AnimationEvent"in window||(delete Fo.animationend.animation,delete Fo.animationiteration.animation,delete Fo.animationstart.animation),"TransitionEvent"in window||delete Fo.transitionend.transition);function nr(e){if(_a[e])return _a[e];if(!Fo[e])return e;var t=Fo[e],o;for(o in t)if(t.hasOwnProperty(o)&&o in ml)return _a[e]=t[o];return e}var hl=nr("animationend"),gl=nr("animationiteration"),xl=nr("animationstart"),vl=nr("transitionend"),yl=new Map,bl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $t(e,t){yl.set(e,t),g(t,[e])}for(var Ta=0;Ta<bl.length;Ta++){var qa=bl[Ta],Gd=qa.toLowerCase(),Yd=qa[0].toUpperCase()+qa.slice(1);$t(Gd,"on"+Yd)}$t(hl,"onAnimationEnd"),$t(gl,"onAnimationIteration"),$t(xl,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(vl,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kd=new Set("cancel close invalid load scroll toggle".split(" ").concat(hn));function wl(e,t,o){var n=e.type||"unknown-event";e.currentTarget=o,Gc(n,t,void 0,e),e.currentTarget=null}function Sl(e,t){t=(t&4)!==0;for(var o=0;o<e.length;o++){var n=e[o],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var l=n.length-1;0<=l;l--){var p=n[l],m=p.instance,w=p.currentTarget;if(p=p.listener,m!==i&&a.isPropagationStopped())break e;wl(a,p,w),i=m}else for(l=0;l<n.length;l++){if(p=n[l],m=p.instance,w=p.currentTarget,p=p.listener,m!==i&&a.isPropagationStopped())break e;wl(a,p,w),i=m}}}if(Bn)throw e=fa,Bn=!1,fa=null,e}function we(e,t){var o=t[Va];o===void 0&&(o=t[Va]=new Set);var n=e+"__bubble";o.has(n)||(kl(t,e,2,!1),o.add(n))}function Ra(e,t,o){var n=0;t&&(n|=4),kl(o,e,n,t)}var rr="_reactListening"+Math.random().toString(36).slice(2);function gn(e){if(!e[rr]){e[rr]=!0,f.forEach(function(o){o!=="selectionchange"&&(Kd.has(o)||Ra(o,!1,e),Ra(o,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rr]||(t[rr]=!0,Ra("selectionchange",!1,t))}}function kl(e,t,o,n){switch(Qs(t)){case 1:var a=cd;break;case 4:a=dd;break;default:a=ya}o=a.bind(null,t,o,e),a=void 0,!da||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,o,{capture:!0,passive:a}):e.addEventListener(t,o,!0):a!==void 0?e.addEventListener(t,o,{passive:a}):e.addEventListener(t,o,!1)}function Da(e,t,o,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var p=n.stateNode.containerInfo;if(p===a||p.nodeType===8&&p.parentNode===a)break;if(l===4)for(l=n.return;l!==null;){var m=l.tag;if((m===3||m===4)&&(m=l.stateNode.containerInfo,m===a||m.nodeType===8&&m.parentNode===a))return;l=l.return}for(;p!==null;){if(l=so(p),l===null)return;if(m=l.tag,m===5||m===6){n=i=l;continue e}p=p.parentNode}}n=n.return}Fs(function(){var w=i,M=la(o),A=[];e:{var F=yl.get(e);if(F!==void 0){var O=Sa,H=e;switch(e){case"keypress":if(Jn(o)===0)break e;case"keydown":case"keyup":O=Ed;break;case"focusin":H="focus",O=Ca;break;case"focusout":H="blur",O=Ca;break;case"beforeblur":case"afterblur":O=Ca;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Ys;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=md;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=zd;break;case hl:case gl:case xl:O=xd;break;case vl:O=Ad;break;case"scroll":O=fd;break;case"wheel":O=_d;break;case"copy":case"cut":case"paste":O=yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Xs}var V=(t&4)!==0,Ae=!V&&e==="scroll",y=V?F!==null?F+"Capture":null:F;V=[];for(var h=w,b;h!==null;){b=h;var _=b.stateNode;if(b.tag===5&&_!==null&&(b=_,y!==null&&(_=Xo(h,y),_!=null&&V.push(xn(h,_,b)))),Ae)break;h=h.return}0<V.length&&(F=new O(F,H,null,o,M),A.push({event:F,listeners:V}))}}if((t&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",F&&o!==sa&&(H=o.relatedTarget||o.fromElement)&&(so(H)||H[Mt]))break e;if((O||F)&&(F=M.window===M?M:(F=M.ownerDocument)?F.defaultView||F.parentWindow:window,O?(H=o.relatedTarget||o.toElement,O=w,H=H?so(H):null,H!==null&&(Ae=io(H),H!==Ae||H.tag!==5&&H.tag!==6)&&(H=null)):(O=null,H=w),O!==H)){if(V=Ys,_="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(V=Xs,_="onPointerLeave",y="onPointerEnter",h="pointer"),Ae=O==null?F:Ao(O),b=H==null?F:Ao(H),F=new V(_,h+"leave",O,o,M),F.target=Ae,F.relatedTarget=b,_=null,so(M)===w&&(V=new V(y,h+"enter",H,o,M),V.target=b,V.relatedTarget=Ae,_=V),Ae=_,O&&H)t:{for(V=O,y=H,h=0,b=V;b;b=zo(b))h++;for(b=0,_=y;_;_=zo(_))b++;for(;0<h-b;)V=zo(V),h--;for(;0<b-h;)y=zo(y),b--;for(;h--;){if(V===y||y!==null&&V===y.alternate)break t;V=zo(V),y=zo(y)}V=null}else V=null;O!==null&&jl(A,F,O,V,!1),H!==null&&Ae!==null&&jl(A,Ae,H,V,!0)}}e:{if(F=w?Ao(w):window,O=F.nodeName&&F.nodeName.toLowerCase(),O==="select"||O==="input"&&F.type==="file")var $=Id;else if(nl(F))if(al)$=$d;else{$=Hd;var Q=Bd}else(O=F.nodeName)&&O.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&($=Vd);if($&&($=$(e,w))){rl(A,$,o,M);break e}Q&&Q(e,F,w),e==="focusout"&&(Q=F._wrapperState)&&Q.controlled&&F.type==="number"&&oa(F,"number",F.value)}switch(Q=w?Ao(w):window,e){case"focusin":(nl(Q)||Q.contentEditable==="true")&&(No=Q,Aa=w,mn=null);break;case"focusout":mn=Aa=No=null;break;case"mousedown":Pa=!0;break;case"contextmenu":case"mouseup":case"dragend":Pa=!1,pl(A,o,M);break;case"selectionchange":if(Wd)break;case"keydown":case"keyup":pl(A,o,M)}var W;if(Na)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else Eo?tl(e,o)&&(K="onCompositionEnd"):e==="keydown"&&o.keyCode===229&&(K="onCompositionStart");K&&(Js&&o.locale!=="ko"&&(Eo||K!=="onCompositionStart"?K==="onCompositionEnd"&&Eo&&(W=Ws()):(Vt=M,wa="value"in Vt?Vt.value:Vt.textContent,Eo=!0)),Q=ar(w,K),0<Q.length&&(K=new Ks(K,e,null,o,M),A.push({event:K,listeners:Q}),W?K.data=W:(W=ol(o),W!==null&&(K.data=W)))),(W=qd?Rd(e,o):Dd(e,o))&&(w=ar(w,"onBeforeInput"),0<w.length&&(M=new Ks("onBeforeInput","beforeinput",null,o,M),A.push({event:M,listeners:w}),M.data=W))}Sl(A,t)})}function xn(e,t,o){return{instance:e,listener:t,currentTarget:o}}function ar(e,t){for(var o=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Xo(e,o),i!=null&&n.unshift(xn(e,i,a)),i=Xo(e,t),i!=null&&n.push(xn(e,i,a))),e=e.return}return n}function zo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function jl(e,t,o,n,a){for(var i=t._reactName,l=[];o!==null&&o!==n;){var p=o,m=p.alternate,w=p.stateNode;if(m!==null&&m===n)break;p.tag===5&&w!==null&&(p=w,a?(m=Xo(o,i),m!=null&&l.unshift(xn(o,m,p))):a||(m=Xo(o,i),m!=null&&l.push(xn(o,m,p)))),o=o.return}l.length!==0&&e.push({event:t,listeners:l})}var Xd=/\r\n?/g,Jd=/\u0000|\uFFFD/g;function Cl(e){return(typeof e=="string"?e:""+e).replace(Xd,`
`).replace(Jd,"")}function ir(e,t,o){if(t=Cl(t),Cl(e)!==t&&o)throw Error(s(425))}function sr(){}var Oa=null,La=null;function Ia(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ba=typeof setTimeout=="function"?setTimeout:void 0,Zd=typeof clearTimeout=="function"?clearTimeout:void 0,El=typeof Promise=="function"?Promise:void 0,ef=typeof queueMicrotask=="function"?queueMicrotask:typeof El<"u"?function(e){return El.resolve(null).then(e).catch(tf)}:Ba;function tf(e){setTimeout(function(){throw e})}function Ha(e,t){var o=t,n=0;do{var a=o.nextSibling;if(e.removeChild(o),a&&a.nodeType===8)if(o=a.data,o==="/$"){if(n===0){e.removeChild(a),sn(t);return}n--}else o!=="$"&&o!=="$?"&&o!=="$!"||n++;o=a}while(o);sn(t)}function Ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Nl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="$"||o==="$!"||o==="$?"){if(t===0)return e;t--}else o==="/$"&&t++}e=e.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),kt="__reactFiber$"+Mo,vn="__reactProps$"+Mo,Mt="__reactContainer$"+Mo,Va="__reactEvents$"+Mo,of="__reactListeners$"+Mo,nf="__reactHandles$"+Mo;function so(e){var t=e[kt];if(t)return t;for(var o=e.parentNode;o;){if(t=o[Mt]||o[kt]){if(o=t.alternate,t.child!==null||o!==null&&o.child!==null)for(e=Nl(e);e!==null;){if(o=e[kt])return o;e=Nl(e)}return t}e=o,o=e.parentNode}return null}function yn(e){return e=e[kt]||e[Mt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ao(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function lr(e){return e[vn]||null}var $a=[],Po=-1;function Qt(e){return{current:e}}function Se(e){0>Po||(e.current=$a[Po],$a[Po]=null,Po--)}function ye(e,t){Po++,$a[Po]=e.current,e.current=t}var Wt={},He=Qt(Wt),Ke=Qt(!1),lo=Wt;function _o(e,t){var o=e.type.contextTypes;if(!o)return Wt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in o)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Xe(e){return e=e.childContextTypes,e!=null}function ur(){Se(Ke),Se(He)}function Fl(e,t,o){if(He.current!==Wt)throw Error(s(168));ye(He,t),ye(Ke,o)}function zl(e,t,o){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return o;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(s(108,ve(e)||"Unknown",a));return I({},o,n)}function cr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wt,lo=He.current,ye(He,e),ye(Ke,Ke.current),!0}function Ml(e,t,o){var n=e.stateNode;if(!n)throw Error(s(169));o?(e=zl(e,t,lo),n.__reactInternalMemoizedMergedChildContext=e,Se(Ke),Se(He),ye(He,e)):Se(Ke),ye(Ke,o)}var At=null,dr=!1,Ua=!1;function Al(e){At===null?At=[e]:At.push(e)}function rf(e){dr=!0,Al(e)}function Gt(){if(!Ua&&At!==null){Ua=!0;var e=0,t=ge;try{var o=At;for(ge=1;e<o.length;e++){var n=o[e];do n=n(!0);while(n!==null)}At=null,dr=!1}catch(a){throw At!==null&&(At=At.slice(e+1)),_s(pa,Gt),a}finally{ge=t,Ua=!1}}return null}var To=[],qo=0,fr=null,pr=0,lt=[],ut=0,uo=null,Pt=1,_t="";function co(e,t){To[qo++]=pr,To[qo++]=fr,fr=e,pr=t}function Pl(e,t,o){lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,uo=e;var n=Pt;e=_t;var a=32-ht(n)-1;n&=~(1<<a),o+=1;var i=32-ht(t)+a;if(30<i){var l=a-a%5;i=(n&(1<<l)-1).toString(32),n>>=l,a-=l,Pt=1<<32-ht(t)+a|o<<a|n,_t=i+e}else Pt=1<<i|o<<a|n,_t=e}function Qa(e){e.return!==null&&(co(e,1),Pl(e,1,0))}function Wa(e){for(;e===fr;)fr=To[--qo],To[qo]=null,pr=To[--qo],To[qo]=null;for(;e===uo;)uo=lt[--ut],lt[ut]=null,_t=lt[--ut],lt[ut]=null,Pt=lt[--ut],lt[ut]=null}var rt=null,at=null,je=!1,xt=null;function _l(e,t){var o=pt(5,null,null,0);o.elementType="DELETED",o.stateNode=t,o.return=e,t=e.deletions,t===null?(e.deletions=[o],e.flags|=16):t.push(o)}function Tl(e,t){switch(e.tag){case 5:var o=e.type;return t=t.nodeType!==1||o.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,at=Ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(o=uo!==null?{id:Pt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:o,retryLane:1073741824},o=pt(18,null,null,0),o.stateNode=t,o.return=e,e.child=o,rt=e,at=null,!0):!1;default:return!1}}function Ga(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ya(e){if(je){var t=at;if(t){var o=t;if(!Tl(e,t)){if(Ga(e))throw Error(s(418));t=Ut(o.nextSibling);var n=rt;t&&Tl(e,t)?_l(n,o):(e.flags=e.flags&-4097|2,je=!1,rt=e)}}else{if(Ga(e))throw Error(s(418));e.flags=e.flags&-4097|2,je=!1,rt=e}}}function ql(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function mr(e){if(e!==rt)return!1;if(!je)return ql(e),je=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ia(e.type,e.memoizedProps)),t&&(t=at)){if(Ga(e))throw Rl(),Error(s(418));for(;t;)_l(e,t),t=Ut(t.nextSibling)}if(ql(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var o=e.data;if(o==="/$"){if(t===0){at=Ut(e.nextSibling);break e}t--}else o!=="$"&&o!=="$!"&&o!=="$?"||t++}e=e.nextSibling}at=null}}else at=rt?Ut(e.stateNode.nextSibling):null;return!0}function Rl(){for(var e=at;e;)e=Ut(e.nextSibling)}function Ro(){at=rt=null,je=!1}function Ka(e){xt===null?xt=[e]:xt.push(e)}var af=oe.ReactCurrentBatchConfig;function bn(e,t,o){if(e=o.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(s(309));var n=o.stateNode}if(!n)throw Error(s(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var p=a.refs;l===null?delete p[i]:p[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!o._owner)throw Error(s(290,e))}return e}function hr(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Dl(e){var t=e._init;return t(e._payload)}function Ol(e){function t(y,h){if(e){var b=y.deletions;b===null?(y.deletions=[h],y.flags|=16):b.push(h)}}function o(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function n(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function a(y,h){return y=oo(y,h),y.index=0,y.sibling=null,y}function i(y,h,b){return y.index=b,e?(b=y.alternate,b!==null?(b=b.index,b<h?(y.flags|=2,h):b):(y.flags|=2,h)):(y.flags|=1048576,h)}function l(y){return e&&y.alternate===null&&(y.flags|=2),y}function p(y,h,b,_){return h===null||h.tag!==6?(h=Bi(b,y.mode,_),h.return=y,h):(h=a(h,b),h.return=y,h)}function m(y,h,b,_){var $=b.type;return $===me?M(y,h,b.props.children,_,b.key):h!==null&&(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&Dl($)===h.type)?(_=a(h,b.props),_.ref=bn(y,h,b),_.return=y,_):(_=Lr(b.type,b.key,b.props,null,y.mode,_),_.ref=bn(y,h,b),_.return=y,_)}function w(y,h,b,_){return h===null||h.tag!==4||h.stateNode.containerInfo!==b.containerInfo||h.stateNode.implementation!==b.implementation?(h=Hi(b,y.mode,_),h.return=y,h):(h=a(h,b.children||[]),h.return=y,h)}function M(y,h,b,_,$){return h===null||h.tag!==7?(h=yo(b,y.mode,_,$),h.return=y,h):(h=a(h,b),h.return=y,h)}function A(y,h,b){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Bi(""+h,y.mode,b),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case X:return b=Lr(h.type,h.key,h.props,null,y.mode,b),b.ref=bn(y,null,h),b.return=y,b;case J:return h=Hi(h,y.mode,b),h.return=y,h;case Ye:var _=h._init;return A(y,_(h._payload),b)}if(Go(h)||Y(h))return h=yo(h,y.mode,b,null),h.return=y,h;hr(y,h)}return null}function F(y,h,b,_){var $=h!==null?h.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return $!==null?null:p(y,h,""+b,_);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case X:return b.key===$?m(y,h,b,_):null;case J:return b.key===$?w(y,h,b,_):null;case Ye:return $=b._init,F(y,h,$(b._payload),_)}if(Go(b)||Y(b))return $!==null?null:M(y,h,b,_,null);hr(y,b)}return null}function O(y,h,b,_,$){if(typeof _=="string"&&_!==""||typeof _=="number")return y=y.get(b)||null,p(h,y,""+_,$);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case X:return y=y.get(_.key===null?b:_.key)||null,m(h,y,_,$);case J:return y=y.get(_.key===null?b:_.key)||null,w(h,y,_,$);case Ye:var Q=_._init;return O(y,h,b,Q(_._payload),$)}if(Go(_)||Y(_))return y=y.get(b)||null,M(h,y,_,$,null);hr(h,_)}return null}function H(y,h,b,_){for(var $=null,Q=null,W=h,K=h=0,Le=null;W!==null&&K<b.length;K++){W.index>K?(Le=W,W=null):Le=W.sibling;var pe=F(y,W,b[K],_);if(pe===null){W===null&&(W=Le);break}e&&W&&pe.alternate===null&&t(y,W),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe,W=Le}if(K===b.length)return o(y,W),je&&co(y,K),$;if(W===null){for(;K<b.length;K++)W=A(y,b[K],_),W!==null&&(h=i(W,h,K),Q===null?$=W:Q.sibling=W,Q=W);return je&&co(y,K),$}for(W=n(y,W);K<b.length;K++)Le=O(W,y,K,b[K],_),Le!==null&&(e&&Le.alternate!==null&&W.delete(Le.key===null?K:Le.key),h=i(Le,h,K),Q===null?$=Le:Q.sibling=Le,Q=Le);return e&&W.forEach(function(no){return t(y,no)}),je&&co(y,K),$}function V(y,h,b,_){var $=Y(b);if(typeof $!="function")throw Error(s(150));if(b=$.call(b),b==null)throw Error(s(151));for(var Q=$=null,W=h,K=h=0,Le=null,pe=b.next();W!==null&&!pe.done;K++,pe=b.next()){W.index>K?(Le=W,W=null):Le=W.sibling;var no=F(y,W,pe.value,_);if(no===null){W===null&&(W=Le);break}e&&W&&no.alternate===null&&t(y,W),h=i(no,h,K),Q===null?$=no:Q.sibling=no,Q=no,W=Le}if(pe.done)return o(y,W),je&&co(y,K),$;if(W===null){for(;!pe.done;K++,pe=b.next())pe=A(y,pe.value,_),pe!==null&&(h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return je&&co(y,K),$}for(W=n(y,W);!pe.done;K++,pe=b.next())pe=O(W,y,K,pe.value,_),pe!==null&&(e&&pe.alternate!==null&&W.delete(pe.key===null?K:pe.key),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return e&&W.forEach(function(Lf){return t(y,Lf)}),je&&co(y,K),$}function Ae(y,h,b,_){if(typeof b=="object"&&b!==null&&b.type===me&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case X:e:{for(var $=b.key,Q=h;Q!==null;){if(Q.key===$){if($=b.type,$===me){if(Q.tag===7){o(y,Q.sibling),h=a(Q,b.props.children),h.return=y,y=h;break e}}else if(Q.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&Dl($)===Q.type){o(y,Q.sibling),h=a(Q,b.props),h.ref=bn(y,Q,b),h.return=y,y=h;break e}o(y,Q);break}else t(y,Q);Q=Q.sibling}b.type===me?(h=yo(b.props.children,y.mode,_,b.key),h.return=y,y=h):(_=Lr(b.type,b.key,b.props,null,y.mode,_),_.ref=bn(y,h,b),_.return=y,y=_)}return l(y);case J:e:{for(Q=b.key;h!==null;){if(h.key===Q)if(h.tag===4&&h.stateNode.containerInfo===b.containerInfo&&h.stateNode.implementation===b.implementation){o(y,h.sibling),h=a(h,b.children||[]),h.return=y,y=h;break e}else{o(y,h);break}else t(y,h);h=h.sibling}h=Hi(b,y.mode,_),h.return=y,y=h}return l(y);case Ye:return Q=b._init,Ae(y,h,Q(b._payload),_)}if(Go(b))return H(y,h,b,_);if(Y(b))return V(y,h,b,_);hr(y,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,h!==null&&h.tag===6?(o(y,h.sibling),h=a(h,b),h.return=y,y=h):(o(y,h),h=Bi(b,y.mode,_),h.return=y,y=h),l(y)):o(y,h)}return Ae}var Do=Ol(!0),Ll=Ol(!1),gr=Qt(null),xr=null,Oo=null,Xa=null;function Ja(){Xa=Oo=xr=null}function Za(e){var t=gr.current;Se(gr),e._currentValue=t}function ei(e,t,o){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===o)break;e=e.return}}function Lo(e,t){xr=e,Xa=Oo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Xa!==e)if(e={context:e,memoizedValue:t,next:null},Oo===null){if(xr===null)throw Error(s(308));Oo=e,xr.dependencies={lanes:0,firstContext:e}}else Oo=Oo.next=e;return t}var fo=null;function ti(e){fo===null?fo=[e]:fo.push(e)}function Il(e,t,o,n){var a=t.interleaved;return a===null?(o.next=o,ti(t)):(o.next=a.next,a.next=o),t.interleaved=o,Tt(e,n)}function Tt(e,t){e.lanes|=t;var o=e.alternate;for(o!==null&&(o.lanes|=t),o=e,e=e.return;e!==null;)e.childLanes|=t,o=e.alternate,o!==null&&(o.childLanes|=t),o=e,e=e.return;return o.tag===3?o.stateNode:null}var Yt=!1;function oi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function qt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kt(e,t,o){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ce&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,Tt(e,o)}return a=n.interleaved,a===null?(t.next=t,ti(n)):(t.next=a.next,a.next=t),n.interleaved=t,Tt(e,o)}function vr(e,t,o){if(t=t.updateQueue,t!==null&&(t=t.shared,(o&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ga(e,o)}}function Hl(e,t){var o=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,o===n)){var a=null,i=null;if(o=o.firstBaseUpdate,o!==null){do{var l={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};i===null?a=i=l:i=i.next=l,o=o.next}while(o!==null);i===null?a=i=t:i=i.next=t}else a=i=t;o={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=o;return}e=o.lastBaseUpdate,e===null?o.firstBaseUpdate=t:e.next=t,o.lastBaseUpdate=t}function yr(e,t,o,n){var a=e.updateQueue;Yt=!1;var i=a.firstBaseUpdate,l=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var m=p,w=m.next;m.next=null,l===null?i=w:l.next=w,l=m;var M=e.alternate;M!==null&&(M=M.updateQueue,p=M.lastBaseUpdate,p!==l&&(p===null?M.firstBaseUpdate=w:p.next=w,M.lastBaseUpdate=m))}if(i!==null){var A=a.baseState;l=0,M=w=m=null,p=i;do{var F=p.lane,O=p.eventTime;if((n&F)===F){M!==null&&(M=M.next={eventTime:O,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var H=e,V=p;switch(F=t,O=o,V.tag){case 1:if(H=V.payload,typeof H=="function"){A=H.call(O,A,F);break e}A=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=V.payload,F=typeof H=="function"?H.call(O,A,F):H,F==null)break e;A=I({},A,F);break e;case 2:Yt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,F=a.effects,F===null?a.effects=[p]:F.push(p))}else O={eventTime:O,lane:F,tag:p.tag,payload:p.payload,callback:p.callback,next:null},M===null?(w=M=O,m=A):M=M.next=O,l|=F;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;F=p,p=F.next,F.next=null,a.lastBaseUpdate=F,a.shared.pending=null}}while(!0);if(M===null&&(m=A),a.baseState=m,a.firstBaseUpdate=w,a.lastBaseUpdate=M,t=a.shared.interleaved,t!==null){a=t;do l|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);ho|=l,e.lanes=l,e.memoizedState=A}}function Vl(e,t,o){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=o,typeof a!="function")throw Error(s(191,a));a.call(n)}}}var wn={},jt=Qt(wn),Sn=Qt(wn),kn=Qt(wn);function po(e){if(e===wn)throw Error(s(174));return e}function ni(e,t){switch(ye(kn,t),ye(Sn,e),ye(jt,wn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ra(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ra(t,e)}Se(jt),ye(jt,t)}function Io(){Se(jt),Se(Sn),Se(kn)}function $l(e){po(kn.current);var t=po(jt.current),o=ra(t,e.type);t!==o&&(ye(Sn,e),ye(jt,o))}function ri(e){Sn.current===e&&(Se(jt),Se(Sn))}var Ce=Qt(0);function br(e){for(var t=e;t!==null;){if(t.tag===13){var o=t.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ai=[];function ii(){for(var e=0;e<ai.length;e++)ai[e]._workInProgressVersionPrimary=null;ai.length=0}var wr=oe.ReactCurrentDispatcher,si=oe.ReactCurrentBatchConfig,mo=0,Ee=null,Te=null,De=null,Sr=!1,jn=!1,Cn=0,sf=0;function Ve(){throw Error(s(321))}function li(e,t){if(t===null)return!1;for(var o=0;o<t.length&&o<e.length;o++)if(!gt(e[o],t[o]))return!1;return!0}function ui(e,t,o,n,a,i){if(mo=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,wr.current=e===null||e.memoizedState===null?df:ff,e=o(n,a),jn){i=0;do{if(jn=!1,Cn=0,25<=i)throw Error(s(301));i+=1,De=Te=null,t.updateQueue=null,wr.current=pf,e=o(n,a)}while(jn)}if(wr.current=Cr,t=Te!==null&&Te.next!==null,mo=0,De=Te=Ee=null,Sr=!1,t)throw Error(s(300));return e}function ci(){var e=Cn!==0;return Cn=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?Ee.memoizedState=De=e:De=De.next=e,De}function dt(){if(Te===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=De===null?Ee.memoizedState:De.next;if(t!==null)De=t,Te=e;else{if(e===null)throw Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},De===null?Ee.memoizedState=De=e:De=De.next=e}return De}function En(e,t){return typeof t=="function"?t(e):t}function di(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=Te,a=n.baseQueue,i=o.pending;if(i!==null){if(a!==null){var l=a.next;a.next=i.next,i.next=l}n.baseQueue=a=i,o.pending=null}if(a!==null){i=a.next,n=n.baseState;var p=l=null,m=null,w=i;do{var M=w.lane;if((mo&M)===M)m!==null&&(m=m.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),n=w.hasEagerState?w.eagerState:e(n,w.action);else{var A={lane:M,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};m===null?(p=m=A,l=n):m=m.next=A,Ee.lanes|=M,ho|=M}w=w.next}while(w!==null&&w!==i);m===null?l=n:m.next=p,gt(n,t.memoizedState)||(Je=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=m,o.lastRenderedState=n}if(e=o.interleaved,e!==null){a=e;do i=a.lane,Ee.lanes|=i,ho|=i,a=a.next;while(a!==e)}else a===null&&(o.lanes=0);return[t.memoizedState,o.dispatch]}function fi(e){var t=dt(),o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var n=o.dispatch,a=o.pending,i=t.memoizedState;if(a!==null){o.pending=null;var l=a=a.next;do i=e(i,l.action),l=l.next;while(l!==a);gt(i,t.memoizedState)||(Je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),o.lastRenderedState=i}return[i,n]}function Ul(){}function Ql(e,t){var o=Ee,n=dt(),a=t(),i=!gt(n.memoizedState,a);if(i&&(n.memoizedState=a,Je=!0),n=n.queue,pi(Yl.bind(null,o,n,e),[e]),n.getSnapshot!==t||i||De!==null&&De.memoizedState.tag&1){if(o.flags|=2048,Nn(9,Gl.bind(null,o,n,a,t),void 0,null),Oe===null)throw Error(s(349));(mo&30)!==0||Wl(o,t,a)}return a}function Wl(e,t,o){e.flags|=16384,e={getSnapshot:t,value:o},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.stores=[e]):(o=t.stores,o===null?t.stores=[e]:o.push(e))}function Gl(e,t,o,n){t.value=o,t.getSnapshot=n,Kl(t)&&Xl(e)}function Yl(e,t,o){return o(function(){Kl(t)&&Xl(e)})}function Kl(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!gt(e,o)}catch{return!0}}function Xl(e){var t=Tt(e,1);t!==null&&wt(t,e,1,-1)}function Jl(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:e},t.queue=e,e=e.dispatch=cf.bind(null,Ee,e),[t.memoizedState,e]}function Nn(e,t,o,n){return e={tag:e,create:t,destroy:o,deps:n,next:null},t=Ee.updateQueue,t===null?(t={lastEffect:null,stores:null},Ee.updateQueue=t,t.lastEffect=e.next=e):(o=t.lastEffect,o===null?t.lastEffect=e.next=e:(n=o.next,o.next=e,e.next=n,t.lastEffect=e)),e}function Zl(){return dt().memoizedState}function kr(e,t,o,n){var a=Ct();Ee.flags|=e,a.memoizedState=Nn(1|t,o,void 0,n===void 0?null:n)}function jr(e,t,o,n){var a=dt();n=n===void 0?null:n;var i=void 0;if(Te!==null){var l=Te.memoizedState;if(i=l.destroy,n!==null&&li(n,l.deps)){a.memoizedState=Nn(t,o,i,n);return}}Ee.flags|=e,a.memoizedState=Nn(1|t,o,i,n)}function eu(e,t){return kr(8390656,8,e,t)}function pi(e,t){return jr(2048,8,e,t)}function tu(e,t){return jr(4,2,e,t)}function ou(e,t){return jr(4,4,e,t)}function nu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ru(e,t,o){return o=o!=null?o.concat([e]):null,jr(4,4,nu.bind(null,t,e),o)}function mi(){}function au(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&li(t,n[1])?n[0]:(o.memoizedState=[e,t],e)}function iu(e,t){var o=dt();t=t===void 0?null:t;var n=o.memoizedState;return n!==null&&t!==null&&li(t,n[1])?n[0]:(e=e(),o.memoizedState=[e,t],e)}function su(e,t,o){return(mo&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=o):(gt(o,t)||(o=Ds(),Ee.lanes|=o,ho|=o,e.baseState=!0),t)}function lf(e,t){var o=ge;ge=o!==0&&4>o?o:4,e(!0);var n=si.transition;si.transition={};try{e(!1),t()}finally{ge=o,si.transition=n}}function lu(){return dt().memoizedState}function uf(e,t,o){var n=eo(e);if(o={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null},uu(e))cu(t,o);else if(o=Il(e,t,o,n),o!==null){var a=Ge();wt(o,e,n,a),du(o,t,n)}}function cf(e,t,o){var n=eo(e),a={lane:n,action:o,hasEagerState:!1,eagerState:null,next:null};if(uu(e))cu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,p=i(l,o);if(a.hasEagerState=!0,a.eagerState=p,gt(p,l)){var m=t.interleaved;m===null?(a.next=a,ti(t)):(a.next=m.next,m.next=a),t.interleaved=a;return}}catch{}finally{}o=Il(e,t,a,n),o!==null&&(a=Ge(),wt(o,e,n,a),du(o,t,n))}}function uu(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function cu(e,t){jn=Sr=!0;var o=e.pending;o===null?t.next=t:(t.next=o.next,o.next=t),e.pending=t}function du(e,t,o){if((o&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,o|=n,t.lanes=o,ga(e,o)}}var Cr={readContext:ct,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},df={readContext:ct,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:eu,useImperativeHandle:function(e,t,o){return o=o!=null?o.concat([e]):null,kr(4194308,4,nu.bind(null,t,e),o)},useLayoutEffect:function(e,t){return kr(4194308,4,e,t)},useInsertionEffect:function(e,t){return kr(4,2,e,t)},useMemo:function(e,t){var o=Ct();return t=t===void 0?null:t,e=e(),o.memoizedState=[e,t],e},useReducer:function(e,t,o){var n=Ct();return t=o!==void 0?o(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=uf.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:Jl,useDebugValue:mi,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=Jl(!1),t=e[0];return e=lf.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,o){var n=Ee,a=Ct();if(je){if(o===void 0)throw Error(s(407));o=o()}else{if(o=t(),Oe===null)throw Error(s(349));(mo&30)!==0||Wl(n,t,o)}a.memoizedState=o;var i={value:o,getSnapshot:t};return a.queue=i,eu(Yl.bind(null,n,i,e),[e]),n.flags|=2048,Nn(9,Gl.bind(null,n,i,o,t),void 0,null),o},useId:function(){var e=Ct(),t=Oe.identifierPrefix;if(je){var o=_t,n=Pt;o=(n&~(1<<32-ht(n)-1)).toString(32)+o,t=":"+t+"R"+o,o=Cn++,0<o&&(t+="H"+o.toString(32)),t+=":"}else o=sf++,t=":"+t+"r"+o.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ff={readContext:ct,useCallback:au,useContext:ct,useEffect:pi,useImperativeHandle:ru,useInsertionEffect:tu,useLayoutEffect:ou,useMemo:iu,useReducer:di,useRef:Zl,useState:function(){return di(En)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return su(t,Te.memoizedState,e)},useTransition:function(){var e=di(En)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Ul,useSyncExternalStore:Ql,useId:lu,unstable_isNewReconciler:!1},pf={readContext:ct,useCallback:au,useContext:ct,useEffect:pi,useImperativeHandle:ru,useInsertionEffect:tu,useLayoutEffect:ou,useMemo:iu,useReducer:fi,useRef:Zl,useState:function(){return fi(En)},useDebugValue:mi,useDeferredValue:function(e){var t=dt();return Te===null?t.memoizedState=e:su(t,Te.memoizedState,e)},useTransition:function(){var e=fi(En)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Ul,useSyncExternalStore:Ql,useId:lu,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=I({},t),e=e.defaultProps;for(var o in e)t[o]===void 0&&(t[o]=e[o]);return t}return t}function hi(e,t,o,n){t=e.memoizedState,o=o(n,t),o=o==null?t:I({},t,o),e.memoizedState=o,e.lanes===0&&(e.updateQueue.baseState=o)}var Er={isMounted:function(e){return(e=e._reactInternals)?io(e)===e:!1},enqueueSetState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=qt(n,a);i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(wt(t,e,a,n),vr(t,e,a))},enqueueReplaceState:function(e,t,o){e=e._reactInternals;var n=Ge(),a=eo(e),i=qt(n,a);i.tag=1,i.payload=t,o!=null&&(i.callback=o),t=Kt(e,i,a),t!==null&&(wt(t,e,a,n),vr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var o=Ge(),n=eo(e),a=qt(o,n);a.tag=2,t!=null&&(a.callback=t),t=Kt(e,a,n),t!==null&&(wt(t,e,n,o),vr(t,e,n))}};function fu(e,t,o,n,a,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,l):t.prototype&&t.prototype.isPureReactComponent?!pn(o,n)||!pn(a,i):!0}function pu(e,t,o){var n=!1,a=Wt,i=t.contextType;return typeof i=="object"&&i!==null?i=ct(i):(a=Xe(t)?lo:He.current,n=t.contextTypes,i=(n=n!=null)?_o(e,a):Wt),t=new t(o,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Er,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function mu(e,t,o,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(o,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(o,n),t.state!==e&&Er.enqueueReplaceState(t,t.state,null)}function gi(e,t,o,n){var a=e.stateNode;a.props=o,a.state=e.memoizedState,a.refs={},oi(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=ct(i):(i=Xe(t)?lo:He.current,a.context=_o(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(hi(e,t,i,o),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Er.enqueueReplaceState(a,a.state,null),yr(e,o,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Bo(e,t){try{var o="",n=t;do o+=de(n),n=n.return;while(n);var a=o}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function xi(e,t,o){return{value:e,source:null,stack:o??null,digest:t??null}}function vi(e,t){try{console.error(t.value)}catch(o){setTimeout(function(){throw o})}}var mf=typeof WeakMap=="function"?WeakMap:Map;function hu(e,t,o){o=qt(-1,o),o.tag=3,o.payload={element:null};var n=t.value;return o.callback=function(){_r||(_r=!0,_i=n),vi(e,t)},o}function gu(e,t,o){o=qt(-1,o),o.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;o.payload=function(){return n(a)},o.callback=function(){vi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(o.callback=function(){vi(e,t),typeof n!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),o}function xu(e,t,o){var n=e.pingCache;if(n===null){n=e.pingCache=new mf;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(o)||(a.add(o),e=Ff.bind(null,e,t,o),t.then(e,e))}function vu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function yu(e,t,o,n,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(t=qt(-1,1),t.tag=2,Kt(o,t,1))),o.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var hf=oe.ReactCurrentOwner,Je=!1;function We(e,t,o,n){t.child=e===null?Ll(t,null,o,n):Do(t,e.child,o,n)}function bu(e,t,o,n,a){o=o.render;var i=t.ref;return Lo(t,a),n=ui(e,t,o,n,i,a),o=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(je&&o&&Qa(t),t.flags|=1,We(e,t,n,a),t.child)}function wu(e,t,o,n,a){if(e===null){var i=o.type;return typeof i=="function"&&!Ii(i)&&i.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(t.tag=15,t.type=i,Su(e,t,i,n,a)):(e=Lr(o.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&a)===0){var l=i.memoizedProps;if(o=o.compare,o=o!==null?o:pn,o(l,n)&&e.ref===t.ref)return Rt(e,t,a)}return t.flags|=1,e=oo(i,n),e.ref=t.ref,e.return=t,t.child=e}function Su(e,t,o,n,a){if(e!==null){var i=e.memoizedProps;if(pn(i,n)&&e.ref===t.ref)if(Je=!1,t.pendingProps=n=i,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Rt(e,t,a)}return yi(e,t,o,n,a)}function ku(e,t,o){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ye(Vo,it),it|=o;else{if((o&1073741824)===0)return e=i!==null?i.baseLanes|o:o,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ye(Vo,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:o,ye(Vo,it),it|=n}else i!==null?(n=i.baseLanes|o,t.memoizedState=null):n=o,ye(Vo,it),it|=n;return We(e,t,a,o),t.child}function ju(e,t){var o=t.ref;(e===null&&o!==null||e!==null&&e.ref!==o)&&(t.flags|=512,t.flags|=2097152)}function yi(e,t,o,n,a){var i=Xe(o)?lo:He.current;return i=_o(t,i),Lo(t,a),o=ui(e,t,o,n,i,a),n=ci(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Rt(e,t,a)):(je&&n&&Qa(t),t.flags|=1,We(e,t,o,a),t.child)}function Cu(e,t,o,n,a){if(Xe(o)){var i=!0;cr(t)}else i=!1;if(Lo(t,a),t.stateNode===null)Fr(e,t),pu(t,o,n),gi(t,o,n,a),n=!0;else if(e===null){var l=t.stateNode,p=t.memoizedProps;l.props=p;var m=l.context,w=o.contextType;typeof w=="object"&&w!==null?w=ct(w):(w=Xe(o)?lo:He.current,w=_o(t,w));var M=o.getDerivedStateFromProps,A=typeof M=="function"||typeof l.getSnapshotBeforeUpdate=="function";A||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==n||m!==w)&&mu(t,l,n,w),Yt=!1;var F=t.memoizedState;l.state=F,yr(t,n,l,a),m=t.memoizedState,p!==n||F!==m||Ke.current||Yt?(typeof M=="function"&&(hi(t,o,M,n),m=t.memoizedState),(p=Yt||fu(t,o,p,n,F,m,w))?(A||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=m),l.props=n,l.state=m,l.context=w,n=p):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Bl(e,t),p=t.memoizedProps,w=t.type===t.elementType?p:vt(t.type,p),l.props=w,A=t.pendingProps,F=l.context,m=o.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Xe(o)?lo:He.current,m=_o(t,m));var O=o.getDerivedStateFromProps;(M=typeof O=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(p!==A||F!==m)&&mu(t,l,n,m),Yt=!1,F=t.memoizedState,l.state=F,yr(t,n,l,a);var H=t.memoizedState;p!==A||F!==H||Ke.current||Yt?(typeof O=="function"&&(hi(t,o,O,n),H=t.memoizedState),(w=Yt||fu(t,o,w,n,F,H,m)||!1)?(M||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,H,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,H,m)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=H),l.props=n,l.state=H,l.context=m,n=w):(typeof l.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),n=!1)}return bi(e,t,o,n,i,a)}function bi(e,t,o,n,a,i){ju(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return a&&Ml(t,o,!1),Rt(e,t,i);n=t.stateNode,hf.current=t;var p=l&&typeof o.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=Do(t,e.child,null,i),t.child=Do(t,null,p,i)):We(e,t,p,i),t.memoizedState=n.state,a&&Ml(t,o,!0),t.child}function Eu(e){var t=e.stateNode;t.pendingContext?Fl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Fl(e,t.context,!1),ni(e,t.containerInfo)}function Nu(e,t,o,n,a){return Ro(),Ka(a),t.flags|=256,We(e,t,o,n),t.child}var wi={dehydrated:null,treeContext:null,retryLane:0};function Si(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fu(e,t,o){var n=t.pendingProps,a=Ce.current,i=!1,l=(t.flags&128)!==0,p;if((p=l)||(p=e!==null&&e.memoizedState===null?!1:(a&2)!==0),p?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),ye(Ce,a&1),e===null)return Ya(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=n.children,e=n.fallback,i?(n=t.mode,i=t.child,l={mode:"hidden",children:l},(n&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Ir(l,n,0,null),e=yo(e,n,o,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Si(o),t.memoizedState=wi,e):ki(t,l));if(a=e.memoizedState,a!==null&&(p=a.dehydrated,p!==null))return gf(e,t,l,n,p,a,o);if(i){i=n.fallback,l=t.mode,a=e.child,p=a.sibling;var m={mode:"hidden",children:n.children};return(l&1)===0&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=m,t.deletions=null):(n=oo(a,m),n.subtreeFlags=a.subtreeFlags&14680064),p!==null?i=oo(p,i):(i=yo(i,l,o,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,l=e.child.memoizedState,l=l===null?Si(o):{baseLanes:l.baseLanes|o,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~o,t.memoizedState=wi,n}return i=e.child,e=i.sibling,n=oo(i,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=o),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n}function ki(e,t){return t=Ir({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Nr(e,t,o,n){return n!==null&&Ka(n),Do(t,e.child,null,o),e=ki(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gf(e,t,o,n,a,i,l){if(o)return t.flags&256?(t.flags&=-257,n=xi(Error(s(422))),Nr(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=Ir({mode:"visible",children:n.children},a,0,null),i=yo(i,a,l,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,(t.mode&1)!==0&&Do(t,e.child,null,l),t.child.memoizedState=Si(l),t.memoizedState=wi,i);if((t.mode&1)===0)return Nr(e,t,l,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var p=n.dgst;return n=p,i=Error(s(419)),n=xi(i,n,void 0),Nr(e,t,l,n)}if(p=(l&e.childLanes)!==0,Je||p){if(n=Oe,n!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(n.suspendedLanes|l))!==0?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Tt(e,a),wt(n,e,a,-1))}return Li(),n=xi(Error(s(421))),Nr(e,t,l,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=zf.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,at=Ut(a.nextSibling),rt=t,je=!0,xt=null,e!==null&&(lt[ut++]=Pt,lt[ut++]=_t,lt[ut++]=uo,Pt=e.id,_t=e.overflow,uo=t),t=ki(t,n.children),t.flags|=4096,t)}function zu(e,t,o){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ei(e.return,t,o)}function ji(e,t,o,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:o,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=o,i.tailMode=a)}function Mu(e,t,o){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(We(e,t,n.children,o),n=Ce.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zu(e,o,t);else if(e.tag===19)zu(e,o,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(ye(Ce,n),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(o=t.child,a=null;o!==null;)e=o.alternate,e!==null&&br(e)===null&&(a=o),o=o.sibling;o=a,o===null?(a=t.child,t.child=null):(a=o.sibling,o.sibling=null),ji(t,!1,a,o,i);break;case"backwards":for(o=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&br(e)===null){t.child=a;break}e=a.sibling,a.sibling=o,o=a,a=e}ji(t,!0,o,null,i);break;case"together":ji(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Fr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,o){if(e!==null&&(t.dependencies=e.dependencies),ho|=t.lanes,(o&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,o=oo(e,e.pendingProps),t.child=o,o.return=t;e.sibling!==null;)e=e.sibling,o=o.sibling=oo(e,e.pendingProps),o.return=t;o.sibling=null}return t.child}function xf(e,t,o){switch(t.tag){case 3:Eu(t),Ro();break;case 5:$l(t);break;case 1:Xe(t.type)&&cr(t);break;case 4:ni(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;ye(gr,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(ye(Ce,Ce.current&1),t.flags|=128,null):(o&t.child.childLanes)!==0?Fu(e,t,o):(ye(Ce,Ce.current&1),e=Rt(e,t,o),e!==null?e.sibling:null);ye(Ce,Ce.current&1);break;case 19:if(n=(o&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Mu(e,t,o);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ye(Ce,Ce.current),n)break;return null;case 22:case 23:return t.lanes=0,ku(e,t,o)}return Rt(e,t,o)}var Au,Ci,Pu,_u;Au=function(e,t){for(var o=t.child;o!==null;){if(o.tag===5||o.tag===6)e.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ci=function(){},Pu=function(e,t,o,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,po(jt.current);var i=null;switch(o){case"input":a=ea(e,a),n=ea(e,n),i=[];break;case"select":a=I({},a,{value:void 0}),n=I({},n,{value:void 0}),i=[];break;case"textarea":a=na(e,a),n=na(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=sr)}aa(o,n);var l;o=null;for(w in a)if(!n.hasOwnProperty(w)&&a.hasOwnProperty(w)&&a[w]!=null)if(w==="style"){var p=a[w];for(l in p)p.hasOwnProperty(l)&&(o||(o={}),o[l]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(d.hasOwnProperty(w)?i||(i=[]):(i=i||[]).push(w,null));for(w in n){var m=n[w];if(p=a!=null?a[w]:void 0,n.hasOwnProperty(w)&&m!==p&&(m!=null||p!=null))if(w==="style")if(p){for(l in p)!p.hasOwnProperty(l)||m&&m.hasOwnProperty(l)||(o||(o={}),o[l]="");for(l in m)m.hasOwnProperty(l)&&p[l]!==m[l]&&(o||(o={}),o[l]=m[l])}else o||(i||(i=[]),i.push(w,o)),o=m;else w==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,p=p?p.__html:void 0,m!=null&&p!==m&&(i=i||[]).push(w,m)):w==="children"?typeof m!="string"&&typeof m!="number"||(i=i||[]).push(w,""+m):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(d.hasOwnProperty(w)?(m!=null&&w==="onScroll"&&we("scroll",e),i||p===m||(i=[])):(i=i||[]).push(w,m))}o&&(i=i||[]).push("style",o);var w=i;(t.updateQueue=w)&&(t.flags|=4)}},_u=function(e,t,o,n){o!==n&&(t.flags|=4)};function Fn(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var o=null;t!==null;)t.alternate!==null&&(o=t),t=t.sibling;o===null?e.tail=null:o.sibling=null;break;case"collapsed":o=e.tail;for(var n=null;o!==null;)o.alternate!==null&&(n=o),o=o.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,o=0,n=0;if(t)for(var a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)o|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=o,t}function vf(e,t,o){var n=t.pendingProps;switch(Wa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return Xe(t.type)&&ur(),$e(t),null;case 3:return n=t.stateNode,Io(),Se(Ke),Se(He),ii(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(mr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(Ri(xt),xt=null))),Ci(e,t),$e(t),null;case 5:ri(t);var a=po(kn.current);if(o=t.type,e!==null&&t.stateNode!=null)Pu(e,t,o,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(s(166));return $e(t),null}if(e=po(jt.current),mr(t)){n=t.stateNode,o=t.type;var i=t.memoizedProps;switch(n[kt]=t,n[vn]=i,e=(t.mode&1)!==0,o){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(a=0;a<hn.length;a++)we(hn[a],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":ps(n,i),we("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},we("invalid",n);break;case"textarea":gs(n,i),we("invalid",n)}aa(o,i),a=null;for(var l in i)if(i.hasOwnProperty(l)){var p=i[l];l==="children"?typeof p=="string"?n.textContent!==p&&(i.suppressHydrationWarning!==!0&&ir(n.textContent,p,e),a=["children",p]):typeof p=="number"&&n.textContent!==""+p&&(i.suppressHydrationWarning!==!0&&ir(n.textContent,p,e),a=["children",""+p]):d.hasOwnProperty(l)&&p!=null&&l==="onScroll"&&we("scroll",n)}switch(o){case"input":Dn(n),hs(n,i,!0);break;case"textarea":Dn(n),vs(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=sr)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ys(o)),e==="http://www.w3.org/1999/xhtml"?o==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(o,{is:n.is}):(e=l.createElement(o),o==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,o),e[kt]=t,e[vn]=n,Au(e,t,!1,!1),t.stateNode=e;e:{switch(l=ia(o,n),o){case"dialog":we("cancel",e),we("close",e),a=n;break;case"iframe":case"object":case"embed":we("load",e),a=n;break;case"video":case"audio":for(a=0;a<hn.length;a++)we(hn[a],e);a=n;break;case"source":we("error",e),a=n;break;case"img":case"image":case"link":we("error",e),we("load",e),a=n;break;case"details":we("toggle",e),a=n;break;case"input":ps(e,n),a=ea(e,n),we("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=I({},n,{value:void 0}),we("invalid",e);break;case"textarea":gs(e,n),a=na(e,n),we("invalid",e);break;default:a=n}aa(o,a),p=a;for(i in p)if(p.hasOwnProperty(i)){var m=p[i];i==="style"?Ss(e,m):i==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&bs(e,m)):i==="children"?typeof m=="string"?(o!=="textarea"||m!=="")&&Yo(e,m):typeof m=="number"&&Yo(e,""+m):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?m!=null&&i==="onScroll"&&we("scroll",e):m!=null&&se(e,i,m,l))}switch(o){case"input":Dn(e),hs(e,n,!1);break;case"textarea":Dn(e),vs(e);break;case"option":n.value!=null&&e.setAttribute("value",""+he(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?wo(e,!!n.multiple,i,!1):n.defaultValue!=null&&wo(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=sr)}switch(o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)_u(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(o=po(kn.current),po(jt.current),mr(t)){if(n=t.stateNode,o=t.memoizedProps,n[kt]=t,(i=n.nodeValue!==o)&&(e=rt,e!==null))switch(e.tag){case 3:ir(n.nodeValue,o,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ir(n.nodeValue,o,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(o.nodeType===9?o:o.ownerDocument).createTextNode(n),n[kt]=t,t.stateNode=n}return $e(t),null;case 13:if(Se(Ce),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(je&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Rl(),Ro(),t.flags|=98560,i=!1;else if(i=mr(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[kt]=t}else Ro(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else xt!==null&&(Ri(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=o,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?qe===0&&(qe=3):Li())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return Io(),Ci(e,t),e===null&&gn(t.stateNode.containerInfo),$e(t),null;case 10:return Za(t.type._context),$e(t),null;case 17:return Xe(t.type)&&ur(),$e(t),null;case 19:if(Se(Ce),i=t.memoizedState,i===null)return $e(t),null;if(n=(t.flags&128)!==0,l=i.rendering,l===null)if(n)Fn(i,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=br(e),l!==null){for(t.flags|=128,Fn(i,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=o,o=t.child;o!==null;)i=o,e=n,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),o=o.sibling;return ye(Ce,Ce.current&1|2),t.child}e=e.sibling}i.tail!==null&&Me()>$o&&(t.flags|=128,n=!0,Fn(i,!1),t.lanes=4194304)}else{if(!n)if(e=br(l),e!==null){if(t.flags|=128,n=!0,o=e.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),Fn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!je)return $e(t),null}else 2*Me()-i.renderingStartTime>$o&&o!==1073741824&&(t.flags|=128,n=!0,Fn(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(o=i.last,o!==null?o.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Me(),t.sibling=null,o=Ce.current,ye(Ce,n?o&1|2:o&1),t):($e(t),null);case 22:case 23:return Oi(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(it&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function yf(e,t){switch(Wa(t),t.tag){case 1:return Xe(t.type)&&ur(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Io(),Se(Ke),Se(He),ii(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ri(t),null;case 13:if(Se(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Ro()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(Ce),null;case 4:return Io(),null;case 10:return Za(t.type._context),null;case 22:case 23:return Oi(),null;case 24:return null;default:return null}}var zr=!1,Ue=!1,bf=typeof WeakSet=="function"?WeakSet:Set,L=null;function Ho(e,t){var o=e.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(n){Fe(e,t,n)}else o.current=null}function Ei(e,t,o){try{o()}catch(n){Fe(e,t,n)}}var Tu=!1;function wf(e,t){if(Oa=Yn,e=fl(),Ma(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var l=0,p=-1,m=-1,w=0,M=0,A=e,F=null;t:for(;;){for(var O;A!==o||a!==0&&A.nodeType!==3||(p=l+a),A!==i||n!==0&&A.nodeType!==3||(m=l+n),A.nodeType===3&&(l+=A.nodeValue.length),(O=A.firstChild)!==null;)F=A,A=O;for(;;){if(A===e)break t;if(F===o&&++w===a&&(p=l),F===i&&++M===n&&(m=l),(O=A.nextSibling)!==null)break;A=F,F=A.parentNode}A=O}o=p===-1||m===-1?null:{start:p,end:m}}else o=null}o=o||{start:0,end:0}}else o=null;for(La={focusedElem:e,selectionRange:o},Yn=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var H=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(H!==null){var V=H.memoizedProps,Ae=H.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?V:vt(t.type,V),Ae);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var b=t.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(_){Fe(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return H=Tu,Tu=!1,H}function zn(e,t,o){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ei(t,o,i)}a=a.next}while(a!==n)}}function Mr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var o=t=t.next;do{if((o.tag&e)===e){var n=o.create;o.destroy=n()}o=o.next}while(o!==t)}}function Ni(e){var t=e.ref;if(t!==null){var o=e.stateNode;switch(e.tag){case 5:e=o;break;default:e=o}typeof t=="function"?t(e):t.current=e}}function qu(e){var t=e.alternate;t!==null&&(e.alternate=null,qu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[vn],delete t[Va],delete t[of],delete t[nf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ru(e){return e.tag===5||e.tag===3||e.tag===4}function Du(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ru(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fi(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.nodeType===8?o.parentNode.insertBefore(e,t):o.insertBefore(e,t):(o.nodeType===8?(t=o.parentNode,t.insertBefore(e,o)):(t=o,t.appendChild(e)),o=o._reactRootContainer,o!=null||t.onclick!==null||(t.onclick=sr));else if(n!==4&&(e=e.child,e!==null))for(Fi(e,t,o),e=e.sibling;e!==null;)Fi(e,t,o),e=e.sibling}function zi(e,t,o){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?o.insertBefore(e,t):o.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(zi(e,t,o),e=e.sibling;e!==null;)zi(e,t,o),e=e.sibling}var Ie=null,yt=!1;function Xt(e,t,o){for(o=o.child;o!==null;)Ou(e,t,o),o=o.sibling}function Ou(e,t,o){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Vn,o)}catch{}switch(o.tag){case 5:Ue||Ho(o,t);case 6:var n=Ie,a=yt;Ie=null,Xt(e,t,o),Ie=n,yt=a,Ie!==null&&(yt?(e=Ie,o=o.stateNode,e.nodeType===8?e.parentNode.removeChild(o):e.removeChild(o)):Ie.removeChild(o.stateNode));break;case 18:Ie!==null&&(yt?(e=Ie,o=o.stateNode,e.nodeType===8?Ha(e.parentNode,o):e.nodeType===1&&Ha(e,o),sn(e)):Ha(Ie,o.stateNode));break;case 4:n=Ie,a=yt,Ie=o.stateNode.containerInfo,yt=!0,Xt(e,t,o),Ie=n,yt=a;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=o.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Ei(o,t,l),a=a.next}while(a!==n)}Xt(e,t,o);break;case 1:if(!Ue&&(Ho(o,t),n=o.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=o.memoizedProps,n.state=o.memoizedState,n.componentWillUnmount()}catch(p){Fe(o,t,p)}Xt(e,t,o);break;case 21:Xt(e,t,o);break;case 22:o.mode&1?(Ue=(n=Ue)||o.memoizedState!==null,Xt(e,t,o),Ue=n):Xt(e,t,o);break;default:Xt(e,t,o)}}function Lu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var o=e.stateNode;o===null&&(o=e.stateNode=new bf),t.forEach(function(n){var a=Mf.bind(null,e,n);o.has(n)||(o.add(n),n.then(a,a))})}}function bt(e,t){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var a=o[n];try{var i=e,l=t,p=l;e:for(;p!==null;){switch(p.tag){case 5:Ie=p.stateNode,yt=!1;break e;case 3:Ie=p.stateNode.containerInfo,yt=!0;break e;case 4:Ie=p.stateNode.containerInfo,yt=!0;break e}p=p.return}if(Ie===null)throw Error(s(160));Ou(i,l,a),Ie=null,yt=!1;var m=a.alternate;m!==null&&(m.return=null),a.return=null}catch(w){Fe(a,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling}function Iu(e,t){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(bt(t,e),Et(e),n&4){try{zn(3,e,e.return),Mr(3,e)}catch(V){Fe(e,e.return,V)}try{zn(5,e,e.return)}catch(V){Fe(e,e.return,V)}}break;case 1:bt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return);break;case 5:if(bt(t,e),Et(e),n&512&&o!==null&&Ho(o,o.return),e.flags&32){var a=e.stateNode;try{Yo(a,"")}catch(V){Fe(e,e.return,V)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,l=o!==null?o.memoizedProps:i,p=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{p==="input"&&i.type==="radio"&&i.name!=null&&ms(a,i),ia(p,l);var w=ia(p,i);for(l=0;l<m.length;l+=2){var M=m[l],A=m[l+1];M==="style"?Ss(a,A):M==="dangerouslySetInnerHTML"?bs(a,A):M==="children"?Yo(a,A):se(a,M,A,w)}switch(p){case"input":ta(a,i);break;case"textarea":xs(a,i);break;case"select":var F=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var O=i.value;O!=null?wo(a,!!i.multiple,O,!1):F!==!!i.multiple&&(i.defaultValue!=null?wo(a,!!i.multiple,i.defaultValue,!0):wo(a,!!i.multiple,i.multiple?[]:"",!1))}a[vn]=i}catch(V){Fe(e,e.return,V)}}break;case 6:if(bt(t,e),Et(e),n&4){if(e.stateNode===null)throw Error(s(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(V){Fe(e,e.return,V)}}break;case 3:if(bt(t,e),Et(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{sn(t.containerInfo)}catch(V){Fe(e,e.return,V)}break;case 4:bt(t,e),Et(e);break;case 13:bt(t,e),Et(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Pi=Me())),n&4&&Lu(e);break;case 22:if(M=o!==null&&o.memoizedState!==null,e.mode&1?(Ue=(w=Ue)||M,bt(t,e),Ue=w):bt(t,e),Et(e),n&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!M&&(e.mode&1)!==0)for(L=e,M=e.child;M!==null;){for(A=L=M;L!==null;){switch(F=L,O=F.child,F.tag){case 0:case 11:case 14:case 15:zn(4,F,F.return);break;case 1:Ho(F,F.return);var H=F.stateNode;if(typeof H.componentWillUnmount=="function"){n=F,o=F.return;try{t=n,H.props=t.memoizedProps,H.state=t.memoizedState,H.componentWillUnmount()}catch(V){Fe(n,o,V)}}break;case 5:Ho(F,F.return);break;case 22:if(F.memoizedState!==null){Vu(A);continue}}O!==null?(O.return=F,L=O):Vu(A)}M=M.sibling}e:for(M=null,A=e;;){if(A.tag===5){if(M===null){M=A;try{a=A.stateNode,w?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(p=A.stateNode,m=A.memoizedProps.style,l=m!=null&&m.hasOwnProperty("display")?m.display:null,p.style.display=ws("display",l))}catch(V){Fe(e,e.return,V)}}}else if(A.tag===6){if(M===null)try{A.stateNode.nodeValue=w?"":A.memoizedProps}catch(V){Fe(e,e.return,V)}}else if((A.tag!==22&&A.tag!==23||A.memoizedState===null||A===e)&&A.child!==null){A.child.return=A,A=A.child;continue}if(A===e)break e;for(;A.sibling===null;){if(A.return===null||A.return===e)break e;M===A&&(M=null),A=A.return}M===A&&(M=null),A.sibling.return=A.return,A=A.sibling}}break;case 19:bt(t,e),Et(e),n&4&&Lu(e);break;case 21:break;default:bt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var o=e.return;o!==null;){if(Ru(o)){var n=o;break e}o=o.return}throw Error(s(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Yo(a,""),n.flags&=-33);var i=Du(e);zi(e,i,a);break;case 3:case 4:var l=n.stateNode.containerInfo,p=Du(e);Fi(e,p,l);break;default:throw Error(s(161))}}catch(m){Fe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sf(e,t,o){L=e,Bu(e)}function Bu(e,t,o){for(var n=(e.mode&1)!==0;L!==null;){var a=L,i=a.child;if(a.tag===22&&n){var l=a.memoizedState!==null||zr;if(!l){var p=a.alternate,m=p!==null&&p.memoizedState!==null||Ue;p=zr;var w=Ue;if(zr=l,(Ue=m)&&!w)for(L=a;L!==null;)l=L,m=l.child,l.tag===22&&l.memoizedState!==null?$u(a):m!==null?(m.return=l,L=m):$u(a);for(;i!==null;)L=i,Bu(i),i=i.sibling;L=a,zr=p,Ue=w}Hu(e)}else(a.subtreeFlags&8772)!==0&&i!==null?(i.return=a,L=i):Hu(e)}}function Hu(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var o=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||Mr(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(o===null)n.componentDidMount();else{var a=t.elementType===t.type?o.memoizedProps:vt(t.type,o.memoizedProps);n.componentDidUpdate(a,o.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Vl(t,i,n);break;case 3:var l=t.updateQueue;if(l!==null){if(o=null,t.child!==null)switch(t.child.tag){case 5:o=t.child.stateNode;break;case 1:o=t.child.stateNode}Vl(t,l,o)}break;case 5:var p=t.stateNode;if(o===null&&t.flags&4){o=p;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&o.focus();break;case"img":m.src&&(o.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var M=w.memoizedState;if(M!==null){var A=M.dehydrated;A!==null&&sn(A)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ue||t.flags&512&&Ni(t)}catch(F){Fe(t,t.return,F)}}if(t===e){L=null;break}if(o=t.sibling,o!==null){o.return=t.return,L=o;break}L=t.return}}function Vu(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var o=t.sibling;if(o!==null){o.return=t.return,L=o;break}L=t.return}}function $u(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var o=t.return;try{Mr(4,t)}catch(m){Fe(t,o,m)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(m){Fe(t,a,m)}}var i=t.return;try{Ni(t)}catch(m){Fe(t,i,m)}break;case 5:var l=t.return;try{Ni(t)}catch(m){Fe(t,l,m)}}}catch(m){Fe(t,t.return,m)}if(t===e){L=null;break}var p=t.sibling;if(p!==null){p.return=t.return,L=p;break}L=t.return}}var kf=Math.ceil,Ar=oe.ReactCurrentDispatcher,Mi=oe.ReactCurrentOwner,ft=oe.ReactCurrentBatchConfig,ce=0,Oe=null,Pe=null,Be=0,it=0,Vo=Qt(0),qe=0,Mn=null,ho=0,Pr=0,Ai=0,An=null,Ze=null,Pi=0,$o=1/0,Dt=null,_r=!1,_i=null,Jt=null,Tr=!1,Zt=null,qr=0,Pn=0,Ti=null,Rr=-1,Dr=0;function Ge(){return(ce&6)!==0?Me():Rr!==-1?Rr:Rr=Me()}function eo(e){return(e.mode&1)===0?1:(ce&2)!==0&&Be!==0?Be&-Be:af.transition!==null?(Dr===0&&(Dr=Ds()),Dr):(e=ge,e!==0||(e=window.event,e=e===void 0?16:Qs(e.type)),e)}function wt(e,t,o,n){if(50<Pn)throw Pn=0,Ti=null,Error(s(185));tn(e,o,n),((ce&2)===0||e!==Oe)&&(e===Oe&&((ce&2)===0&&(Pr|=o),qe===4&&to(e,Be)),et(e,n),o===1&&ce===0&&(t.mode&1)===0&&($o=Me()+500,dr&&Gt()))}function et(e,t){var o=e.callbackNode;ad(e,t);var n=Qn(e,e===Oe?Be:0);if(n===0)o!==null&&Ts(o),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(o!=null&&Ts(o),t===1)e.tag===0?rf(Qu.bind(null,e)):Al(Qu.bind(null,e)),ef(function(){(ce&6)===0&&Gt()}),o=null;else{switch(Os(n)){case 1:o=pa;break;case 4:o=qs;break;case 16:o=Hn;break;case 536870912:o=Rs;break;default:o=Hn}o=ec(o,Uu.bind(null,e))}e.callbackPriority=t,e.callbackNode=o}}function Uu(e,t){if(Rr=-1,Dr=0,(ce&6)!==0)throw Error(s(327));var o=e.callbackNode;if(Uo()&&e.callbackNode!==o)return null;var n=Qn(e,e===Oe?Be:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Or(e,n);else{t=n;var a=ce;ce|=2;var i=Gu();(Oe!==e||Be!==t)&&(Dt=null,$o=Me()+500,xo(e,t));do try{Ef();break}catch(p){Wu(e,p)}while(!0);Ja(),Ar.current=i,ce=a,Pe!==null?t=0:(Oe=null,Be=0,t=qe)}if(t!==0){if(t===2&&(a=ma(e),a!==0&&(n=a,t=qi(e,a))),t===1)throw o=Mn,xo(e,0),to(e,n),et(e,Me()),o;if(t===6)to(e,n);else{if(a=e.current.alternate,(n&30)===0&&!jf(a)&&(t=Or(e,n),t===2&&(i=ma(e),i!==0&&(n=i,t=qi(e,i))),t===1))throw o=Mn,xo(e,0),to(e,n),et(e,Me()),o;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(s(345));case 2:vo(e,Ze,Dt);break;case 3:if(to(e,n),(n&130023424)===n&&(t=Pi+500-Me(),10<t)){if(Qn(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ba(vo.bind(null,e,Ze,Dt),t);break}vo(e,Ze,Dt);break;case 4:if(to(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var l=31-ht(n);i=1<<l,l=t[l],l>a&&(a=l),n&=~i}if(n=a,n=Me()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*kf(n/1960))-n,10<n){e.timeoutHandle=Ba(vo.bind(null,e,Ze,Dt),n);break}vo(e,Ze,Dt);break;case 5:vo(e,Ze,Dt);break;default:throw Error(s(329))}}}return et(e,Me()),e.callbackNode===o?Uu.bind(null,e):null}function qi(e,t){var o=An;return e.current.memoizedState.isDehydrated&&(xo(e,t).flags|=256),e=Or(e,t),e!==2&&(t=Ze,Ze=o,t!==null&&Ri(t)),e}function Ri(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function jf(e){for(var t=e;;){if(t.flags&16384){var o=t.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var n=0;n<o.length;n++){var a=o[n],i=a.getSnapshot;a=a.value;try{if(!gt(i(),a))return!1}catch{return!1}}}if(o=t.child,t.subtreeFlags&16384&&o!==null)o.return=t,t=o;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function to(e,t){for(t&=~Ai,t&=~Pr,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var o=31-ht(t),n=1<<o;e[o]=-1,t&=~n}}function Qu(e){if((ce&6)!==0)throw Error(s(327));Uo();var t=Qn(e,0);if((t&1)===0)return et(e,Me()),null;var o=Or(e,t);if(e.tag!==0&&o===2){var n=ma(e);n!==0&&(t=n,o=qi(e,n))}if(o===1)throw o=Mn,xo(e,0),to(e,t),et(e,Me()),o;if(o===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,vo(e,Ze,Dt),et(e,Me()),null}function Di(e,t){var o=ce;ce|=1;try{return e(t)}finally{ce=o,ce===0&&($o=Me()+500,dr&&Gt())}}function go(e){Zt!==null&&Zt.tag===0&&(ce&6)===0&&Uo();var t=ce;ce|=1;var o=ft.transition,n=ge;try{if(ft.transition=null,ge=1,e)return e()}finally{ge=n,ft.transition=o,ce=t,(ce&6)===0&&Gt()}}function Oi(){it=Vo.current,Se(Vo)}function xo(e,t){e.finishedWork=null,e.finishedLanes=0;var o=e.timeoutHandle;if(o!==-1&&(e.timeoutHandle=-1,Zd(o)),Pe!==null)for(o=Pe.return;o!==null;){var n=o;switch(Wa(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&ur();break;case 3:Io(),Se(Ke),Se(He),ii();break;case 5:ri(n);break;case 4:Io();break;case 13:Se(Ce);break;case 19:Se(Ce);break;case 10:Za(n.type._context);break;case 22:case 23:Oi()}o=o.return}if(Oe=e,Pe=e=oo(e.current,null),Be=it=t,qe=0,Mn=null,Ai=Pr=ho=0,Ze=An=null,fo!==null){for(t=0;t<fo.length;t++)if(o=fo[t],n=o.interleaved,n!==null){o.interleaved=null;var a=n.next,i=o.pending;if(i!==null){var l=i.next;i.next=a,n.next=l}o.pending=n}fo=null}return e}function Wu(e,t){do{var o=Pe;try{if(Ja(),wr.current=Cr,Sr){for(var n=Ee.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}Sr=!1}if(mo=0,De=Te=Ee=null,jn=!1,Cn=0,Mi.current=null,o===null||o.return===null){qe=1,Mn=t,Pe=null;break}e:{var i=e,l=o.return,p=o,m=t;if(t=Be,p.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=m,M=p,A=M.tag;if((M.mode&1)===0&&(A===0||A===11||A===15)){var F=M.alternate;F?(M.updateQueue=F.updateQueue,M.memoizedState=F.memoizedState,M.lanes=F.lanes):(M.updateQueue=null,M.memoizedState=null)}var O=vu(l);if(O!==null){O.flags&=-257,yu(O,l,p,i,t),O.mode&1&&xu(i,w,t),t=O,m=w;var H=t.updateQueue;if(H===null){var V=new Set;V.add(m),t.updateQueue=V}else H.add(m);break e}else{if((t&1)===0){xu(i,w,t),Li();break e}m=Error(s(426))}}else if(je&&p.mode&1){var Ae=vu(l);if(Ae!==null){(Ae.flags&65536)===0&&(Ae.flags|=256),yu(Ae,l,p,i,t),Ka(Bo(m,p));break e}}i=m=Bo(m,p),qe!==4&&(qe=2),An===null?An=[i]:An.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=hu(i,m,t);Hl(i,y);break e;case 1:p=m;var h=i.type,b=i.stateNode;if((i.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Jt===null||!Jt.has(b)))){i.flags|=65536,t&=-t,i.lanes|=t;var _=gu(i,p,t);Hl(i,_);break e}}i=i.return}while(i!==null)}Ku(o)}catch($){t=$,Pe===o&&o!==null&&(Pe=o=o.return);continue}break}while(!0)}function Gu(){var e=Ar.current;return Ar.current=Cr,e===null?Cr:e}function Li(){(qe===0||qe===3||qe===2)&&(qe=4),Oe===null||(ho&268435455)===0&&(Pr&268435455)===0||to(Oe,Be)}function Or(e,t){var o=ce;ce|=2;var n=Gu();(Oe!==e||Be!==t)&&(Dt=null,xo(e,t));do try{Cf();break}catch(a){Wu(e,a)}while(!0);if(Ja(),ce=o,Ar.current=n,Pe!==null)throw Error(s(261));return Oe=null,Be=0,qe}function Cf(){for(;Pe!==null;)Yu(Pe)}function Ef(){for(;Pe!==null&&!Kc();)Yu(Pe)}function Yu(e){var t=Zu(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Ku(e):Pe=t,Mi.current=null}function Ku(e){var t=e;do{var o=t.alternate;if(e=t.return,(t.flags&32768)===0){if(o=vf(o,t,it),o!==null){Pe=o;return}}else{if(o=yf(o,t),o!==null){o.flags&=32767,Pe=o;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{qe=6,Pe=null;return}}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);qe===0&&(qe=5)}function vo(e,t,o){var n=ge,a=ft.transition;try{ft.transition=null,ge=1,Nf(e,t,o,n)}finally{ft.transition=a,ge=n}return null}function Nf(e,t,o,n){do Uo();while(Zt!==null);if((ce&6)!==0)throw Error(s(327));o=e.finishedWork;var a=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=o.lanes|o.childLanes;if(id(e,i),e===Oe&&(Pe=Oe=null,Be=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Tr||(Tr=!0,ec(Hn,function(){return Uo(),null})),i=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||i){i=ft.transition,ft.transition=null;var l=ge;ge=1;var p=ce;ce|=4,Mi.current=null,wf(e,o),Iu(o,e),Qd(La),Yn=!!Oa,La=Oa=null,e.current=o,Sf(o),Xc(),ce=p,ge=l,ft.transition=i}else e.current=o;if(Tr&&(Tr=!1,Zt=e,qr=a),i=e.pendingLanes,i===0&&(Jt=null),ed(o.stateNode),et(e,Me()),t!==null)for(n=e.onRecoverableError,o=0;o<t.length;o++)a=t[o],n(a.value,{componentStack:a.stack,digest:a.digest});if(_r)throw _r=!1,e=_i,_i=null,e;return(qr&1)!==0&&e.tag!==0&&Uo(),i=e.pendingLanes,(i&1)!==0?e===Ti?Pn++:(Pn=0,Ti=e):Pn=0,Gt(),null}function Uo(){if(Zt!==null){var e=Os(qr),t=ft.transition,o=ge;try{if(ft.transition=null,ge=16>e?16:e,Zt===null)var n=!1;else{if(e=Zt,Zt=null,qr=0,(ce&6)!==0)throw Error(s(331));var a=ce;for(ce|=4,L=e.current;L!==null;){var i=L,l=i.child;if((L.flags&16)!==0){var p=i.deletions;if(p!==null){for(var m=0;m<p.length;m++){var w=p[m];for(L=w;L!==null;){var M=L;switch(M.tag){case 0:case 11:case 15:zn(8,M,i)}var A=M.child;if(A!==null)A.return=M,L=A;else for(;L!==null;){M=L;var F=M.sibling,O=M.return;if(qu(M),M===w){L=null;break}if(F!==null){F.return=O,L=F;break}L=O}}}var H=i.alternate;if(H!==null){var V=H.child;if(V!==null){H.child=null;do{var Ae=V.sibling;V.sibling=null,V=Ae}while(V!==null)}}L=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,L=l;else e:for(;L!==null;){if(i=L,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:zn(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,L=y;break e}L=i.return}}var h=e.current;for(L=h;L!==null;){l=L;var b=l.child;if((l.subtreeFlags&2064)!==0&&b!==null)b.return=l,L=b;else e:for(l=h;L!==null;){if(p=L,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Mr(9,p)}}catch($){Fe(p,p.return,$)}if(p===l){L=null;break e}var _=p.sibling;if(_!==null){_.return=p.return,L=_;break e}L=p.return}}if(ce=a,Gt(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Vn,e)}catch{}n=!0}return n}finally{ge=o,ft.transition=t}}return!1}function Xu(e,t,o){t=Bo(o,t),t=hu(e,t,1),e=Kt(e,t,1),t=Ge(),e!==null&&(tn(e,1,t),et(e,t))}function Fe(e,t,o){if(e.tag===3)Xu(e,e,o);else for(;t!==null;){if(t.tag===3){Xu(t,e,o);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Jt===null||!Jt.has(n))){e=Bo(o,e),e=gu(t,e,1),t=Kt(t,e,1),e=Ge(),t!==null&&(tn(t,1,e),et(t,e));break}}t=t.return}}function Ff(e,t,o){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&o,Oe===e&&(Be&o)===o&&(qe===4||qe===3&&(Be&130023424)===Be&&500>Me()-Pi?xo(e,0):Ai|=o),et(e,t)}function Ju(e,t){t===0&&((e.mode&1)===0?t=1:(t=Un,Un<<=1,(Un&130023424)===0&&(Un=4194304)));var o=Ge();e=Tt(e,t),e!==null&&(tn(e,t,o),et(e,o))}function zf(e){var t=e.memoizedState,o=0;t!==null&&(o=t.retryLane),Ju(e,o)}function Mf(e,t){var o=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(o=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(s(314))}n!==null&&n.delete(t),Ju(e,o)}var Zu;Zu=function(e,t,o){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)Je=!0;else{if((e.lanes&o)===0&&(t.flags&128)===0)return Je=!1,xf(e,t,o);Je=(e.flags&131072)!==0}else Je=!1,je&&(t.flags&1048576)!==0&&Pl(t,pr,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Fr(e,t),e=t.pendingProps;var a=_o(t,He.current);Lo(t,o),a=ui(null,t,n,e,a,o);var i=ci();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(i=!0,cr(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,oi(t),a.updater=Er,t.stateNode=a,a._reactInternals=t,gi(t,n,e,o),t=bi(null,t,n,!0,i,o)):(t.tag=0,je&&i&&Qa(t),We(null,t,a,o),t=t.child),t;case 16:n=t.elementType;e:{switch(Fr(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=Pf(n),e=vt(n,e),a){case 0:t=yi(null,t,n,e,o);break e;case 1:t=Cu(null,t,n,e,o);break e;case 11:t=bu(null,t,n,e,o);break e;case 14:t=wu(null,t,n,vt(n.type,e),o);break e}throw Error(s(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),yi(e,t,n,a,o);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Cu(e,t,n,a,o);case 3:e:{if(Eu(t),e===null)throw Error(s(387));n=t.pendingProps,i=t.memoizedState,a=i.element,Bl(e,t),yr(t,n,null,o);var l=t.memoizedState;if(n=l.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=Bo(Error(s(423)),t),t=Nu(e,t,n,o,a);break e}else if(n!==a){a=Bo(Error(s(424)),t),t=Nu(e,t,n,o,a);break e}else for(at=Ut(t.stateNode.containerInfo.firstChild),rt=t,je=!0,xt=null,o=Ll(t,null,n,o),t.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ro(),n===a){t=Rt(e,t,o);break e}We(e,t,n,o)}t=t.child}return t;case 5:return $l(t),e===null&&Ya(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,l=a.children,Ia(n,a)?l=null:i!==null&&Ia(n,i)&&(t.flags|=32),ju(e,t),We(e,t,l,o),t.child;case 6:return e===null&&Ya(t),null;case 13:return Fu(e,t,o);case 4:return ni(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Do(t,null,n,o):We(e,t,n,o),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),bu(e,t,n,a,o);case 7:return We(e,t,t.pendingProps,o),t.child;case 8:return We(e,t,t.pendingProps.children,o),t.child;case 12:return We(e,t,t.pendingProps.children,o),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,l=a.value,ye(gr,n._currentValue),n._currentValue=l,i!==null)if(gt(i.value,l)){if(i.children===a.children&&!Ke.current){t=Rt(e,t,o);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var p=i.dependencies;if(p!==null){l=i.child;for(var m=p.firstContext;m!==null;){if(m.context===n){if(i.tag===1){m=qt(-1,o&-o),m.tag=2;var w=i.updateQueue;if(w!==null){w=w.shared;var M=w.pending;M===null?m.next=m:(m.next=M.next,M.next=m),w.pending=m}}i.lanes|=o,m=i.alternate,m!==null&&(m.lanes|=o),ei(i.return,o,t),p.lanes|=o;break}m=m.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(s(341));l.lanes|=o,p=l.alternate,p!==null&&(p.lanes|=o),ei(l,o,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}We(e,t,a.children,o),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,Lo(t,o),a=ct(a),n=n(a),t.flags|=1,We(e,t,n,o),t.child;case 14:return n=t.type,a=vt(n,t.pendingProps),a=vt(n.type,a),wu(e,t,n,a,o);case 15:return Su(e,t,t.type,t.pendingProps,o);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:vt(n,a),Fr(e,t),t.tag=1,Xe(n)?(e=!0,cr(t)):e=!1,Lo(t,o),pu(t,n,a),gi(t,n,a,o),bi(null,t,n,!0,e,o);case 19:return Mu(e,t,o);case 22:return ku(e,t,o)}throw Error(s(156,t.tag))};function ec(e,t){return _s(e,t)}function Af(e,t,o,n){this.tag=e,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,o,n){return new Af(e,t,o,n)}function Ii(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pf(e){if(typeof e=="function")return Ii(e)?1:0;if(e!=null){if(e=e.$$typeof,e===st)return 11;if(e===xe)return 14}return 2}function oo(e,t){var o=e.alternate;return o===null?(o=pt(e.tag,t,e.key,e.mode),o.elementType=e.elementType,o.type=e.type,o.stateNode=e.stateNode,o.alternate=e,e.alternate=o):(o.pendingProps=t,o.type=e.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=e.flags&14680064,o.childLanes=e.childLanes,o.lanes=e.lanes,o.child=e.child,o.memoizedProps=e.memoizedProps,o.memoizedState=e.memoizedState,o.updateQueue=e.updateQueue,t=e.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},o.sibling=e.sibling,o.index=e.index,o.ref=e.ref,o}function Lr(e,t,o,n,a,i){var l=2;if(n=e,typeof e=="function")Ii(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case me:return yo(o.children,a,i,t);case ne:l=8,a|=8;break;case re:return e=pt(12,o,t,a|2),e.elementType=re,e.lanes=i,e;case Qe:return e=pt(13,o,t,a),e.elementType=Qe,e.lanes=i,e;case ee:return e=pt(19,o,t,a),e.elementType=ee,e.lanes=i,e;case Ne:return Ir(o,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case be:l=10;break e;case ue:l=9;break e;case st:l=11;break e;case xe:l=14;break e;case Ye:l=16,n=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=pt(l,o,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function yo(e,t,o,n){return e=pt(7,e,n,t),e.lanes=o,e}function Ir(e,t,o,n){return e=pt(22,e,n,t),e.elementType=Ne,e.lanes=o,e.stateNode={isHidden:!1},e}function Bi(e,t,o){return e=pt(6,e,null,t),e.lanes=o,e}function Hi(e,t,o){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=o,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function _f(e,t,o,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ha(0),this.expirationTimes=ha(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ha(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Vi(e,t,o,n,a,i,l,p,m){return e=new _f(e,t,o,p,m),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},oi(i),e}function Tf(e,t,o){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:J,key:n==null?null:""+n,children:e,containerInfo:t,implementation:o}}function tc(e){if(!e)return Wt;e=e._reactInternals;e:{if(io(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var o=e.type;if(Xe(o))return zl(e,o,t)}return t}function oc(e,t,o,n,a,i,l,p,m){return e=Vi(o,n,!0,e,a,i,l,p,m),e.context=tc(null),o=e.current,n=Ge(),a=eo(o),i=qt(n,a),i.callback=t??null,Kt(o,i,a),e.current.lanes=a,tn(e,a,n),et(e,n),e}function Br(e,t,o,n){var a=t.current,i=Ge(),l=eo(a);return o=tc(o),t.context===null?t.context=o:t.pendingContext=o,t=qt(i,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Kt(a,t,l),e!==null&&(wt(e,a,l,i),vr(e,a,l)),l}function Hr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function nc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var o=e.retryLane;e.retryLane=o!==0&&o<t?o:t}}function $i(e,t){nc(e,t),(e=e.alternate)&&nc(e,t)}function qf(){return null}var rc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ui(e){this._internalRoot=e}Vr.prototype.render=Ui.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Br(e,t,null,null)},Vr.prototype.unmount=Ui.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;go(function(){Br(null,e,null,null)}),t[Mt]=null}};function Vr(e){this._internalRoot=e}Vr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Bs();e={blockedOn:null,target:e,priority:t};for(var o=0;o<Ht.length&&t!==0&&t<Ht[o].priority;o++);Ht.splice(o,0,e),o===0&&$s(e)}};function Qi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $r(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ac(){}function Rf(e,t,o,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var w=Hr(l);i.call(w)}}var l=oc(t,n,e,0,null,!1,!1,"",ac);return e._reactRootContainer=l,e[Mt]=l.current,gn(e.nodeType===8?e.parentNode:e),go(),l}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var p=n;n=function(){var w=Hr(m);p.call(w)}}var m=Vi(e,0,!1,null,null,!1,!1,"",ac);return e._reactRootContainer=m,e[Mt]=m.current,gn(e.nodeType===8?e.parentNode:e),go(function(){Br(t,m,o,n)}),m}function Ur(e,t,o,n,a){var i=o._reactRootContainer;if(i){var l=i;if(typeof a=="function"){var p=a;a=function(){var m=Hr(l);p.call(m)}}Br(t,l,e,a)}else l=Rf(o,t,e,a,n);return Hr(l)}Ls=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var o=en(t.pendingLanes);o!==0&&(ga(t,o|1),et(t,Me()),(ce&6)===0&&($o=Me()+500,Gt()))}break;case 13:go(function(){var n=Tt(e,1);if(n!==null){var a=Ge();wt(n,e,1,a)}}),$i(e,1)}},xa=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var o=Ge();wt(t,e,134217728,o)}$i(e,134217728)}},Is=function(e){if(e.tag===13){var t=eo(e),o=Tt(e,t);if(o!==null){var n=Ge();wt(o,e,t,n)}$i(e,t)}},Bs=function(){return ge},Hs=function(e,t){var o=ge;try{return ge=e,t()}finally{ge=o}},ua=function(e,t,o){switch(t){case"input":if(ta(e,o),t=o.name,o.type==="radio"&&t!=null){for(o=e;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<o.length;t++){var n=o[t];if(n!==e&&n.form===e.form){var a=lr(n);if(!a)throw Error(s(90));fs(n),ta(n,a)}}}break;case"textarea":xs(e,o);break;case"select":t=o.value,t!=null&&wo(e,!!o.multiple,t,!1)}},Es=Di,Ns=go;var Df={usingClientEntryPoint:!1,Events:[yn,Ao,lr,js,Cs,Di]},_n={findFiberByHostInstance:so,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Of={bundleType:_n.bundleType,version:_n.version,rendererPackageName:_n.rendererPackageName,rendererConfig:_n.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=As(e),e===null?null:e.stateNode},findFiberByHostInstance:_n.findFiberByHostInstance||qf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qr.isDisabled&&Qr.supportsFiber)try{Vn=Qr.inject(Of),St=Qr}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Df,tt.createPortal=function(e,t){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qi(t))throw Error(s(200));return Tf(e,t,null,o)},tt.createRoot=function(e,t){if(!Qi(e))throw Error(s(299));var o=!1,n="",a=rc;return t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Vi(e,1,!1,null,null,o,!1,n,a),e[Mt]=t.current,gn(e.nodeType===8?e.parentNode:e),new Ui(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=As(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return go(e)},tt.hydrate=function(e,t,o){if(!$r(t))throw Error(s(200));return Ur(null,e,t,!0,o)},tt.hydrateRoot=function(e,t,o){if(!Qi(e))throw Error(s(405));var n=o!=null&&o.hydratedSources||null,a=!1,i="",l=rc;if(o!=null&&(o.unstable_strictMode===!0&&(a=!0),o.identifierPrefix!==void 0&&(i=o.identifierPrefix),o.onRecoverableError!==void 0&&(l=o.onRecoverableError)),t=oc(t,null,e,1,o??null,a,!1,i,l),e[Mt]=t.current,gn(e),n)for(e=0;e<n.length;e++)o=n[e],a=o._getVersion,a=a(o._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[o,a]:t.mutableSourceEagerHydrationData.push(o,a);return new Vr(t)},tt.render=function(e,t,o){if(!$r(t))throw Error(s(200));return Ur(null,e,t,!1,o)},tt.unmountComponentAtNode=function(e){if(!$r(e))throw Error(s(40));return e._reactRootContainer?(go(function(){Ur(null,null,e,!1,function(){e._reactRootContainer=null,e[Mt]=null})}),!0):!1},tt.unstable_batchedUpdates=Di,tt.unstable_renderSubtreeIntoContainer=function(e,t,o,n){if(!$r(o))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Ur(e,t,o,!1,n)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var pc;function Wf(){if(pc)return Yi.exports;pc=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Yi.exports=Qf(),Yi.exports}var mc;function Gf(){if(mc)return Wr;mc=1;var r=Wf();return Wr.createRoot=r.createRoot,Wr.hydrateRoot=r.hydrateRoot,Wr}var Yf=Gf();const Kf=Cc(Yf),Xf=["aviso","atualizar","historico","bloco-notas"];function ze({nome:r,tamanho:u=16,className:s,style:f}){return c.jsx("img",{src:`./icones/${r}.png`,alt:"","aria-hidden":"true",width:u,height:u,className:s,style:{imageRendering:u>=32||Xf.includes(r)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...f}})}function Jf(){const[r,u]=G.useState(0),[s,f]=G.useState(0),[d,g]=G.useState(!0),[S,j]=G.useState(!0),[v,k]=G.useState("pt"),N=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return G.useEffect(()=>{const T=setInterval(()=>{u(R=>R>=100?(clearInterval(T),100):R+1)},100),E=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],P=setInterval(()=>{u(R=>{const te=E.find(Z=>R>=Z.progress&&s<Z.index);return te&&f(te.index),R})},100),q=setInterval(()=>{g(R=>!R)},300),B=setInterval(()=>{j(R=>!R)},500);return()=>{clearInterval(T),clearInterval(P),clearInterval(q),clearInterval(B)}},[s]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>k("pt"),className:`lang-button ${v==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>k("en"),className:`lang-button ${v==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:N[s]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${r}%`}})}),c.jsxs("div",{className:`progress-percentage ${S?"visible":"invisible"}`,children:[r,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(ze,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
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
 */const Zf=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ep=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,s,f)=>f?f.toUpperCase():s.toLowerCase()),hc=r=>{const u=ep(r);return u.charAt(0).toUpperCase()+u.slice(1)},Ec=(...r)=>r.filter((u,s,f)=>!!u&&u.trim()!==""&&f.indexOf(u)===s).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=G.forwardRef(({color:r="currentColor",size:u=24,strokeWidth:s=2,absoluteStrokeWidth:f,className:d="",children:g,iconNode:S,...j},v)=>G.createElement("svg",{ref:v,...tp,width:u,height:u,stroke:r,strokeWidth:f?Number(s)*24/Number(u):s,className:Ec("lucide",d),...j},[...S.map(([k,N])=>G.createElement(k,N)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=(r,u)=>{const s=G.forwardRef(({className:f,...d},g)=>G.createElement(op,{ref:g,iconNode:u,className:Ec(`lucide-${Zf(hc(r))}`,`lucide-${r}`,f),...d}));return s.displayName=hc(r),s};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Nc=Re("arrow-left",np);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],ap=Re("battery",rp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],as=Re("check",ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],lp=Re("coffee",sp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],cp=Re("copy",up);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],fp=Re("handshake",dp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],mp=Re("history",pp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],gp=Re("image",hp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],is=Re("loader-circle",xp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],yp=Re("pen-tool",vp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],wp=Re("refresh-cw",bp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],kp=Re("shuffle",Sp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ao=Re("sparkles",jp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Ep=Re("triangle-alert",Cp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],gc=Re("volume-2",Np);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],zp=Re("volume-x",Fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],Ap=Re("wand-sparkles",Mp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Fc=Re("x",Pp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Tp=Re("zap",_p);function qp(r,u,s){if(!r||!(Math.random()>.4))return null;if(r==="tech")if(u>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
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
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const zc={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:r=>`★ PARABÉNS, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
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
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(r,u)=>qp(r,u==="a"?80:u==="m"?50:20)},Rp={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},Dp={id:"natal",nome:"Natal",emoji:"🎄",titulo:r=>`★ FELIZ NATAL, ${r.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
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
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(r,u)=>{const s=Rp[r];return s?s[Math.floor(Math.random()*s.length)]:null}},Op=["seg"],Lp=["ter","qua","qui"],Ip=["sex"],Bp=["sab","dom"],Nt=r=>({t:r,d:Op}),ro=r=>({t:r,d:Lp}),Ft=r=>({t:r,d:Ip}),zt=r=>({t:r,d:Bp}),Hp={seg:"BOA SEGUNDA",ter:"BOA TERÇA",qua:"BOA QUARTA",qui:"BOA QUINTA",sex:"BOA SEXTA",sab:"BOM SÁBADO",dom:"BOM DOMINGO"},Vp={id:"bomdia",nome:"Bom dia",emoji:"☕",semNome:!0,titulo:(r,u)=>u!=null&&u.dia&&(u.sorte??Math.random())<.5?`★ ${Hp[u.dia]}! ★`:"★ BOM DIA, TIME! ★",vibes:{"gratidao-maxima":{cumprimento:["Bom dia, time!","Bom dia, pessoal!",Nt("Boa segunda, time!"),Ft("Boa sexta, pessoal!"),zt("Bom fim de semana, time!")],abertura:[Nt("A segunda chegou sem pedir licença, mas a gente chegou junto."),Nt("Começando a semana com a energia de quem já tomou dois cafés."),ro("Mais um dia de semana pra gente fazer caber no calendário."),ro("Meio de semana é o topo do morro, daqui pra frente é descida."),Ft("Sexta, aquele dia em que todo mundo fica um pouquinho mais gentil no chat."),Ft("Chegamos na sexta, e chegamos inteiros (quase)."),"Passando pra desejar um dia leve antes da primeira call.",zt("Passando só pra desejar um fim de semana longe do notebook."),zt("Sim, é fim de semana. Não, ninguém precisa responder.")],reconhecimento:["Valeu por fazer as manhãs daqui serem menos cinzas que a previsão do tempo.",'Que bom dividir a rotina com gente que responde "bom dia" de volta.',"Trabalhar com vocês é a parte boa do expediente (e do café da copa)."],comentario:[],fecho:["Que o dia seja leve e as reuniões, curtas.","Bora com tudo, mas com calma.","Bom trabalho pra todos nós."],piada:["E que hoje ninguém precise lembrar de {p}.","Um abraço especial pra quem ainda fala de {p}."]},"humor-acido":{cumprimento:["Bom dia.","Bom dia (ou quase).","Bom dia (dentro do possível)."],abertura:[Nt("Segunda-feira, essa reunião recorrente que ninguém consegue recusar."),Nt("Voltamos. Não por escolha, mas voltamos."),ro("Já estamos no meio da semana, e a pauta de segunda segue em aberto."),ro("Hoje é aquele dia da semana que ninguém lembra o nome."),Ft('Hoje é sexta, então qualquer "rapidinho" depois das 16h será tratado como ameaça.'),Ft('Sexta-feira: o dia em que o status muda pra "ausente" mais cedo.'),"Pra quem já abriu o e-mail e se arrependeu: força.",zt("Se você está lendo isso no fim de semana, a gente precisa conversar."),zt("Sim, é fim de semana. Não, isso não é uma demanda.")],reconhecimento:["Câmera opcional, café obrigatório.",'Lembrando que "alinhamento rápido" segue sem data pra acabar.',"Que bom que somos resilientes. Pelo menos é o que diz a avaliação de desempenho.","O Teams já está piscando. A gente finge que não viu por mais cinco minutos."],comentario:[],fecho:["Sobrevivam.","Nos vemos na próxima reunião que podia ser um e-mail.","Seguimos."],piada:["Ninguém aguenta mais falar de {p}, mas cá estamos.","Pauta do dia: {p}. De novo."]},"powerpoint-autoajuda":{cumprimento:["Bom dia, guerreiros!","Bom dia, time campeão!","Bom dia, vencedores!","Bom dia, legendários!",zt("Bom fim de semana, campeões!")],abertura:[Nt("Toda segunda é uma página em branco."),Nt("Nova semana, novas oportunidades de abrir chamado."),ro("O meio da semana é onde os fortes se revelam."),ro("Hoje não é segunda nem sexta, e isso também é uma conquista."),Ft("A sexta é o prêmio de quem não desistiu na terça."),Ft("Sexta-feira: a prova de que todo esforço tem recompensa (às 18h)."),"Lembre-se: quem acorda cedo encontra a impressora ainda funcionando.",zt("O sucesso não descansa no fim de semana. Vocês, sim."),zt("Fim de semana é pra recarregar as baterias (e o notebook, pra segunda).")],reconhecimento:["Toda página em branco vem com 47 e-mails não lidos em cima.","Acredite no seu potencial e no seu carregador de notebook.","Cada tarefa concluída é um degrau. Cada reunião remarcada também.","O sucesso é uma jornada, e hoje a jornada começa às 8h."],comentario:[],fecho:["Gratidão. Foco. Café.","Você é maior que o seu backlog.","Bora brilhar (com moderação)."],piada:["Lembre-se: até {p} pode ser uma oportunidade.","Seja como {p}: resiliente."]},"estritamente-profissional":{cumprimento:["Prezados(as), bom dia.","Bom dia a todos.",Nt("Prezados(as), boa segunda."),Ft("Prezados(as), boa sexta.")],abertura:[Nt("Informamos que a semana teve início às 8h."),Nt("A segunda-feira foi iniciada conforme o calendário corporativo."),ro("Seguimos em andamento com a semana vigente."),ro("Registramos mais um dia útil em curso."),Ft("Conforme alinhado, a sexta-feira foi confirmada."),Ft("Comunicamos o encerramento iminente da semana."),"Segue saudação matinal, conforme combinado.",zt("Esta mensagem foi enviada fora do horário comercial e dispensa resposta até segunda."),zt("Comunicamos que hoje não é dia útil.")],reconhecimento:["Seguimos à disposição (e com sono).","Pede-se que ninguém marque nada às 17h.","Eventuais dúvidas sobre o dia podem ser encaminhadas ao café.","Esta mensagem dispensa resposta, mas aceita figurinha."],comentario:[],fecho:["Atenciosamente, a gestão do bom dia.","Sem mais para o momento.","Cordialmente."],piada:["Pauta pendente: {p}.","Registramos, para fins de histórico: {p}."]}},passivoAgressivo:["Esta mensagem também vale pra quem lê e não responde.","Reforçando o bom dia de ontem, que ficou sem resposta.","Vi que muita gente visualizou o bom dia de ontem. Que bom que estão todos bem.","Lembrando que bom dia é uma via de mão dupla.","Um salve até pra quem chega às 10h dizendo que estava em outra call.","Seguimos aguardando o retorno daquele e-mail. Sem pressão."],ps:["P.S.: Repasse este bom dia pra 10 colegas ou sua próxima reunião vai atrasar.","P.S.: Quem não responder com um bom dia vai cair na pesquisa de clima.","P.S.: Este bom dia foi aprovado em três instâncias.","P.S.: Quem ignorar esta corrente vai pegar todos os sinais vermelhos no caminho pro trabalho.","P.S.: Mensagem enviada do meu celular corporativo. Desculpe qualquer afeto.","P.S.: Esta corrente começou em 2003 e nunca foi quebrada. Não seja você.","P.S.: Encaminhe pros seus 5 contatos mais produtivos e receba um feedback positivo até sexta.","P.S.: Quem quebrar esta corrente vai ligar a câmera sem querer na próxima call.","P.S.: Este bom dia vale como presença na daily.","P.S.: Leia em voz alta pra ativar a energia positiva do escritório.","P.S.: Não precisa responder. Mas a gente vai reparar.","P.S.: Quem repassar até as 9h ganha uma reunião a menos na semana.","P.S.: Imprima e cole no monitor. Funciona melhor que post-it.","P.S.: Uma colega ignorou este bom dia e teve a planilha corrompida. Verdade.","P.S.: Bom dia não se agradece, se repassa.","P.S.: Responda com um sol pra confirmar que está online.","P.S.: Esta mensagem se autodestrói às 12h, junto com a sua vontade de trabalhar."],departamento:()=>null},Mc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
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
Seguimos juntos.`]}];function $p(r){return Mc.find(u=>u.id===r)}function Up(r){const u=$p(r);return u?u.label:""}const Ac=[zc,Dp,Vp],Qp=["dom","seg","ter","qua","qui","sex","sab"];function Pc(){return Qp[new Date().getDay()]}function Rn(r){return Ac.find(u=>u.id===r)??zc}const _c={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function ss(r){return r&&r in _c?r:"gratidao-maxima"}function Wp(r){return _c[ss(r)]}function Gp(r){return r<34?"b":r<67?"m":"a"}function Yp(r=50){return r<34?"minimo":r<67?"medio":"maximo"}const Tc="afeto:recentes";function qc(){try{return JSON.parse(localStorage.getItem(Tc)||"[]")}catch{return[]}}function xc(r){try{localStorage.setItem(Tc,JSON.stringify([...r,...qc()].slice(0,24)))}catch{}}function Rc(r){return typeof r=="string"?r:r.t}function Kp(r,u,s){return typeof r=="string"?!0:!(r.i&&!r.i.includes(u)||r.d&&s&&!r.d.includes(s))}function Xp(r,u,s,f){const d=r.filter(v=>Kp(v,u,f)).map(Rc);if(d.length===0)return null;const g=d.filter(v=>!s.has(v)),S=g.length?g:d,j=S[Math.floor(Math.random()*S.length)];return s.add(j),j}function vc(r,u){const s=(u.modo??"time")!=="eu",f=u.departamento&&u.departamento!=="geral"?`, do time de ${Up(u.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return r.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,g,S)=>s?g:S).replace(/\{nome\}/g,u.nome||"colega").replace(/\{dept\}/g,f).replace(/\{o\}/g,u.linguagemInclusiva?"e":"o(a)")}function Jp(r){return r.trim().replace(/[.!?…]+$/,"")}function Zp(r){return/[.!?…)]$/.test(r.trim())?r.trim():`${r.trim()}.`}function em(r){var T;const u=Rn(r.ocasiao),s=ss(r.vibeCheck),f=u.vibes[s],d=Gp(r.intimidade),g=Yp(r.esforco),S=new Set(qc()),j=[],v=E=>{const P=Xp(E,d,S,r.dia);return P&&j.push(P),P},k=[];if(f.cumprimento&&g==="minimo"){const E=v(f.cumprimento),P=v(f.reconhecimento);return k.push([E,P].filter(Boolean).join(" ")),r.passiveAggressive&&k.push(v(u.passivoAgressivo)),xc(j),k.filter(q=>!!q).map(q=>vc(q,r)).join(`

`)}if(f.cumprimento){const E=v(f.cumprimento.filter(q=>typeof q=="string"||!q.d)),P=v(f.abertura);k.push([E,P].filter(Boolean).join(" "))}else k.push(v(f.abertura));let N=null;if((T=r.piadaInterna)!=null&&T.trim())N=f.piada[Math.floor(Math.random()*f.piada.length)].replace("{p}",Jp(r.piadaInterna));else if(r.departamento&&Math.random()<.5){const E=u.departamento(r.departamento,d);N=E?Zp(E):null}return g!=="minimo"&&k.push(v(f.reconhecimento)),k.push(N),g==="maximo"&&k.push(v(f.comentario)),r.passiveAggressive&&k.push(v(u.passivoAgressivo)),k.push(v(f.fecho)),g==="maximo"&&k.push(v(u.ps)),xc(j),k.filter(E=>!!E).map(E=>vc(E,r)).join(`

`)}function tm(r){var g;let s=1+(r.esforco??50)/100*5+(100-r.intimidade)/100*3;r.passiveAggressive&&(s+=1),ss(r.vibeCheck)==="powerpoint-autoajuda"&&(s+=1),(g=r.piadaInterna)!=null&&g.trim()&&r.intimidade<34&&(s+=1);const f=Math.max(1,Math.min(10,Math.round(s))),d=f<=3?"Socialmente aceitável":f<=5?"Leve desconforto na copa":f<=7?"Vão comentar no café":f<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:f,rotulo:d}}function om(r,u){const s=Rn(r),f=Object.values(s.vibes).flatMap(d=>d.cumprimento??[]).map(Rc).sort((d,g)=>g.length-d.length);for(const d of f)if(u.startsWith(d)){const g=u.slice(d.length).replace(/^\s+/,"");return g?g.charAt(0).toUpperCase()+g.slice(1):u}return u}function nm({onQuickSetup:r,onFullSetup:u,ocasiao:s,onOcasiaoChange:f}){const[d,g]=G.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>g("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>g("en"),className:`lang-button ${d==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),Ac.map(S=>c.jsxs("label",{className:`ocasiao-option ${s===S.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:S.id,checked:s===S.id,onChange:()=>f(S.id)}),c.jsx("span",{children:S.nome})]},S.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:r,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(Tp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:u,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(yp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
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
      `})]})}function rm({label:r,helperText:u,state:s="default",error:f,disabled:d,className:g="",...S}){const j=d||s==="disabled",v=s==="error"||f,k=s==="success",N=s==="loading",T=()=>v?"border-[#CC0000] bg-[#FFE8E8]":k?"border-[#00CC00] bg-[#E8FFE8]":j?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${g}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...S,disabled:j,className:`retro-input ${T()}`}),N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(is,{className:"w-4 h-4 animate-spin text-gray-600"})}),k&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(as,{className:"w-4 h-4 text-green-600"})}),v&&!N&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(Fc,{className:"w-4 h-4 text-red-600"})})]}),u&&!f&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),f&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),f]}),c.jsx("style",{children:`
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
      `})]})}function am({label:r,helperText:u,value:s,onChange:f,min:d=0,max:g=100,step:S=1,leftIcon:j,rightIcon:v,valueLabel:k,state:N="default",disabled:T=!1,className:E=""}){const P=T||N==="disabled",q=()=>N==="error"?"border-[#CC0000] bg-[#FFE8E8]":N==="success"?"border-[#00CC00] bg-[#E8FFE8]":P?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${E}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),u&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:u}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[j&&c.jsx("div",{className:"flex-shrink-0",children:j}),c.jsx("input",{type:"range",min:d,max:g,step:S,value:s,onChange:B=>f(parseInt(B.target.value)),disabled:P,className:`retro-slider ${q()}`}),v&&c.jsx("div",{className:"flex-shrink-0",children:v})]}),k&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k(s)}),c.jsx("style",{children:`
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
      `})]})}function Qo({children:r,variant:u="primary",state:s="default",disabled:f=!1,loading:d=!1,onClick:g,className:S="",type:j="button"}){const v=f||d||s==="disabled"||s==="loading",k=d?"loading":s,T=(()=>{switch(u){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),E=k==="disabled"||k==="loading"?T.disabled:k==="success"?T.success:k==="error"?T.error:T.default;return c.jsxs("button",{type:j,onClick:v?void 0:g,disabled:v,className:`
        retro-button
        ${E}
        ${v?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${S}
      `,children:[d&&c.jsx(is,{className:"w-4 h-4 animate-spin inline-block mr-2"}),r,c.jsx("style",{children:`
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
      `})]})}function Dc({label:r,value:u,onChange:s,helperText:f,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[r&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:r}),c.jsxs("select",{value:u,onChange:g=>s(g.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),Mc.map(g=>c.jsx("option",{value:g.id,children:g.label},g.id))]}),f&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:f})]})}function im({label:r,helperText:u,options:s,state:f="default",error:d,disabled:g,placeholder:S,className:j="",...v}){const k=g||f==="disabled",N=f==="error"||d,T=f==="success",E=f==="loading",P=()=>N?"border-[#CC0000] bg-[#FFE8E8]":T?"border-[#00CC00] bg-[#E8FFE8]":k?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-dropdown-wrapper ${j}`,children:[r&&c.jsx("label",{className:"retro-label",children:r}),c.jsxs("div",{className:"relative",children:[c.jsxs("select",{...v,disabled:k,className:`retro-select ${P()}`,children:[S&&c.jsx("option",{value:"",disabled:!0,children:S}),s.map(q=>c.jsx("option",{value:q.value,disabled:q.disabled,children:q.label},q.value))]}),E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(is,{className:"w-4 h-4 animate-spin text-gray-600"})}),T&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(as,{className:"w-4 h-4 text-green-600"})}),N&&!E&&c.jsx("div",{className:"absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none",children:c.jsx(Fc,{className:"w-4 h-4 text-red-600"})})]}),u&&!d&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),d&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),d]}),c.jsx("style",{children:`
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
      `})]})}const sm=[{value:"seg",label:"Segunda-feira"},{value:"ter",label:"Terça-feira"},{value:"qua",label:"Quarta-feira"},{value:"qui",label:"Quinta-feira"},{value:"sex",label:"Sexta-feira"},{value:"sab",label:"Sábado"},{value:"dom",label:"Domingo"}];function Oc({value:r,onChange:u}){return c.jsx(im,{label:"Dia da semana:",value:r,onChange:s=>u(s.target.value),options:sm,helperText:"Bom dia de segunda não é bom dia de sexta"})}function lm({ocasiao:r,onGenerate:u,onBack:s}){const f=!!Rn(r).semNome,[d,g]=G.useState(Pc),[S,j]=G.useState(""),[v,k]=G.useState(""),[N,T]=G.useState(50),[E,P]=G.useState(!0),[q,B]=G.useState("pt"),R=()=>{if(f){u({nome:"Time",departamento:v||void 0,intimidade:50,esforco:10,contexto:"time",dia:d});return}if(!S.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}u({nome:S.trim(),departamento:v||void 0,intimidade:N,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>B("pt"),className:`lang-button ${q==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>B("en"),className:`lang-button ${q==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Nc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:f?"Ficha cadastral do grupo":"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[f?c.jsx(Oc,{value:d,onChange:g}):c.jsx(rm,{label:"Nome do ser celebrado:",value:S,onChange:te=>j(te.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* (prometemos não usar 'fulano(a)' nem 'Nome')"}),c.jsx(Dc,{label:"Departamento:",value:v,onChange:k,helperText:"Opcional, mas ajuda a ajustar o tom e as referências da mensagem"}),!f&&c.jsx(am,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:N,onChange:T,leftIcon:c.jsx(Ap,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(ao,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:te=>te<34?"Apenas crachá":te<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(ze,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Qo,{variant:"lucky",onClick:R,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(ao,{className:"w-5 h-5"}),c.jsx(ze,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(ao,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function um({ocasiao:r,onGenerate:u,onBack:s}){const f=!!Rn(r).semNome,[d,g]=G.useState(Pc),[S,j]=G.useState(""),[v,k]=G.useState(""),[N,T]=G.useState(50),[E,P]=G.useState("gratidao-maxima"),[q,B]=G.useState("time"),[R,te]=G.useState(!1),[Z,se]=G.useState(""),[oe,X]=G.useState(50),[J,me]=G.useState(!1),[ne,re]=G.useState("pt"),be=()=>{if(!f&&!S.trim()){alert("Por favor, preencha o nome do colega!");return}u({nome:f?"Time":S.trim(),dia:f?d:void 0,departamento:v||void 0,intimidade:f?50:N,vibeCheck:E,modo:q,passiveAggressive:R,piadaInterna:Z.trim(),esforco:oe,linguagemInclusiva:J})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>re("pt"),className:`lang-button ${ne==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>re("en"),className:`lang-button ${ne==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ao,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:s,className:"back-button",children:[c.jsx(Nc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:f?"Ficha cadastral do grupo":"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"lampada",tamanho:16,style:{marginRight:4}}),f?"Mensagem pro grupo todo: Teams, zap ou e-mail da equipe. O tom é de Teams em qualquer lugar.":'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),f?c.jsx(Oc,{value:d,onChange:g}):c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:S,onChange:ue=>j(ue.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(Dc,{value:v,onChange:k}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),!f&&c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx(fp,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:N,onChange:ue=>T(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx(lp,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:N<34?"Apenas crachá":N<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(ze,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:E,onChange:ue=>P(ue.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:oe,onChange:ue=>X(parseInt(ue.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:oe<34?"0 esforço: só o básico":oe<67?"Médio esforço: me importo, mas tô sem tempo":"Esforço máximo: quero caprichar"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:q==="time",onChange:ue=>B(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:q==="eu",onChange:ue=>B(ue.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(ze,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:R,onChange:ue=>te(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Ep,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:Z,onChange:ue=>se(ue.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:J,onChange:ue=>me(ue.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(ap,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:be,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(ao,{className:"w-6 h-6 animate-pulse"}),c.jsx(ze,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(ao,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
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
      `})]})}function cm({acidLevel:r}){const[u,s]=G.useState("");return G.useEffect(()=>{const f={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=f[r]||f[2],g=d[Math.floor(Math.random()*d.length)];s(g)},[r]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((f,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(ze,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(ze,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:u}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:r===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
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
      `})]})}const Yr=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],Kr={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},dm=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],fm=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-espanto.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"prison-mike.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-mascara.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"kevin-chili.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"stanley-did-i-stutter.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"kelly-fashion-show.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-careta.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-mao-reuniao.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-fumar.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"andy-parede.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-caderno.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-jim-punho.webp",modo:"cerimonial",foraDe:"natal",categoria:"the-office"},{arquivo:"toby-entrevista.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"dwight-grito.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"ryan-desespero.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-choro-contido.webp",modo:"fofo",foraDe:"natal",categoria:"the-office"},{arquivo:"michael-facepalm.webp",modo:"exausto",foraDe:"natal",categoria:"the-office"}],C=1080,pm=["bomdia","excursao","meme"];function mm(r){let u=r>>>0;return()=>{u=u+1831565813>>>0;let s=u;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const U=(r,u,s)=>u+r()*(s-u),_e=(r,u)=>u[Math.floor(r()*u.length)];function bo(r){return new Promise((u,s)=>{const f=new Image;f.onload=()=>u(f),f.onerror=s,f.src=r})}async function es(r,u,s,f,d){let g=r;for(let S=0;S<f;S++){const j=U(d,.45,.85),v=document.createElement("canvas");v.width=Math.max(24,Math.round(u*j)),v.height=Math.max(24,Math.round(s*j));const k=v.getContext("2d");k.imageSmoothingEnabled=d()>.5,k.drawImage(g,0,0,v.width,v.height),g=await bo(v.toDataURL("image/jpeg",U(d,.05,.35)))}return g}const qn=r=>u=>{const s=u.createLinearGradient(0,0,0,C);r.forEach((f,d)=>s.addColorStop(d/(r.length-1),f)),u.fillStyle=s,u.fillRect(0,0,C,C)},Ji=(r,u,s)=>(f,d)=>{f.fillStyle=r;for(let g=0;g<u;g++)f.beginPath(),f.arc(d()*C,d()*C,U(d,s[0],s[1]),0,Math.PI*2),f.fill()},yc={comum:[(r,u)=>{qn(["#ffb347","#ff3d77","#5b1fd6"])(r,u)},(r,u)=>{qn(["#1257e0","#d4f0ff"])(r,u),Ji("rgba(255,255,255,.85)",9,[40,90])(r,u)},(r,u)=>{const s=r.createRadialGradient(C/2,C/2,40,C/2,C/2,C*.75);s.addColorStop(0,"#fff4fb"),s.addColorStop(.6,"#ff9ad8"),s.addColorStop(1,"#d6249a"),r.fillStyle=s,r.fillRect(0,0,C,C)},(r,u)=>{qn(["#2b0a52","#ff71ce"])(r,u),r.strokeStyle="rgba(1,205,254,.7)",r.lineWidth=3;for(let s=-C;s<2*C;s+=90)r.beginPath(),r.moveTo(C/2,C*.55),r.lineTo(s,C),r.stroke();for(let s=C*.6;s<C;s+=40+(s-C*.6)/4)r.beginPath(),r.moveTo(0,s),r.lineTo(C,s),r.stroke()}],natal:[(r,u)=>{qn(["#03051c","#2a3ca8"])(r,u),Ji("#fff",90,[1.5,4])(r,u)},(r,u)=>{qn(["#9fd3ff","#ffffff"])(r,u),Ji("rgba(255,255,255,.95)",120,[4,10])(r,u)},r=>{r.fillStyle="#b3121b",r.fillRect(0,0,C,C);for(let u=0;u<C;u+=120)r.fillStyle="rgba(29,122,46,.55)",r.fillRect(u,0,60,C),r.fillRect(0,u,C,60),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(u+26,0,6,C),r.fillRect(0,u+26,C,6)}]};function mt(r,u,s=24){return Math.min(Math.max(r,u+s),C-u-s)}function hm(r,u,s,f,d,g,S,j){r.save(),r.translate(s+d/2,f+g/2),r.rotate(S),r.fillStyle="rgba(0,0,0,.45)",r.fillRect(-d/2+10,-g/2+10,d,g);const v=[U(j,6,22),U(j,6,22),U(j,6,22),U(j,6,22)];r.fillStyle="#fff",r.fillRect(-d/2-v[3],-g/2-v[0],d+v[1]+v[3],g+v[0]+v[2]),r.drawImage(u,-d/2,-g/2,d,g),j()>.6&&(r.strokeStyle="#000",r.lineWidth=4,r.strokeRect(-d/2,-g/2,d,g)),r.restore()}function ls(r,u,s){const f=[];for(const d of u.split(`
`)){if(!d.trim()){f.push("");continue}let g="";for(const S of d.split(" ")){const j=g?`${g} ${S}`:S;r.measureText(j).width>s&&g?(f.push(g),g=S):g=j}f.push(g)}return f}function gm(r,u,s){r.save();let f=40,d=[];const g=k=>`bold ${k}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(r.font=g(f),d=ls(r,u,820),d.length*f*1.25<600)break;f-=2}while(f>22);const S=d.length*f*1.25;let j=Math.max(250,600-S/2);s()>.5&&(r.save(),r.translate(C/2,j+S/2),r.rotate(U(s,-.03,.03)),r.fillStyle="rgba(255,247,140,.88)",r.fillRect(-450,-S/2-30,900,S+60),r.restore());const v=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];r.textAlign="center",r.textBaseline="top",r.lineJoin="round",d.forEach((k,N)=>{k&&(r.lineWidth=Math.max(5,f/6),r.strokeStyle="#000",r.strokeText(k,C/2,j),r.fillStyle=v[N%v.length],r.fillText(k,C/2,j)),j+=f*1.25}),r.restore()}const bc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function xm(r,u,s){const[f,d,g]=_e(s,bc[u]??bc.aniversario),S=430,j=170,v=U(s,30,C-S-30),k=_e(s,[U(s,200,260),U(s,820,880)]);r.save(),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(v+8,k+8,S,j),r.fillStyle="#d4d0c8",r.fillRect(v,k,S,j),r.strokeStyle="#fff",r.lineWidth=3,r.strokeRect(v+1.5,k+1.5,S-3,j-3);const N=r.createLinearGradient(v,0,v+S,0);N.addColorStop(0,"#0a246a"),N.addColorStop(1,"#a6caf0"),r.fillStyle=N,r.fillRect(v+4,k+4,S-8,30),r.fillStyle="#fff",r.font="bold 18px Tahoma, Verdana, sans-serif",r.textBaseline="middle",r.fillText(f,v+12,k+19),r.fillStyle="#c00",r.beginPath(),r.arc(v+40,k+80,18,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 24px Arial",r.textAlign="center",r.fillText("×",v+40,k+81),r.textAlign="left",r.fillStyle="#000",r.font="19px Tahoma, Verdana, sans-serif",r.fillText(d,v+72,k+70),r.fillText(g,v+72,k+96),r.fillStyle="#d4d0c8",r.fillRect(v+S/2-45,k+j-44,90,32),r.strokeStyle="#000",r.lineWidth=2,r.strokeRect(v+S/2-45,k+j-44,90,32),r.fillStyle="#000",r.textAlign="center",r.fillText("OK",v+S/2,k+j-28),r.restore()}function vm(r,u,s,f){const d=`${s}_${u.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(U(f,2,9))}).jpg`;r.save(),r.font='18px "Courier New", monospace',r.fillStyle="rgba(0,0,0,.55)",r.translate(U(f,20,380),C-24),r.rotate(U(f,-.04,.04)),r.fillText(d,0,0),r.restore()}const wc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"],bomdia:["☕","🌞","🌻"]};async function ym(r){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"'].map(g=>document.fonts.load(g).catch(()=>null)));const u=mm(r.seed),s=document.createElement("canvas");s.width=s.height=C;const f=s.getContext("2d");ts.clear(),us.length=0,Gr=r.ocasiao,os=r.categoria;const d=r.genero??_e(u,pm);return d==="bomdia"?await Mm(f,r,u):d==="excursao"?await Am(f,r,u):d==="meme"?await qm(f,r,u):await bm(f,r,u),s.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function bm(r,u,s){const f=u.ocasiao==="natal"&&s()>.3?yc.natal:yc.comum;_e(s,f)(r,s);const d=[...Kr[u.vibe??"gratidao-maxima"]??Kr["gratidao-maxima"]];s()>.5&&d.push("sistema");const g=new Set,S=d.map(P=>{const q=Yr.filter(R=>R.modo===P&&!g.has(R.arquivo)),B=_e(s,q.length?q:Yr);return g.add(B.arquivo),B}),j=await Promise.all(S.map(P=>bo(`./achados/${P.arquivo}`).catch(()=>null)));j[0]&&s()>.55&&(r.save(),r.globalAlpha=.3,r.drawImage(j[0],0,0,C,C),r.restore());const v=[[U(s,-60,60),U(s,230,330)],[U(s,C-330,C-200),U(s,220,320)],[U(s,-40,120),U(s,C-360,C-260)],[U(s,C-360,C-220),U(s,C-380,C-240)]];for(let P=0;P<j.length;P++){const q=j[P];if(!q)continue;const B=S[P],R=U(s,200,320)*(s()>.8?1.35:1),te=s()>.75?U(s,.7,1.4):1,Z=R*B.h/B.w*te,se=await es(q,B.w,B.h,Math.floor(U(s,2,7)),s),[oe,X]=v[P%v.length],J=mt(oe+R/2,R/2)-R/2,me=mt(X+Z/2,Z/2)-Z/2;hm(r,se,J,me,R,Z,U(s,-.08,.08),s)}const k=Math.round(U(s,170,250)),N=document.createElement("canvas");N.width=N.height=k;const T=N.getContext("2d");T.fillStyle="#fff",T.fillRect(0,0,k,k),T.font=`${Math.round(k*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(_e(s,wc[u.ocasiao]??wc.aniversario),k/2,k/2+k*.05);const E=await es(N,k,k,Math.floor(U(s,2,4)),s);r.save(),r.translate(U(s,140,C-140),U(s,C-200,C-130)),r.rotate(U(s,-.25,.25)),r.drawImage(E,-k/2,-k/2,k,k),r.restore(),s()>.35&&xm(r,u.ocasiao,s),ns(r,u.titulo,C/2,140,C-80,100,s,U(s,-.07,.05)),gm(r,u.mensagem,s),vm(r,u.nome,u.ocasiao,s)}function wm(r,u,s){const f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0,u,s);const g=d.getImageData(0,0,u,s),S=g.data,j=new Uint8Array(u*s),v=[],k=E=>S[E*4]>228&&S[E*4+1]>228&&S[E*4+2]>228;for(let E=0;E<u;E++)v.push(E,(s-1)*u+E);for(let E=0;E<s;E++)v.push(E*u,E*u+u-1);let N=0;for(;v.length;){const E=v.pop();if(j[E]||!k(E))continue;j[E]=1,S[E*4+3]=0,N++;const P=E%u,q=E/u|0;P>0&&v.push(E-1),P<u-1&&v.push(E+1),q>0&&v.push(E-u),q<s-1&&v.push(E+u)}if(N>u*s*.08)return d.putImageData(g,0,0),f;d.clearRect(0,0,u,s),d.drawImage(r,0,0,u,s),d.globalCompositeOperation="destination-in";const T=d.createRadialGradient(u/2,s/2,Math.min(u,s)*.3,u/2,s/2,Math.min(u,s)*.5);return T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(u/2,s/2),d.scale(u/Math.min(u,s),s/Math.min(u,s)),d.translate(-u/2,-s/2),d.fillStyle=T,d.fillRect(0,0,u,s),d.restore(),d.globalCompositeOperation="source-over",f}function Sm(r){const u=r.naturalWidth,s=r.naturalHeight,f=document.createElement("canvas");f.width=u,f.height=s;const d=f.getContext("2d");d.drawImage(r,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,u,s),d.globalCompositeOperation="destination-out";const g=d.createLinearGradient(0,s*.74,0,s);return g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=g,d.fillRect(0,s*.74,u,s*.26),f}async function Lc(r,u,s,f){const d=[...f];for(let g=0;g<(u.extras??0)&&d.length;g++){const S=await Wo(s,Ot(u),1);if(!S)continue;const j=U(s,160,210);let v=null;for(const P of[1,.8]){const q=Math.min(240,j*S.h/S.w)*P,B=q*S.w/S.h,te=d.map((Z,se)=>se).sort(()=>s()-.5).find(Z=>jm(mt(d[Z][0],B/2,20),mt(d[Z][1],q/2,20),B,q));if(te!==void 0){v=[mt(d[te][0],B/2,20),mt(d[te][1],q/2,20),B,q],d.splice(te,1);break}}if(!v)continue;const[k,N,T,E]=v;Xr(k,N,T,E),r.save(),r.translate(k,N),r.rotate(U(s,-.1,.1)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=14,r.drawImage(S.im,-T/2,-E/2,T,E),r.restore()}}async function km(r,u){const s=Yr.filter(S=>u.includes(S.modo)&&S.w>=300),f=_e(r,s.length?s:Yr),d=await bo(`./achados/${f.arquivo}`).catch(()=>null);if(!d)return null;const g=await es(d,f.w,f.h,1,r);return{w:f.w,h:f.h,im:wm(g,f.w,f.h)}}const ts=new Set;let Gr="",os;const us=[];function Xr(r,u,s,f){us.push({x0:r-s/2,y0:u-f/2,x1:r+s/2,y1:u+f/2})}function jm(r,u,s,f,d=24){return us.every(g=>r+s/2+d<=g.x0||r-s/2-d>=g.x1||u+f/2+d<=g.y0||u-f/2-d>=g.y1)}async function Wo(r,u,s=1){{const f=fm.filter(N=>(!N.ocasiao||N.ocasiao===Gr)&&N.foraDe!==Gr&&!ts.has(N.arquivo)),d=os?f.filter(N=>N.categoria===os):f,g=d.length?d:f,S=g.filter(N=>N.ocasiao===Gr),j=g.filter(N=>u.includes(N.modo)),v=S.length&&r()<.5?S:j.length?j:g,k=_e(r,v);if(k){ts.add(k.arquivo);const N=await bo(`./figurinhas/${k.arquivo}`).catch(()=>null);if(N)return{w:N.naturalWidth,h:N.naturalHeight,im:Sm(N)}}}return km(r,u)}function Ot(r){return Kr[r.vibe??"gratidao-maxima"]??Kr["gratidao-maxima"]}const Cm=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function cs(r,u){const s=_e(u,Cm),f=r.createLinearGradient(0,0,0,C);s.forEach((d,g)=>f.addColorStop(g/(s.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}const Sc=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"},{arquivo:"office-dwight-grito.jpg",ocasiao:"bomdia"},{arquivo:"office-michael-calma.jpg",ocasiao:"bomdia"},{arquivo:"office-simulado-incendio.jpg",ocasiao:"bomdia"},{arquivo:"office-jim-mesa.jpg",ocasiao:"bomdia"},{arquivo:"office-kelly-tedio.jpg",ocasiao:"bomdia"},{arquivo:"office-reuniao.jpg",ocasiao:"bomdia"},{arquivo:"office-andy-parede.jpg",ocasiao:"bomdia"},{arquivo:"office-angela-gato.jpg",ocasiao:"bomdia"},{arquivo:"office-dwight-fumar.jpg",ocasiao:"bomdia"}],Em=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function Ic(r,u,s){const f=Sc.filter(se=>se.ocasiao===u.ocasiao),d=Sc.filter(se=>!se.ocasiao),g=f.length&&s()<.6?f:d,S=_e(s,g),j=await bo(`./fundos/${S.arquivo}`).catch(()=>null);if(!j)return!1;const v=Math.max(C/j.naturalWidth,C/j.naturalHeight),k=j.naturalWidth*v,N=j.naturalHeight*v;r.drawImage(j,(C-k)/2,(C-N)/2,k,N);const T=r.getImageData(0,0,C,C),E=T.data,P=U(s,1.6,2.1),q=1.15;for(let se=0;se<E.length;se+=4){const oe=.299*E[se]+.587*E[se+1]+.114*E[se+2];for(let X=0;X<3;X++){const J=(oe+(E[se+X]-oe)*P-128)*q+128;E[se+X]=J<0?0:J>255?255:J}}r.putImageData(T,0,0);const[B,R]=_e(s,Em),te=r.createLinearGradient(0,0,C*U(s,.3,1),C);te.addColorStop(0,B),te.addColorStop(1,R),r.save(),r.globalCompositeOperation="color",r.globalAlpha=.35,r.fillStyle=te,r.fillRect(0,0,C,C),r.globalCompositeOperation="soft-light",r.globalAlpha=.9,r.fillStyle=te,r.fillRect(0,0,C,C),r.globalCompositeOperation="screen",r.globalAlpha=.18,r.fillStyle=B,r.fillRect(0,0,C,C),r.restore();const Z=r.createRadialGradient(C/2,C*.45,20,C/2,C*.45,C*.55);return Z.addColorStop(0,"rgba(255,255,255,.25)"),Z.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=Z,r.fillRect(0,0,C,C),!0}const Zr=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function ds(r,u,s,f,d,g,S=.14){const j=Math.max(4,Math.round(d*S));r.save(),r.lineJoin="round",r.fillStyle=g.lado,r.strokeStyle=g.borda,r.lineWidth=d/9;for(let E=j;E>=1;E--)r.strokeText(u,s+E*.6,f+E),r.fillText(u,s+E*.6,f+E);const v=r.measureText(u),k=f-(v.actualBoundingBoxAscent||d*.8),N=f+(v.actualBoundingBoxDescent||d*.1),T=r.createLinearGradient(0,k,0,N);g.cores.forEach((E,P)=>T.addColorStop(P/Math.max(1,g.cores.length-1),E)),r.lineWidth=d/9,r.strokeStyle=g.borda,r.strokeText(u,s,f),r.fillStyle=T,r.fillText(u,s,f),r.restore()}function ns(r,u,s,f,d,g,S,j=0){const v=_e(S,Zr);let k=g;const N=T=>`${T}px "Luckiest Guy", Impact, sans-serif`;for(r.save(),r.font=N(k);r.measureText(u).width>d&&k>36;)k-=3,r.font=N(k);return r.translate(s,f),r.rotate(j),r.textAlign="center",r.textBaseline="alphabetic",r.shadowColor="rgba(255,255,255,.55)",r.shadowBlur=30,ds(r,u,0,k*.35,k,v),r.restore(),k}function Jr(r,u,s,f,d,g,S){r.lineJoin="round",r.lineWidth=S,r.strokeStyle=g,r.strokeText(u,s,f),r.fillStyle=d,r.fillText(u,s,f)}function Nm(r,u,s,f,d,g,S=Zr[0]){r.save(),r.font=`${g}px "Luckiest Guy", Impact, sans-serif`;const j=r.measureText(u).width;let v=-Math.PI/2-j/d/2;r.textAlign="center",r.textBaseline="middle";for(const k of u){const N=r.measureText(k).width;v+=N/d/2,r.save(),r.translate(s+d*Math.cos(v),f+d*Math.sin(v)),r.rotate(v+Math.PI/2),ds(r,k,0,0,g,S,.1),r.restore(),v+=N/d/2}r.restore()}function Bc(r,u,s,f,d,g,S=1.2){let j=g,v=[];do{if(r.font=s(j),v=ls(r,u,f),v.length*j*S<=d)break;j-=2}while(j>18);return{linhas:v,tam:j,alt:v.length*j*S}}function Fm(r,u,s,f,d,g=0){r.save(),r.translate(s,f),r.rotate(g),r.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(u,0,0),r.restore()}function zm(r,u,s,f="rgba(255,255,255,.85)"){r.save(),r.font="bold 20px Arial, sans-serif",r.textAlign="center",r.fillStyle=f,r.fillText(`@simulador_de_afeto / @rh_${u.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,C/2,s),r.restore()}async function Mm(r,u,s){if(s()<.55&&await Ic(r,u,s)||cs(r,s),s()<.45){const P=await bo("./figurinhas/arco-iris.webp").catch(()=>null);P&&(r.save(),r.globalAlpha=.85,r.drawImage(P,U(s,-200,0),U(s,120,260),C*1.2,C*1.2*(P.naturalHeight/P.naturalWidth)),r.restore())}const d=s()>.5,g=await Wo(s,[Ot(u)[0]]);if(g){const P=U(s,230,290),q=Math.min(C*.5,P*g.h/g.w),B=q*g.w/g.h,R=mt(d?0:C,B/2,U(s,24,44)),te=mt(U(s,.24,.38)*C+q/2,q/2,30);Xr(R,te,B,q),r.save(),r.translate(R,te),r.rotate(U(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.9)",r.shadowBlur=24,r.drawImage(g.im,-B/2,-q/2,B,q),r.restore()}const S=await Wo(s,[Ot(u)[1]],1);if(S){const P=U(s,220,290),q=P*S.w/S.h,B=mt(d?C-U(s,0,60)-q/2:U(s,0,60)+q/2,q/2,30),R=mt(C-P/2-40,P/2,30);Xr(B,R,q,P),r.save(),r.translate(B,R),r.rotate(U(s,-.08,.08)),r.drawImage(S.im,-q/2,-P/2,q,P),r.restore()}await Lc(r,u,s,[[0,C*.62],[C,C*.62],[0,C-100],[C,C-100]]);let j=88;for(r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;r.measureText(u.titulo).width>1150&&j>50;)j-=4,r.font=`${j}px "Luckiest Guy", Impact, sans-serif`;Nm(r,u.titulo,C/2,840,720,j,_e(s,Zr));const v=P=>`${P}px Lobster, cursive`,{linhas:k,tam:N,alt:T}=Bc(r,u.mensagem,v,640,520,54,1.18);let E=Math.max(300,640-T/2);r.textAlign="center",r.textBaseline="top",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10;for(const P of k)P&&Jr(r,P,C/2,E,"#fff","#1a1a1a",Math.max(6,N/5)),E+=N*1.18;r.restore(),zm(r,u,C-18,"rgba(255,255,255,.9)")}const kc={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},bomdia:{destino:()=>["a Daily","das 8h"],data:"TODO DIA ÚTIL",saida:"SAÍDA: 7H45 EM PONTO",parada:"Parada única: café da copa (se ainda tiver)"},aniversario:{destino:r=>["o Parabéns",`de ${r}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function Am(r,u,s){const f=kc[u.ocasiao]??kc.aniversario,d=u.nome.trim().split(/\s+/)[0]||"Colega";cs(r,s),r.fillStyle="#1d4fd8",r.fillRect(0,0,C,140),r.fillStyle="#ffffff",r.fillRect(0,140,C,6),r.font="112px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.shadowColor="rgba(0,0,0,.6)",r.shadowOffsetX=5,r.shadowOffsetY=5,r.shadowBlur=4,r.fillStyle="#fff",r.fillText("EXCURSÃO PARA",C/2,76),r.restore();const[g,S]=f.destino(d),j=U(s,-.05,.02);ns(r,g,C/2,215,C-120,84,s,j),ns(r,S,C/2,315,C-120,92,s,j);const v=await Wo(s,[Ot(u)[0],Ot(u)[1]],.9);if(v){const be=Math.min(520,470*v.w/v.h);r.drawImage(v.im,30,390,be,470)}Fm(r,_e(s,["🚌","🚐"]),C-95,280,110,U(s,-.15,.1));const k=470,N=580,T=840,P=u.mensagem.split(/\n\s*\n/).map(re=>re.replace(/\n/g," ").trim()).filter(Boolean).map(re=>`✅ ${re}`).join(`
`),q=re=>`bold ${re}px Arial, Helvetica, sans-serif`,{linhas:B,tam:R,alt:te}=Bc(r,P,q,N-48,350,40,1.22),Z=te+100,se=T-Z;r.save(),r.fillStyle="rgba(255,255,255,.93)",r.strokeStyle="#1d4fd8",r.lineWidth=6,r.beginPath(),r.roundRect(k,se,N,Z,18),r.fill(),r.stroke(),r.fillStyle="#1d4fd8",r.font="40px Anton, Impact, sans-serif",r.textAlign="left",r.textBaseline="top",r.fillText("PROGRAMAÇÃO:",k+24,se+16);let oe=se+72;r.fillStyle="#10204a";const X=await bo("./icones/check.png").catch(()=>null);for(const re of B){if(r.font=q(R),X&&re.startsWith("✅ ")){const be=Math.round(R*1.05),ue=r.measureText("✅ ").width;r.imageSmoothingEnabled=!1,r.drawImage(X,k+24,oe-R*.02,be,be),r.imageSmoothingEnabled=!0,r.fillText(re.slice(2).trimStart(),k+24+Math.max(ue,be+R*.25),oe)}else r.fillText(re,k+24,oe);oe+=R*1.22}r.restore(),r.fillStyle="#ffd21f",r.fillRect(0,860,C,150),r.fillStyle="#1d4fd8",r.fillRect(520,880,6,110),r.textAlign="center",r.textBaseline="middle",r.font="64px Anton, Impact, sans-serif";let J=64;for(;r.measureText(f.data).width>470&&J>36;)J-=4,r.font=`${J}px Anton, Impact, sans-serif`;Jr(r,f.data,265,912,"#d81b1b","#fff",6),r.font="44px Anton, Impact, sans-serif",r.fillStyle="#10204a",r.fillText("ATÉ E VOLTA",265,975),r.font="46px Anton, Impact, sans-serif",r.fillStyle="#10204a";let me=46;for(;r.measureText(f.saida).width>500&&me>28;)me-=2,r.font=`${me}px Anton, Impact, sans-serif`;r.fillText(f.saida,800,935),r.fillStyle="#ffe98a",r.fillRect(0,1010,C,70),r.fillStyle="#d81b1b",r.fillRect(0,1010,C,4),r.font='bold 28px "Arial Narrow", Arial, sans-serif',r.fillStyle="#b3121b";let ne=28;for(;r.measureText(f.parada).width>C-40&&ne>18;)ne-=1,r.font=`bold ${ne}px "Arial Narrow", Arial, sans-serif`;r.fillText(f.parada,C/2,1046)}function Pm(r,u){r.fillStyle="#fff6c8",r.fillRect(0,0,C,C);const s=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let f=0;f<7;f++){const d=U(u,0,C),g=U(u,0,C),S=U(u,300,620),j=r.createRadialGradient(d,g,0,d,g,S);j.addColorStop(0,_e(u,s)),j.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=j,r.fillRect(0,0,C,C)}}function _m(r,u){const s=U(u,-.6,.6),f=r.createLinearGradient(0,C/2-Math.tan(s)*C/2,C,C/2+Math.tan(s)*C/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,g,S)=>f.addColorStop(g/(S.length-1),d)),r.fillStyle=f,r.fillRect(0,0,C,C)}function jc(r,u,s){const f=document.createElement("canvas");return f.width=f.height=s,u(f.getContext("2d")),r.createPattern(f,"repeat")}const Hc={glitter:{fonte:r=>`${r}px Lobster, cursive`,desenhar:(r,u,s,f,d,g)=>{const S=_e(g,[["#ff3fa4","#ffd1ec"],["#c04bff","#f1d6ff"],["#ffcc00","#fff6c0"]]),j=jc(r,v=>{v.fillStyle=S[0],v.fillRect(0,0,24,24);for(let k=0;k<14;k++)v.fillStyle=k%3?S[1]:"#fff",v.fillRect(Math.random()*24,Math.random()*24,2,2)},24);r.save(),r.lineJoin="round",r.shadowColor="rgba(80,0,40,.55)",r.shadowBlur=8,r.shadowOffsetY=4,r.lineWidth=d/5,r.strokeStyle="#fff",r.strokeText(u,s,f),r.shadowColor="transparent",r.lineWidth=d/14,r.strokeStyle="#7a0044",r.strokeText(u,s,f),r.fillStyle=j,r.fillText(u,s,f),r.restore()}},xadrez:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,g)=>{const[S,j]=_e(g,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),v=jc(r,k=>{k.fillStyle=S,k.fillRect(0,0,8,8),k.fillStyle=j,k.fillRect(0,0,4,4),k.fillRect(4,4,4,4)},8);r.save(),r.lineJoin="round",r.lineWidth=d/6,r.strokeStyle="#1a1a1a",r.strokeText(u,s+3,f+4),r.strokeText(u,s,f),r.fillStyle=v,r.fillText(u,s,f),r.restore()}},wordart:{fonte:r=>`${r}px "Luckiest Guy", Impact, sans-serif`,desenhar:(r,u,s,f,d,g)=>ds(r,u,s,f,d,_e(g,Zr),.16)},arcoiris:{fonte:r=>`900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{const g=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];r.save(),r.textAlign="left";let S=s-r.measureText(u).width/2;r.shadowColor="rgba(255,255,255,.95)",r.shadowBlur=18,[...u].forEach((j,v)=>{r.fillStyle=g[v%g.length],r.fillText(j,S,f),S+=r.measureText(j).width}),r.restore()}},serif:{fonte:r=>`bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff",r.shadowBlur=d/3;const g=r.createLinearGradient(0,f-d,0,f);g.addColorStop(0,"#6fa8ff"),g.addColorStop(1,"#2a5bb8"),r.fillStyle=g,r.fillText(u,s,f),r.fillText(u,s,f),r.restore()}},comic:{fonte:r=>`bold ${r}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(r,u,s,f,d)=>Jr(r,u,s,f,"#fff","#111",d/6)},neon:{fonte:r=>`bold ${r}px Arial, Helvetica, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.shadowColor="#fff200",r.shadowBlur=d/2,r.fillStyle="#fff200",r.fillText(u,s,f),r.fillText(u,s,f),r.shadowBlur=0,r.lineWidth=2,r.strokeStyle="#7a6a00",r.strokeText(u,s,f),r.restore()}},amarelaAzul:{fonte:r=>`italic bold ${r}px "Times New Roman", Georgia, serif`,desenhar:(r,u,s,f,d)=>Jr(r,u,s,f,"#fff200","#0b2cff",d/5)},onda:{fonte:r=>`italic 900 ${r}px "Arial Black", Arial, sans-serif`,desenhar:(r,u,s,f,d)=>{r.save(),r.textAlign="left",r.lineJoin="round";let g=s-r.measureText(u).width/2;[...u].forEach((S,j)=>{const v=Math.sin(j/2.2)*d*.12;r.lineWidth=d/6,r.strokeStyle="#fff",r.strokeText(S,g,f+v),r.fillStyle="#1e7bff",r.fillText(S,g,f+v),g+=r.measureText(S).width}),r.restore()}}},Tm=Object.keys(Hc);async function qm(r,u,s){const f=s(),d=f>=.1&&f<.2;f<.1?Pm(r,s):d?_m(r,s):f>=.2&&f<.4&&await Ic(r,u,s)||cs(r,s);const g=Tm.filter(X=>!(d&&(X==="neon"||X==="arcoiris"))),S=s()>.5?1:-1,j=[{esq:S>0,y:U(s,.42,.62)},{esq:S<0,y:U(s,.18,.34)}];[await Wo(s,[Ot(u)[0]],.95),await Wo(s,[Ot(u)[1],Ot(u)[2]??Ot(u)[1]],.95)].forEach((X,J)=>{if(!X)return;const me=J===0?U(s,250,300):U(s,210,250),ne=Math.min(C*.5,me*X.h/X.w),re=ne*X.w/X.h,be=mt(j[J].esq?0:C,re/2,U(s,20,40)),ue=mt(j[J].y*C+ne/2,ne/2,30);Xr(be,ue,re,ne),r.save(),r.translate(be,ue),r.rotate(U(s,-.08,.08)),r.shadowColor="rgba(255,255,255,.8)",r.shadowBlur=18,r.drawImage(X.im,-re/2,-ne/2,re,ne),r.restore()}),await Lc(r,u,s,[[0,C-100],[C,C-100],[0,90],[C,90]]);const k=u.mensagem.split(/\n\s*\n/).map(X=>X.replace(/\n/g," ").trim()).filter(Boolean),N=k.length>2?[k[0],k[k.length-1]]:k,T=`${u.titulo}
${N.join(`
`)}`,E=C-340;let P=84,q=[];const B=X=>`bold ${X}px Arial, sans-serif`;do{if(r.font=B(P),q=ls(r,T,E*.92).filter(Boolean),q.length*P*1.22+P*1.4<=C-150)break;P-=2}while(P>26);let R=-1,te=1/0;q.forEach((X,J)=>{J>0&&X.length<te&&X.length>3&&(te=X.length,R=J)});let Z="";const se=q.length*P*1.22+(R>=0?P*.5:0);let oe=Math.max(70,(C-se)/2-20)+P;r.textAlign="center",r.textBaseline="alphabetic",q.forEach((X,J)=>{let me=J===R?"wordart":_e(s,g.filter(be=>be!==Z&&be!=="wordart"));J===0&&(me=_e(s,["glitter","xadrez","wordart"])),Z=me;const ne=Hc[me];let re=J===R?Math.round(P*1.5):P;for(J===R&&(oe+=P*.3),r.font=ne.fonte(re);r.measureText(X).width>E&&re>18;)re-=2,r.font=ne.fonte(re);r.save(),r.translate(C/2,oe),r.rotate(U(s,-.03,.03)),ne.desenhar(r,X,0,0,re,s),r.restore(),oe+=(J===R?re:P)*1.22}),r.save(),r.font="italic bold 26px Arial, sans-serif",r.textAlign="right",r.fillStyle="rgba(255,255,255,.8)",r.shadowColor="rgba(0,0,0,.4)",r.shadowBlur=4,r.fillText("afeto",C-24,C*.62),r.restore()}function Rm({message:r,messageData:u,onRegenerate:s,onRestart:f}){const[d,g]=G.useState("ecard"),[S,j]=G.useState(!1),[v,k]=G.useState(!1),[N,T]=G.useState("pt"),[E,P]=G.useState(!1),[q,B]=G.useState(()=>Math.floor(Math.random()*1e9)),[R,te]=G.useState(null),[Z,se]=G.useState("sorteio"),[oe,X]=G.useState("sorteio"),[J,me]=G.useState(0),ne=Rn(u.ocasiao),re=tm(u);G.useEffect(()=>{let ee=!0;return te(null),ym({ocasiao:ne.id,titulo:ne.titulo(u.nome,{dia:u.dia,sorte:q%97/97}),mensagem:ne.semNome?om(ne.id,r):r,vibe:u.vibeCheck,nome:u.nome,seed:q,genero:Z==="sorteio"?void 0:Z,categoria:oe==="sorteio"?void 0:oe,extras:J}).then(xe=>{ee&&te(xe)}).catch(xe=>console.error("Erro ao montar cartão:",xe)),()=>{ee=!1}},[r,q,Z,oe,J,ne.id,u.nome,u.vibeCheck,u.dia]);const be=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r).then(()=>{j(!0),setTimeout(()=>j(!1),2e3)}).catch(()=>{ue()}):ue()},ue=()=>{const ee=document.createElement("textarea");ee.value=r,ee.style.position="fixed",ee.style.left="-999999px",document.body.appendChild(ee),ee.select();try{document.execCommand("copy"),j(!0),setTimeout(()=>j(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+r)}document.body.removeChild(ee)},st=()=>{B(Math.floor(Math.random()*1e9))},Qe=()=>{if(!R||d!=="ecard")return;P(!0);const ee=document.createElement("a"),xe=u.nome.trim().replace(/\s+/g,"_")||"colega";ee.href=R,ee.download=`${ne.id}_${xe}_FINAL(2).jpg`,document.body.appendChild(ee),ee.click(),document.body.removeChild(ee),P(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>T("pt"),className:`lang-button ${N==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>T("en"),className:`lang-button ${N==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(ze,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:f,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>s(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(ze,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(ze,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(ze,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",ne.nome,"\\mensagem_",u.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:R?c.jsx("img",{src:R,alt:`Cartão de ${ne.nome} para ${u.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img"}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",ne.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",u.nome," ",u.departamento&&`(${u.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:r})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":re.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(ee,xe)=>c.jsx("span",{className:xe<re.nota?"cheio":""},xe))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[re.nota,"/10"]})," ",re.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>g("ecard")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>g("text")}),c.jsxs("span",{children:[c.jsx(ze,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Bom dia de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([ee,xe])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:ee,checked:Z===ee,onChange:()=>se(ee)}),c.jsx("span",{children:xe})]},ee))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...dm].map(({id:ee,rotulo:xe})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:ee,checked:oe===ee,onChange:()=>X(ee)}),c.jsx("span",{children:xe})]},ee))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",Z==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([ee,xe])=>c.jsxs("label",{className:"radio-button",style:Z==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:ee,checked:J===ee,disabled:Z==="excursao",onChange:()=>me(ee)}),c.jsx("span",{children:xe})]},ee))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Qo,{variant:"secondary",onClick:be,children:[S?c.jsx(as,{className:"w-4 h-4 mr-2"}):c.jsx(cp,{className:"w-4 h-4 mr-2"}),S?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Qo,{variant:"secondary",onClick:st,children:[c.jsx(kp,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Qo,{variant:"critical",onClick:()=>s(),children:[c.jsx(wp,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Qo,{variant:"lucky",onClick:Qe,disabled:E||!R,children:[c.jsx(gp,{className:"w-4 h-4 mr-2"}),E?"Baixando...":"Baixar Cartão"]}),c.jsxs(Qo,{variant:"secondary",onClick:()=>k(!v),children:[c.jsx(mp,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),v&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(ze,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(ze,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[r.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(ze,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",u.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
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
      `})]})}const Zi="7Y_lXOIyUzA",Dm=typeof window<"u"&&(window.location.hostname.endsWith("github.io")||window.location.hostname==="localhost");function Om(){const[r,u]=G.useState(!1),s={position:"fixed",left:12,bottom:12,zIndex:50,display:"flex",alignItems:"center",gap:6,padding:"4px 10px",fontSize:12,fontFamily:"Tahoma, Arial, sans-serif",background:"#c0c0c0",color:"#000",border:"2px outset #fff",cursor:"pointer",textDecoration:"none"};return Dm?c.jsxs(c.Fragment,{children:[c.jsxs("button",{type:"button",style:s,onClick:()=>u(f=>!f),"aria-pressed":r,children:[r?c.jsx(zp,{size:14}):c.jsx(gc,{size:14})," ",r?"Parar a vinheta":"Tocar a vinheta"]}),r&&c.jsx("iframe",{title:"Vinheta do The Office",src:`https://www.youtube-nocookie.com/embed/${Zi}?autoplay=1&loop=1&playlist=${Zi}`,allow:"autoplay; encrypted-media",style:{position:"fixed",width:1,height:1,left:-10,bottom:-10,border:0,opacity:0}})]}):c.jsxs("a",{href:`https://www.youtube.com/watch?v=${Zi}`,target:"_blank",rel:"noopener noreferrer",style:s,title:"Abre a vinheta no YouTube",children:[c.jsx(gc,{size:14})," Vinheta (abre no YouTube)"]})}function Lm(){const[r,u]=G.useState("splash"),[s,f]=G.useState(null),[d,g]=G.useState(""),[S,j]=G.useState(2),[v,k]=G.useState("natal");G.useEffect(()=>{if(r==="splash"){const E=setTimeout(()=>{u("choice")},11e3);return()=>clearTimeout(E)}if(r==="generating"){const E=setTimeout(()=>{u("result")},1800);return()=>clearTimeout(E)}},[r]);const N=E=>{const P={...E,ocasiao:E.ocasiao??v};j(Wp(P.vibeCheck)),f(P),g(em(P)),u("generating")},T=()=>{u("choice"),f(null),g("")};return c.jsxs(c.Fragment,{children:[r!=="splash"&&c.jsx(Om,{}),r==="splash"&&c.jsx(Jf,{}),r==="choice"&&c.jsx(nm,{ocasiao:v,onOcasiaoChange:k,onQuickSetup:()=>u("quick-setup"),onFullSetup:()=>u("full-setup")}),r==="quick-setup"&&c.jsx(lm,{ocasiao:v,onGenerate:N,onBack:()=>u("choice")}),r==="full-setup"&&c.jsx(um,{ocasiao:v,onGenerate:N,onBack:()=>u("choice")}),r==="generating"&&c.jsx(cm,{acidLevel:S}),r==="result"&&c.jsx(Rm,{message:d,messageData:s,onRegenerate:E=>N(E||s),onRestart:T})]})}Kf.createRoot(document.getElementById("root")).render(c.jsx(Vf.StrictMode,{children:c.jsx(Lm,{})}));
