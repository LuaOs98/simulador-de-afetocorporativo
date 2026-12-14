(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))p(d);new MutationObserver(d=>{for(const g of d)if(g.type==="childList")for(const k of g.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&p(k)}).observe(document,{childList:!0,subtree:!0});function l(d){const g={};return d.integrity&&(g.integrity=d.integrity),d.referrerPolicy&&(g.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?g.credentials="include":d.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function p(d){if(d.ep)return;d.ep=!0;const g=l(d);fetch(d.href,g)}})();function mc(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Bi={exports:{}},Mo={},Vi={exports:{}},re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ju;function Ff(){if(Ju)return re;Ju=1;var a=Symbol.for("react.element"),u=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),k=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),T=Symbol.iterator;function E(x){return x===null||typeof x!="object"?null:(x=T&&x[T]||x["@@iterator"],typeof x=="function"?x:null)}var P={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,V={};function R(x,F,ne){this.props=x,this.context=F,this.refs=V,this.updater=ne||P}R.prototype.isReactComponent={},R.prototype.setState=function(x,F){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,F,"setState")},R.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function ae(){}ae.prototype=R.prototype;function ee(x,F,ne){this.props=x,this.context=F,this.refs=V,this.updater=ne||P}var ie=ee.prototype=new ae;ie.constructor=ee,H(ie,R.prototype),ie.isPureReactComponent=!0;var oe=Array.isArray,Y=Object.prototype.hasOwnProperty,Z={current:null},J={key:!0,ref:!0,__self:!0,__source:!0};function ue(x,F,ne){var le,de={},fe=null,xe=null;if(F!=null)for(le in F.ref!==void 0&&(xe=F.ref),F.key!==void 0&&(fe=""+F.key),F)Y.call(F,le)&&!J.hasOwnProperty(le)&&(de[le]=F[le]);var me=arguments.length-2;if(me===1)de.children=ne;else if(1<me){for(var be=Array(me),nt=0;nt<me;nt++)be[nt]=arguments[nt+2];de.children=be}if(x&&x.defaultProps)for(le in me=x.defaultProps,me)de[le]===void 0&&(de[le]=me[le]);return{$$typeof:a,type:x,key:fe,ref:xe,props:de,_owner:Z.current}}function se(x,F){return{$$typeof:a,type:x.type,key:F,ref:x.ref,props:x.props,_owner:x._owner}}function Se(x){return typeof x=="object"&&x!==null&&x.$$typeof===a}function Ue(x){var F={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(ne){return F[ne]})}var lt=/\/+/g;function Qe(x,F){return typeof x=="object"&&x!==null&&x.key!=null?Ue(""+x.key):F.toString(36)}function te(x,F,ne,le,de){var fe=typeof x;(fe==="undefined"||fe==="boolean")&&(x=null);var xe=!1;if(x===null)xe=!0;else switch(fe){case"string":case"number":xe=!0;break;case"object":switch(x.$$typeof){case a:case u:xe=!0}}if(xe)return xe=x,de=de(xe),x=le===""?"."+Qe(xe,0):le,oe(de)?(ne="",x!=null&&(ne=x.replace(lt,"$&/")+"/"),te(de,F,ne,"",function(nt){return nt})):de!=null&&(Se(de)&&(de=se(de,ne+(!de.key||xe&&xe.key===de.key?"":(""+de.key).replace(lt,"$&/")+"/")+x)),F.push(de)),1;if(xe=0,le=le===""?".":le+":",oe(x))for(var me=0;me<x.length;me++){fe=x[me];var be=le+Qe(fe,me);xe+=te(fe,F,ne,be,de)}else if(be=E(x),typeof be=="function")for(x=be.call(x),me=0;!(fe=x.next()).done;)fe=fe.value,be=le+Qe(fe,me++),xe+=te(fe,F,ne,be,de);else if(fe==="object")throw F=String(x),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.");return xe}function ge(x,F,ne){if(x==null)return x;var le=[],de=0;return te(x,le,"","",function(fe){return F.call(ne,fe,de++)}),le}function Ye(x){if(x._status===-1){var F=x._result;F=F(),F.then(function(ne){(x._status===0||x._status===-1)&&(x._status=1,x._result=ne)},function(ne){(x._status===0||x._status===-1)&&(x._status=2,x._result=ne)}),x._status===-1&&(x._status=0,x._result=F)}if(x._status===1)return x._result.default;throw x._result}var Ee={current:null},D={transition:null},G={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:D,ReactCurrentOwner:Z};function I(){throw Error("act(...) is not supported in production builds of React.")}return re.Children={map:ge,forEach:function(x,F,ne){ge(x,function(){F.apply(this,arguments)},ne)},count:function(x){var F=0;return ge(x,function(){F++}),F},toArray:function(x){return ge(x,function(F){return F})||[]},only:function(x){if(!Se(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},re.Component=R,re.Fragment=l,re.Profiler=d,re.PureComponent=ee,re.StrictMode=p,re.Suspense=w,re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,re.act=I,re.cloneElement=function(x,F,ne){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var le=H({},x.props),de=x.key,fe=x.ref,xe=x._owner;if(F!=null){if(F.ref!==void 0&&(fe=F.ref,xe=Z.current),F.key!==void 0&&(de=""+F.key),x.type&&x.type.defaultProps)var me=x.type.defaultProps;for(be in F)Y.call(F,be)&&!J.hasOwnProperty(be)&&(le[be]=F[be]===void 0&&me!==void 0?me[be]:F[be])}var be=arguments.length-2;if(be===1)le.children=ne;else if(1<be){me=Array(be);for(var nt=0;nt<be;nt++)me[nt]=arguments[nt+2];le.children=me}return{$$typeof:a,type:x.type,key:de,ref:fe,props:le,_owner:xe}},re.createContext=function(x){return x={$$typeof:k,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:g,_context:x},x.Consumer=x},re.createElement=ue,re.createFactory=function(x){var F=ue.bind(null,x);return F.type=x,F},re.createRef=function(){return{current:null}},re.forwardRef=function(x){return{$$typeof:j,render:x}},re.isValidElement=Se,re.lazy=function(x){return{$$typeof:M,_payload:{_status:-1,_result:x},_init:Ye}},re.memo=function(x,F){return{$$typeof:S,type:x,compare:F===void 0?null:F}},re.startTransition=function(x){var F=D.transition;D.transition={};try{x()}finally{D.transition=F}},re.unstable_act=I,re.useCallback=function(x,F){return Ee.current.useCallback(x,F)},re.useContext=function(x){return Ee.current.useContext(x)},re.useDebugValue=function(){},re.useDeferredValue=function(x){return Ee.current.useDeferredValue(x)},re.useEffect=function(x,F){return Ee.current.useEffect(x,F)},re.useId=function(){return Ee.current.useId()},re.useImperativeHandle=function(x,F,ne){return Ee.current.useImperativeHandle(x,F,ne)},re.useInsertionEffect=function(x,F){return Ee.current.useInsertionEffect(x,F)},re.useLayoutEffect=function(x,F){return Ee.current.useLayoutEffect(x,F)},re.useMemo=function(x,F){return Ee.current.useMemo(x,F)},re.useReducer=function(x,F,ne){return Ee.current.useReducer(x,F,ne)},re.useRef=function(x){return Ee.current.useRef(x)},re.useState=function(x){return Ee.current.useState(x)},re.useSyncExternalStore=function(x,F,ne){return Ee.current.useSyncExternalStore(x,F,ne)},re.useTransition=function(){return Ee.current.useTransition()},re.version="18.3.1",re}var Zu;function Ji(){return Zu||(Zu=1,Vi.exports=Ff()),Vi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ec;function zf(){if(ec)return Mo;ec=1;var a=Ji(),u=Symbol.for("react.element"),l=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,d=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function k(j,w,S){var M,T={},E=null,P=null;S!==void 0&&(E=""+S),w.key!==void 0&&(E=""+w.key),w.ref!==void 0&&(P=w.ref);for(M in w)p.call(w,M)&&!g.hasOwnProperty(M)&&(T[M]=w[M]);if(j&&j.defaultProps)for(M in w=j.defaultProps,w)T[M]===void 0&&(T[M]=w[M]);return{$$typeof:u,type:j,key:E,ref:P,props:T,_owner:d.current}}return Mo.Fragment=l,Mo.jsx=k,Mo.jsxs=k,Mo}var tc;function Mf(){return tc||(tc=1,Bi.exports=zf()),Bi.exports}var c=Mf(),X=Ji();const Af=mc(X);var Br={},$i={exports:{}},tt={},Ui={exports:{}},Qi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nc;function _f(){return nc||(nc=1,(function(a){function u(D,G){var I=D.length;D.push(G);e:for(;0<I;){var x=I-1>>>1,F=D[x];if(0<d(F,G))D[x]=G,D[I]=F,I=x;else break e}}function l(D){return D.length===0?null:D[0]}function p(D){if(D.length===0)return null;var G=D[0],I=D.pop();if(I!==G){D[0]=I;e:for(var x=0,F=D.length,ne=F>>>1;x<ne;){var le=2*(x+1)-1,de=D[le],fe=le+1,xe=D[fe];if(0>d(de,I))fe<F&&0>d(xe,de)?(D[x]=xe,D[fe]=I,x=fe):(D[x]=de,D[le]=I,x=le);else if(fe<F&&0>d(xe,I))D[x]=xe,D[fe]=I,x=fe;else break e}}return G}function d(D,G){var I=D.sortIndex-G.sortIndex;return I!==0?I:D.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;a.unstable_now=function(){return g.now()}}else{var k=Date,j=k.now();a.unstable_now=function(){return k.now()-j}}var w=[],S=[],M=1,T=null,E=3,P=!1,H=!1,V=!1,R=typeof setTimeout=="function"?setTimeout:null,ae=typeof clearTimeout=="function"?clearTimeout:null,ee=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ie(D){for(var G=l(S);G!==null;){if(G.callback===null)p(S);else if(G.startTime<=D)p(S),G.sortIndex=G.expirationTime,u(w,G);else break;G=l(S)}}function oe(D){if(V=!1,ie(D),!H)if(l(w)!==null)H=!0,Ye(Y);else{var G=l(S);G!==null&&Ee(oe,G.startTime-D)}}function Y(D,G){H=!1,V&&(V=!1,ae(ue),ue=-1),P=!0;var I=E;try{for(ie(G),T=l(w);T!==null&&(!(T.expirationTime>G)||D&&!Ue());){var x=T.callback;if(typeof x=="function"){T.callback=null,E=T.priorityLevel;var F=x(T.expirationTime<=G);G=a.unstable_now(),typeof F=="function"?T.callback=F:T===l(w)&&p(w),ie(G)}else p(w);T=l(w)}if(T!==null)var ne=!0;else{var le=l(S);le!==null&&Ee(oe,le.startTime-G),ne=!1}return ne}finally{T=null,E=I,P=!1}}var Z=!1,J=null,ue=-1,se=5,Se=-1;function Ue(){return!(a.unstable_now()-Se<se)}function lt(){if(J!==null){var D=a.unstable_now();Se=D;var G=!0;try{G=J(!0,D)}finally{G?Qe():(Z=!1,J=null)}}else Z=!1}var Qe;if(typeof ee=="function")Qe=function(){ee(lt)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,ge=te.port2;te.port1.onmessage=lt,Qe=function(){ge.postMessage(null)}}else Qe=function(){R(lt,0)};function Ye(D){J=D,Z||(Z=!0,Qe())}function Ee(D,G){ue=R(function(){D(a.unstable_now())},G)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(D){D.callback=null},a.unstable_continueExecution=function(){H||P||(H=!0,Ye(Y))},a.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):se=0<D?Math.floor(1e3/D):5},a.unstable_getCurrentPriorityLevel=function(){return E},a.unstable_getFirstCallbackNode=function(){return l(w)},a.unstable_next=function(D){switch(E){case 1:case 2:case 3:var G=3;break;default:G=E}var I=E;E=G;try{return D()}finally{E=I}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(D,G){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var I=E;E=D;try{return G()}finally{E=I}},a.unstable_scheduleCallback=function(D,G,I){var x=a.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?x+I:x):I=x,D){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=I+F,D={id:M++,callback:G,priorityLevel:D,startTime:I,expirationTime:F,sortIndex:-1},I>x?(D.sortIndex=I,u(S,D),l(w)===null&&D===l(S)&&(V?(ae(ue),ue=-1):V=!0,Ee(oe,I-x))):(D.sortIndex=F,u(w,D),H||P||(H=!0,Ye(Y))),D},a.unstable_shouldYield=Ue,a.unstable_wrapCallback=function(D){var G=E;return function(){var I=E;E=G;try{return D.apply(this,arguments)}finally{E=I}}}})(Qi)),Qi}var oc;function Pf(){return oc||(oc=1,Ui.exports=_f()),Ui.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rc;function Rf(){if(rc)return tt;rc=1;var a=Ji(),u=Pf();function l(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,d={};function g(e,t){k(e,t),k(e+"Capture",t)}function k(e,t){for(d[e]=t,e=0;e<t.length;e++)p.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,M={},T={};function E(e){return w.call(T,e)?!0:w.call(M,e)?!1:S.test(e)?T[e]=!0:(M[e]=!0,!1)}function P(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function H(e,t,n,o){if(t===null||typeof t>"u"||P(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function V(e,t,n,o,r,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new V(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new V(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new V(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new V(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new V(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new V(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new V(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new V(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new V(e,5,!1,e.toLowerCase(),null,!1,!1)});var ae=/[\-:]([a-z])/g;function ee(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ae,ee);R[t]=new V(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ae,ee);R[t]=new V(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ae,ee);R[t]=new V(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new V(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new V("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new V(e,1,!1,e.toLowerCase(),null,!0,!0)});function ie(e,t,n,o){var r=R.hasOwnProperty(t)?R[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(H(t,n,r,o)&&(n=null),o||r===null?E(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,o=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var oe=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),Z=Symbol.for("react.portal"),J=Symbol.for("react.fragment"),ue=Symbol.for("react.strict_mode"),se=Symbol.for("react.profiler"),Se=Symbol.for("react.provider"),Ue=Symbol.for("react.context"),lt=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),te=Symbol.for("react.suspense_list"),ge=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Ee=Symbol.for("react.offscreen"),D=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var I=Object.assign,x;function F(e){if(x===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var ne=!1;function le(e,t){if(!e||ne)return"";ne=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(b){var o=b}Reflect.construct(e,[],t)}else{try{t.call()}catch(b){o=b}e.call(t.prototype)}else{try{throw Error()}catch(b){o=b}e()}}catch(b){if(b&&o&&typeof b.stack=="string"){for(var r=b.stack.split(`
`),i=o.stack.split(`
`),s=r.length-1,f=i.length-1;1<=s&&0<=f&&r[s]!==i[f];)f--;for(;1<=s&&0<=f;s--,f--)if(r[s]!==i[f]){if(s!==1||f!==1)do if(s--,f--,0>f||r[s]!==i[f]){var m=`
`+r[s].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=s&&0<=f);break}}}finally{ne=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?F(e):""}function de(e){switch(e.tag){case 5:return F(e.type);case 16:return F("Lazy");case 13:return F("Suspense");case 19:return F("SuspenseList");case 0:case 2:case 15:return e=le(e.type,!1),e;case 11:return e=le(e.type.render,!1),e;case 1:return e=le(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case J:return"Fragment";case Z:return"Portal";case se:return"Profiler";case ue:return"StrictMode";case Qe:return"Suspense";case te:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ue:return(e.displayName||"Context")+".Consumer";case Se:return(e._context.displayName||"Context")+".Provider";case lt:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ge:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function xe(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===ue?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function me(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function be(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function nt(e){var t=be(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){o=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(s){o=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _o(e){e._valueTracker||(e._valueTracker=nt(e))}function rl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=be(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Po(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Yr(e,t){var n=t.checked;return I({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function al(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=me(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function il(e,t){t=t.checked,t!=null&&ie(e,"checked",t,!1)}function Kr(e,t){il(e,t);var n=me(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Xr(e,t.type,n):t.hasOwnProperty("defaultValue")&&Xr(e,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ll(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Xr(e,t,n){(t!=="number"||Po(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var $n=Array.isArray;function xn(e,t,n,o){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&o&&(e[n].defaultSelected=!0)}else{for(n=""+me(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Jr(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(l(91));return I({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function sl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(l(92));if($n(n)){if(1<n.length)throw Error(l(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:me(n)}}function ul(e,t){var n=me(t.value),o=me(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function cl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function dl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Zr(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?dl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ro,fl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ro=Ro||document.createElement("div"),Ro.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ro.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Un(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Qn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ac=["Webkit","ms","Moz","O"];Object.keys(Qn).forEach(function(e){Ac.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Qn[t]=Qn[e]})});function pl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Qn.hasOwnProperty(e)&&Qn[e]?(""+t).trim():t+"px"}function ml(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,r=pl(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,r):e[n]=r}}var _c=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ea(e,t){if(t){if(_c[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(l(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(l(61))}if(t.style!=null&&typeof t.style!="object")throw Error(l(62))}}function ta(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var na=null;function oa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ra=null,vn=null,yn=null;function hl(e){if(e=ho(e)){if(typeof ra!="function")throw Error(l(280));var t=e.stateNode;t&&(t=or(t),ra(e.stateNode,e.type,t))}}function gl(e){vn?yn?yn.push(e):yn=[e]:vn=e}function xl(){if(vn){var e=vn,t=yn;if(yn=vn=null,hl(e),t)for(e=0;e<t.length;e++)hl(t[e])}}function vl(e,t){return e(t)}function yl(){}var aa=!1;function wl(e,t,n){if(aa)return e(t,n);aa=!0;try{return vl(e,t,n)}finally{aa=!1,(vn!==null||yn!==null)&&(yl(),xl())}}function Wn(e,t){var n=e.stateNode;if(n===null)return null;var o=or(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var ia=!1;if(j)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){ia=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{ia=!1}function Pc(e,t,n,o,r,i,s,f,m){var b=Array.prototype.slice.call(arguments,3);try{t.apply(n,b)}catch(z){this.onError(z)}}var Yn=!1,To=null,Do=!1,la=null,Rc={onError:function(e){Yn=!0,To=e}};function Tc(e,t,n,o,r,i,s,f,m){Yn=!1,To=null,Pc.apply(Rc,arguments)}function Dc(e,t,n,o,r,i,s,f,m){if(Tc.apply(this,arguments),Yn){if(Yn){var b=To;Yn=!1,To=null}else throw Error(l(198));Do||(Do=!0,la=b)}}function nn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function bl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function kl(e){if(nn(e)!==e)throw Error(l(188))}function Lc(e){var t=e.alternate;if(!t){if(t=nn(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,o=t;;){var r=n.return;if(r===null)break;var i=r.alternate;if(i===null){if(o=r.return,o!==null){n=o;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===n)return kl(r),e;if(i===o)return kl(r),t;i=i.sibling}throw Error(l(188))}if(n.return!==o.return)n=r,o=i;else{for(var s=!1,f=r.child;f;){if(f===n){s=!0,n=r,o=i;break}if(f===o){s=!0,o=r,n=i;break}f=f.sibling}if(!s){for(f=i.child;f;){if(f===n){s=!0,n=i,o=r;break}if(f===o){s=!0,o=i,n=r;break}f=f.sibling}if(!s)throw Error(l(189))}}if(n.alternate!==o)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function Sl(e){return e=Lc(e),e!==null?jl(e):null}function jl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=jl(e);if(t!==null)return t;e=e.sibling}return null}var Cl=u.unstable_scheduleCallback,El=u.unstable_cancelCallback,Oc=u.unstable_shouldYield,Ic=u.unstable_requestPaint,Fe=u.unstable_now,qc=u.unstable_getCurrentPriorityLevel,sa=u.unstable_ImmediatePriority,Nl=u.unstable_UserBlockingPriority,Lo=u.unstable_NormalPriority,Hc=u.unstable_LowPriority,Fl=u.unstable_IdlePriority,Oo=null,kt=null;function Bc(e){if(kt&&typeof kt.onCommitFiberRoot=="function")try{kt.onCommitFiberRoot(Oo,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Uc,Vc=Math.log,$c=Math.LN2;function Uc(e){return e>>>=0,e===0?32:31-(Vc(e)/$c|0)|0}var Io=64,qo=4194304;function Kn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ho(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,r=e.suspendedLanes,i=e.pingedLanes,s=n&268435455;if(s!==0){var f=s&~r;f!==0?o=Kn(f):(i&=s,i!==0&&(o=Kn(i)))}else s=n&~r,s!==0?o=Kn(s):i!==0&&(o=Kn(i));if(o===0)return 0;if(t!==0&&t!==o&&(t&r)===0&&(r=o&-o,i=t&-t,r>=i||r===16&&(i&4194240)!==0))return t;if((o&4)!==0&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-ht(t),r=1<<n,o|=e[n],t&=~r;return o}function Qc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wc(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-ht(i),f=1<<s,m=r[s];m===-1?((f&n)===0||(f&o)!==0)&&(r[s]=Qc(f,t)):m<=t&&(e.expiredLanes|=f),i&=~f}}function ua(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zl(){var e=Io;return Io<<=1,(Io&4194240)===0&&(Io=64),e}function ca(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Xn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function Gc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-ht(n),i=1<<r;t[r]=0,o[r]=-1,e[r]=-1,n&=~i}}function da(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-ht(n),r=1<<o;r&t|e[o]&t&&(e[o]|=t),n&=~r}}var he=0;function Ml(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Al,fa,_l,Pl,Rl,pa=!1,Bo=[],Dt=null,Lt=null,Ot=null,Jn=new Map,Zn=new Map,It=[],Yc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tl(e,t){switch(e){case"focusin":case"focusout":Dt=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":Ot=null;break;case"pointerover":case"pointerout":Jn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(t.pointerId)}}function eo(e,t,n,o,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:i,targetContainers:[r]},t!==null&&(t=ho(t),t!==null&&fa(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Kc(e,t,n,o,r){switch(t){case"focusin":return Dt=eo(Dt,e,t,n,o,r),!0;case"dragenter":return Lt=eo(Lt,e,t,n,o,r),!0;case"mouseover":return Ot=eo(Ot,e,t,n,o,r),!0;case"pointerover":var i=r.pointerId;return Jn.set(i,eo(Jn.get(i)||null,e,t,n,o,r)),!0;case"gotpointercapture":return i=r.pointerId,Zn.set(i,eo(Zn.get(i)||null,e,t,n,o,r)),!0}return!1}function Dl(e){var t=on(e.target);if(t!==null){var n=nn(t);if(n!==null){if(t=n.tag,t===13){if(t=bl(n),t!==null){e.blockedOn=t,Rl(e.priority,function(){_l(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ha(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);na=o,n.target.dispatchEvent(o),na=null}else return t=ho(n),t!==null&&fa(t),e.blockedOn=n,!1;t.shift()}return!0}function Ll(e,t,n){Vo(e)&&n.delete(t)}function Xc(){pa=!1,Dt!==null&&Vo(Dt)&&(Dt=null),Lt!==null&&Vo(Lt)&&(Lt=null),Ot!==null&&Vo(Ot)&&(Ot=null),Jn.forEach(Ll),Zn.forEach(Ll)}function to(e,t){e.blockedOn===t&&(e.blockedOn=null,pa||(pa=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Xc)))}function no(e){function t(r){return to(r,e)}if(0<Bo.length){to(Bo[0],e);for(var n=1;n<Bo.length;n++){var o=Bo[n];o.blockedOn===e&&(o.blockedOn=null)}}for(Dt!==null&&to(Dt,e),Lt!==null&&to(Lt,e),Ot!==null&&to(Ot,e),Jn.forEach(t),Zn.forEach(t),n=0;n<It.length;n++)o=It[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<It.length&&(n=It[0],n.blockedOn===null);)Dl(n),n.blockedOn===null&&It.shift()}var wn=oe.ReactCurrentBatchConfig,$o=!0;function Jc(e,t,n,o){var r=he,i=wn.transition;wn.transition=null;try{he=1,ma(e,t,n,o)}finally{he=r,wn.transition=i}}function Zc(e,t,n,o){var r=he,i=wn.transition;wn.transition=null;try{he=4,ma(e,t,n,o)}finally{he=r,wn.transition=i}}function ma(e,t,n,o){if($o){var r=ha(e,t,n,o);if(r===null)_a(e,t,o,Uo,n),Tl(e,o);else if(Kc(r,e,t,n,o))o.stopPropagation();else if(Tl(e,o),t&4&&-1<Yc.indexOf(e)){for(;r!==null;){var i=ho(r);if(i!==null&&Al(i),i=ha(e,t,n,o),i===null&&_a(e,t,o,Uo,n),i===r)break;r=i}r!==null&&o.stopPropagation()}else _a(e,t,o,null,n)}}var Uo=null;function ha(e,t,n,o){if(Uo=null,e=oa(o),e=on(e),e!==null)if(t=nn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=bl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Uo=e,null}function Ol(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qc()){case sa:return 1;case Nl:return 4;case Lo:case Hc:return 16;case Fl:return 536870912;default:return 16}default:return 16}}var qt=null,ga=null,Qo=null;function Il(){if(Qo)return Qo;var e,t=ga,n=t.length,o,r="value"in qt?qt.value:qt.textContent,i=r.length;for(e=0;e<n&&t[e]===r[e];e++);var s=n-e;for(o=1;o<=s&&t[n-o]===r[i-o];o++);return Qo=r.slice(e,1<o?1-o:void 0)}function Wo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Go(){return!0}function ql(){return!1}function ot(e){function t(n,o,r,i,s){this._reactName=n,this._targetInst=r,this.type=o,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Go:ql,this.isPropagationStopped=ql,this}return I(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Go)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Go)},persist:function(){},isPersistent:Go}),t}var bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xa=ot(bn),oo=I({},bn,{view:0,detail:0}),ed=ot(oo),va,ya,ro,Yo=I({},oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ba,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ro&&(ro&&e.type==="mousemove"?(va=e.screenX-ro.screenX,ya=e.screenY-ro.screenY):ya=va=0,ro=e),va)},movementY:function(e){return"movementY"in e?e.movementY:ya}}),Hl=ot(Yo),td=I({},Yo,{dataTransfer:0}),nd=ot(td),od=I({},oo,{relatedTarget:0}),wa=ot(od),rd=I({},bn,{animationName:0,elapsedTime:0,pseudoElement:0}),ad=ot(rd),id=I({},bn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ld=ot(id),sd=I({},bn,{data:0}),Bl=ot(sd),ud={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=dd[e])?!!t[e]:!1}function ba(){return fd}var pd=I({},oo,{key:function(e){if(e.key){var t=ud[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ba,charCode:function(e){return e.type==="keypress"?Wo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),md=ot(pd),hd=I({},Yo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vl=ot(hd),gd=I({},oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ba}),xd=ot(gd),vd=I({},bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),yd=ot(vd),wd=I({},Yo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bd=ot(wd),kd=[9,13,27,32],ka=j&&"CompositionEvent"in window,ao=null;j&&"documentMode"in document&&(ao=document.documentMode);var Sd=j&&"TextEvent"in window&&!ao,$l=j&&(!ka||ao&&8<ao&&11>=ao),Ul=" ",Ql=!1;function Wl(e,t){switch(e){case"keyup":return kd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kn=!1;function jd(e,t){switch(e){case"compositionend":return Gl(t);case"keypress":return t.which!==32?null:(Ql=!0,Ul);case"textInput":return e=t.data,e===Ul&&Ql?null:e;default:return null}}function Cd(e,t){if(kn)return e==="compositionend"||!ka&&Wl(e,t)?(e=Il(),Qo=ga=qt=null,kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $l&&t.locale!=="ko"?null:t.data;default:return null}}var Ed={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ed[e.type]:t==="textarea"}function Kl(e,t,n,o){gl(o),t=er(t,"onChange"),0<t.length&&(n=new xa("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var io=null,lo=null;function Nd(e){ms(e,0)}function Ko(e){var t=Nn(e);if(rl(t))return e}function Fd(e,t){if(e==="change")return t}var Xl=!1;if(j){var Sa;if(j){var ja="oninput"in document;if(!ja){var Jl=document.createElement("div");Jl.setAttribute("oninput","return;"),ja=typeof Jl.oninput=="function"}Sa=ja}else Sa=!1;Xl=Sa&&(!document.documentMode||9<document.documentMode)}function Zl(){io&&(io.detachEvent("onpropertychange",es),lo=io=null)}function es(e){if(e.propertyName==="value"&&Ko(lo)){var t=[];Kl(t,lo,e,oa(e)),wl(Nd,t)}}function zd(e,t,n){e==="focusin"?(Zl(),io=t,lo=n,io.attachEvent("onpropertychange",es)):e==="focusout"&&Zl()}function Md(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ko(lo)}function Ad(e,t){if(e==="click")return Ko(t)}function _d(e,t){if(e==="input"||e==="change")return Ko(t)}function Pd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:Pd;function so(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var r=n[o];if(!w.call(t,r)||!gt(e[r],t[r]))return!1}return!0}function ts(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ns(e,t){var n=ts(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ts(n)}}function os(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?os(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rs(){for(var e=window,t=Po();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Po(e.document)}return t}function Ca(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Rd(e){var t=rs(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&os(n.ownerDocument.documentElement,n)){if(o!==null&&Ca(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,i=Math.min(o.start,r);o=o.end===void 0?i:Math.min(o.end,r),!e.extend&&i>o&&(r=o,o=i,i=r),r=ns(n,i);var s=ns(n,o);r&&s&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),i>o?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Td=j&&"documentMode"in document&&11>=document.documentMode,Sn=null,Ea=null,uo=null,Na=!1;function as(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Na||Sn==null||Sn!==Po(o)||(o=Sn,"selectionStart"in o&&Ca(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),uo&&so(uo,o)||(uo=o,o=er(Ea,"onSelect"),0<o.length&&(t=new xa("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=Sn)))}function Xo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var jn={animationend:Xo("Animation","AnimationEnd"),animationiteration:Xo("Animation","AnimationIteration"),animationstart:Xo("Animation","AnimationStart"),transitionend:Xo("Transition","TransitionEnd")},Fa={},is={};j&&(is=document.createElement("div").style,"AnimationEvent"in window||(delete jn.animationend.animation,delete jn.animationiteration.animation,delete jn.animationstart.animation),"TransitionEvent"in window||delete jn.transitionend.transition);function Jo(e){if(Fa[e])return Fa[e];if(!jn[e])return e;var t=jn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in is)return Fa[e]=t[n];return e}var ls=Jo("animationend"),ss=Jo("animationiteration"),us=Jo("animationstart"),cs=Jo("transitionend"),ds=new Map,fs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ht(e,t){ds.set(e,t),g(t,[e])}for(var za=0;za<fs.length;za++){var Ma=fs[za],Dd=Ma.toLowerCase(),Ld=Ma[0].toUpperCase()+Ma.slice(1);Ht(Dd,"on"+Ld)}Ht(ls,"onAnimationEnd"),Ht(ss,"onAnimationIteration"),Ht(us,"onAnimationStart"),Ht("dblclick","onDoubleClick"),Ht("focusin","onFocus"),Ht("focusout","onBlur"),Ht(cs,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Od=new Set("cancel close invalid load scroll toggle".split(" ").concat(co));function ps(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,Dc(o,t,void 0,e),e.currentTarget=null}function ms(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],r=o.event;o=o.listeners;e:{var i=void 0;if(t)for(var s=o.length-1;0<=s;s--){var f=o[s],m=f.instance,b=f.currentTarget;if(f=f.listener,m!==i&&r.isPropagationStopped())break e;ps(r,f,b),i=m}else for(s=0;s<o.length;s++){if(f=o[s],m=f.instance,b=f.currentTarget,f=f.listener,m!==i&&r.isPropagationStopped())break e;ps(r,f,b),i=m}}}if(Do)throw e=la,Do=!1,la=null,e}function ye(e,t){var n=t[Oa];n===void 0&&(n=t[Oa]=new Set);var o=e+"__bubble";n.has(o)||(hs(t,e,2,!1),n.add(o))}function Aa(e,t,n){var o=0;t&&(o|=4),hs(n,e,o,t)}var Zo="_reactListening"+Math.random().toString(36).slice(2);function fo(e){if(!e[Zo]){e[Zo]=!0,p.forEach(function(n){n!=="selectionchange"&&(Od.has(n)||Aa(n,!1,e),Aa(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Zo]||(t[Zo]=!0,Aa("selectionchange",!1,t))}}function hs(e,t,n,o){switch(Ol(t)){case 1:var r=Jc;break;case 4:r=Zc;break;default:r=ma}n=r.bind(null,t,n,e),r=void 0,!ia||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function _a(e,t,n,o,r){var i=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var f=o.stateNode.containerInfo;if(f===r||f.nodeType===8&&f.parentNode===r)break;if(s===4)for(s=o.return;s!==null;){var m=s.tag;if((m===3||m===4)&&(m=s.stateNode.containerInfo,m===r||m.nodeType===8&&m.parentNode===r))return;s=s.return}for(;f!==null;){if(s=on(f),s===null)return;if(m=s.tag,m===5||m===6){o=i=s;continue e}f=f.parentNode}}o=o.return}wl(function(){var b=i,z=oa(n),A=[];e:{var N=ds.get(e);if(N!==void 0){var L=xa,q=e;switch(e){case"keypress":if(Wo(n)===0)break e;case"keydown":case"keyup":L=md;break;case"focusin":q="focus",L=wa;break;case"focusout":q="blur",L=wa;break;case"beforeblur":case"afterblur":L=wa;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=Hl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=nd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=xd;break;case ls:case ss:case us:L=ad;break;case cs:L=yd;break;case"scroll":L=ed;break;case"wheel":L=bd;break;case"copy":case"cut":case"paste":L=ld;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=Vl}var B=(t&4)!==0,ze=!B&&e==="scroll",v=B?N!==null?N+"Capture":null:N;B=[];for(var h=b,y;h!==null;){y=h;var _=y.stateNode;if(y.tag===5&&_!==null&&(y=_,v!==null&&(_=Wn(h,v),_!=null&&B.push(po(h,_,y)))),ze)break;h=h.return}0<B.length&&(N=new L(N,q,null,n,z),A.push({event:N,listeners:B}))}}if((t&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",L=e==="mouseout"||e==="pointerout",N&&n!==na&&(q=n.relatedTarget||n.fromElement)&&(on(q)||q[Nt]))break e;if((L||N)&&(N=z.window===z?z:(N=z.ownerDocument)?N.defaultView||N.parentWindow:window,L?(q=n.relatedTarget||n.toElement,L=b,q=q?on(q):null,q!==null&&(ze=nn(q),q!==ze||q.tag!==5&&q.tag!==6)&&(q=null)):(L=null,q=b),L!==q)){if(B=Hl,_="onMouseLeave",v="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(B=Vl,_="onPointerLeave",v="onPointerEnter",h="pointer"),ze=L==null?N:Nn(L),y=q==null?N:Nn(q),N=new B(_,h+"leave",L,n,z),N.target=ze,N.relatedTarget=y,_=null,on(z)===b&&(B=new B(v,h+"enter",q,n,z),B.target=y,B.relatedTarget=ze,_=B),ze=_,L&&q)t:{for(B=L,v=q,h=0,y=B;y;y=Cn(y))h++;for(y=0,_=v;_;_=Cn(_))y++;for(;0<h-y;)B=Cn(B),h--;for(;0<y-h;)v=Cn(v),y--;for(;h--;){if(B===v||v!==null&&B===v.alternate)break t;B=Cn(B),v=Cn(v)}B=null}else B=null;L!==null&&gs(A,N,L,B,!1),q!==null&&ze!==null&&gs(A,ze,q,B,!0)}}e:{if(N=b?Nn(b):window,L=N.nodeName&&N.nodeName.toLowerCase(),L==="select"||L==="input"&&N.type==="file")var $=Fd;else if(Yl(N))if(Xl)$=_d;else{$=Md;var Q=zd}else(L=N.nodeName)&&L.toLowerCase()==="input"&&(N.type==="checkbox"||N.type==="radio")&&($=Ad);if($&&($=$(e,b))){Kl(A,$,n,z);break e}Q&&Q(e,N,b),e==="focusout"&&(Q=N._wrapperState)&&Q.controlled&&N.type==="number"&&Xr(N,"number",N.value)}switch(Q=b?Nn(b):window,e){case"focusin":(Yl(Q)||Q.contentEditable==="true")&&(Sn=Q,Ea=b,uo=null);break;case"focusout":uo=Ea=Sn=null;break;case"mousedown":Na=!0;break;case"contextmenu":case"mouseup":case"dragend":Na=!1,as(A,n,z);break;case"selectionchange":if(Td)break;case"keydown":case"keyup":as(A,n,z)}var W;if(ka)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else kn?Wl(e,n)&&(K="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(K="onCompositionStart");K&&($l&&n.locale!=="ko"&&(kn||K!=="onCompositionStart"?K==="onCompositionEnd"&&kn&&(W=Il()):(qt=z,ga="value"in qt?qt.value:qt.textContent,kn=!0)),Q=er(b,K),0<Q.length&&(K=new Bl(K,e,null,n,z),A.push({event:K,listeners:Q}),W?K.data=W:(W=Gl(n),W!==null&&(K.data=W)))),(W=Sd?jd(e,n):Cd(e,n))&&(b=er(b,"onBeforeInput"),0<b.length&&(z=new Bl("onBeforeInput","beforeinput",null,n,z),A.push({event:z,listeners:b}),z.data=W))}ms(A,t)})}function po(e,t,n){return{instance:e,listener:t,currentTarget:n}}function er(e,t){for(var n=t+"Capture",o=[];e!==null;){var r=e,i=r.stateNode;r.tag===5&&i!==null&&(r=i,i=Wn(e,n),i!=null&&o.unshift(po(e,i,r)),i=Wn(e,t),i!=null&&o.push(po(e,i,r))),e=e.return}return o}function Cn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function gs(e,t,n,o,r){for(var i=t._reactName,s=[];n!==null&&n!==o;){var f=n,m=f.alternate,b=f.stateNode;if(m!==null&&m===o)break;f.tag===5&&b!==null&&(f=b,r?(m=Wn(n,i),m!=null&&s.unshift(po(n,m,f))):r||(m=Wn(n,i),m!=null&&s.push(po(n,m,f)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Id=/\r\n?/g,qd=/\u0000|\uFFFD/g;function xs(e){return(typeof e=="string"?e:""+e).replace(Id,`
`).replace(qd,"")}function tr(e,t,n){if(t=xs(t),xs(e)!==t&&n)throw Error(l(425))}function nr(){}var Pa=null,Ra=null;function Ta(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Da=typeof setTimeout=="function"?setTimeout:void 0,Hd=typeof clearTimeout=="function"?clearTimeout:void 0,vs=typeof Promise=="function"?Promise:void 0,Bd=typeof queueMicrotask=="function"?queueMicrotask:typeof vs<"u"?function(e){return vs.resolve(null).then(e).catch(Vd)}:Da;function Vd(e){setTimeout(function(){throw e})}function La(e,t){var n=t,o=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(o===0){e.removeChild(r),no(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=r}while(n);no(t)}function Bt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ys(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var En=Math.random().toString(36).slice(2),St="__reactFiber$"+En,mo="__reactProps$"+En,Nt="__reactContainer$"+En,Oa="__reactEvents$"+En,$d="__reactListeners$"+En,Ud="__reactHandles$"+En;function on(e){var t=e[St];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ys(e);e!==null;){if(n=e[St])return n;e=ys(e)}return t}e=n,n=e.parentNode}return null}function ho(e){return e=e[St]||e[Nt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Nn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function or(e){return e[mo]||null}var Ia=[],Fn=-1;function Vt(e){return{current:e}}function we(e){0>Fn||(e.current=Ia[Fn],Ia[Fn]=null,Fn--)}function ve(e,t){Fn++,Ia[Fn]=e.current,e.current=t}var $t={},He=Vt($t),Ke=Vt(!1),rn=$t;function zn(e,t){var n=e.type.contextTypes;if(!n)return $t;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},i;for(i in n)r[i]=t[i];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Xe(e){return e=e.childContextTypes,e!=null}function rr(){we(Ke),we(He)}function ws(e,t,n){if(He.current!==$t)throw Error(l(168));ve(He,t),ve(Ke,n)}function bs(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(l(108,xe(e)||"Unknown",r));return I({},n,o)}function ar(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$t,rn=He.current,ve(He,e),ve(Ke,Ke.current),!0}function ks(e,t,n){var o=e.stateNode;if(!o)throw Error(l(169));n?(e=bs(e,t,rn),o.__reactInternalMemoizedMergedChildContext=e,we(Ke),we(He),ve(He,e)):we(Ke),ve(Ke,n)}var Ft=null,ir=!1,qa=!1;function Ss(e){Ft===null?Ft=[e]:Ft.push(e)}function Qd(e){ir=!0,Ss(e)}function Ut(){if(!qa&&Ft!==null){qa=!0;var e=0,t=he;try{var n=Ft;for(he=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}Ft=null,ir=!1}catch(r){throw Ft!==null&&(Ft=Ft.slice(e+1)),Cl(sa,Ut),r}finally{he=t,qa=!1}}return null}var Mn=[],An=0,lr=null,sr=0,st=[],ut=0,an=null,zt=1,Mt="";function ln(e,t){Mn[An++]=sr,Mn[An++]=lr,lr=e,sr=t}function js(e,t,n){st[ut++]=zt,st[ut++]=Mt,st[ut++]=an,an=e;var o=zt;e=Mt;var r=32-ht(o)-1;o&=~(1<<r),n+=1;var i=32-ht(t)+r;if(30<i){var s=r-r%5;i=(o&(1<<s)-1).toString(32),o>>=s,r-=s,zt=1<<32-ht(t)+r|n<<r|o,Mt=i+e}else zt=1<<i|n<<r|o,Mt=e}function Ha(e){e.return!==null&&(ln(e,1),js(e,1,0))}function Ba(e){for(;e===lr;)lr=Mn[--An],Mn[An]=null,sr=Mn[--An],Mn[An]=null;for(;e===an;)an=st[--ut],st[ut]=null,Mt=st[--ut],st[ut]=null,zt=st[--ut],st[ut]=null}var rt=null,at=null,ke=!1,xt=null;function Cs(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Es(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,at=Bt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=an!==null?{id:zt,overflow:Mt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rt=e,at=null,!0):!1;default:return!1}}function Va(e){return(e.mode&1)!==0&&(e.flags&128)===0}function $a(e){if(ke){var t=at;if(t){var n=t;if(!Es(e,t)){if(Va(e))throw Error(l(418));t=Bt(n.nextSibling);var o=rt;t&&Es(e,t)?Cs(o,n):(e.flags=e.flags&-4097|2,ke=!1,rt=e)}}else{if(Va(e))throw Error(l(418));e.flags=e.flags&-4097|2,ke=!1,rt=e}}}function Ns(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function ur(e){if(e!==rt)return!1;if(!ke)return Ns(e),ke=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ta(e.type,e.memoizedProps)),t&&(t=at)){if(Va(e))throw Fs(),Error(l(418));for(;t;)Cs(e,t),t=Bt(t.nextSibling)}if(Ns(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){at=Bt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}at=null}}else at=rt?Bt(e.stateNode.nextSibling):null;return!0}function Fs(){for(var e=at;e;)e=Bt(e.nextSibling)}function _n(){at=rt=null,ke=!1}function Ua(e){xt===null?xt=[e]:xt.push(e)}var Wd=oe.ReactCurrentBatchConfig;function go(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(l(309));var o=n.stateNode}if(!o)throw Error(l(147,e));var r=o,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var f=r.refs;s===null?delete f[i]:f[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(l(284));if(!n._owner)throw Error(l(290,e))}return e}function cr(e,t){throw e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zs(e){var t=e._init;return t(e._payload)}function Ms(e){function t(v,h){if(e){var y=v.deletions;y===null?(v.deletions=[h],v.flags|=16):y.push(h)}}function n(v,h){if(!e)return null;for(;h!==null;)t(v,h),h=h.sibling;return null}function o(v,h){for(v=new Map;h!==null;)h.key!==null?v.set(h.key,h):v.set(h.index,h),h=h.sibling;return v}function r(v,h){return v=Zt(v,h),v.index=0,v.sibling=null,v}function i(v,h,y){return v.index=y,e?(y=v.alternate,y!==null?(y=y.index,y<h?(v.flags|=2,h):y):(v.flags|=2,h)):(v.flags|=1048576,h)}function s(v){return e&&v.alternate===null&&(v.flags|=2),v}function f(v,h,y,_){return h===null||h.tag!==6?(h=Di(y,v.mode,_),h.return=v,h):(h=r(h,y),h.return=v,h)}function m(v,h,y,_){var $=y.type;return $===J?z(v,h,y.props.children,_,y.key):h!==null&&(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&zs($)===h.type)?(_=r(h,y.props),_.ref=go(v,h,y),_.return=v,_):(_=Rr(y.type,y.key,y.props,null,v.mode,_),_.ref=go(v,h,y),_.return=v,_)}function b(v,h,y,_){return h===null||h.tag!==4||h.stateNode.containerInfo!==y.containerInfo||h.stateNode.implementation!==y.implementation?(h=Li(y,v.mode,_),h.return=v,h):(h=r(h,y.children||[]),h.return=v,h)}function z(v,h,y,_,$){return h===null||h.tag!==7?(h=hn(y,v.mode,_,$),h.return=v,h):(h=r(h,y),h.return=v,h)}function A(v,h,y){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Di(""+h,v.mode,y),h.return=v,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Y:return y=Rr(h.type,h.key,h.props,null,v.mode,y),y.ref=go(v,null,h),y.return=v,y;case Z:return h=Li(h,v.mode,y),h.return=v,h;case Ye:var _=h._init;return A(v,_(h._payload),y)}if($n(h)||G(h))return h=hn(h,v.mode,y,null),h.return=v,h;cr(v,h)}return null}function N(v,h,y,_){var $=h!==null?h.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return $!==null?null:f(v,h,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Y:return y.key===$?m(v,h,y,_):null;case Z:return y.key===$?b(v,h,y,_):null;case Ye:return $=y._init,N(v,h,$(y._payload),_)}if($n(y)||G(y))return $!==null?null:z(v,h,y,_,null);cr(v,y)}return null}function L(v,h,y,_,$){if(typeof _=="string"&&_!==""||typeof _=="number")return v=v.get(y)||null,f(h,v,""+_,$);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Y:return v=v.get(_.key===null?y:_.key)||null,m(h,v,_,$);case Z:return v=v.get(_.key===null?y:_.key)||null,b(h,v,_,$);case Ye:var Q=_._init;return L(v,h,y,Q(_._payload),$)}if($n(_)||G(_))return v=v.get(y)||null,z(h,v,_,$,null);cr(h,_)}return null}function q(v,h,y,_){for(var $=null,Q=null,W=h,K=h=0,Le=null;W!==null&&K<y.length;K++){W.index>K?(Le=W,W=null):Le=W.sibling;var pe=N(v,W,y[K],_);if(pe===null){W===null&&(W=Le);break}e&&W&&pe.alternate===null&&t(v,W),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe,W=Le}if(K===y.length)return n(v,W),ke&&ln(v,K),$;if(W===null){for(;K<y.length;K++)W=A(v,y[K],_),W!==null&&(h=i(W,h,K),Q===null?$=W:Q.sibling=W,Q=W);return ke&&ln(v,K),$}for(W=o(v,W);K<y.length;K++)Le=L(W,v,K,y[K],_),Le!==null&&(e&&Le.alternate!==null&&W.delete(Le.key===null?K:Le.key),h=i(Le,h,K),Q===null?$=Le:Q.sibling=Le,Q=Le);return e&&W.forEach(function(en){return t(v,en)}),ke&&ln(v,K),$}function B(v,h,y,_){var $=G(y);if(typeof $!="function")throw Error(l(150));if(y=$.call(y),y==null)throw Error(l(151));for(var Q=$=null,W=h,K=h=0,Le=null,pe=y.next();W!==null&&!pe.done;K++,pe=y.next()){W.index>K?(Le=W,W=null):Le=W.sibling;var en=N(v,W,pe.value,_);if(en===null){W===null&&(W=Le);break}e&&W&&en.alternate===null&&t(v,W),h=i(en,h,K),Q===null?$=en:Q.sibling=en,Q=en,W=Le}if(pe.done)return n(v,W),ke&&ln(v,K),$;if(W===null){for(;!pe.done;K++,pe=y.next())pe=A(v,pe.value,_),pe!==null&&(h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return ke&&ln(v,K),$}for(W=o(v,W);!pe.done;K++,pe=y.next())pe=L(W,v,K,pe.value,_),pe!==null&&(e&&pe.alternate!==null&&W.delete(pe.key===null?K:pe.key),h=i(pe,h,K),Q===null?$=pe:Q.sibling=pe,Q=pe);return e&&W.forEach(function(Nf){return t(v,Nf)}),ke&&ln(v,K),$}function ze(v,h,y,_){if(typeof y=="object"&&y!==null&&y.type===J&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Y:e:{for(var $=y.key,Q=h;Q!==null;){if(Q.key===$){if($=y.type,$===J){if(Q.tag===7){n(v,Q.sibling),h=r(Q,y.props.children),h.return=v,v=h;break e}}else if(Q.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ye&&zs($)===Q.type){n(v,Q.sibling),h=r(Q,y.props),h.ref=go(v,Q,y),h.return=v,v=h;break e}n(v,Q);break}else t(v,Q);Q=Q.sibling}y.type===J?(h=hn(y.props.children,v.mode,_,y.key),h.return=v,v=h):(_=Rr(y.type,y.key,y.props,null,v.mode,_),_.ref=go(v,h,y),_.return=v,v=_)}return s(v);case Z:e:{for(Q=y.key;h!==null;){if(h.key===Q)if(h.tag===4&&h.stateNode.containerInfo===y.containerInfo&&h.stateNode.implementation===y.implementation){n(v,h.sibling),h=r(h,y.children||[]),h.return=v,v=h;break e}else{n(v,h);break}else t(v,h);h=h.sibling}h=Li(y,v.mode,_),h.return=v,v=h}return s(v);case Ye:return Q=y._init,ze(v,h,Q(y._payload),_)}if($n(y))return q(v,h,y,_);if(G(y))return B(v,h,y,_);cr(v,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,h!==null&&h.tag===6?(n(v,h.sibling),h=r(h,y),h.return=v,v=h):(n(v,h),h=Di(y,v.mode,_),h.return=v,v=h),s(v)):n(v,h)}return ze}var Pn=Ms(!0),As=Ms(!1),dr=Vt(null),fr=null,Rn=null,Qa=null;function Wa(){Qa=Rn=fr=null}function Ga(e){var t=dr.current;we(dr),e._currentValue=t}function Ya(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function Tn(e,t){fr=e,Qa=Rn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Qa!==e)if(e={context:e,memoizedValue:t,next:null},Rn===null){if(fr===null)throw Error(l(308));Rn=e,fr.dependencies={lanes:0,firstContext:e}}else Rn=Rn.next=e;return t}var sn=null;function Ka(e){sn===null?sn=[e]:sn.push(e)}function _s(e,t,n,o){var r=t.interleaved;return r===null?(n.next=n,Ka(t)):(n.next=r.next,r.next=n),t.interleaved=n,At(e,o)}function At(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Qt=!1;function Xa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ps(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _t(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wt(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ce&2)!==0){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,At(e,n)}return r=o.interleaved,r===null?(t.next=t,Ka(o)):(t.next=r.next,r.next=t),o.interleaved=t,At(e,n)}function pr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,da(e,n)}}function Rs(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var r=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?r=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?r=i=t:i=i.next=t}else r=i=t;n={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function mr(e,t,n,o){var r=e.updateQueue;Qt=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,b=m.next;m.next=null,s===null?i=b:s.next=b,s=m;var z=e.alternate;z!==null&&(z=z.updateQueue,f=z.lastBaseUpdate,f!==s&&(f===null?z.firstBaseUpdate=b:f.next=b,z.lastBaseUpdate=m))}if(i!==null){var A=r.baseState;s=0,z=b=m=null,f=i;do{var N=f.lane,L=f.eventTime;if((o&N)===N){z!==null&&(z=z.next={eventTime:L,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var q=e,B=f;switch(N=t,L=n,B.tag){case 1:if(q=B.payload,typeof q=="function"){A=q.call(L,A,N);break e}A=q;break e;case 3:q.flags=q.flags&-65537|128;case 0:if(q=B.payload,N=typeof q=="function"?q.call(L,A,N):q,N==null)break e;A=I({},A,N);break e;case 2:Qt=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,N=r.effects,N===null?r.effects=[f]:N.push(f))}else L={eventTime:L,lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},z===null?(b=z=L,m=A):z=z.next=L,s|=N;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;N=f,f=N.next,N.next=null,r.lastBaseUpdate=N,r.shared.pending=null}}while(!0);if(z===null&&(m=A),r.baseState=m,r.firstBaseUpdate=b,r.lastBaseUpdate=z,t=r.shared.interleaved,t!==null){r=t;do s|=r.lane,r=r.next;while(r!==t)}else i===null&&(r.shared.lanes=0);dn|=s,e.lanes=s,e.memoizedState=A}}function Ts(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=n,typeof r!="function")throw Error(l(191,r));r.call(o)}}}var xo={},jt=Vt(xo),vo=Vt(xo),yo=Vt(xo);function un(e){if(e===xo)throw Error(l(174));return e}function Ja(e,t){switch(ve(yo,t),ve(vo,e),ve(jt,xo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Zr(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Zr(t,e)}we(jt),ve(jt,t)}function Dn(){we(jt),we(vo),we(yo)}function Ds(e){un(yo.current);var t=un(jt.current),n=Zr(t,e.type);t!==n&&(ve(vo,e),ve(jt,n))}function Za(e){vo.current===e&&(we(jt),we(vo))}var je=Vt(0);function hr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ei=[];function ti(){for(var e=0;e<ei.length;e++)ei[e]._workInProgressVersionPrimary=null;ei.length=0}var gr=oe.ReactCurrentDispatcher,ni=oe.ReactCurrentBatchConfig,cn=0,Ce=null,Pe=null,Te=null,xr=!1,wo=!1,bo=0,Gd=0;function Be(){throw Error(l(321))}function oi(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!gt(e[n],t[n]))return!1;return!0}function ri(e,t,n,o,r,i){if(cn=i,Ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,gr.current=e===null||e.memoizedState===null?Jd:Zd,e=n(o,r),wo){i=0;do{if(wo=!1,bo=0,25<=i)throw Error(l(301));i+=1,Te=Pe=null,t.updateQueue=null,gr.current=ef,e=n(o,r)}while(wo)}if(gr.current=wr,t=Pe!==null&&Pe.next!==null,cn=0,Te=Pe=Ce=null,xr=!1,t)throw Error(l(300));return e}function ai(){var e=bo!==0;return bo=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Te===null?Ce.memoizedState=Te=e:Te=Te.next=e,Te}function dt(){if(Pe===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=Te===null?Ce.memoizedState:Te.next;if(t!==null)Te=t,Pe=e;else{if(e===null)throw Error(l(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},Te===null?Ce.memoizedState=Te=e:Te=Te.next=e}return Te}function ko(e,t){return typeof t=="function"?t(e):t}function ii(e){var t=dt(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var o=Pe,r=o.baseQueue,i=n.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}o.baseQueue=r=i,n.pending=null}if(r!==null){i=r.next,o=o.baseState;var f=s=null,m=null,b=i;do{var z=b.lane;if((cn&z)===z)m!==null&&(m=m.next={lane:0,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),o=b.hasEagerState?b.eagerState:e(o,b.action);else{var A={lane:z,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null};m===null?(f=m=A,s=o):m=m.next=A,Ce.lanes|=z,dn|=z}b=b.next}while(b!==null&&b!==i);m===null?s=o:m.next=f,gt(o,t.memoizedState)||(Je=!0),t.memoizedState=o,t.baseState=s,t.baseQueue=m,n.lastRenderedState=o}if(e=n.interleaved,e!==null){r=e;do i=r.lane,Ce.lanes|=i,dn|=i,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function li(e){var t=dt(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var o=n.dispatch,r=n.pending,i=t.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do i=e(i,s.action),s=s.next;while(s!==r);gt(i,t.memoizedState)||(Je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,o]}function Ls(){}function Os(e,t){var n=Ce,o=dt(),r=t(),i=!gt(o.memoizedState,r);if(i&&(o.memoizedState=r,Je=!0),o=o.queue,si(Hs.bind(null,n,o,e),[e]),o.getSnapshot!==t||i||Te!==null&&Te.memoizedState.tag&1){if(n.flags|=2048,So(9,qs.bind(null,n,o,r,t),void 0,null),De===null)throw Error(l(349));(cn&30)!==0||Is(n,t,r)}return r}function Is(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ce.updateQueue,t===null?(t={lastEffect:null,stores:null},Ce.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function qs(e,t,n,o){t.value=n,t.getSnapshot=o,Bs(t)&&Vs(e)}function Hs(e,t,n){return n(function(){Bs(t)&&Vs(e)})}function Bs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gt(e,n)}catch{return!0}}function Vs(e){var t=At(e,1);t!==null&&bt(t,e,1,-1)}function $s(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ko,lastRenderedState:e},t.queue=e,e=e.dispatch=Xd.bind(null,Ce,e),[t.memoizedState,e]}function So(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=Ce.updateQueue,t===null?(t={lastEffect:null,stores:null},Ce.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function Us(){return dt().memoizedState}function vr(e,t,n,o){var r=Ct();Ce.flags|=e,r.memoizedState=So(1|t,n,void 0,o===void 0?null:o)}function yr(e,t,n,o){var r=dt();o=o===void 0?null:o;var i=void 0;if(Pe!==null){var s=Pe.memoizedState;if(i=s.destroy,o!==null&&oi(o,s.deps)){r.memoizedState=So(t,n,i,o);return}}Ce.flags|=e,r.memoizedState=So(1|t,n,i,o)}function Qs(e,t){return vr(8390656,8,e,t)}function si(e,t){return yr(2048,8,e,t)}function Ws(e,t){return yr(4,2,e,t)}function Gs(e,t){return yr(4,4,e,t)}function Ys(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ks(e,t,n){return n=n!=null?n.concat([e]):null,yr(4,4,Ys.bind(null,t,e),n)}function ui(){}function Xs(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&oi(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function Js(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&oi(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function Zs(e,t,n){return(cn&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=n):(gt(n,t)||(n=zl(),Ce.lanes|=n,dn|=n,e.baseState=!0),t)}function Yd(e,t){var n=he;he=n!==0&&4>n?n:4,e(!0);var o=ni.transition;ni.transition={};try{e(!1),t()}finally{he=n,ni.transition=o}}function eu(){return dt().memoizedState}function Kd(e,t,n){var o=Xt(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},tu(e))nu(t,n);else if(n=_s(e,t,n,o),n!==null){var r=Ge();bt(n,e,o,r),ou(n,t,o)}}function Xd(e,t,n){var o=Xt(e),r={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(tu(e))nu(t,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,f=i(s,n);if(r.hasEagerState=!0,r.eagerState=f,gt(f,s)){var m=t.interleaved;m===null?(r.next=r,Ka(t)):(r.next=m.next,m.next=r),t.interleaved=r;return}}catch{}finally{}n=_s(e,t,r,o),n!==null&&(r=Ge(),bt(n,e,o,r),ou(n,t,o))}}function tu(e){var t=e.alternate;return e===Ce||t!==null&&t===Ce}function nu(e,t){wo=xr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ou(e,t,n){if((n&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,da(e,n)}}var wr={readContext:ct,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useInsertionEffect:Be,useLayoutEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useMutableSource:Be,useSyncExternalStore:Be,useId:Be,unstable_isNewReconciler:!1},Jd={readContext:ct,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Qs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,vr(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return vr(4194308,4,e,t)},useInsertionEffect:function(e,t){return vr(4,2,e,t)},useMemo:function(e,t){var n=Ct();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Ct();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=Kd.bind(null,Ce,e),[o.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:$s,useDebugValue:ui,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=$s(!1),t=e[0];return e=Yd.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=Ce,r=Ct();if(ke){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),De===null)throw Error(l(349));(cn&30)!==0||Is(o,t,n)}r.memoizedState=n;var i={value:n,getSnapshot:t};return r.queue=i,Qs(Hs.bind(null,o,i,e),[e]),o.flags|=2048,So(9,qs.bind(null,o,i,n,t),void 0,null),n},useId:function(){var e=Ct(),t=De.identifierPrefix;if(ke){var n=Mt,o=zt;n=(o&~(1<<32-ht(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=bo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Gd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Zd={readContext:ct,useCallback:Xs,useContext:ct,useEffect:si,useImperativeHandle:Ks,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Js,useReducer:ii,useRef:Us,useState:function(){return ii(ko)},useDebugValue:ui,useDeferredValue:function(e){var t=dt();return Zs(t,Pe.memoizedState,e)},useTransition:function(){var e=ii(ko)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Ls,useSyncExternalStore:Os,useId:eu,unstable_isNewReconciler:!1},ef={readContext:ct,useCallback:Xs,useContext:ct,useEffect:si,useImperativeHandle:Ks,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Js,useReducer:li,useRef:Us,useState:function(){return li(ko)},useDebugValue:ui,useDeferredValue:function(e){var t=dt();return Pe===null?t.memoizedState=e:Zs(t,Pe.memoizedState,e)},useTransition:function(){var e=li(ko)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Ls,useSyncExternalStore:Os,useId:eu,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=I({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ci(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:I({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var br={isMounted:function(e){return(e=e._reactInternals)?nn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Ge(),r=Xt(e),i=_t(o,r);i.payload=t,n!=null&&(i.callback=n),t=Wt(e,i,r),t!==null&&(bt(t,e,r,o),pr(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Ge(),r=Xt(e),i=_t(o,r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Wt(e,i,r),t!==null&&(bt(t,e,r,o),pr(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ge(),o=Xt(e),r=_t(n,o);r.tag=2,t!=null&&(r.callback=t),t=Wt(e,r,o),t!==null&&(bt(t,e,o,n),pr(t,e,o))}};function ru(e,t,n,o,r,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,i,s):t.prototype&&t.prototype.isPureReactComponent?!so(n,o)||!so(r,i):!0}function au(e,t,n){var o=!1,r=$t,i=t.contextType;return typeof i=="object"&&i!==null?i=ct(i):(r=Xe(t)?rn:He.current,o=t.contextTypes,i=(o=o!=null)?zn(e,r):$t),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=br,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=i),t}function iu(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&br.enqueueReplaceState(t,t.state,null)}function di(e,t,n,o){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs={},Xa(e);var i=t.contextType;typeof i=="object"&&i!==null?r.context=ct(i):(i=Xe(t)?rn:He.current,r.context=zn(e,i)),r.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ci(e,t,i,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&br.enqueueReplaceState(r,r.state,null),mr(e,n,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Ln(e,t){try{var n="",o=t;do n+=de(o),o=o.return;while(o);var r=n}catch(i){r=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:r,digest:null}}function fi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function pi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var tf=typeof WeakMap=="function"?WeakMap:Map;function lu(e,t,n){n=_t(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){Fr||(Fr=!0,Fi=o),pi(e,t)},n}function su(e,t,n){n=_t(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;n.payload=function(){return o(r)},n.callback=function(){pi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){pi(e,t),typeof o!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function uu(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new tf;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(n)||(r.add(n),e=gf.bind(null,e,t,n),t.then(e,e))}function cu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function du(e,t,n,o,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=_t(-1,1),t.tag=2,Wt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var nf=oe.ReactCurrentOwner,Je=!1;function We(e,t,n,o){t.child=e===null?As(t,null,n,o):Pn(t,e.child,n,o)}function fu(e,t,n,o,r){n=n.render;var i=t.ref;return Tn(t,r),o=ri(e,t,n,o,i,r),n=ai(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Pt(e,t,r)):(ke&&n&&Ha(t),t.flags|=1,We(e,t,o,r),t.child)}function pu(e,t,n,o,r){if(e===null){var i=n.type;return typeof i=="function"&&!Ti(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,mu(e,t,i,o,r)):(e=Rr(n.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&r)===0){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:so,n(s,o)&&e.ref===t.ref)return Pt(e,t,r)}return t.flags|=1,e=Zt(i,o),e.ref=t.ref,e.return=t,t.child=e}function mu(e,t,n,o,r){if(e!==null){var i=e.memoizedProps;if(so(i,o)&&e.ref===t.ref)if(Je=!1,t.pendingProps=o=i,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Pt(e,t,r)}return mi(e,t,n,o,r)}function hu(e,t,n){var o=t.pendingProps,r=o.children,i=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ve(In,it),it|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ve(In,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=i!==null?i.baseLanes:n,ve(In,it),it|=o}else i!==null?(o=i.baseLanes|n,t.memoizedState=null):o=n,ve(In,it),it|=o;return We(e,t,r,n),t.child}function gu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function mi(e,t,n,o,r){var i=Xe(n)?rn:He.current;return i=zn(t,i),Tn(t,r),n=ri(e,t,n,o,i,r),o=ai(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Pt(e,t,r)):(ke&&o&&Ha(t),t.flags|=1,We(e,t,n,r),t.child)}function xu(e,t,n,o,r){if(Xe(n)){var i=!0;ar(t)}else i=!1;if(Tn(t,r),t.stateNode===null)Sr(e,t),au(t,n,o),di(t,n,o,r),o=!0;else if(e===null){var s=t.stateNode,f=t.memoizedProps;s.props=f;var m=s.context,b=n.contextType;typeof b=="object"&&b!==null?b=ct(b):(b=Xe(n)?rn:He.current,b=zn(t,b));var z=n.getDerivedStateFromProps,A=typeof z=="function"||typeof s.getSnapshotBeforeUpdate=="function";A||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==o||m!==b)&&iu(t,s,o,b),Qt=!1;var N=t.memoizedState;s.state=N,mr(t,o,s,r),m=t.memoizedState,f!==o||N!==m||Ke.current||Qt?(typeof z=="function"&&(ci(t,n,z,o),m=t.memoizedState),(f=Qt||ru(t,n,f,o,N,m,b))?(A||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=m),s.props=o,s.state=m,s.context=b,o=f):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{s=t.stateNode,Ps(e,t),f=t.memoizedProps,b=t.type===t.elementType?f:vt(t.type,f),s.props=b,A=t.pendingProps,N=s.context,m=n.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Xe(n)?rn:He.current,m=zn(t,m));var L=n.getDerivedStateFromProps;(z=typeof L=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==A||N!==m)&&iu(t,s,o,m),Qt=!1,N=t.memoizedState,s.state=N,mr(t,o,s,r);var q=t.memoizedState;f!==A||N!==q||Ke.current||Qt?(typeof L=="function"&&(ci(t,n,L,o),q=t.memoizedState),(b=Qt||ru(t,n,b,o,N,q,m)||!1)?(z||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(o,q,m),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(o,q,m)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=q),s.props=o,s.state=q,s.context=m,o=b):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),o=!1)}return hi(e,t,n,o,i,r)}function hi(e,t,n,o,r,i){gu(e,t);var s=(t.flags&128)!==0;if(!o&&!s)return r&&ks(t,n,!1),Pt(e,t,i);o=t.stateNode,nf.current=t;var f=s&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&s?(t.child=Pn(t,e.child,null,i),t.child=Pn(t,null,f,i)):We(e,t,f,i),t.memoizedState=o.state,r&&ks(t,n,!0),t.child}function vu(e){var t=e.stateNode;t.pendingContext?ws(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ws(e,t.context,!1),Ja(e,t.containerInfo)}function yu(e,t,n,o,r){return _n(),Ua(r),t.flags|=256,We(e,t,n,o),t.child}var gi={dehydrated:null,treeContext:null,retryLane:0};function xi(e){return{baseLanes:e,cachePool:null,transitions:null}}function wu(e,t,n){var o=t.pendingProps,r=je.current,i=!1,s=(t.flags&128)!==0,f;if((f=s)||(f=e!==null&&e.memoizedState===null?!1:(r&2)!==0),f?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),ve(je,r&1),e===null)return $a(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=o.children,e=o.fallback,i?(o=t.mode,i=t.child,s={mode:"hidden",children:s},(o&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Tr(s,o,0,null),e=hn(e,o,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=xi(n),t.memoizedState=gi,e):vi(t,s));if(r=e.memoizedState,r!==null&&(f=r.dehydrated,f!==null))return of(e,t,s,o,f,r,n);if(i){i=o.fallback,s=t.mode,r=e.child,f=r.sibling;var m={mode:"hidden",children:o.children};return(s&1)===0&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=m,t.deletions=null):(o=Zt(r,m),o.subtreeFlags=r.subtreeFlags&14680064),f!==null?i=Zt(f,i):(i=hn(i,s,n,null),i.flags|=2),i.return=t,o.return=t,o.sibling=i,t.child=o,o=i,i=t.child,s=e.child.memoizedState,s=s===null?xi(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~n,t.memoizedState=gi,o}return i=e.child,e=i.sibling,o=Zt(i,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function vi(e,t){return t=Tr({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function kr(e,t,n,o){return o!==null&&Ua(o),Pn(t,e.child,null,n),e=vi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function of(e,t,n,o,r,i,s){if(n)return t.flags&256?(t.flags&=-257,o=fi(Error(l(422))),kr(e,t,s,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=o.fallback,r=t.mode,o=Tr({mode:"visible",children:o.children},r,0,null),i=hn(i,r,s,null),i.flags|=2,o.return=t,i.return=t,o.sibling=i,t.child=o,(t.mode&1)!==0&&Pn(t,e.child,null,s),t.child.memoizedState=xi(s),t.memoizedState=gi,i);if((t.mode&1)===0)return kr(e,t,s,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var f=o.dgst;return o=f,i=Error(l(419)),o=fi(i,o,void 0),kr(e,t,s,o)}if(f=(s&e.childLanes)!==0,Je||f){if(o=De,o!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(o.suspendedLanes|s))!==0?0:r,r!==0&&r!==i.retryLane&&(i.retryLane=r,At(e,r),bt(o,e,r,-1))}return Ri(),o=fi(Error(l(421))),kr(e,t,s,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=xf.bind(null,e),r._reactRetry=t,null):(e=i.treeContext,at=Bt(r.nextSibling),rt=t,ke=!0,xt=null,e!==null&&(st[ut++]=zt,st[ut++]=Mt,st[ut++]=an,zt=e.id,Mt=e.overflow,an=t),t=vi(t,o.children),t.flags|=4096,t)}function bu(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Ya(e.return,t,n)}function yi(e,t,n,o,r){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:r}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=o,i.tail=n,i.tailMode=r)}function ku(e,t,n){var o=t.pendingProps,r=o.revealOrder,i=o.tail;if(We(e,t,o.children,n),o=je.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bu(e,n,t);else if(e.tag===19)bu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(ve(je,o),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&hr(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),yi(t,!1,r,n,i);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&hr(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}yi(t,!0,n,null,i);break;case"together":yi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Sr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Pt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),dn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=Zt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Zt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rf(e,t,n){switch(t.tag){case 3:vu(t),_n();break;case 5:Ds(t);break;case 1:Xe(t.type)&&ar(t);break;case 4:Ja(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;ve(dr,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(ve(je,je.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?wu(e,t,n):(ve(je,je.current&1),e=Pt(e,t,n),e!==null?e.sibling:null);ve(je,je.current&1);break;case 19:if(o=(n&t.childLanes)!==0,(e.flags&128)!==0){if(o)return ku(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ve(je,je.current),o)break;return null;case 22:case 23:return t.lanes=0,hu(e,t,n)}return Pt(e,t,n)}var Su,wi,ju,Cu;Su=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},wi=function(){},ju=function(e,t,n,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,un(jt.current);var i=null;switch(n){case"input":r=Yr(e,r),o=Yr(e,o),i=[];break;case"select":r=I({},r,{value:void 0}),o=I({},o,{value:void 0}),i=[];break;case"textarea":r=Jr(e,r),o=Jr(e,o),i=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=nr)}ea(n,o);var s;n=null;for(b in r)if(!o.hasOwnProperty(b)&&r.hasOwnProperty(b)&&r[b]!=null)if(b==="style"){var f=r[b];for(s in f)f.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else b!=="dangerouslySetInnerHTML"&&b!=="children"&&b!=="suppressContentEditableWarning"&&b!=="suppressHydrationWarning"&&b!=="autoFocus"&&(d.hasOwnProperty(b)?i||(i=[]):(i=i||[]).push(b,null));for(b in o){var m=o[b];if(f=r!=null?r[b]:void 0,o.hasOwnProperty(b)&&m!==f&&(m!=null||f!=null))if(b==="style")if(f){for(s in f)!f.hasOwnProperty(s)||m&&m.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in m)m.hasOwnProperty(s)&&f[s]!==m[s]&&(n||(n={}),n[s]=m[s])}else n||(i||(i=[]),i.push(b,n)),n=m;else b==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,f=f?f.__html:void 0,m!=null&&f!==m&&(i=i||[]).push(b,m)):b==="children"?typeof m!="string"&&typeof m!="number"||(i=i||[]).push(b,""+m):b!=="suppressContentEditableWarning"&&b!=="suppressHydrationWarning"&&(d.hasOwnProperty(b)?(m!=null&&b==="onScroll"&&ye("scroll",e),i||f===m||(i=[])):(i=i||[]).push(b,m))}n&&(i=i||[]).push("style",n);var b=i;(t.updateQueue=b)&&(t.flags|=4)}},Cu=function(e,t,n,o){n!==o&&(t.flags|=4)};function jo(e,t){if(!ke)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function af(e,t,n){var o=t.pendingProps;switch(Ba(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Xe(t.type)&&rr(),Ve(t),null;case 3:return o=t.stateNode,Dn(),we(Ke),we(He),ti(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ur(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(Ai(xt),xt=null))),wi(e,t),Ve(t),null;case 5:Za(t);var r=un(yo.current);if(n=t.type,e!==null&&t.stateNode!=null)ju(e,t,n,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(l(166));return Ve(t),null}if(e=un(jt.current),ur(t)){o=t.stateNode,n=t.type;var i=t.memoizedProps;switch(o[St]=t,o[mo]=i,e=(t.mode&1)!==0,n){case"dialog":ye("cancel",o),ye("close",o);break;case"iframe":case"object":case"embed":ye("load",o);break;case"video":case"audio":for(r=0;r<co.length;r++)ye(co[r],o);break;case"source":ye("error",o);break;case"img":case"image":case"link":ye("error",o),ye("load",o);break;case"details":ye("toggle",o);break;case"input":al(o,i),ye("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!i.multiple},ye("invalid",o);break;case"textarea":sl(o,i),ye("invalid",o)}ea(n,i),r=null;for(var s in i)if(i.hasOwnProperty(s)){var f=i[s];s==="children"?typeof f=="string"?o.textContent!==f&&(i.suppressHydrationWarning!==!0&&tr(o.textContent,f,e),r=["children",f]):typeof f=="number"&&o.textContent!==""+f&&(i.suppressHydrationWarning!==!0&&tr(o.textContent,f,e),r=["children",""+f]):d.hasOwnProperty(s)&&f!=null&&s==="onScroll"&&ye("scroll",o)}switch(n){case"input":_o(o),ll(o,i,!0);break;case"textarea":_o(o),cl(o);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(o.onclick=nr)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=dl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=s.createElement(n,{is:o.is}):(e=s.createElement(n),n==="select"&&(s=e,o.multiple?s.multiple=!0:o.size&&(s.size=o.size))):e=s.createElementNS(e,n),e[St]=t,e[mo]=o,Su(e,t,!1,!1),t.stateNode=e;e:{switch(s=ta(n,o),n){case"dialog":ye("cancel",e),ye("close",e),r=o;break;case"iframe":case"object":case"embed":ye("load",e),r=o;break;case"video":case"audio":for(r=0;r<co.length;r++)ye(co[r],e);r=o;break;case"source":ye("error",e),r=o;break;case"img":case"image":case"link":ye("error",e),ye("load",e),r=o;break;case"details":ye("toggle",e),r=o;break;case"input":al(e,o),r=Yr(e,o),ye("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=I({},o,{value:void 0}),ye("invalid",e);break;case"textarea":sl(e,o),r=Jr(e,o),ye("invalid",e);break;default:r=o}ea(n,r),f=r;for(i in f)if(f.hasOwnProperty(i)){var m=f[i];i==="style"?ml(e,m):i==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&fl(e,m)):i==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&Un(e,m):typeof m=="number"&&Un(e,""+m):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?m!=null&&i==="onScroll"&&ye("scroll",e):m!=null&&ie(e,i,m,s))}switch(n){case"input":_o(e),ll(e,o,!1);break;case"textarea":_o(e),cl(e);break;case"option":o.value!=null&&e.setAttribute("value",""+me(o.value));break;case"select":e.multiple=!!o.multiple,i=o.value,i!=null?xn(e,!!o.multiple,i,!1):o.defaultValue!=null&&xn(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=nr)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ve(t),null;case 6:if(e&&t.stateNode!=null)Cu(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(l(166));if(n=un(yo.current),un(jt.current),ur(t)){if(o=t.stateNode,n=t.memoizedProps,o[St]=t,(i=o.nodeValue!==n)&&(e=rt,e!==null))switch(e.tag){case 3:tr(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&tr(o.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[St]=t,t.stateNode=o}return Ve(t),null;case 13:if(we(je),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ke&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Fs(),_n(),t.flags|=98560,i=!1;else if(i=ur(t),o!==null&&o.dehydrated!==null){if(e===null){if(!i)throw Error(l(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(l(317));i[St]=t}else _n(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),i=!1}else xt!==null&&(Ai(xt),xt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(je.current&1)!==0?Re===0&&(Re=3):Ri())),t.updateQueue!==null&&(t.flags|=4),Ve(t),null);case 4:return Dn(),wi(e,t),e===null&&fo(t.stateNode.containerInfo),Ve(t),null;case 10:return Ga(t.type._context),Ve(t),null;case 17:return Xe(t.type)&&rr(),Ve(t),null;case 19:if(we(je),i=t.memoizedState,i===null)return Ve(t),null;if(o=(t.flags&128)!==0,s=i.rendering,s===null)if(o)jo(i,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=hr(e),s!==null){for(t.flags|=128,jo(i,!1),o=s.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)i=n,e=o,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ve(je,je.current&1|2),t.child}e=e.sibling}i.tail!==null&&Fe()>qn&&(t.flags|=128,o=!0,jo(i,!1),t.lanes=4194304)}else{if(!o)if(e=hr(s),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),jo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!ke)return Ve(t),null}else 2*Fe()-i.renderingStartTime>qn&&n!==1073741824&&(t.flags|=128,o=!0,jo(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(n=i.last,n!==null?n.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Fe(),t.sibling=null,n=je.current,ve(je,o?n&1|2:n&1),t):(Ve(t),null);case 22:case 23:return Pi(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(it&1073741824)!==0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),null;case 24:return null;case 25:return null}throw Error(l(156,t.tag))}function lf(e,t){switch(Ba(t),t.tag){case 1:return Xe(t.type)&&rr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Dn(),we(Ke),we(He),ti(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Za(t),null;case 13:if(we(je),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));_n()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return we(je),null;case 4:return Dn(),null;case 10:return Ga(t.type._context),null;case 22:case 23:return Pi(),null;case 24:return null;default:return null}}var jr=!1,$e=!1,sf=typeof WeakSet=="function"?WeakSet:Set,O=null;function On(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){Ne(e,t,o)}else n.current=null}function bi(e,t,n){try{n()}catch(o){Ne(e,t,o)}}var Eu=!1;function uf(e,t){if(Pa=$o,e=rs(),Ca(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var r=o.anchorOffset,i=o.focusNode;o=o.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var s=0,f=-1,m=-1,b=0,z=0,A=e,N=null;t:for(;;){for(var L;A!==n||r!==0&&A.nodeType!==3||(f=s+r),A!==i||o!==0&&A.nodeType!==3||(m=s+o),A.nodeType===3&&(s+=A.nodeValue.length),(L=A.firstChild)!==null;)N=A,A=L;for(;;){if(A===e)break t;if(N===n&&++b===r&&(f=s),N===i&&++z===o&&(m=s),(L=A.nextSibling)!==null)break;A=N,N=A.parentNode}A=L}n=f===-1||m===-1?null:{start:f,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ra={focusedElem:e,selectionRange:n},$o=!1,O=t;O!==null;)if(t=O,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,O=e;else for(;O!==null;){t=O;try{var q=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(q!==null){var B=q.memoizedProps,ze=q.memoizedState,v=t.stateNode,h=v.getSnapshotBeforeUpdate(t.elementType===t.type?B:vt(t.type,B),ze);v.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(_){Ne(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,O=e;break}O=t.return}return q=Eu,Eu=!1,q}function Co(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var i=r.destroy;r.destroy=void 0,i!==void 0&&bi(t,n,i)}r=r.next}while(r!==o)}}function Cr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function ki(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Nu(e){var t=e.alternate;t!==null&&(e.alternate=null,Nu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[St],delete t[mo],delete t[Oa],delete t[$d],delete t[Ud])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Fu(e){return e.tag===5||e.tag===3||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Si(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=nr));else if(o!==4&&(e=e.child,e!==null))for(Si(e,t,n),e=e.sibling;e!==null;)Si(e,t,n),e=e.sibling}function ji(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(ji(e,t,n),e=e.sibling;e!==null;)ji(e,t,n),e=e.sibling}var Oe=null,yt=!1;function Gt(e,t,n){for(n=n.child;n!==null;)Mu(e,t,n),n=n.sibling}function Mu(e,t,n){if(kt&&typeof kt.onCommitFiberUnmount=="function")try{kt.onCommitFiberUnmount(Oo,n)}catch{}switch(n.tag){case 5:$e||On(n,t);case 6:var o=Oe,r=yt;Oe=null,Gt(e,t,n),Oe=o,yt=r,Oe!==null&&(yt?(e=Oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Oe.removeChild(n.stateNode));break;case 18:Oe!==null&&(yt?(e=Oe,n=n.stateNode,e.nodeType===8?La(e.parentNode,n):e.nodeType===1&&La(e,n),no(e)):La(Oe,n.stateNode));break;case 4:o=Oe,r=yt,Oe=n.stateNode.containerInfo,yt=!0,Gt(e,t,n),Oe=o,yt=r;break;case 0:case 11:case 14:case 15:if(!$e&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var i=r,s=i.destroy;i=i.tag,s!==void 0&&((i&2)!==0||(i&4)!==0)&&bi(n,t,s),r=r.next}while(r!==o)}Gt(e,t,n);break;case 1:if(!$e&&(On(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(f){Ne(n,t,f)}Gt(e,t,n);break;case 21:Gt(e,t,n);break;case 22:n.mode&1?($e=(o=$e)||n.memoizedState!==null,Gt(e,t,n),$e=o):Gt(e,t,n);break;default:Gt(e,t,n)}}function Au(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new sf),t.forEach(function(o){var r=vf.bind(null,e,o);n.has(o)||(n.add(o),o.then(r,r))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var r=n[o];try{var i=e,s=t,f=s;e:for(;f!==null;){switch(f.tag){case 5:Oe=f.stateNode,yt=!1;break e;case 3:Oe=f.stateNode.containerInfo,yt=!0;break e;case 4:Oe=f.stateNode.containerInfo,yt=!0;break e}f=f.return}if(Oe===null)throw Error(l(160));Mu(i,s,r),Oe=null,yt=!1;var m=r.alternate;m!==null&&(m.return=null),r.return=null}catch(b){Ne(r,t,b)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)_u(t,e),t=t.sibling}function _u(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),Et(e),o&4){try{Co(3,e,e.return),Cr(3,e)}catch(B){Ne(e,e.return,B)}try{Co(5,e,e.return)}catch(B){Ne(e,e.return,B)}}break;case 1:wt(t,e),Et(e),o&512&&n!==null&&On(n,n.return);break;case 5:if(wt(t,e),Et(e),o&512&&n!==null&&On(n,n.return),e.flags&32){var r=e.stateNode;try{Un(r,"")}catch(B){Ne(e,e.return,B)}}if(o&4&&(r=e.stateNode,r!=null)){var i=e.memoizedProps,s=n!==null?n.memoizedProps:i,f=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{f==="input"&&i.type==="radio"&&i.name!=null&&il(r,i),ta(f,s);var b=ta(f,i);for(s=0;s<m.length;s+=2){var z=m[s],A=m[s+1];z==="style"?ml(r,A):z==="dangerouslySetInnerHTML"?fl(r,A):z==="children"?Un(r,A):ie(r,z,A,b)}switch(f){case"input":Kr(r,i);break;case"textarea":ul(r,i);break;case"select":var N=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!i.multiple;var L=i.value;L!=null?xn(r,!!i.multiple,L,!1):N!==!!i.multiple&&(i.defaultValue!=null?xn(r,!!i.multiple,i.defaultValue,!0):xn(r,!!i.multiple,i.multiple?[]:"",!1))}r[mo]=i}catch(B){Ne(e,e.return,B)}}break;case 6:if(wt(t,e),Et(e),o&4){if(e.stateNode===null)throw Error(l(162));r=e.stateNode,i=e.memoizedProps;try{r.nodeValue=i}catch(B){Ne(e,e.return,B)}}break;case 3:if(wt(t,e),Et(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{no(t.containerInfo)}catch(B){Ne(e,e.return,B)}break;case 4:wt(t,e),Et(e);break;case 13:wt(t,e),Et(e),r=e.child,r.flags&8192&&(i=r.memoizedState!==null,r.stateNode.isHidden=i,!i||r.alternate!==null&&r.alternate.memoizedState!==null||(Ni=Fe())),o&4&&Au(e);break;case 22:if(z=n!==null&&n.memoizedState!==null,e.mode&1?($e=(b=$e)||z,wt(t,e),$e=b):wt(t,e),Et(e),o&8192){if(b=e.memoizedState!==null,(e.stateNode.isHidden=b)&&!z&&(e.mode&1)!==0)for(O=e,z=e.child;z!==null;){for(A=O=z;O!==null;){switch(N=O,L=N.child,N.tag){case 0:case 11:case 14:case 15:Co(4,N,N.return);break;case 1:On(N,N.return);var q=N.stateNode;if(typeof q.componentWillUnmount=="function"){o=N,n=N.return;try{t=o,q.props=t.memoizedProps,q.state=t.memoizedState,q.componentWillUnmount()}catch(B){Ne(o,n,B)}}break;case 5:On(N,N.return);break;case 22:if(N.memoizedState!==null){Tu(A);continue}}L!==null?(L.return=N,O=L):Tu(A)}z=z.sibling}e:for(z=null,A=e;;){if(A.tag===5){if(z===null){z=A;try{r=A.stateNode,b?(i=r.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(f=A.stateNode,m=A.memoizedProps.style,s=m!=null&&m.hasOwnProperty("display")?m.display:null,f.style.display=pl("display",s))}catch(B){Ne(e,e.return,B)}}}else if(A.tag===6){if(z===null)try{A.stateNode.nodeValue=b?"":A.memoizedProps}catch(B){Ne(e,e.return,B)}}else if((A.tag!==22&&A.tag!==23||A.memoizedState===null||A===e)&&A.child!==null){A.child.return=A,A=A.child;continue}if(A===e)break e;for(;A.sibling===null;){if(A.return===null||A.return===e)break e;z===A&&(z=null),A=A.return}z===A&&(z=null),A.sibling.return=A.return,A=A.sibling}}break;case 19:wt(t,e),Et(e),o&4&&Au(e);break;case 21:break;default:wt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Fu(n)){var o=n;break e}n=n.return}throw Error(l(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(Un(r,""),o.flags&=-33);var i=zu(e);ji(e,i,r);break;case 3:case 4:var s=o.stateNode.containerInfo,f=zu(e);Si(e,f,s);break;default:throw Error(l(161))}}catch(m){Ne(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function cf(e,t,n){O=e,Pu(e)}function Pu(e,t,n){for(var o=(e.mode&1)!==0;O!==null;){var r=O,i=r.child;if(r.tag===22&&o){var s=r.memoizedState!==null||jr;if(!s){var f=r.alternate,m=f!==null&&f.memoizedState!==null||$e;f=jr;var b=$e;if(jr=s,($e=m)&&!b)for(O=r;O!==null;)s=O,m=s.child,s.tag===22&&s.memoizedState!==null?Du(r):m!==null?(m.return=s,O=m):Du(r);for(;i!==null;)O=i,Pu(i),i=i.sibling;O=r,jr=f,$e=b}Ru(e)}else(r.subtreeFlags&8772)!==0&&i!==null?(i.return=r,O=i):Ru(e)}}function Ru(e){for(;O!==null;){var t=O;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:$e||Cr(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!$e)if(n===null)o.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:vt(t.type,n.memoizedProps);o.componentDidUpdate(r,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Ts(t,i,o);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ts(t,s,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var b=t.alternate;if(b!==null){var z=b.memoizedState;if(z!==null){var A=z.dehydrated;A!==null&&no(A)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}$e||t.flags&512&&ki(t)}catch(N){Ne(t,t.return,N)}}if(t===e){O=null;break}if(n=t.sibling,n!==null){n.return=t.return,O=n;break}O=t.return}}function Tu(e){for(;O!==null;){var t=O;if(t===e){O=null;break}var n=t.sibling;if(n!==null){n.return=t.return,O=n;break}O=t.return}}function Du(e){for(;O!==null;){var t=O;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Cr(4,t)}catch(m){Ne(t,n,m)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(m){Ne(t,r,m)}}var i=t.return;try{ki(t)}catch(m){Ne(t,i,m)}break;case 5:var s=t.return;try{ki(t)}catch(m){Ne(t,s,m)}}}catch(m){Ne(t,t.return,m)}if(t===e){O=null;break}var f=t.sibling;if(f!==null){f.return=t.return,O=f;break}O=t.return}}var df=Math.ceil,Er=oe.ReactCurrentDispatcher,Ci=oe.ReactCurrentOwner,ft=oe.ReactCurrentBatchConfig,ce=0,De=null,Ae=null,Ie=0,it=0,In=Vt(0),Re=0,Eo=null,dn=0,Nr=0,Ei=0,No=null,Ze=null,Ni=0,qn=1/0,Rt=null,Fr=!1,Fi=null,Yt=null,zr=!1,Kt=null,Mr=0,Fo=0,zi=null,Ar=-1,_r=0;function Ge(){return(ce&6)!==0?Fe():Ar!==-1?Ar:Ar=Fe()}function Xt(e){return(e.mode&1)===0?1:(ce&2)!==0&&Ie!==0?Ie&-Ie:Wd.transition!==null?(_r===0&&(_r=zl()),_r):(e=he,e!==0||(e=window.event,e=e===void 0?16:Ol(e.type)),e)}function bt(e,t,n,o){if(50<Fo)throw Fo=0,zi=null,Error(l(185));Xn(e,n,o),((ce&2)===0||e!==De)&&(e===De&&((ce&2)===0&&(Nr|=n),Re===4&&Jt(e,Ie)),et(e,o),n===1&&ce===0&&(t.mode&1)===0&&(qn=Fe()+500,ir&&Ut()))}function et(e,t){var n=e.callbackNode;Wc(e,t);var o=Ho(e,e===De?Ie:0);if(o===0)n!==null&&El(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&El(n),t===1)e.tag===0?Qd(Ou.bind(null,e)):Ss(Ou.bind(null,e)),Bd(function(){(ce&6)===0&&Ut()}),n=null;else{switch(Ml(o)){case 1:n=sa;break;case 4:n=Nl;break;case 16:n=Lo;break;case 536870912:n=Fl;break;default:n=Lo}n=Qu(n,Lu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Lu(e,t){if(Ar=-1,_r=0,(ce&6)!==0)throw Error(l(327));var n=e.callbackNode;if(Hn()&&e.callbackNode!==n)return null;var o=Ho(e,e===De?Ie:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Pr(e,o);else{t=o;var r=ce;ce|=2;var i=qu();(De!==e||Ie!==t)&&(Rt=null,qn=Fe()+500,pn(e,t));do try{mf();break}catch(f){Iu(e,f)}while(!0);Wa(),Er.current=i,ce=r,Ae!==null?t=0:(De=null,Ie=0,t=Re)}if(t!==0){if(t===2&&(r=ua(e),r!==0&&(o=r,t=Mi(e,r))),t===1)throw n=Eo,pn(e,0),Jt(e,o),et(e,Fe()),n;if(t===6)Jt(e,o);else{if(r=e.current.alternate,(o&30)===0&&!ff(r)&&(t=Pr(e,o),t===2&&(i=ua(e),i!==0&&(o=i,t=Mi(e,i))),t===1))throw n=Eo,pn(e,0),Jt(e,o),et(e,Fe()),n;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(l(345));case 2:mn(e,Ze,Rt);break;case 3:if(Jt(e,o),(o&130023424)===o&&(t=Ni+500-Fe(),10<t)){if(Ho(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){Ge(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Da(mn.bind(null,e,Ze,Rt),t);break}mn(e,Ze,Rt);break;case 4:if(Jt(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var s=31-ht(o);i=1<<s,s=t[s],s>r&&(r=s),o&=~i}if(o=r,o=Fe()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*df(o/1960))-o,10<o){e.timeoutHandle=Da(mn.bind(null,e,Ze,Rt),o);break}mn(e,Ze,Rt);break;case 5:mn(e,Ze,Rt);break;default:throw Error(l(329))}}}return et(e,Fe()),e.callbackNode===n?Lu.bind(null,e):null}function Mi(e,t){var n=No;return e.current.memoizedState.isDehydrated&&(pn(e,t).flags|=256),e=Pr(e,t),e!==2&&(t=Ze,Ze=n,t!==null&&Ai(t)),e}function Ai(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function ff(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var r=n[o],i=r.getSnapshot;r=r.value;try{if(!gt(i(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jt(e,t){for(t&=~Ei,t&=~Nr,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),o=1<<n;e[n]=-1,t&=~o}}function Ou(e){if((ce&6)!==0)throw Error(l(327));Hn();var t=Ho(e,0);if((t&1)===0)return et(e,Fe()),null;var n=Pr(e,t);if(e.tag!==0&&n===2){var o=ua(e);o!==0&&(t=o,n=Mi(e,o))}if(n===1)throw n=Eo,pn(e,0),Jt(e,t),et(e,Fe()),n;if(n===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,mn(e,Ze,Rt),et(e,Fe()),null}function _i(e,t){var n=ce;ce|=1;try{return e(t)}finally{ce=n,ce===0&&(qn=Fe()+500,ir&&Ut())}}function fn(e){Kt!==null&&Kt.tag===0&&(ce&6)===0&&Hn();var t=ce;ce|=1;var n=ft.transition,o=he;try{if(ft.transition=null,he=1,e)return e()}finally{he=o,ft.transition=n,ce=t,(ce&6)===0&&Ut()}}function Pi(){it=In.current,we(In)}function pn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Hd(n)),Ae!==null)for(n=Ae.return;n!==null;){var o=n;switch(Ba(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&rr();break;case 3:Dn(),we(Ke),we(He),ti();break;case 5:Za(o);break;case 4:Dn();break;case 13:we(je);break;case 19:we(je);break;case 10:Ga(o.type._context);break;case 22:case 23:Pi()}n=n.return}if(De=e,Ae=e=Zt(e.current,null),Ie=it=t,Re=0,Eo=null,Ei=Nr=dn=0,Ze=No=null,sn!==null){for(t=0;t<sn.length;t++)if(n=sn[t],o=n.interleaved,o!==null){n.interleaved=null;var r=o.next,i=n.pending;if(i!==null){var s=i.next;i.next=r,o.next=s}n.pending=o}sn=null}return e}function Iu(e,t){do{var n=Ae;try{if(Wa(),gr.current=wr,xr){for(var o=Ce.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}xr=!1}if(cn=0,Te=Pe=Ce=null,wo=!1,bo=0,Ci.current=null,n===null||n.return===null){Re=1,Eo=t,Ae=null;break}e:{var i=e,s=n.return,f=n,m=t;if(t=Ie,f.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var b=m,z=f,A=z.tag;if((z.mode&1)===0&&(A===0||A===11||A===15)){var N=z.alternate;N?(z.updateQueue=N.updateQueue,z.memoizedState=N.memoizedState,z.lanes=N.lanes):(z.updateQueue=null,z.memoizedState=null)}var L=cu(s);if(L!==null){L.flags&=-257,du(L,s,f,i,t),L.mode&1&&uu(i,b,t),t=L,m=b;var q=t.updateQueue;if(q===null){var B=new Set;B.add(m),t.updateQueue=B}else q.add(m);break e}else{if((t&1)===0){uu(i,b,t),Ri();break e}m=Error(l(426))}}else if(ke&&f.mode&1){var ze=cu(s);if(ze!==null){(ze.flags&65536)===0&&(ze.flags|=256),du(ze,s,f,i,t),Ua(Ln(m,f));break e}}i=m=Ln(m,f),Re!==4&&(Re=2),No===null?No=[i]:No.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var v=lu(i,m,t);Rs(i,v);break e;case 1:f=m;var h=i.type,y=i.stateNode;if((i.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Yt===null||!Yt.has(y)))){i.flags|=65536,t&=-t,i.lanes|=t;var _=su(i,f,t);Rs(i,_);break e}}i=i.return}while(i!==null)}Bu(n)}catch($){t=$,Ae===n&&n!==null&&(Ae=n=n.return);continue}break}while(!0)}function qu(){var e=Er.current;return Er.current=wr,e===null?wr:e}function Ri(){(Re===0||Re===3||Re===2)&&(Re=4),De===null||(dn&268435455)===0&&(Nr&268435455)===0||Jt(De,Ie)}function Pr(e,t){var n=ce;ce|=2;var o=qu();(De!==e||Ie!==t)&&(Rt=null,pn(e,t));do try{pf();break}catch(r){Iu(e,r)}while(!0);if(Wa(),ce=n,Er.current=o,Ae!==null)throw Error(l(261));return De=null,Ie=0,Re}function pf(){for(;Ae!==null;)Hu(Ae)}function mf(){for(;Ae!==null&&!Oc();)Hu(Ae)}function Hu(e){var t=Uu(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Bu(e):Ae=t,Ci.current=null}function Bu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=af(n,t,it),n!==null){Ae=n;return}}else{if(n=lf(n,t),n!==null){n.flags&=32767,Ae=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Ae=null;return}}if(t=t.sibling,t!==null){Ae=t;return}Ae=t=e}while(t!==null);Re===0&&(Re=5)}function mn(e,t,n){var o=he,r=ft.transition;try{ft.transition=null,he=1,hf(e,t,n,o)}finally{ft.transition=r,he=o}return null}function hf(e,t,n,o){do Hn();while(Kt!==null);if((ce&6)!==0)throw Error(l(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Gc(e,i),e===De&&(Ae=De=null,Ie=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||zr||(zr=!0,Qu(Lo,function(){return Hn(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=ft.transition,ft.transition=null;var s=he;he=1;var f=ce;ce|=4,Ci.current=null,uf(e,n),_u(n,e),Rd(Ra),$o=!!Pa,Ra=Pa=null,e.current=n,cf(n),Ic(),ce=f,he=s,ft.transition=i}else e.current=n;if(zr&&(zr=!1,Kt=e,Mr=r),i=e.pendingLanes,i===0&&(Yt=null),Bc(n.stateNode),et(e,Fe()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],o(r.value,{componentStack:r.stack,digest:r.digest});if(Fr)throw Fr=!1,e=Fi,Fi=null,e;return(Mr&1)!==0&&e.tag!==0&&Hn(),i=e.pendingLanes,(i&1)!==0?e===zi?Fo++:(Fo=0,zi=e):Fo=0,Ut(),null}function Hn(){if(Kt!==null){var e=Ml(Mr),t=ft.transition,n=he;try{if(ft.transition=null,he=16>e?16:e,Kt===null)var o=!1;else{if(e=Kt,Kt=null,Mr=0,(ce&6)!==0)throw Error(l(331));var r=ce;for(ce|=4,O=e.current;O!==null;){var i=O,s=i.child;if((O.flags&16)!==0){var f=i.deletions;if(f!==null){for(var m=0;m<f.length;m++){var b=f[m];for(O=b;O!==null;){var z=O;switch(z.tag){case 0:case 11:case 15:Co(8,z,i)}var A=z.child;if(A!==null)A.return=z,O=A;else for(;O!==null;){z=O;var N=z.sibling,L=z.return;if(Nu(z),z===b){O=null;break}if(N!==null){N.return=L,O=N;break}O=L}}}var q=i.alternate;if(q!==null){var B=q.child;if(B!==null){q.child=null;do{var ze=B.sibling;B.sibling=null,B=ze}while(B!==null)}}O=i}}if((i.subtreeFlags&2064)!==0&&s!==null)s.return=i,O=s;else e:for(;O!==null;){if(i=O,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Co(9,i,i.return)}var v=i.sibling;if(v!==null){v.return=i.return,O=v;break e}O=i.return}}var h=e.current;for(O=h;O!==null;){s=O;var y=s.child;if((s.subtreeFlags&2064)!==0&&y!==null)y.return=s,O=y;else e:for(s=h;O!==null;){if(f=O,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:Cr(9,f)}}catch($){Ne(f,f.return,$)}if(f===s){O=null;break e}var _=f.sibling;if(_!==null){_.return=f.return,O=_;break e}O=f.return}}if(ce=r,Ut(),kt&&typeof kt.onPostCommitFiberRoot=="function")try{kt.onPostCommitFiberRoot(Oo,e)}catch{}o=!0}return o}finally{he=n,ft.transition=t}}return!1}function Vu(e,t,n){t=Ln(n,t),t=lu(e,t,1),e=Wt(e,t,1),t=Ge(),e!==null&&(Xn(e,1,t),et(e,t))}function Ne(e,t,n){if(e.tag===3)Vu(e,e,n);else for(;t!==null;){if(t.tag===3){Vu(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Yt===null||!Yt.has(o))){e=Ln(n,e),e=su(t,e,1),t=Wt(t,e,1),e=Ge(),t!==null&&(Xn(t,1,e),et(t,e));break}}t=t.return}}function gf(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&n,De===e&&(Ie&n)===n&&(Re===4||Re===3&&(Ie&130023424)===Ie&&500>Fe()-Ni?pn(e,0):Ei|=n),et(e,t)}function $u(e,t){t===0&&((e.mode&1)===0?t=1:(t=qo,qo<<=1,(qo&130023424)===0&&(qo=4194304)));var n=Ge();e=At(e,t),e!==null&&(Xn(e,t,n),et(e,n))}function xf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),$u(e,n)}function vf(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(l(314))}o!==null&&o.delete(t),$u(e,n)}var Uu;Uu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)Je=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Je=!1,rf(e,t,n);Je=(e.flags&131072)!==0}else Je=!1,ke&&(t.flags&1048576)!==0&&js(t,sr,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Sr(e,t),e=t.pendingProps;var r=zn(t,He.current);Tn(t,n),r=ri(null,t,o,e,r,n);var i=ai();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(o)?(i=!0,ar(t)):i=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Xa(t),r.updater=br,t.stateNode=r,r._reactInternals=t,di(t,o,e,n),t=hi(null,t,o,!0,i,n)):(t.tag=0,ke&&i&&Ha(t),We(null,t,r,n),t=t.child),t;case 16:o=t.elementType;e:{switch(Sr(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=wf(o),e=vt(o,e),r){case 0:t=mi(null,t,o,e,n);break e;case 1:t=xu(null,t,o,e,n);break e;case 11:t=fu(null,t,o,e,n);break e;case 14:t=pu(null,t,o,vt(o.type,e),n);break e}throw Error(l(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),mi(e,t,o,r,n);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),xu(e,t,o,r,n);case 3:e:{if(vu(t),e===null)throw Error(l(387));o=t.pendingProps,i=t.memoizedState,r=i.element,Ps(e,t),mr(t,o,null,n);var s=t.memoizedState;if(o=s.element,i.isDehydrated)if(i={element:o,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){r=Ln(Error(l(423)),t),t=yu(e,t,o,n,r);break e}else if(o!==r){r=Ln(Error(l(424)),t),t=yu(e,t,o,n,r);break e}else for(at=Bt(t.stateNode.containerInfo.firstChild),rt=t,ke=!0,xt=null,n=As(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(_n(),o===r){t=Pt(e,t,n);break e}We(e,t,o,n)}t=t.child}return t;case 5:return Ds(t),e===null&&$a(t),o=t.type,r=t.pendingProps,i=e!==null?e.memoizedProps:null,s=r.children,Ta(o,r)?s=null:i!==null&&Ta(o,i)&&(t.flags|=32),gu(e,t),We(e,t,s,n),t.child;case 6:return e===null&&$a(t),null;case 13:return wu(e,t,n);case 4:return Ja(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Pn(t,null,o,n):We(e,t,o,n),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),fu(e,t,o,r,n);case 7:return We(e,t,t.pendingProps,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,i=t.memoizedProps,s=r.value,ve(dr,o._currentValue),o._currentValue=s,i!==null)if(gt(i.value,s)){if(i.children===r.children&&!Ke.current){t=Pt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var f=i.dependencies;if(f!==null){s=i.child;for(var m=f.firstContext;m!==null;){if(m.context===o){if(i.tag===1){m=_t(-1,n&-n),m.tag=2;var b=i.updateQueue;if(b!==null){b=b.shared;var z=b.pending;z===null?m.next=m:(m.next=z.next,z.next=m),b.pending=m}}i.lanes|=n,m=i.alternate,m!==null&&(m.lanes|=n),Ya(i.return,n,t),f.lanes|=n;break}m=m.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(l(341));s.lanes|=n,f=s.alternate,f!==null&&(f.lanes|=n),Ya(s,n,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}We(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,Tn(t,n),r=ct(r),o=o(r),t.flags|=1,We(e,t,o,n),t.child;case 14:return o=t.type,r=vt(o,t.pendingProps),r=vt(o.type,r),pu(e,t,o,r,n);case 15:return mu(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),Sr(e,t),t.tag=1,Xe(o)?(e=!0,ar(t)):e=!1,Tn(t,n),au(t,o,r),di(t,o,r,n),hi(null,t,o,!0,e,n);case 19:return ku(e,t,n);case 22:return hu(e,t,n)}throw Error(l(156,t.tag))};function Qu(e,t){return Cl(e,t)}function yf(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,o){return new yf(e,t,n,o)}function Ti(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wf(e){if(typeof e=="function")return Ti(e)?1:0;if(e!=null){if(e=e.$$typeof,e===lt)return 11;if(e===ge)return 14}return 2}function Zt(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Rr(e,t,n,o,r,i){var s=2;if(o=e,typeof e=="function")Ti(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case J:return hn(n.children,r,i,t);case ue:s=8,r|=8;break;case se:return e=pt(12,n,t,r|2),e.elementType=se,e.lanes=i,e;case Qe:return e=pt(13,n,t,r),e.elementType=Qe,e.lanes=i,e;case te:return e=pt(19,n,t,r),e.elementType=te,e.lanes=i,e;case Ee:return Tr(n,r,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Se:s=10;break e;case Ue:s=9;break e;case lt:s=11;break e;case ge:s=14;break e;case Ye:s=16,o=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return t=pt(s,n,t,r),t.elementType=e,t.type=o,t.lanes=i,t}function hn(e,t,n,o){return e=pt(7,e,o,t),e.lanes=n,e}function Tr(e,t,n,o){return e=pt(22,e,o,t),e.elementType=Ee,e.lanes=n,e.stateNode={isHidden:!1},e}function Di(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function Li(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function bf(e,t,n,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ca(0),this.expirationTimes=ca(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ca(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Oi(e,t,n,o,r,i,s,f,m){return e=new bf(e,t,n,f,m),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xa(i),e}function kf(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Z,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function Wu(e){if(!e)return $t;e=e._reactInternals;e:{if(nn(e)!==e||e.tag!==1)throw Error(l(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(l(171))}if(e.tag===1){var n=e.type;if(Xe(n))return bs(e,n,t)}return t}function Gu(e,t,n,o,r,i,s,f,m){return e=Oi(n,o,!0,e,r,i,s,f,m),e.context=Wu(null),n=e.current,o=Ge(),r=Xt(n),i=_t(o,r),i.callback=t??null,Wt(n,i,r),e.current.lanes=r,Xn(e,r,o),et(e,o),e}function Dr(e,t,n,o){var r=t.current,i=Ge(),s=Xt(r);return n=Wu(n),t.context===null?t.context=n:t.pendingContext=n,t=_t(i,s),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=Wt(r,t,s),e!==null&&(bt(e,r,s,i),pr(e,r,s)),s}function Lr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Yu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ii(e,t){Yu(e,t),(e=e.alternate)&&Yu(e,t)}function Sf(){return null}var Ku=typeof reportError=="function"?reportError:function(e){console.error(e)};function qi(e){this._internalRoot=e}Or.prototype.render=qi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));Dr(e,t,null,null)},Or.prototype.unmount=qi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fn(function(){Dr(null,e,null,null)}),t[Nt]=null}};function Or(e){this._internalRoot=e}Or.prototype.unstable_scheduleHydration=function(e){if(e){var t=Pl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<It.length&&t!==0&&t<It[n].priority;n++);It.splice(n,0,e),n===0&&Dl(e)}};function Hi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ir(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xu(){}function jf(e,t,n,o,r){if(r){if(typeof o=="function"){var i=o;o=function(){var b=Lr(s);i.call(b)}}var s=Gu(t,o,e,0,null,!1,!1,"",Xu);return e._reactRootContainer=s,e[Nt]=s.current,fo(e.nodeType===8?e.parentNode:e),fn(),s}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var f=o;o=function(){var b=Lr(m);f.call(b)}}var m=Oi(e,0,!1,null,null,!1,!1,"",Xu);return e._reactRootContainer=m,e[Nt]=m.current,fo(e.nodeType===8?e.parentNode:e),fn(function(){Dr(t,m,n,o)}),m}function qr(e,t,n,o,r){var i=n._reactRootContainer;if(i){var s=i;if(typeof r=="function"){var f=r;r=function(){var m=Lr(s);f.call(m)}}Dr(t,s,e,r)}else s=jf(n,t,e,r,o);return Lr(s)}Al=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Kn(t.pendingLanes);n!==0&&(da(t,n|1),et(t,Fe()),(ce&6)===0&&(qn=Fe()+500,Ut()))}break;case 13:fn(function(){var o=At(e,1);if(o!==null){var r=Ge();bt(o,e,1,r)}}),Ii(e,1)}},fa=function(e){if(e.tag===13){var t=At(e,134217728);if(t!==null){var n=Ge();bt(t,e,134217728,n)}Ii(e,134217728)}},_l=function(e){if(e.tag===13){var t=Xt(e),n=At(e,t);if(n!==null){var o=Ge();bt(n,e,t,o)}Ii(e,t)}},Pl=function(){return he},Rl=function(e,t){var n=he;try{return he=e,t()}finally{he=n}},ra=function(e,t,n){switch(t){case"input":if(Kr(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var r=or(o);if(!r)throw Error(l(90));rl(o),Kr(o,r)}}}break;case"textarea":ul(e,n);break;case"select":t=n.value,t!=null&&xn(e,!!n.multiple,t,!1)}},vl=_i,yl=fn;var Cf={usingClientEntryPoint:!1,Events:[ho,Nn,or,gl,xl,_i]},zo={findFiberByHostInstance:on,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ef={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Sl(e),e===null?null:e.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||Sf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hr.isDisabled&&Hr.supportsFiber)try{Oo=Hr.inject(Ef),kt=Hr}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cf,tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hi(t))throw Error(l(200));return kf(e,t,null,n)},tt.createRoot=function(e,t){if(!Hi(e))throw Error(l(299));var n=!1,o="",r=Ku;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Oi(e,1,!1,null,null,n,!1,o,r),e[Nt]=t.current,fo(e.nodeType===8?e.parentNode:e),new qi(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=Sl(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return fn(e)},tt.hydrate=function(e,t,n){if(!Ir(t))throw Error(l(200));return qr(null,e,t,!0,n)},tt.hydrateRoot=function(e,t,n){if(!Hi(e))throw Error(l(405));var o=n!=null&&n.hydratedSources||null,r=!1,i="",s=Ku;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Gu(t,null,e,1,n??null,r,!1,i,s),e[Nt]=t.current,fo(e),o)for(e=0;e<o.length;e++)n=o[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new Or(t)},tt.render=function(e,t,n){if(!Ir(t))throw Error(l(200));return qr(null,e,t,!1,n)},tt.unmountComponentAtNode=function(e){if(!Ir(e))throw Error(l(40));return e._reactRootContainer?(fn(function(){qr(null,null,e,!1,function(){e._reactRootContainer=null,e[Nt]=null})}),!0):!1},tt.unstable_batchedUpdates=_i,tt.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!Ir(n))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return qr(e,t,n,!1,o)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var ac;function Tf(){if(ac)return $i.exports;ac=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(u){console.error(u)}}return a(),$i.exports=Rf(),$i.exports}var ic;function Df(){if(ic)return Br;ic=1;var a=Tf();return Br.createRoot=a.createRoot,Br.hydrateRoot=a.hydrateRoot,Br}var Lf=Df();const Of=mc(Lf),If=["aviso","atualizar","historico","bloco-notas"];function Me({nome:a,tamanho:u=16,className:l,style:p}){return c.jsx("img",{src:`./icones/${a}.png`,alt:"","aria-hidden":"true",width:u,height:u,className:l,style:{imageRendering:u>=32||If.includes(a)?"pixelated":"auto",display:"inline-block",verticalAlign:"middle",flexShrink:0,...p}})}function qf(){const[a,u]=X.useState(0),[l,p]=X.useState(0),[d,g]=X.useState(!0),[k,j]=X.useState(!0),[w,S]=X.useState("pt"),M=["Iniciando protocolo emocional…","Inicializando simulação de afeto…","Carregando emoções profissionais…","Sincronizando boas intenções corporativas…"];return X.useEffect(()=>{const T=setInterval(()=>{u(R=>R>=100?(clearInterval(T),100):R+1)},100),E=[{progress:0,index:0},{progress:25,index:1},{progress:50,index:2},{progress:75,index:3}],P=setInterval(()=>{u(R=>{const ae=E.find(ee=>R>=ee.progress&&l<ee.index);return ae&&p(ae.index),R})},100),H=setInterval(()=>{g(R=>!R)},300),V=setInterval(()=>{j(R=>!R)},500);return()=>{clearInterval(T),clearInterval(P),clearInterval(H),clearInterval(V)}},[l]),c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>S("pt"),className:`lang-button ${w==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>S("en"),className:`lang-button ${w==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"splash-window",children:[c.jsx("div",{className:"splash-title-bar",children:c.jsx("span",{style:{fontFamily:"MS Sans Serif",fontSize:"14px",fontWeight:"bold"},children:"Iniciando Protocolo..."})}),c.jsxs("div",{className:"splash-content",children:[c.jsx("div",{className:`loading-text ${d?"visible":"invisible"}`,children:M[l]}),c.jsx("div",{className:"progress-bar-container",children:c.jsx("div",{className:"progress-bar-fill",style:{width:`${a}%`}})}),c.jsxs("div",{className:`progress-percentage ${k?"visible":"invisible"}`,children:[a,"%"]}),c.jsx("div",{className:"globe-container",children:c.jsx("div",{className:"globe-icon",children:c.jsx(Me,{nome:"globo",tamanho:64})})}),c.jsx("div",{className:"brand-text",children:"Simulador de afeto corporativo 2000™"}),c.jsx("div",{className:"brand-tagline",children:"Porque sentir algo no trabalho também dá trabalho."})]})]}),c.jsx("style",{children:`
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
 */const Hf=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Bf=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,l,p)=>p?p.toUpperCase():l.toLowerCase()),lc=a=>{const u=Bf(a);return u.charAt(0).toUpperCase()+u.slice(1)},hc=(...a)=>a.filter((u,l,p)=>!!u&&u.trim()!==""&&p.indexOf(u)===l).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=X.forwardRef(({color:a="currentColor",size:u=24,strokeWidth:l=2,absoluteStrokeWidth:p,className:d="",children:g,iconNode:k,...j},w)=>X.createElement("svg",{ref:w,...Vf,width:u,height:u,stroke:a,strokeWidth:p?Number(l)*24/Number(u):l,className:hc("lucide",d),...j},[...k.map(([S,M])=>X.createElement(S,M)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=(a,u)=>{const l=X.forwardRef(({className:p,...d},g)=>X.createElement($f,{ref:g,iconNode:u,className:hc(`lucide-${Hf(lc(a))}`,`lucide-${a}`,p),...d}));return l.displayName=lc(a),l};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],gc=qe("arrow-left",Uf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],Wf=qe("battery",Qf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],xc=qe("check",Gf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],Kf=qe("coffee",Yf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Jf=qe("copy",Xf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],ep=qe("handshake",Zf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],np=qe("history",tp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],rp=qe("image",op);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],vc=qe("loader-circle",ap);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],lp=qe("pen-tool",ip);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],up=qe("refresh-cw",sp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],dp=qe("shuffle",cp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],tn=qe("sparkles",fp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],mp=qe("triangle-alert",pp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],gp=qe("wand-sparkles",hp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vp=qe("x",xp);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],wp=qe("zap",yp);function bp(a,u,l){if(!a||!(Math.random()>.4))return null;if(a==="tech")if(u>70){const d=[`Mais um ano entregando código, resolvendo problema invisível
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
Que hoje nada quebre`];return d[Math.floor(Math.random()*d.length)]}if(a==="design")if(u>70){const d=[`Hoje é permitido não iterar.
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
Só comemoração`];return d[Math.floor(Math.random()*d.length)]}if(a==="marketing")if(u>70){const d=[`Hoje a métrica é simples:
seu impacto é alto`,`Parabéns!
Seguimos contando com você
pra transformar ideia em resultado`,`Esse aniversário tem bom engajamento.
Justíssimo`,"Hoje o alcance é humano","Essa data performa bem",`Parabéns!
Seu impacto segue acima da média`,`Hoje a métrica é simples:
você faz falta quando não está`,"Seguimos contando com seu olhar estratégico","Esse aniversário tem ROI emocional positivo"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Parabéns!
Hoje o resultado que importa é você existir aqui`,"Performance humana em alta.","Essa data performa bem","Hoje o alcance é humano",`Parabéns!
Seu impacto segue acima da média`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje a métrica é simples:
parabéns`,"Essa data performa bem"];return d[Math.floor(Math.random()*d.length)]}if(a==="comunicacao")if(u>70){const d=[`Hoje o texto é simples:
parabéns`,`Valeu por escolher palavras
mesmo quando o contexto é caótico`,`Hoje a mensagem é curta,
mas sincera`,"Hoje o texto é direto: parabéns",`Valeu por escolher palavras
quando o silêncio seria mais fácil`,"Você melhora a conversa","Hoje não precisa revisar nada","Seguimos aprendendo com sua forma de comunicar",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje o texto é simples:
parabéns`,"Você melhora a conversa","Hoje não precisa revisar nada",`Essa mensagem é curta,
mas a admiração não`];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Hoje o texto é simples:
parabéns`,`Hoje a mensagem é curta,
mas sincera`];return d[Math.floor(Math.random()*d.length)]}if(a==="agencia")if(u>70){const d=[`Parabéns!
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
É pra você`];return d[Math.floor(Math.random()*d.length)]}if(a==="gestao")if(u>70){const d=[`Parabéns!
Mais um ano equilibrando pessoas, prazos e expectativas`,`Hoje não precisa priorizar nada.
Só comemorar`,`Valeu por manter o rumo
quando tudo muda`,"Hoje não precisa alinhar nada","Parabéns por sustentar decisões difíceis","Valeu por equilibrar pessoas e prazos","Hoje o roadmap é simples: comemorar","Seguimos confiando no seu critério","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje não precisa priorizar nada.
Só comemorar`,"Parabéns por sustentar decisões difíceis","Hoje o roadmap é simples: comemorar","Mais um ciclo mantendo o rumo"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje não precisa priorizar nada","Hoje o roadmap é simples: você"];return d[Math.floor(Math.random()*d.length)]}if(a==="rh")if(u>70){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho também é gente","Parabéns por sustentar esse espaço de troca","Valeu por lembrar que trabalho é gente","Parabéns por sustentar escuta e presença","Hoje o processo é afeto","Seguimos reconhecendo seu impacto humano","Você melhora o clima. De verdade"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente","Você melhora o clima. De verdade","Hoje o processo é afeto"];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje é dia de cuidar de quem cuida","Valeu por lembrar que trabalho é gente"];return d[Math.floor(Math.random()*d.length)]}if(a==="dados")if(u>70){const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar","Parabéns por transformar número em decisão",`Os dados confirmam:
você faz diferença`,`Hipótese validada:
merece comemoração`,"Hoje a evidência é emocional","Valeu por transformar número em sentido","Seguimos confiando na sua leitura","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Os dados confirmam:
você faz diferença por aqui`,`Hipótese confirmada:
trabalhar com você melhora o clima`,`Hipótese validada:
merece comemoração`,"Evidência suficiente pra comemorar","Esse aniversário é estatisticamente relevante"];return d[Math.floor(Math.random()*d.length)]}else{const d=[`Os dados confirmam:
hoje é seu aniversário`,"Evidência suficiente pra comemorar"];return d[Math.floor(Math.random()*d.length)]}if(a==="geral")if(u>70){const d=[`Hoje é sobre você.
O resto pode esperar`,`Feliz aniversário!
Seguimos juntos`,`Hoje é sobre você.
O resto espera`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui"];return d[Math.floor(Math.random()*d.length)]}else if(u>40){const d=[`Hoje é sobre você.
O resto pode esperar`,`Parabéns!
Seguimos juntos`,"Valeu por somar","Você faz diferença aqui",`Feliz aniversário.
De verdade`];return d[Math.floor(Math.random()*d.length)]}else{const d=["Hoje a rotina pausa",`Feliz aniversário.
De verdade`,"Hoje é sobre você"];return d[Math.floor(Math.random()*d.length)]}return null}const yc={id:"aniversario",nome:"Aniversário",emoji:"🎂",titulo:a=>`★ PARABÉNS, ${a.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:[{t:"Hoje é oficialmente permitido te exaltar.",i:["a"]},{t:`Hoje o calendário avisou, mas a convivência já tinha deixado claro:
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
do seu calendário para comemorar adequadamente.`,"Lembrando que aniversário não justifica atraso na entrega. Parabéns mesmo assim.","Quem ainda não contribuiu com a vaquinha, fica a dica.",'[Desejamos|Desejo] que o próximo ciclo tenha mais aumento e menos "oportunidade de crescimento".',"Feliz aniversário. A meta continua a mesma, mas hoje a gente finge que não."],ps:["P.S.: encaminhe pra 7 colegas antes da daily ou o bolo não vem.","Enviado do meu BlackBerry.","P.S.: ninguém sabe quem organizou a vaquinha. Nem eu.","P.S.: a foto do parabéns vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "obrigado, pessoal" no grupo de 200 pessoas.'],departamento:(a,u)=>bp(a,u==="a"?80:u==="m"?50:20)},kp={tech:["Que nenhum deploy aconteça entre os dias 24 e 26.","Que o único incêndio do recesso seja no pisca-pisca.","Que o plantão do dia 31 seja só de rabanada.","Que o único merge do recesso seja de famílias na ceia."],design:['Que nenhum "só um ajuste" chegue até o dia 6.',"Hoje é permitido não iterar. Nem no amigo secreto.",'Que o amigo secreto não te peça "algo mais clean".',"Hoje o grid pode desalinhar. É Natal."],marketing:["Essa mensagem tem alcance orgânico garantido.","Meta do recesso: engajamento zero.","Campanha de fim de ano aprovada: você descansando.","Que o único funil do recesso seja o do panetone."],comunicacao:["Este texto foi revisado zero vezes. É Natal.","Hoje o tom de voz é panetone.","Hoje nenhuma vírgula precisa de aprovação.","Release de fim de ano: você merece o recesso."],agencia:["Que o cliente não peça refação na véspera.","Hoje não é pra ontem. É pra depois do dia 6.","Que o job de Natal não chegue dia 23 com prazo pro 24.","Briefing do recesso: não fazer nada. Sem refação."],gestao:["Prioridade do recesso: nenhuma.","O roadmap de dezembro tem um item só: descansar.","One-on-one de hoje: você com o panetone.","Que nenhuma planilha de headcount apareça na ceia.","Que o Papai Noel traga headcount."],rh:["Que o recesso seja de verdade, sem pesquisa de clima.","Hoje o processo é afeto. E panetone.","Hoje o feedback é só positivo. E tem rabanada.","Que o banco de horas vire banco de cochilo."],dados:["Os dados confirmam: é Natal.","Hipótese validada: você merece o recesso.","Correlação confirmada: recesso e felicidade.","Que nenhum dashboard quebre até o dia 6."],geral:["Que o recesso seja maior que a lista de pendências.","Hoje a rotina pausa. Até o dia 6.","Que o recesso tenha mais rabanada do que reunião.","Hoje a única entrega é estar presente na ceia."]},Sp={id:"natal",nome:"Natal",emoji:"🎄",titulo:a=>`★ FELIZ NATAL, ${a.toUpperCase()}! ★`,vibes:{"gratidao-maxima":{abertura:["O ano acabou, as metas nem todas.",`Antes do recesso (pra quem tem),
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
neste ecossistema chamado 2027.`,"Este comunicado não exige resposta. Nem em janeiro.","Pauta encerrada. Próxima reunião: depois do dia 6.","Fica dispensada a apresentação de relatório sobre a ceia.","Este documento tem validade até o dia 6."],fecho:["Seguimos.","Cordialmente, e boas festas.","Atenciosamente, e com um pouco de afeto.","Sem mais para o momento. Feliz Natal.","De acordo. Boas festas.","Aguardamos retorno em 2027."],piada:["({p}. Mas isso não consta em ata.)"]}},passivoAgressivo:["Bom recesso pra quem tem recesso.","Conforme alinhado, o Natal é dia 25. Fica o registro.","[Esperamos|Espero] que consiga desligar o notebook até lá.","Lembrando que o recesso não vale pra quem está de plantão. Boas festas mesmo assim.","Quem ainda não pagou o amigo secreto, fica a dica.","Bom recesso. As pendências te esperam com carinho no dia 6.","Que seu recesso seja tão longo quanto o seu último áudio no grupo.",'Lembrando que o prazo "antes do recesso" vence amanhã. Feliz Natal.'],ps:["P.S.: encaminhe pra 7 colegas antes da confraternização ou seu amigo secreto vai te dar meia.","Enviado do meu celular corporativo.","P.S.: o panetone da copa é de frutas. Ninguém foi avisado.","P.S.: a foto da confraternização vai pro mural. Desculpa antecipadamente.",'P.S.: favor não responder com "igualmente" pra todo mundo.',"P.S.: se essa mensagem chegar de novo, é porque o RH reenviou pra todo mundo.","P.S.: alguém deixou a marmita na geladeira da copa desde novembro. Feliz Natal pra essa pessoa também."],departamento:(a,u)=>{const l=kp[a];return l?l[Math.floor(Math.random()*l.length)]:null}},wc=[{id:"tech",label:"Tecnologia / Desenvolvimento",keywords:["deploy","bug","deadline","stack","sprint","incêndio em produção","café","merge"],tone_bias:"ironia técnica + sobrevivência coletiva",examples:[`Parabéns!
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
Seguimos juntos.`]}];function jp(a){return wc.find(u=>u.id===a)}function Cp(a){const u=jp(a);return u?u.label:""}const bc=[yc,Sp];function kc(a){return bc.find(u=>u.id===a)??yc}const Sc={"gratidao-maxima":1,"estritamente-profissional":2,"humor-acido":3,"powerpoint-autoajuda":4};function Zi(a){return a&&a in Sc?a:"gratidao-maxima"}function Ep(a){return Sc[Zi(a)]}function Np(a){return a<34?"b":a<67?"m":"a"}function Fp(a=50){return a<34?"minimo":a<67?"medio":"maximo"}const jc="afeto:recentes";function Cc(){try{return JSON.parse(localStorage.getItem(jc)||"[]")}catch{return[]}}function zp(a){try{localStorage.setItem(jc,JSON.stringify([...a,...Cc()].slice(0,24)))}catch{}}function Mp(a){return typeof a=="string"?a:a.t}function Ap(a,u){return typeof a=="string"||a.i.includes(u)}function _p(a,u,l){const p=a.filter(j=>Ap(j,u)).map(Mp);if(p.length===0)return null;const d=p.filter(j=>!l.has(j)),g=d.length?d:p,k=g[Math.floor(Math.random()*g.length)];return l.add(k),k}function Pp(a,u){const l=(u.modo??"time")!=="eu",p=u.departamento&&u.departamento!=="geral"?`, do time de ${Cp(u.departamento).replace(/^\S+\s/,"").split(" /")[0]}`:"";return a.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(d,g,k)=>l?g:k).replace(/\{nome\}/g,u.nome||"colega").replace(/\{dept\}/g,p).replace(/\{o\}/g,u.linguagemInclusiva?"e":"o(a)")}function Rp(a){return a.trim().replace(/[.!?…]+$/,"")}function Tp(a){return/[.!?…)]$/.test(a.trim())?a.trim():`${a.trim()}.`}function Dp(a){var T;const u=kc(a.ocasiao),l=Zi(a.vibeCheck),p=u.vibes[l],d=Np(a.intimidade),g=Fp(a.esforco),k=new Set(Cc()),j=[],w=E=>{const P=_p(E,d,k);return P&&j.push(P),P},S=[];S.push(w(p.abertura));let M=null;if((T=a.piadaInterna)!=null&&T.trim())M=p.piada[Math.floor(Math.random()*p.piada.length)].replace("{p}",Rp(a.piadaInterna));else if(a.departamento&&Math.random()<.5){const E=u.departamento(a.departamento,d);M=E?Tp(E):null}return g!=="minimo"&&S.push(w(p.reconhecimento)),S.push(M),g==="maximo"&&S.push(w(p.comentario)),a.passiveAggressive&&S.push(w(u.passivoAgressivo)),S.push(w(p.fecho)),g==="maximo"&&S.push(w(u.ps)),zp(j),S.filter(E=>!!E).map(E=>Pp(E,a)).join(`

`)}function Lp(a){var g;let l=1+(a.esforco??50)/100*5+(100-a.intimidade)/100*3;a.passiveAggressive&&(l+=1),Zi(a.vibeCheck)==="powerpoint-autoajuda"&&(l+=1),(g=a.piadaInterna)!=null&&g.trim()&&a.intimidade<34&&(l+=1);const p=Math.max(1,Math.min(10,Math.round(l))),d=p<=3?"Socialmente aceitável":p<=5?"Leve desconforto na copa":p<=7?"Vão comentar no café":p<=9?"Print garantido no grupo":"Pedido de desculpas recomendado";return{nota:p,rotulo:d}}function Op({onQuickSetup:a,onFullSetup:u,ocasiao:l,onOcasiaoChange:p}){const[d,g]=X.useState("pt");return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>g("pt"),className:`lang-button ${d==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>g("en"),className:`lang-button ${d==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-4xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(tn,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-8",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsx("h1",{className:"choice-title",children:"Como você quer gerar sua mensagem?"}),c.jsx("p",{className:"choice-subtitle",children:"Porque sentir algo no trabalho também dá trabalho."})]}),c.jsxs("fieldset",{className:"ocasiao-picker",children:[c.jsx("legend",{children:"Qual afeto obrigatório de hoje?"}),bc.map(k=>c.jsxs("label",{className:`ocasiao-option ${l===k.id?"is-active":""}`,children:[c.jsx("input",{type:"radio",name:"ocasiao",value:k.id,checked:l===k.id,onChange:()=>p(k.id)}),c.jsx("span",{children:k.nome})]},k.id))]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[c.jsxs("button",{onClick:a,className:"choice-card choice-card-quick",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(wp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Estou sem criatividade"}),c.jsx("p",{className:"choice-card-description",children:"Só preciso de algo educado, humano e que não pareça um CTRL+C / CTRL+V corporativo."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Rápido"})]}),c.jsxs("button",{onClick:u,className:"choice-card choice-card-full",children:[c.jsx("div",{className:"choice-card-icon",children:c.jsx(lp,{className:"w-12 h-12"})}),c.jsx("h2",{className:"choice-card-title",children:"Quero caprichar"}),c.jsx("p",{className:"choice-card-description",children:"Tenho tempo, café e emoções suficientes para personalizar."}),c.jsx("div",{className:"choice-card-badge",children:"Modo Avançado"})]})]}),c.jsxs("div",{className:"choice-footer",children:[c.jsx(Me,{nome:"lampada",tamanho:16,style:{marginRight:4}}),"Dica: Ambas as opções geram mensagens humanizadas. A diferença está no nível de controle."]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Ip({label:a,helperText:u,state:l="default",error:p,disabled:d,className:g="",...k}){const j=d||l==="disabled",w=l==="error"||p,S=l==="success",M=l==="loading",T=()=>w?"border-[#CC0000] bg-[#FFE8E8]":S?"border-[#00CC00] bg-[#E8FFE8]":j?"border-[#999] bg-[#E0E0E0] text-[#999]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-input-wrapper ${g}`,children:[a&&c.jsx("label",{className:"retro-label",children:a}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{...k,disabled:j,className:`retro-input ${T()}`}),M&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(vc,{className:"w-4 h-4 animate-spin text-gray-600"})}),S&&!M&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(xc,{className:"w-4 h-4 text-green-600"})}),w&&!M&&c.jsx("div",{className:"absolute right-2 top-1/2 -translate-y-1/2",children:c.jsx(vp,{className:"w-4 h-4 text-red-600"})})]}),u&&!p&&c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:u}),p&&c.jsxs("div",{className:"text-xs text-red-700 font-bold mt-1",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Me,{nome:"aviso",tamanho:16,style:{marginRight:4}}),p]}),c.jsx("style",{children:`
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
      `})]})}function qp({label:a,helperText:u,value:l,onChange:p,min:d=0,max:g=100,step:k=1,leftIcon:j,rightIcon:w,valueLabel:S,state:M="default",disabled:T=!1,className:E=""}){const P=T||M==="disabled",H=()=>M==="error"?"border-[#CC0000] bg-[#FFE8E8]":M==="success"?"border-[#00CC00] bg-[#E8FFE8]":P?"border-[#999] bg-[#E0E0E0]":"border-[#999] bg-white";return c.jsxs("div",{className:`retro-slider-wrapper ${E}`,children:[a&&c.jsx("label",{className:"retro-label",children:a}),u&&c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:u}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[j&&c.jsx("div",{className:"flex-shrink-0",children:j}),c.jsx("input",{type:"range",min:d,max:g,step:k,value:l,onChange:V=>p(parseInt(V.target.value)),disabled:P,className:`retro-slider ${H()}`}),w&&c.jsx("div",{className:"flex-shrink-0",children:w})]}),S&&c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:S(l)}),c.jsx("style",{children:`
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
      `})]})}function Bn({children:a,variant:u="primary",state:l="default",disabled:p=!1,loading:d=!1,onClick:g,className:k="",type:j="button"}){const w=p||d||l==="disabled"||l==="loading",S=d?"loading":l,T=(()=>{switch(u){case"primary":return{default:"bg-gradient-to-b from-[#0054E3] to-[#0033AA] text-white border-[#0054E3]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#CC0000] to-[#990000] text-white border-[#CC0000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"secondary":return{default:"bg-gradient-to-b from-[#ECE9D8] to-[#D4D0C8] text-black border-white",success:"bg-gradient-to-b from-[#D4FF33] to-[#AADD11] text-black border-[#D4FF33]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"};case"critical":return{default:"bg-gradient-to-b from-[#FF0000] to-[#CC0000] text-white border-[#FF0000]",success:"bg-gradient-to-b from-[#00CC00] to-[#009900] text-white border-[#00CC00]",error:"bg-gradient-to-b from-[#990000] to-[#660000] text-white border-[#990000]",disabled:"bg-gradient-to-b from-[#999] to-[#777] text-[#ccc] border-[#999]"};case"lucky":return{default:"bg-gradient-to-b from-[#FFD700] to-[#FF8C00] text-black border-[#FFD700]",success:"bg-gradient-to-b from-[#BFFF00] to-[#99CC00] text-black border-[#BFFF00]",error:"bg-gradient-to-b from-[#FFB3B3] to-[#FF8080] text-black border-[#FFB3B3]",disabled:"bg-gradient-to-b from-[#E0E0E0] to-[#C0C0C0] text-[#999] border-[#E0E0E0]"}}})(),E=S==="disabled"||S==="loading"?T.disabled:S==="success"?T.success:S==="error"?T.error:T.default;return c.jsxs("button",{type:j,onClick:w?void 0:g,disabled:w,className:`
        retro-button
        ${E}
        ${w?"cursor-not-allowed opacity-60":"cursor-pointer hover:brightness-110"}
        ${k}
      `,children:[d&&c.jsx(vc,{className:"w-4 h-4 animate-spin inline-block mr-2"}),a,c.jsx("style",{children:`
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
      `})]})}function Ec({label:a,value:u,onChange:l,helperText:p,required:d=!1}){return c.jsxs("div",{style:{width:"100%"},children:[a&&c.jsx("label",{style:{display:"block",fontFamily:"Arial, sans-serif",fontSize:"13px",fontWeight:"bold",color:"#000080",marginBottom:"6px"},children:a}),c.jsxs("select",{value:u,onChange:g=>l(g.target.value),required:d,style:{width:"100%",padding:"12px 16px",fontSize:"14px",fontFamily:"Arial, sans-serif",border:"3px inset #808080",borderRadius:"4px",background:"white",boxShadow:"inset 1px 1px 2px rgba(0, 0, 0, 0.1)",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23000080' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:"36px"},children:[c.jsx("option",{value:"",disabled:!0,children:"Selecione um departamento..."}),wc.map(g=>c.jsx("option",{value:g.id,children:g.label},g.id))]}),p&&c.jsx("p",{style:{fontFamily:"Arial, sans-serif",fontSize:"11px",color:"#666",marginTop:"4px",fontStyle:"italic"},children:p})]})}function Hp({onGenerate:a,onBack:u}){const[l,p]=X.useState(""),[d,g]=X.useState(""),[k,j]=X.useState(50),[w,S]=X.useState(!0),[M,T]=X.useState("pt"),E=()=>{if(!l.trim()){alert("Por favor, preencha o nome do ser celebrado!");return}a({nome:l.trim(),departamento:d||void 0,intimidade:k,contexto:"time"})};return c.jsxs("div",{className:"min-h-screen flex items-center justify-center p-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>T("pt"),className:`lang-button ${M==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>T("en"),className:`lang-button ${M==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"w-full max-w-2xl",children:[c.jsx("div",{className:"retro-window-header",children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(tn,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]})}),c.jsxs("div",{className:"retro-window p-6",children:[c.jsxs("button",{onClick:u,className:"back-button",children:[c.jsx(gc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"text-center mb-6 mt-4",children:[c.jsx("h1",{className:"quick-title",children:"Setup Rápido"}),c.jsx("p",{className:"quick-subtitle",children:"Preencha apenas o essencial e deixe o resto com a gente"})]}),c.jsxs("div",{className:"quick-form",children:[c.jsxs("div",{className:"form-group-box",children:[c.jsx("div",{className:"form-group-label",children:"Ficha cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsx(Ip,{label:"Nome do ser celebrado:",value:l,onChange:P=>p(P.target.value),placeholder:"Ex: Maria Silva",helperText:"Obrigatório* — prometemos não usar 'fulano(a)' nem 'Nome'"}),c.jsx(Ec,{label:"Departamento:",value:d,onChange:g,helperText:"Opcional — ajuda a ajustar o tom e as referências da mensagem"}),c.jsx(qp,{label:"Nível de Intimidade:",helperText:"O quanto você conhece essa pessoa (emocionalmente falando)?",value:k,onChange:j,leftIcon:c.jsx(gp,{className:"w-6 h-6 text-gray-500 pixelated"}),rightIcon:c.jsx(tn,{className:"w-6 h-6 text-amber-700 pixelated"}),valueLabel:P=>P<34?"Apenas crachá":P<67?"Colega querido":"Bebemos café juntos"})]})]}),c.jsxs("div",{className:"info-box",children:[c.jsx("div",{className:"info-icon",children:c.jsx(Me,{nome:"lampada",tamanho:32})}),c.jsxs("div",{className:"info-text",children:[c.jsx("strong",{children:"Modo rápido ativado!"}),c.jsx("br",{}),"Vamos gerar uma mensagem educada, humana e socialmente apropriada com base nessas informações."]})]}),c.jsx(Bn,{variant:"lucky",onClick:E,className:"w-full mt-6",children:c.jsxs("span",{className:"flex items-center justify-center gap-2 text-lg",children:[c.jsx(tn,{className:"w-5 h-5"}),c.jsx(Me,{nome:"disquete",tamanho:16,style:{marginRight:6}}),"Estou com sorte (e emocionalmente disponível)",c.jsx(tn,{className:"w-5 h-5"})]})})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Bp({onGenerate:a,onBack:u}){const[l,p]=X.useState(""),[d,g]=X.useState(""),[k,j]=X.useState(50),[w,S]=X.useState("gratidao-maxima"),[M,T]=X.useState("time"),[E,P]=X.useState(!1),[H,V]=X.useState(""),[R,ae]=X.useState(50),[ee,ie]=X.useState(!1),[oe,Y]=X.useState("pt"),Z=()=>{if(!l.trim()){alert("Por favor, preencha o nome do colega!");return}a({nome:l.trim(),departamento:d||void 0,intimidade:k,vibeCheck:w,modo:M,passiveAggressive:E,piadaInterna:H.trim(),esforco:R,linguagemInclusiva:ee})};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",fontFamily:"system-ui, -apple-system, sans-serif"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>Y("pt"),className:`lang-button ${oe==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>Y("en"),className:`lang-button ${oe==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"retro-window-header mb-4",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(tn,{className:"w-5 h-5 text-yellow-300",style:{filter:"drop-shadow(0 0 4px #ffd700)"}}),c.jsx("span",{className:"text-white",style:{fontFamily:"Arial, sans-serif",textShadow:"2px 2px 0 rgba(0,0,0,0.3)"},children:"Simulador de afeto corporativo 2000™"})]}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"retro-window-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"retro-window-button",style:{background:"#ff5f56"},children:"×"})]})]}),c.jsxs("div",{className:"retro-window p-6 space-y-6",children:[c.jsxs("button",{onClick:u,className:"back-button",children:[c.jsx(gc,{className:"w-4 h-4"}),"Voltar"]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Ficha Cadastral do ser celebrado"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-gray-600 italic mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Me,{nome:"lampada",tamanho:16,style:{marginRight:4}}),'Essas informações ajudam a evitar mensagens genéricas tipo "Feliz aniversário, (Nome)!"']}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nome do Colega:"}),c.jsx("input",{type:"text",value:l,onChange:J=>p(J.target.value),className:"retro-input",placeholder:"Ex: Maria Silva"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Departamento:"}),c.jsx(Ec,{value:d,onChange:g}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Ajusta referências, metáforas e o tom da mensagem"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Nível de Intimidade:"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx(ep,{className:"w-6 h-6 text-gray-500 pixelated"}),c.jsx("input",{type:"range",min:"0",max:"100",value:k,onChange:J=>j(parseInt(J.target.value)),className:"retro-slider flex-1"}),c.jsx(Kf,{className:"w-6 h-6 text-amber-700 pixelated"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:k<34?"Apenas crachá":k<67?"Colega querido":"Bebemos café e reclamamos juntos"})]})]})]}),c.jsxs("div",{className:"retro-group-box",children:[c.jsx("div",{className:"retro-group-label",children:"Alquimia do glitter"}),c.jsxs("div",{className:"space-y-4 p-4",children:[c.jsxs("div",{className:"text-xs text-orange-700 font-bold mb-3",style:{fontFamily:"Arial, sans-serif"},children:[c.jsx(Me,{nome:"aviso",tamanho:16,style:{marginRight:4}}),"Opções Avançadas (use com sabedoria)"]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Vibe Check:"}),c.jsxs("select",{value:w,onChange:J=>S(J.target.value),className:"retro-select",children:[c.jsx("option",{value:"gratidao-maxima",children:"Gratidão máxima (profissional, mas caloroso)"}),c.jsx("option",{value:"humor-acido",children:"Humor corporativo ácido (descontraído)"}),c.jsx("option",{value:"powerpoint-autoajuda",children:"PowerPoint de autoajuda (Inspirador)"}),c.jsx("option",{value:"estritamente-profissional",children:"Estritamente profissional (minimalista)"})]}),c.jsx("div",{className:"text-xs text-gray-600 italic mt-1",style:{fontFamily:"Arial, sans-serif"},children:"Escolha com responsabilidade emocional."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Simulador de esforço:"}),c.jsx("div",{className:"text-xs text-gray-600 mb-2",style:{fontFamily:"Arial, sans-serif"},children:"Quanto você quer parecer que se esforçou hoje?"}),c.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-gray-500 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"z"}),c.jsx("input",{type:"range",min:"0",max:"100",value:R,onChange:J=>ae(parseInt(J.target.value)),className:"retro-slider flex-1"}),c.jsx("div",{className:"w-6 h-6 flex items-center justify-center text-amber-700 pixelated",style:{fontSize:"20px",fontWeight:"bold"},children:"★"})]}),c.jsx("div",{className:"text-xs text-center mt-1 text-gray-600",children:R<34?"0 esforço — só o básico":R<67?"Médio esforço — me importo, mas tô sem tempo":"Esforço máximo — quero caprichar"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"De quem é a mensagem?"}),c.jsxs("div",{className:"flex gap-4 mt-2",children:[c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"time",checked:M==="time",onChange:J=>T(J.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(Me,{nome:"time",tamanho:16,style:{marginRight:4}}),"Modo Time (mensagem coletiva)"]})]}),c.jsxs("label",{className:"retro-radio-label",children:[c.jsx("input",{type:"radio",name:"modo",value:"eu",checked:M==="eu",onChange:J=>T(J.target.value),className:"retro-radio"}),c.jsxs("span",{children:[c.jsx(Me,{nome:"eu",tamanho:16,style:{marginRight:4}}),"Modo Eu (mensagem individual)"]})]})]})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-yellow-50 border-2 border-yellow-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"passive",checked:E,onChange:J=>P(J.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"passive",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(mp,{className:"w-5 h-5 text-red-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Modo passivo-agressivo"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Parece gentil, mas carrega traumas corporativos."})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"retro-label",children:"Piadas Internas (opcional):"}),c.jsx("input",{type:"text",value:H,onChange:J=>V(J.target.value),className:"retro-input",placeholder:"Ex: reunião que poderia ser um e-mail"})]}),c.jsxs("div",{className:"flex items-start gap-3 p-2 bg-blue-50 border-2 border-blue-400 rounded",children:[c.jsx("input",{type:"checkbox",id:"inclusivo",checked:ee,onChange:J=>ie(J.target.checked),className:"retro-checkbox flex-shrink-0 mt-1"}),c.jsxs("label",{htmlFor:"inclusivo",className:"flex flex-col gap-1 cursor-pointer flex-1",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx(Wf,{className:"w-5 h-5 text-blue-600"}),c.jsx("span",{className:"text-sm font-bold",style:{fontFamily:"Arial, sans-serif"},children:"Linguagem inclusiva"})]}),c.jsx("span",{className:"text-xs text-gray-600 italic",style:{fontFamily:"Arial, sans-serif"},children:"Evita suposições e situações desconfortáveis. Também usa linguagem neutra."})]})]})]})]}),c.jsx("button",{onClick:Z,className:"retro-magic-button",children:c.jsxs("span",{className:"relative z-10 flex items-center justify-center gap-2",children:[c.jsx(tn,{className:"w-6 h-6 animate-pulse"}),c.jsx(Me,{nome:"assistente",tamanho:32,style:{marginRight:8}}),"Gerar mensagem emocionalmente aceitável",c.jsx(tn,{className:"w-6 h-6 animate-pulse"})]})})]})]}),c.jsx("style",{children:`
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
      `})]})}function Vp({acidLevel:a}){const[u,l]=X.useState("");return X.useEffect(()=>{const p={1:["Consultando o calendário emocional…","Misturando café, ironia e boa intenção…","Ajustando o tom pra não exagerar…","Quase lá… o carinho, dentro do limite corporativo, vem aí"],2:["Traduzindo sentimentos para linguagem corporativa…","Rodando algoritmo de convivência…","Gerando carinho compatível com prazos…","Executando script de parabéns possível…"],3:["Simulando afeto em ambiente controlado…","Calculando o mínimo de emoção aceitável…","Gerando mensagem sem parecer RH…","Tentando não soar genérico…"],4:["O sistema identificou uma data relevante…","Aguarde enquanto fingimos normalidade…","Isso vai soar estranho. É proposital.","Processando ironia com carinho…"]},d=p[a]||p[2],g=d[Math.floor(Math.random()*d.length)];l(g)},[a]),c.jsxs("div",{style:{width:"100vw",height:"100vh",background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Arial, sans-serif",overflow:"hidden",position:"relative"},children:[c.jsx("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.1,pointerEvents:"none"},children:[...Array(20)].map((p,d)=>c.jsx("div",{style:{position:"absolute",top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,fontSize:`${12+Math.random()*20}px`,opacity:.3+Math.random()*.4},children:"✨"},d))}),c.jsxs("div",{style:{background:"linear-gradient(to bottom, #ffffff, #e6e6fa)",border:"4px ridge #c0c0c0",borderRadius:"12px",boxShadow:"8px 8px 0 rgba(0, 0, 0, 0.3), inset -2px -2px 4px rgba(0, 0, 0, 0.1), inset 2px 2px 4px rgba(255, 255, 255, 0.8)",padding:"48px 64px",maxWidth:"600px",width:"90%",textAlign:"center",position:"relative",zIndex:1},children:[c.jsx("div",{style:{fontSize:"48px",marginBottom:"24px"},children:c.jsxs("span",{style:{position:"relative",display:"inline-block",width:64,height:64},children:[c.jsx(Me,{nome:"ampulheta-janela",tamanho:64,style:{position:"absolute",inset:0}}),c.jsx(Me,{nome:"ampulheta-so",tamanho:64,className:"ampulheta-girando",style:{position:"absolute",inset:0}})]})}),c.jsx("div",{style:{fontSize:"20px",fontWeight:"bold",color:"#000080",marginBottom:"32px",lineHeight:"1.5",fontFamily:"Comic Sans MS, Arial, sans-serif"},children:u}),c.jsx("div",{style:{width:"100%",height:"32px",background:"#ffffff",border:"3px inset #808080",borderRadius:"4px",overflow:"hidden",position:"relative",boxShadow:"inset 2px 2px 4px rgba(0, 0, 0, 0.2)"},children:c.jsx("div",{style:{height:"100%",background:"linear-gradient(90deg, #00ff00 0%, #32cd32 50%, #00ff00 100%)",backgroundSize:"200% 100%",animation:"loadingBar 1.5s ease-in-out infinite",boxShadow:"inset 0 2px 4px rgba(255, 255, 255, 0.5)"}})}),c.jsx("div",{style:{fontSize:"12px",color:"#666",marginTop:"12px",fontFamily:"Courier New, monospace"},children:a===4?"???%":"Processando..."})]}),c.jsx("style",{children:`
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
      `})]})}const $r=[{arquivo:"00.jpg",modo:"fofo",w:225,h:225},{arquivo:"11.jpg",modo:"fofo",w:560,h:446},{arquivo:"12.jpg",modo:"serio",w:230,h:219},{arquivo:"13.jpg",modo:"sistema",w:560,h:373},{arquivo:"15.jpg",modo:"cerimonial",w:560,h:485},{arquivo:"17.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"20.jpg",modo:"serio",w:498,h:356},{arquivo:"21.jpg",modo:"fofo",w:250,h:250},{arquivo:"22.jpg",modo:"exausto",w:512,h:511},{arquivo:"26.jpg",modo:"cerimonial",w:560,h:497},{arquivo:"28.jpg",modo:"cerimonial",w:560,h:560},{arquivo:"30.jpg",modo:"serio",w:400,h:400},{arquivo:"32.jpg",modo:"exausto",w:324,h:332},{arquivo:"37.jpg",modo:"serio",w:288,h:374},{arquivo:"38.jpg",modo:"exausto",w:506,h:560},{arquivo:"39.jpg",modo:"cerimonial",w:392,h:560},{arquivo:"40.jpg",modo:"cerimonial",w:423,h:560},{arquivo:"42.jpg",modo:"fofo",w:200,h:150},{arquivo:"46.jpg",modo:"sistema",w:469,h:560},{arquivo:"47.jpg",modo:"cerimonial",w:201,h:251},{arquivo:"48.jpg",modo:"cerimonial",w:500,h:500},{arquivo:"50.jpg",modo:"sistema",w:560,h:380},{arquivo:"52.jpg",modo:"sistema",w:560,h:248},{arquivo:"54.jpg",modo:"cerimonial",w:184,h:273},{arquivo:"55.jpg",modo:"sistema",w:560,h:271},{arquivo:"56.jpg",modo:"cerimonial",w:196,h:258},{arquivo:"57.jpg",modo:"exausto",w:168,h:300},{arquivo:"60.jpg",modo:"serio",w:233,h:350}],Ur={"gratidao-maxima":["exausto","serio","cerimonial"],"estritamente-profissional":["cerimonial","fofo","exausto"],"humor-acido":["cerimonial","fofo","fofo"],"powerpoint-autoajuda":["exausto","cerimonial","sistema"]},$p=[{id:"emoticons",rotulo:"Emoticons"},{id:"bichinhos",rotulo:"Bichinhos"},{id:"the-office",rotulo:"The Office"},{id:"personagens",rotulo:"Personagens"}],Up=[{arquivo:"capivara-anjo.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-fada.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"emoji-dinheiro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"exausto-escritorio.webp",modo:"exausto",categoria:"personagens"},{arquivo:"cachorro-oculos.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"cacatua-recesso.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"grito-azul.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"meme-man.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-agiota.webp",modo:"serio",categoria:"personagens"},{arquivo:"clippy.webp",modo:"sistema",categoria:"personagens"},{arquivo:"zac-azul.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"zac-vermelho.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"capivara-borrada.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"capivara-lowpoly.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"emoji-deboa.webp",modo:"serio",categoria:"emoticons"},{arquivo:"esqueleto.webp",modo:"exausto",categoria:"personagens"},{arquivo:"jesus.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"emoji-malandro.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-oculos.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-oculos-mini.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"cerebros-conectados.webp",modo:"sistema"},{arquivo:"pomba-luz.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"iphone4.webp",modo:"sistema"},{arquivo:"emoji-rezando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"anjo.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"golfinho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"iluminado-guirlanda.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pisca-pisca.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"caco-pelucia.webp",modo:"fofo",ocasiao:"natal",categoria:"personagens"},{arquivo:"dwight-elfo.webp",modo:"serio",ocasiao:"natal",categoria:"the-office"},{arquivo:"kevin.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-noel.webp",modo:"cerimonial",ocasiao:"natal",categoria:"the-office"},{arquivo:"hamster-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"grinch-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"buddy-elfo.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"emoji-panico.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-chorando.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-ironico.webp",modo:"serio",categoria:"emoticons"},{arquivo:"emoji-paz.webp",modo:"fofo",categoria:"emoticons"},{arquivo:"emoji-coracao.webp",modo:"cerimonial",categoria:"emoticons"},{arquivo:"emoji-tedio.webp",modo:"exausto",categoria:"emoticons"},{arquivo:"emoji-noel.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"emoticons"},{arquivo:"emoji-rena.webp",modo:"fofo",ocasiao:"natal",categoria:"emoticons"},{arquivo:"grinch-azul.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"},{arquivo:"grinch-gorro.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"michael-caixa-de-som.webp",modo:"cerimonial",categoria:"the-office"},{arquivo:"stanley.webp",modo:"serio",categoria:"the-office"},{arquivo:"jim-camera.webp",modo:"exausto",categoria:"the-office"},{arquivo:"jim-persiana.webp",modo:"serio",categoria:"the-office"},{arquivo:"dwight-abobora.webp",modo:"serio",foraDe:"natal",categoria:"the-office"},{arquivo:"nazare.webp",modo:"exausto",categoria:"personagens"},{arquivo:"mariah.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"esponja-polaroid.webp",modo:"exausto",ocasiao:"natal",categoria:"personagens"},{arquivo:"esqueleto-mao-no-olho.webp",modo:"exausto",categoria:"personagens"},{arquivo:"gato-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"golfinho-arcoiris.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"periquito-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"gato-cadeira.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"pug-joinha.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"capivara-spa.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"pomba-rosa.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"hamster-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"calopsita-oculos-coracao.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"morcego-gorro.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"cacatua-brilho.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"gato-lixa-unha.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-coroa-cafe.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"calopsita-microfone.webp",modo:"cerimonial",categoria:"bichinhos"},{arquivo:"morcego-toalha.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"cacatua-corrente.webp",modo:"serio",categoria:"bichinhos"},{arquivo:"gato-chorando.webp",modo:"exausto",categoria:"bichinhos"},{arquivo:"calopsita-rosa-gorro.webp",modo:"cerimonial",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"sapo-espelho.webp",modo:"fofo",categoria:"bichinhos"},{arquivo:"michael-oculos.webp",modo:"serio",categoria:"the-office"},{arquivo:"gato-arvore-chorando.webp",modo:"exausto",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"caco-presente.webp",modo:"cerimonial",ocasiao:"natal",categoria:"personagens"},{arquivo:"pisca-pisca.webp",modo:"fofo",ocasiao:"natal"},{arquivo:"gato-arvore-luzes.webp",modo:"fofo",ocasiao:"natal",categoria:"bichinhos"},{arquivo:"pingu-cartao.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"esponja-oculos-rosa.webp",modo:"serio",categoria:"personagens"},{arquivo:"esponja-plumas.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"aranha-rosa.webp",modo:"cerimonial",categoria:"personagens"},{arquivo:"ghostface-noel.webp",modo:"serio",ocasiao:"natal",categoria:"personagens"}],C=1080,Qp=["bomdia","excursao","meme"];function Wp(a){let u=a>>>0;return()=>{u=u+1831565813>>>0;let l=u;return l=Math.imul(l^l>>>15,l|1),l^=l+Math.imul(l^l>>>7,l|61),((l^l>>>14)>>>0)/4294967296}}const U=(a,u,l)=>u+a()*(l-u),_e=(a,u)=>u[Math.floor(a()*u.length)];function gn(a){return new Promise((u,l)=>{const p=new Image;p.onload=()=>u(p),p.onerror=l,p.src=a})}async function Gi(a,u,l,p,d){let g=a;for(let k=0;k<p;k++){const j=U(d,.45,.85),w=document.createElement("canvas");w.width=Math.max(24,Math.round(u*j)),w.height=Math.max(24,Math.round(l*j));const S=w.getContext("2d");S.imageSmoothingEnabled=d()>.5,S.drawImage(g,0,0,w.width,w.height),g=await gn(w.toDataURL("image/jpeg",U(d,.05,.35)))}return g}const Ao=a=>u=>{const l=u.createLinearGradient(0,0,0,C);a.forEach((p,d)=>l.addColorStop(d/(a.length-1),p)),u.fillStyle=l,u.fillRect(0,0,C,C)},Wi=(a,u,l)=>(p,d)=>{p.fillStyle=a;for(let g=0;g<u;g++)p.beginPath(),p.arc(d()*C,d()*C,U(d,l[0],l[1]),0,Math.PI*2),p.fill()},sc={comum:[(a,u)=>{Ao(["#ffb347","#ff3d77","#5b1fd6"])(a,u)},(a,u)=>{Ao(["#1257e0","#d4f0ff"])(a,u),Wi("rgba(255,255,255,.85)",9,[40,90])(a,u)},(a,u)=>{const l=a.createRadialGradient(C/2,C/2,40,C/2,C/2,C*.75);l.addColorStop(0,"#fff4fb"),l.addColorStop(.6,"#ff9ad8"),l.addColorStop(1,"#d6249a"),a.fillStyle=l,a.fillRect(0,0,C,C)},(a,u)=>{Ao(["#2b0a52","#ff71ce"])(a,u),a.strokeStyle="rgba(1,205,254,.7)",a.lineWidth=3;for(let l=-C;l<2*C;l+=90)a.beginPath(),a.moveTo(C/2,C*.55),a.lineTo(l,C),a.stroke();for(let l=C*.6;l<C;l+=40+(l-C*.6)/4)a.beginPath(),a.moveTo(0,l),a.lineTo(C,l),a.stroke()}],natal:[(a,u)=>{Ao(["#03051c","#2a3ca8"])(a,u),Wi("#fff",90,[1.5,4])(a,u)},(a,u)=>{Ao(["#9fd3ff","#ffffff"])(a,u),Wi("rgba(255,255,255,.95)",120,[4,10])(a,u)},a=>{a.fillStyle="#b3121b",a.fillRect(0,0,C,C);for(let u=0;u<C;u+=120)a.fillStyle="rgba(29,122,46,.55)",a.fillRect(u,0,60,C),a.fillRect(0,u,C,60),a.fillStyle="rgba(255,255,255,.35)",a.fillRect(u+26,0,6,C),a.fillRect(0,u+26,C,6)}]};function mt(a,u,l=24){return Math.min(Math.max(a,u+l),C-u-l)}function Gp(a,u,l,p,d,g,k,j){a.save(),a.translate(l+d/2,p+g/2),a.rotate(k),a.fillStyle="rgba(0,0,0,.45)",a.fillRect(-d/2+10,-g/2+10,d,g);const w=[U(j,6,22),U(j,6,22),U(j,6,22),U(j,6,22)];a.fillStyle="#fff",a.fillRect(-d/2-w[3],-g/2-w[0],d+w[1]+w[3],g+w[0]+w[2]),a.drawImage(u,-d/2,-g/2,d,g),j()>.6&&(a.strokeStyle="#000",a.lineWidth=4,a.strokeRect(-d/2,-g/2,d,g)),a.restore()}function el(a,u,l){const p=[];for(const d of u.split(`
`)){if(!d.trim()){p.push("");continue}let g="";for(const k of d.split(" ")){const j=g?`${g} ${k}`:k;a.measureText(j).width>l&&g?(p.push(g),g=k):g=j}p.push(g)}return p}function Yp(a,u,l){a.save();let p=40,d=[];const g=S=>`bold ${S}px "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive`;do{if(a.font=g(p),d=el(a,u,820),d.length*p*1.25<600)break;p-=2}while(p>22);const k=d.length*p*1.25;let j=Math.max(250,600-k/2);l()>.5&&(a.save(),a.translate(C/2,j+k/2),a.rotate(U(l,-.03,.03)),a.fillStyle="rgba(255,247,140,.88)",a.fillRect(-450,-k/2-30,900,k+60),a.restore());const w=["#ffffff","#fff26b","#7df9ff","#ffffff","#ff9bf0"];a.textAlign="center",a.textBaseline="top",a.lineJoin="round",d.forEach((S,M)=>{S&&(a.lineWidth=Math.max(5,p/6),a.strokeStyle="#000",a.strokeText(S,C/2,j),a.fillStyle=w[M%w.length],a.fillText(S,C/2,j)),j+=p*1.25}),a.restore()}const uc={aniversario:[["Afeto.exe","Sentimento genuíno não","localizado. Tentar de novo?"],["Aviso","Este parabéns foi gerado","às 23h47."]],natal:[["Recesso.exe","Recesso.exe parou de","funcionar. Voltar dia 6?"],["Aviso","Panetone de frutas detectado.","Continuar mesmo assim?"]]};function Kp(a,u,l){const[p,d,g]=_e(l,uc[u]??uc.aniversario),k=430,j=170,w=U(l,30,C-k-30),S=_e(l,[U(l,200,260),U(l,820,880)]);a.save(),a.fillStyle="rgba(0,0,0,.4)",a.fillRect(w+8,S+8,k,j),a.fillStyle="#d4d0c8",a.fillRect(w,S,k,j),a.strokeStyle="#fff",a.lineWidth=3,a.strokeRect(w+1.5,S+1.5,k-3,j-3);const M=a.createLinearGradient(w,0,w+k,0);M.addColorStop(0,"#0a246a"),M.addColorStop(1,"#a6caf0"),a.fillStyle=M,a.fillRect(w+4,S+4,k-8,30),a.fillStyle="#fff",a.font="bold 18px Tahoma, Verdana, sans-serif",a.textBaseline="middle",a.fillText(p,w+12,S+19),a.fillStyle="#c00",a.beginPath(),a.arc(w+40,S+80,18,0,Math.PI*2),a.fill(),a.fillStyle="#fff",a.font="bold 24px Arial",a.textAlign="center",a.fillText("×",w+40,S+81),a.textAlign="left",a.fillStyle="#000",a.font="19px Tahoma, Verdana, sans-serif",a.fillText(d,w+72,S+70),a.fillText(g,w+72,S+96),a.fillStyle="#d4d0c8",a.fillRect(w+k/2-45,S+j-44,90,32),a.strokeStyle="#000",a.lineWidth=2,a.strokeRect(w+k/2-45,S+j-44,90,32),a.fillStyle="#000",a.textAlign="center",a.fillText("OK",w+k/2,S+j-28),a.restore()}function Xp(a,u,l,p){const d=`${l}_${u.toLowerCase().replace(/\s+/g,"_")}_FINAL(${Math.floor(U(p,2,9))}).jpg`;a.save(),a.font='18px "Courier New", monospace',a.fillStyle="rgba(0,0,0,.55)",a.translate(U(p,20,380),C-24),a.rotate(U(p,-.04,.04)),a.fillText(d,0,0),a.restore()}const cc={aniversario:["🎂","🎉","🎈"],natal:["🎅","🎄","⛄"]};async function Jp(a){await Promise.all(["80px Anton","80px Lobster",'80px "Luckiest Guy"','bold 80px "Comic Neue"'].map(g=>document.fonts.load(g).catch(()=>null)));const u=Wp(a.seed),l=document.createElement("canvas");l.width=l.height=C;const p=l.getContext("2d");Yi.clear(),tl.length=0,Vr=a.ocasiao,Ki=a.categoria;const d=a.genero??_e(u,Qp);return d==="bomdia"?await um(p,a,u):d==="excursao"?await cm(p,a,u):d==="meme"?await mm(p,a,u):await Zp(p,a,u),l.toDataURL("image/jpeg",d==="corrente"?.55:.72)}async function Zp(a,u,l){const p=u.ocasiao==="natal"&&l()>.3?sc.natal:sc.comum;_e(l,p)(a,l);const d=[...Ur[u.vibe??"gratidao-maxima"]??Ur["gratidao-maxima"]];l()>.5&&d.push("sistema");const g=new Set,k=d.map(P=>{const H=$r.filter(R=>R.modo===P&&!g.has(R.arquivo)),V=_e(l,H.length?H:$r);return g.add(V.arquivo),V}),j=await Promise.all(k.map(P=>gn(`./achados/${P.arquivo}`).catch(()=>null)));j[0]&&l()>.55&&(a.save(),a.globalAlpha=.3,a.drawImage(j[0],0,0,C,C),a.restore());const w=[[U(l,-60,60),U(l,230,330)],[U(l,C-330,C-200),U(l,220,320)],[U(l,-40,120),U(l,C-360,C-260)],[U(l,C-360,C-220),U(l,C-380,C-240)]];for(let P=0;P<j.length;P++){const H=j[P];if(!H)continue;const V=k[P],R=U(l,200,320)*(l()>.8?1.35:1),ae=l()>.75?U(l,.7,1.4):1,ee=R*V.h/V.w*ae,ie=await Gi(H,V.w,V.h,Math.floor(U(l,2,7)),l),[oe,Y]=w[P%w.length],Z=mt(oe+R/2,R/2)-R/2,J=mt(Y+ee/2,ee/2)-ee/2;Gp(a,ie,Z,J,R,ee,U(l,-.08,.08),l)}const S=Math.round(U(l,170,250)),M=document.createElement("canvas");M.width=M.height=S;const T=M.getContext("2d");T.fillStyle="#fff",T.fillRect(0,0,S,S),T.font=`${Math.round(S*.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(_e(l,cc[u.ocasiao]??cc.aniversario),S/2,S/2+S*.05);const E=await Gi(M,S,S,Math.floor(U(l,2,4)),l);a.save(),a.translate(U(l,140,C-140),U(l,C-200,C-130)),a.rotate(U(l,-.25,.25)),a.drawImage(E,-S/2,-S/2,S,S),a.restore(),l()>.35&&Kp(a,u.ocasiao,l),Xi(a,u.titulo,C/2,140,C-80,100,l,U(l,-.07,.05)),Yp(a,u.mensagem,l),Xp(a,u.nome,u.ocasiao,l)}function em(a,u,l){const p=document.createElement("canvas");p.width=u,p.height=l;const d=p.getContext("2d");d.drawImage(a,0,0,u,l);const g=d.getImageData(0,0,u,l),k=g.data,j=new Uint8Array(u*l),w=[],S=E=>k[E*4]>228&&k[E*4+1]>228&&k[E*4+2]>228;for(let E=0;E<u;E++)w.push(E,(l-1)*u+E);for(let E=0;E<l;E++)w.push(E*u,E*u+u-1);let M=0;for(;w.length;){const E=w.pop();if(j[E]||!S(E))continue;j[E]=1,k[E*4+3]=0,M++;const P=E%u,H=E/u|0;P>0&&w.push(E-1),P<u-1&&w.push(E+1),H>0&&w.push(E-u),H<l-1&&w.push(E+u)}if(M>u*l*.08)return d.putImageData(g,0,0),p;d.clearRect(0,0,u,l),d.drawImage(a,0,0,u,l),d.globalCompositeOperation="destination-in";const T=d.createRadialGradient(u/2,l/2,Math.min(u,l)*.3,u/2,l/2,Math.min(u,l)*.5);return T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(u/2,l/2),d.scale(u/Math.min(u,l),l/Math.min(u,l)),d.translate(-u/2,-l/2),d.fillStyle=T,d.fillRect(0,0,u,l),d.restore(),d.globalCompositeOperation="source-over",p}function tm(a){const u=a.naturalWidth,l=a.naturalHeight,p=document.createElement("canvas");p.width=u,p.height=l;const d=p.getContext("2d");d.drawImage(a,0,0),d.globalCompositeOperation="source-atop",d.fillStyle="rgba(150,110,255,.12)",d.fillRect(0,0,u,l),d.globalCompositeOperation="destination-out";const g=d.createLinearGradient(0,l*.74,0,l);return g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,1)"),d.fillStyle=g,d.fillRect(0,l*.74,u,l*.26),p}async function Nc(a,u,l,p){const d=[...p];for(let g=0;g<(u.extras??0)&&d.length;g++){const k=await Vn(l,Tt(u),1);if(!k)continue;const j=U(l,160,210);let w=null;for(const P of[1,.8]){const H=Math.min(240,j*k.h/k.w)*P,V=H*k.w/k.h,ae=d.map((ee,ie)=>ie).sort(()=>l()-.5).find(ee=>om(mt(d[ee][0],V/2,20),mt(d[ee][1],H/2,20),V,H));if(ae!==void 0){w=[mt(d[ae][0],V/2,20),mt(d[ae][1],H/2,20),V,H],d.splice(ae,1);break}}if(!w)continue;const[S,M,T,E]=w;Qr(S,M,T,E),a.save(),a.translate(S,M),a.rotate(U(l,-.1,.1)),a.shadowColor="rgba(255,255,255,.8)",a.shadowBlur=14,a.drawImage(k.im,-T/2,-E/2,T,E),a.restore()}}async function nm(a,u){const l=$r.filter(k=>u.includes(k.modo)&&k.w>=300),p=_e(a,l.length?l:$r),d=await gn(`./achados/${p.arquivo}`).catch(()=>null);if(!d)return null;const g=await Gi(d,p.w,p.h,1,a);return{w:p.w,h:p.h,im:em(g,p.w,p.h)}}const Yi=new Set;let Vr="",Ki;const tl=[];function Qr(a,u,l,p){tl.push({x0:a-l/2,y0:u-p/2,x1:a+l/2,y1:u+p/2})}function om(a,u,l,p,d=24){return tl.every(g=>a+l/2+d<=g.x0||a-l/2-d>=g.x1||u+p/2+d<=g.y0||u-p/2-d>=g.y1)}async function Vn(a,u,l=1){{const p=Up.filter(M=>(!M.ocasiao||M.ocasiao===Vr)&&M.foraDe!==Vr&&!Yi.has(M.arquivo)),d=Ki?p.filter(M=>M.categoria===Ki):p,g=d.length?d:p,k=g.filter(M=>M.ocasiao===Vr),j=g.filter(M=>u.includes(M.modo)),w=k.length&&a()<.5?k:j.length?j:g,S=_e(a,w);if(S){Yi.add(S.arquivo);const M=await gn(`./figurinhas/${S.arquivo}`).catch(()=>null);if(M)return{w:M.naturalWidth,h:M.naturalHeight,im:tm(M)}}}return nm(a,u)}function Tt(a){return Ur[a.vibe??"gratidao-maxima"]??Ur["gratidao-maxima"]}const rm=[["#f7def4","#d9c4f3","#b3a3f1"],["#7a2cf3","#5f6ff2","#6fe6f7"],["#f3c9ee","#c3a9f4"],["#4a6cff","#8fe6ff"],["#8b3cf5","#c9a2f7","#f2d6f6"],["#5a3df0","#7fb8ff"]];function nl(a,u){const l=_e(u,rm),p=a.createLinearGradient(0,0,0,C);l.forEach((d,g)=>p.addColorStop(g/(l.length-1),d)),a.fillStyle=p,a.fillRect(0,0,C,C)}const dc=[{arquivo:"ceu-campo.jpg"},{arquivo:"praia.jpg"},{arquivo:"por-do-sol.jpg"},{arquivo:"cidade-noite.jpg"},{arquivo:"escritorio-office.jpg"},{arquivo:"sala-natal.jpg",ocasiao:"natal"},{arquivo:"arvore-luzes.jpg",ocasiao:"natal"},{arquivo:"ceia-bichos.jpg",ocasiao:"natal"},{arquivo:"gato-champanhe.jpg",ocasiao:"natal"}],am=[["#1f4fff","#3fa9ff"],["#2a3cff","#ff5ec4"],["#3b1fd6","#3fe0ff"],["#0b3cff","#b06bff"]];async function Fc(a,u,l){const p=dc.filter(ie=>ie.ocasiao==="natal"),d=dc.filter(ie=>!ie.ocasiao),g=u.ocasiao==="natal"&&l()<.6?p:d,k=_e(l,g),j=await gn(`./fundos/${k.arquivo}`).catch(()=>null);if(!j)return!1;const w=Math.max(C/j.naturalWidth,C/j.naturalHeight),S=j.naturalWidth*w,M=j.naturalHeight*w;a.drawImage(j,(C-S)/2,(C-M)/2,S,M);const T=a.getImageData(0,0,C,C),E=T.data,P=U(l,1.6,2.1),H=1.15;for(let ie=0;ie<E.length;ie+=4){const oe=.299*E[ie]+.587*E[ie+1]+.114*E[ie+2];for(let Y=0;Y<3;Y++){const Z=(oe+(E[ie+Y]-oe)*P-128)*H+128;E[ie+Y]=Z<0?0:Z>255?255:Z}}a.putImageData(T,0,0);const[V,R]=_e(l,am),ae=a.createLinearGradient(0,0,C*U(l,.3,1),C);ae.addColorStop(0,V),ae.addColorStop(1,R),a.save(),a.globalCompositeOperation="color",a.globalAlpha=.35,a.fillStyle=ae,a.fillRect(0,0,C,C),a.globalCompositeOperation="soft-light",a.globalAlpha=.9,a.fillStyle=ae,a.fillRect(0,0,C,C),a.globalCompositeOperation="screen",a.globalAlpha=.18,a.fillStyle=V,a.fillRect(0,0,C,C),a.restore();const ee=a.createRadialGradient(C/2,C*.45,20,C/2,C*.45,C*.55);return ee.addColorStop(0,"rgba(255,255,255,.25)"),ee.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=ee,a.fillRect(0,0,C,C),!0}const Gr=[{cores:["#fff36b","#ffb300","#ff6a00"],lado:"#7a2e00",borda:"#3a1400"},{cores:["#f4ff7a","#c8f04a"],lado:"#3d5a00",borda:"#1d2a00"},{cores:["#bff3ff","#3fa9ff","#1f4fff"],lado:"#0b1f7a",borda:"#06103d"},{cores:["#ffe0f4","#ff7ad1","#d6249a"],lado:"#6b0a4a",borda:"#2e0420"}];function ol(a,u,l,p,d,g,k=.14){const j=Math.max(4,Math.round(d*k));a.save(),a.lineJoin="round",a.fillStyle=g.lado,a.strokeStyle=g.borda,a.lineWidth=d/9;for(let E=j;E>=1;E--)a.strokeText(u,l+E*.6,p+E),a.fillText(u,l+E*.6,p+E);const w=a.measureText(u),S=p-(w.actualBoundingBoxAscent||d*.8),M=p+(w.actualBoundingBoxDescent||d*.1),T=a.createLinearGradient(0,S,0,M);g.cores.forEach((E,P)=>T.addColorStop(P/Math.max(1,g.cores.length-1),E)),a.lineWidth=d/9,a.strokeStyle=g.borda,a.strokeText(u,l,p),a.fillStyle=T,a.fillText(u,l,p),a.restore()}function Xi(a,u,l,p,d,g,k,j=0){const w=_e(k,Gr);let S=g;const M=T=>`${T}px "Luckiest Guy", Impact, sans-serif`;for(a.save(),a.font=M(S);a.measureText(u).width>d&&S>36;)S-=3,a.font=M(S);return a.translate(l,p),a.rotate(j),a.textAlign="center",a.textBaseline="alphabetic",a.shadowColor="rgba(255,255,255,.55)",a.shadowBlur=30,ol(a,u,0,S*.35,S,w),a.restore(),S}function Wr(a,u,l,p,d,g,k){a.lineJoin="round",a.lineWidth=k,a.strokeStyle=g,a.strokeText(u,l,p),a.fillStyle=d,a.fillText(u,l,p)}function im(a,u,l,p,d,g,k=Gr[0]){a.save(),a.font=`${g}px "Luckiest Guy", Impact, sans-serif`;const j=a.measureText(u).width;let w=-Math.PI/2-j/d/2;a.textAlign="center",a.textBaseline="middle";for(const S of u){const M=a.measureText(S).width;w+=M/d/2,a.save(),a.translate(l+d*Math.cos(w),p+d*Math.sin(w)),a.rotate(w+Math.PI/2),ol(a,S,0,0,g,k,.1),a.restore(),w+=M/d/2}a.restore()}function zc(a,u,l,p,d,g,k=1.2){let j=g,w=[];do{if(a.font=l(j),w=el(a,u,p),w.length*j*k<=d)break;j-=2}while(j>18);return{linhas:w,tam:j,alt:w.length*j*k}}function lm(a,u,l,p,d,g=0){a.save(),a.translate(l,p),a.rotate(g),a.font=`${d}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(u,0,0),a.restore()}function sm(a,u,l,p="rgba(255,255,255,.85)"){a.save(),a.font="bold 20px Arial, sans-serif",a.textAlign="center",a.fillStyle=p,a.fillText(`@simulador_de_afeto / @rh_${u.ocasiao==="natal"?"natalino":"humanizado"}_oficial`,C/2,l),a.restore()}async function um(a,u,l){if(l()<.55&&await Fc(a,u,l)||nl(a,l),l()<.45){const P=await gn("./figurinhas/arco-iris.webp").catch(()=>null);P&&(a.save(),a.globalAlpha=.85,a.drawImage(P,U(l,-200,0),U(l,120,260),C*1.2,C*1.2*(P.naturalHeight/P.naturalWidth)),a.restore())}const d=l()>.5,g=await Vn(l,[Tt(u)[0]]);if(g){const P=U(l,230,290),H=Math.min(C*.5,P*g.h/g.w),V=H*g.w/g.h,R=mt(d?0:C,V/2,U(l,24,44)),ae=mt(U(l,.24,.38)*C+H/2,H/2,30);Qr(R,ae,V,H),a.save(),a.translate(R,ae),a.rotate(U(l,-.08,.08)),a.shadowColor="rgba(255,255,255,.9)",a.shadowBlur=24,a.drawImage(g.im,-V/2,-H/2,V,H),a.restore()}const k=await Vn(l,[Tt(u)[1]],1);if(k){const P=U(l,220,290),H=P*k.w/k.h,V=mt(d?C-U(l,0,60)-H/2:U(l,0,60)+H/2,H/2,30),R=mt(C-P/2-40,P/2,30);Qr(V,R,H,P),a.save(),a.translate(V,R),a.rotate(U(l,-.08,.08)),a.drawImage(k.im,-H/2,-P/2,H,P),a.restore()}await Nc(a,u,l,[[0,C*.62],[C,C*.62],[0,C-100],[C,C-100]]);let j=88;for(a.font=`${j}px "Luckiest Guy", Impact, sans-serif`;a.measureText(u.titulo).width>1150&&j>50;)j-=4,a.font=`${j}px "Luckiest Guy", Impact, sans-serif`;im(a,u.titulo,C/2,840,720,j,_e(l,Gr));const w=P=>`${P}px Lobster, cursive`,{linhas:S,tam:M,alt:T}=zc(a,u.mensagem,w,640,520,54,1.18);let E=Math.max(300,640-T/2);a.textAlign="center",a.textBaseline="top",a.save(),a.shadowColor="rgba(0,0,0,.6)",a.shadowBlur=10;for(const P of S)P&&Wr(a,P,C/2,E,"#fff","#1a1a1a",Math.max(6,M/5)),E+=M*1.18;a.restore(),sm(a,u,C-18,"rgba(255,255,255,.9)")}const fc={natal:{destino:()=>["a Confraternização","de Fim de Ano"],data:"19 DE DEZEMBRO",saida:"SAÍDA: DEPOIS DA DAILY",parada:"Parada única: amigo secreto (valor máximo R$ 50, todo mundo vai ignorar)"},aniversario:{destino:a=>["o Parabéns",`de ${a}`],data:"HOJE, 16H",saida:"SAÍDA: COPA DO 3º ANDAR",parada:"Parada única: bolo de supermercado (trazer o próprio garfo)"}};async function cm(a,u,l){const p=fc[u.ocasiao]??fc.aniversario,d=u.nome.trim().split(/\s+/)[0]||"Colega";nl(a,l),a.fillStyle="#1d4fd8",a.fillRect(0,0,C,140),a.fillStyle="#ffffff",a.fillRect(0,140,C,6),a.font="112px Anton, Impact, sans-serif",a.textAlign="center",a.textBaseline="middle",a.save(),a.shadowColor="rgba(0,0,0,.6)",a.shadowOffsetX=5,a.shadowOffsetY=5,a.shadowBlur=4,a.fillStyle="#fff",a.fillText("EXCURSÃO PARA",C/2,76),a.restore();const[g,k]=p.destino(d),j=U(l,-.05,.02);Xi(a,g,C/2,215,C-120,84,l,j),Xi(a,k,C/2,315,C-120,92,l,j);const w=await Vn(l,[Tt(u)[0],Tt(u)[1]],.9);if(w){const Se=Math.min(520,470*w.w/w.h);a.drawImage(w.im,30,390,Se,470)}lm(a,_e(l,["🚌","🚐"]),C-95,280,110,U(l,-.15,.1));const S=470,M=580,T=840,P=u.mensagem.split(/\n\s*\n/).map(se=>se.replace(/\n/g," ").trim()).filter(Boolean).map(se=>`✅ ${se}`).join(`
`),H=se=>`bold ${se}px Arial, Helvetica, sans-serif`,{linhas:V,tam:R,alt:ae}=zc(a,P,H,M-48,350,40,1.22),ee=ae+100,ie=T-ee;a.save(),a.fillStyle="rgba(255,255,255,.93)",a.strokeStyle="#1d4fd8",a.lineWidth=6,a.beginPath(),a.roundRect(S,ie,M,ee,18),a.fill(),a.stroke(),a.fillStyle="#1d4fd8",a.font="40px Anton, Impact, sans-serif",a.textAlign="left",a.textBaseline="top",a.fillText("PROGRAMAÇÃO:",S+24,ie+16);let oe=ie+72;a.fillStyle="#10204a";const Y=await gn("./icones/check.png").catch(()=>null);for(const se of V){if(a.font=H(R),Y&&se.startsWith("✅ ")){const Se=Math.round(R*1.05),Ue=a.measureText("✅ ").width;a.imageSmoothingEnabled=!1,a.drawImage(Y,S+24,oe-R*.02,Se,Se),a.imageSmoothingEnabled=!0,a.fillText(se.slice(2).trimStart(),S+24+Math.max(Ue,Se+R*.25),oe)}else a.fillText(se,S+24,oe);oe+=R*1.22}a.restore(),a.fillStyle="#ffd21f",a.fillRect(0,860,C,150),a.fillStyle="#1d4fd8",a.fillRect(520,880,6,110),a.textAlign="center",a.textBaseline="middle",a.font="64px Anton, Impact, sans-serif";let Z=64;for(;a.measureText(p.data).width>470&&Z>36;)Z-=4,a.font=`${Z}px Anton, Impact, sans-serif`;Wr(a,p.data,265,912,"#d81b1b","#fff",6),a.font="44px Anton, Impact, sans-serif",a.fillStyle="#10204a",a.fillText("ATÉ E VOLTA",265,975),a.font="46px Anton, Impact, sans-serif",a.fillStyle="#10204a";let J=46;for(;a.measureText(p.saida).width>500&&J>28;)J-=2,a.font=`${J}px Anton, Impact, sans-serif`;a.fillText(p.saida,800,935),a.fillStyle="#ffe98a",a.fillRect(0,1010,C,70),a.fillStyle="#d81b1b",a.fillRect(0,1010,C,4),a.font='bold 28px "Arial Narrow", Arial, sans-serif',a.fillStyle="#b3121b";let ue=28;for(;a.measureText(p.parada).width>C-40&&ue>18;)ue-=1,a.font=`bold ${ue}px "Arial Narrow", Arial, sans-serif`;a.fillText(p.parada,C/2,1046)}function dm(a,u){a.fillStyle="#fff6c8",a.fillRect(0,0,C,C);const l=["#ff9ad8","#b8f57a","#fff36b","#9ad8ff","#ffb36b","#d6a6ff"];for(let p=0;p<7;p++){const d=U(u,0,C),g=U(u,0,C),k=U(u,300,620),j=a.createRadialGradient(d,g,0,d,g,k);j.addColorStop(0,_e(u,l)),j.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=j,a.fillRect(0,0,C,C)}}function fm(a,u){const l=U(u,-.6,.6),p=a.createLinearGradient(0,C/2-Math.tan(l)*C/2,C,C/2+Math.tan(l)*C/2);["#ff1e1e","#ff8a00","#ffe600","#2bd52b","#1e90ff","#8a2be2","#ff3dbb"].forEach((d,g,k)=>p.addColorStop(g/(k.length-1),d)),a.fillStyle=p,a.fillRect(0,0,C,C)}function pc(a,u,l){const p=document.createElement("canvas");return p.width=p.height=l,u(p.getContext("2d")),a.createPattern(p,"repeat")}const Mc={glitter:{fonte:a=>`${a}px Lobster, cursive`,desenhar:(a,u,l,p,d,g)=>{const k=_e(g,[["#ff3fa4","#ffd1ec"],["#c04bff","#f1d6ff"],["#ffcc00","#fff6c0"]]),j=pc(a,w=>{w.fillStyle=k[0],w.fillRect(0,0,24,24);for(let S=0;S<14;S++)w.fillStyle=S%3?k[1]:"#fff",w.fillRect(Math.random()*24,Math.random()*24,2,2)},24);a.save(),a.lineJoin="round",a.shadowColor="rgba(80,0,40,.55)",a.shadowBlur=8,a.shadowOffsetY=4,a.lineWidth=d/5,a.strokeStyle="#fff",a.strokeText(u,l,p),a.shadowColor="transparent",a.lineWidth=d/14,a.strokeStyle="#7a0044",a.strokeText(u,l,p),a.fillStyle=j,a.fillText(u,l,p),a.restore()}},xadrez:{fonte:a=>`${a}px "Luckiest Guy", Impact, sans-serif`,desenhar:(a,u,l,p,d,g)=>{const[k,j]=_e(g,[["#ff2fa0","#ff9ad8"],["#3fcf2f","#c8ff5a"],["#2f7bff","#9ad8ff"]]),w=pc(a,S=>{S.fillStyle=k,S.fillRect(0,0,8,8),S.fillStyle=j,S.fillRect(0,0,4,4),S.fillRect(4,4,4,4)},8);a.save(),a.lineJoin="round",a.lineWidth=d/6,a.strokeStyle="#1a1a1a",a.strokeText(u,l+3,p+4),a.strokeText(u,l,p),a.fillStyle=w,a.fillText(u,l,p),a.restore()}},wordart:{fonte:a=>`${a}px "Luckiest Guy", Impact, sans-serif`,desenhar:(a,u,l,p,d,g)=>ol(a,u,l,p,d,_e(g,Gr),.16)},arcoiris:{fonte:a=>`900 ${a}px "Arial Black", Arial, sans-serif`,desenhar:(a,u,l,p,d)=>{const g=["#e8262b","#f28c00","#f5c400","#27a83a","#1d6fe0","#8a2be2","#d61f8f"];a.save(),a.textAlign="left";let k=l-a.measureText(u).width/2;a.shadowColor="rgba(255,255,255,.95)",a.shadowBlur=18,[...u].forEach((j,w)=>{a.fillStyle=g[w%g.length],a.fillText(j,k,p),k+=a.measureText(j).width}),a.restore()}},serif:{fonte:a=>`bold ${a}px "Times New Roman", Georgia, serif`,desenhar:(a,u,l,p,d)=>{a.save(),a.shadowColor="#fff",a.shadowBlur=d/3;const g=a.createLinearGradient(0,p-d,0,p);g.addColorStop(0,"#6fa8ff"),g.addColorStop(1,"#2a5bb8"),a.fillStyle=g,a.fillText(u,l,p),a.fillText(u,l,p),a.restore()}},comic:{fonte:a=>`bold ${a}px "Comic Neue", "Comic Sans MS", cursive`,desenhar:(a,u,l,p,d)=>Wr(a,u,l,p,"#fff","#111",d/6)},neon:{fonte:a=>`bold ${a}px Arial, Helvetica, sans-serif`,desenhar:(a,u,l,p,d)=>{a.save(),a.shadowColor="#fff200",a.shadowBlur=d/2,a.fillStyle="#fff200",a.fillText(u,l,p),a.fillText(u,l,p),a.shadowBlur=0,a.lineWidth=2,a.strokeStyle="#7a6a00",a.strokeText(u,l,p),a.restore()}},amarelaAzul:{fonte:a=>`italic bold ${a}px "Times New Roman", Georgia, serif`,desenhar:(a,u,l,p,d)=>Wr(a,u,l,p,"#fff200","#0b2cff",d/5)},onda:{fonte:a=>`italic 900 ${a}px "Arial Black", Arial, sans-serif`,desenhar:(a,u,l,p,d)=>{a.save(),a.textAlign="left",a.lineJoin="round";let g=l-a.measureText(u).width/2;[...u].forEach((k,j)=>{const w=Math.sin(j/2.2)*d*.12;a.lineWidth=d/6,a.strokeStyle="#fff",a.strokeText(k,g,p+w),a.fillStyle="#1e7bff",a.fillText(k,g,p+w),g+=a.measureText(k).width}),a.restore()}}},pm=Object.keys(Mc);async function mm(a,u,l){const p=l(),d=p>=.1&&p<.2;p<.1?dm(a,l):d?fm(a,l):p>=.2&&p<.4&&await Fc(a,u,l)||nl(a,l);const g=pm.filter(Y=>!(d&&(Y==="neon"||Y==="arcoiris"))),k=l()>.5?1:-1,j=[{esq:k>0,y:U(l,.42,.62)},{esq:k<0,y:U(l,.18,.34)}];[await Vn(l,[Tt(u)[0]],.95),await Vn(l,[Tt(u)[1],Tt(u)[2]??Tt(u)[1]],.95)].forEach((Y,Z)=>{if(!Y)return;const J=Z===0?U(l,250,300):U(l,210,250),ue=Math.min(C*.5,J*Y.h/Y.w),se=ue*Y.w/Y.h,Se=mt(j[Z].esq?0:C,se/2,U(l,20,40)),Ue=mt(j[Z].y*C+ue/2,ue/2,30);Qr(Se,Ue,se,ue),a.save(),a.translate(Se,Ue),a.rotate(U(l,-.08,.08)),a.shadowColor="rgba(255,255,255,.8)",a.shadowBlur=18,a.drawImage(Y.im,-se/2,-ue/2,se,ue),a.restore()}),await Nc(a,u,l,[[0,C-100],[C,C-100],[0,90],[C,90]]);const S=u.mensagem.split(/\n\s*\n/).map(Y=>Y.replace(/\n/g," ").trim()).filter(Boolean),M=S.length>2?[S[0],S[S.length-1]]:S,T=`${u.titulo}
${M.join(`
`)}`,E=C-340;let P=84,H=[];const V=Y=>`bold ${Y}px Arial, sans-serif`;do{if(a.font=V(P),H=el(a,T,E*.92).filter(Boolean),H.length*P*1.22+P*1.4<=C-150)break;P-=2}while(P>26);let R=-1,ae=1/0;H.forEach((Y,Z)=>{Z>0&&Y.length<ae&&Y.length>3&&(ae=Y.length,R=Z)});let ee="";const ie=H.length*P*1.22+(R>=0?P*.5:0);let oe=Math.max(70,(C-ie)/2-20)+P;a.textAlign="center",a.textBaseline="alphabetic",H.forEach((Y,Z)=>{let J=Z===R?"wordart":_e(l,g.filter(Se=>Se!==ee&&Se!=="wordart"));Z===0&&(J=_e(l,["glitter","xadrez","wordart"])),ee=J;const ue=Mc[J];let se=Z===R?Math.round(P*1.5):P;for(Z===R&&(oe+=P*.3),a.font=ue.fonte(se);a.measureText(Y).width>E&&se>18;)se-=2,a.font=ue.fonte(se);a.save(),a.translate(C/2,oe),a.rotate(U(l,-.03,.03)),ue.desenhar(a,Y,0,0,se,l),a.restore(),oe+=(Z===R?se:P)*1.22}),a.save(),a.font="italic bold 26px Arial, sans-serif",a.textAlign="right",a.fillStyle="rgba(255,255,255,.8)",a.shadowColor="rgba(0,0,0,.4)",a.shadowBlur=4,a.fillText("afeto",C-24,C*.62),a.restore()}function hm({message:a,messageData:u,onRegenerate:l,onRestart:p}){const[d,g]=X.useState("ecard"),[k,j]=X.useState(!1),[w,S]=X.useState(!1),[M,T]=X.useState("pt"),[E,P]=X.useState(!1),[H,V]=X.useState(()=>Math.floor(Math.random()*1e9)),[R,ae]=X.useState(null),[ee,ie]=X.useState("sorteio"),[oe,Y]=X.useState("sorteio"),[Z,J]=X.useState(0),ue=kc(u.ocasiao),se=Lp(u);X.useEffect(()=>{let te=!0;return ae(null),Jp({ocasiao:ue.id,titulo:ue.titulo(u.nome),mensagem:a,vibe:u.vibeCheck,nome:u.nome,seed:H,genero:ee==="sorteio"?void 0:ee,categoria:oe==="sorteio"?void 0:oe,extras:Z}).then(ge=>{te&&ae(ge)}).catch(ge=>console.error("Erro ao montar cartão:",ge)),()=>{te=!1}},[a,H,ee,oe,Z,ue.id,u.nome,u.vibeCheck]);const Se=()=>{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(a).then(()=>{j(!0),setTimeout(()=>j(!1),2e3)}).catch(()=>{Ue()}):Ue()},Ue=()=>{const te=document.createElement("textarea");te.value=a,te.style.position="fixed",te.style.left="-999999px",document.body.appendChild(te),te.select();try{document.execCommand("copy"),j(!0),setTimeout(()=>j(!1),2e3)}catch{alert(`Não foi possível copiar. Por favor, copie manualmente:

`+a)}document.body.removeChild(te)},lt=()=>{V(Math.floor(Math.random()*1e9))},Qe=()=>{if(!R||d!=="ecard")return;P(!0);const te=document.createElement("a"),ge=u.nome.trim().replace(/\s+/g,"_")||"colega";te.href=R,te.download=`${ue.id}_${ge}_FINAL(2).jpg`,document.body.appendChild(te),te.click(),document.body.removeChild(te),P(!1)};return c.jsxs("div",{className:"min-h-screen p-4 md:p-8 overflow-auto",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[c.jsxs("div",{className:"language-selector",children:[c.jsx("button",{onClick:()=>T("pt"),className:`lang-button ${M==="pt"?"active":""}`,children:"PT"}),c.jsx("button",{onClick:()=>T("en"),className:`lang-button ${M==="en"?"active":""}`,children:"EN"})]}),c.jsxs("div",{className:"max-w-5xl mx-auto",children:[c.jsxs("div",{className:"browser-window",children:[c.jsxs("div",{className:"browser-title-bar",children:[c.jsx("div",{className:"flex items-center gap-2",children:c.jsxs("span",{style:{fontFamily:"MS Sans Serif",fontSize:"13px",fontWeight:"bold"},children:[c.jsx(Me,{nome:"ie",tamanho:16,style:{marginRight:4}}),"Internet Explorer - [Sua Corrente da Sorte]"]})}),c.jsxs("div",{className:"flex gap-1",children:[c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"_"}),c.jsx("div",{className:"browser-button",style:{background:"#c3c3c3"},children:"□"}),c.jsx("div",{className:"browser-button",onClick:p,style:{background:"#ff5f56",cursor:"pointer"},children:"×"})]})]}),c.jsxs("div",{className:"browser-toolbar",children:[c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsx("button",{className:"toolbar-button",children:"◀"}),c.jsx("button",{className:"toolbar-button",children:"▶"}),c.jsx("button",{className:"toolbar-button",onClick:()=>l(),"aria-label":"Atualizar",title:"Atualizar",children:c.jsx(Me,{nome:"atualizar",tamanho:16})}),c.jsx("button",{className:"toolbar-button","aria-label":"Início",children:c.jsx(Me,{nome:"casa",tamanho:16})})]}),c.jsx("div",{className:"address-bar",children:c.jsxs("span",{style:{fontSize:"12px",fontFamily:"MS Sans Serif"},children:[c.jsx(Me,{nome:"pasta",tamanho:16,style:{marginRight:4}}),"Endereço: C:\\MeuPC\\Documentos\\AfetosCorporativos\\",ue.nome,"\\mensagem_",u.nome.replace(" ","_"),".html"]})})]}),c.jsx("div",{className:"browser-content",children:d==="ecard"?c.jsx("div",{className:"cartao-novo",children:R?c.jsx("img",{src:R,alt:`Cartão de ${ue.nome} para ${u.nome}, montado com imagens achadas e comprimidas até o limite.`,className:"cartao-img"}):c.jsx("div",{className:"cartao-carregando",role:"status",children:"Montando corrente... (não feche esta janela)"})}):c.jsxs("div",{className:"text-container",children:[c.jsxs("div",{className:"text-header",children:[c.jsxs("h2",{style:{fontFamily:"Arial Black",fontSize:"18px",color:"#000080"},children:["Mensagem de ",ue.nome]}),c.jsxs("div",{style:{fontSize:"12px",color:"#666",fontFamily:"Arial"},children:["Para: ",u.nome," ",u.departamento&&`(${u.departamento})`]})]}),c.jsx("div",{className:"text-content",style:{whiteSpace:"pre-line"},children:a})]})})]}),c.jsxs("div",{className:"control-panel",children:[c.jsxs("div",{className:"constrangimento",role:"meter","aria-valuemin":1,"aria-valuemax":10,"aria-valuenow":se.nota,"aria-label":"Medidor de constrangimento",children:[c.jsx("div",{className:"control-label",children:"Medidor de constrangimento:"}),c.jsx("div",{className:"constrangimento-barra",children:Array.from({length:10},(te,ge)=>c.jsx("span",{className:ge<se.nota?"cheio":""},ge))}),c.jsxs("div",{className:"constrangimento-nota",children:[c.jsxs("strong",{children:[se.nota,"/10"]})," ",se.rotulo]})]}),c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Formato:"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"ecard",checked:d==="ecard",onChange:()=>g("ecard")}),c.jsxs("span",{children:[c.jsx(Me,{nome:"correio",tamanho:16,style:{marginRight:4}}),"Cartão virtual"]})]}),c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"format",value:"text",checked:d==="text",onChange:()=>g("text")}),c.jsxs("span",{children:[c.jsx(Me,{nome:"bloco-notas",tamanho:16,style:{marginRight:4}}),"Apenas texto"]})]})]})]}),d==="ecard"&&c.jsxs("div",{className:"control-section",children:[c.jsx("div",{className:"control-label",children:"Modelo do cartão:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[["sorteio","Sorteio"],["bomdia","Bom dia de tia"],["excursao","Panfleto de excursão"],["meme","Meme de página"]].map(([te,ge])=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"genero",value:te,checked:ee===te,onChange:()=>ie(te)}),c.jsx("span",{children:ge})]},te))}),c.jsx("div",{className:"control-label mt-3",children:"Figurinhas:"}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[{id:"sorteio",rotulo:"Sorteio"},...$p].map(({id:te,rotulo:ge})=>c.jsxs("label",{className:"radio-button",children:[c.jsx("input",{type:"radio",name:"categoria",value:te,checked:oe===te,onChange:()=>Y(te)}),c.jsx("span",{children:ge})]},te))}),c.jsxs("div",{className:"control-label mt-3",children:["Ficou limpo demais?",ee==="excursao"&&" (o panfleto já vem cheio, aqui não entra figurinha extra)"]}),c.jsx("div",{className:"flex gap-2 flex-wrap",children:[[0,"Do jeito que tá"],[1,"+1 figurinha"],[2,"+2 figurinhas"]].map(([te,ge])=>c.jsxs("label",{className:"radio-button",style:ee==="excursao"?{opacity:.5}:void 0,children:[c.jsx("input",{type:"radio",name:"extras",value:te,checked:Z===te,disabled:ee==="excursao",onChange:()=>J(te)}),c.jsx("span",{children:ge})]},te))})]}),c.jsxs("div",{className:"action-buttons",children:[c.jsxs(Bn,{variant:"secondary",onClick:Se,children:[k?c.jsx(xc,{className:"w-4 h-4 mr-2"}):c.jsx(Jf,{className:"w-4 h-4 mr-2"}),k?"Copiado!":"Copiar Texto"]}),d==="ecard"&&c.jsxs(Bn,{variant:"secondary",onClick:lt,children:[c.jsx(dp,{className:"w-4 h-4 mr-2"}),"Outras imagens"]}),c.jsxs(Bn,{variant:"critical",onClick:()=>l(),children:[c.jsx(up,{className:"w-4 h-4 mr-2"}),"Re-tentar Operação"]}),d==="ecard"&&c.jsxs(Bn,{variant:"lucky",onClick:Qe,disabled:E||!R,children:[c.jsx(rp,{className:"w-4 h-4 mr-2"}),E?"Baixando...":"Baixar Cartão"]}),c.jsxs(Bn,{variant:"secondary",onClick:()=>S(!w),children:[c.jsx(np,{className:"w-4 h-4 mr-2"}),"Histórico anti-vergonha"]})]}),w&&c.jsxs("div",{className:"history-panel",children:[c.jsxs("div",{className:"history-header",children:[c.jsx(Me,{nome:"historico",tamanho:16,style:{marginRight:4}}),"Histórico de Mensagens"]}),c.jsxs("div",{className:"history-content",children:[c.jsxs("div",{className:"history-item",children:[c.jsxs("div",{className:"history-item-label",children:[c.jsx(Me,{nome:"relogio",tamanho:16,style:{marginRight:4}}),"Última mensagem gerada:"]}),c.jsxs("div",{className:"history-item-text",children:[a.substring(0,100),"..."]})]}),c.jsxs("div",{className:"history-empty",children:[c.jsx(Me,{nome:"correio",tamanho:64}),c.jsxs("p",{children:["Nenhuma mensagem anterior encontrada para ",u.nome]}),c.jsx("p",{style:{fontSize:"11px",marginTop:"8px"},children:"(Histórico será salvo nas próximas versões)"})]})]})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function gm(){const[a,u]=X.useState("splash"),[l,p]=X.useState(null),[d,g]=X.useState(""),[k,j]=X.useState(2),[w,S]=X.useState("natal");X.useEffect(()=>{if(a==="splash"){const E=setTimeout(()=>{u("choice")},11e3);return()=>clearTimeout(E)}if(a==="generating"){const E=setTimeout(()=>{u("result")},1800);return()=>clearTimeout(E)}},[a]);const M=E=>{const P={...E,ocasiao:E.ocasiao??w};j(Ep(P.vibeCheck)),p(P),g(Dp(P)),u("generating")},T=()=>{u("choice"),p(null),g("")};return c.jsxs(c.Fragment,{children:[a==="splash"&&c.jsx(qf,{}),a==="choice"&&c.jsx(Op,{ocasiao:w,onOcasiaoChange:S,onQuickSetup:()=>u("quick-setup"),onFullSetup:()=>u("full-setup")}),a==="quick-setup"&&c.jsx(Hp,{onGenerate:M,onBack:()=>u("choice")}),a==="full-setup"&&c.jsx(Bp,{onGenerate:M,onBack:()=>u("choice")}),a==="generating"&&c.jsx(Vp,{acidLevel:k}),a==="result"&&c.jsx(hm,{message:d,messageData:l,onRegenerate:E=>M(E||l),onRestart:T})]})}Of.createRoot(document.getElementById("root")).render(c.jsx(Af.StrictMode,{children:c.jsx(gm,{})}));
