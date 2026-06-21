var cx=Object.defineProperty;var ux=(t,e,n)=>e in t?cx(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var le=(t,e,n)=>(ux(t,typeof e!="symbol"?e+"":e,n),n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function dx(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var M0={exports:{}},Lc={},E0={exports:{}},Ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xa=Symbol.for("react.element"),fx=Symbol.for("react.portal"),hx=Symbol.for("react.fragment"),px=Symbol.for("react.strict_mode"),mx=Symbol.for("react.profiler"),gx=Symbol.for("react.provider"),vx=Symbol.for("react.context"),_x=Symbol.for("react.forward_ref"),yx=Symbol.for("react.suspense"),xx=Symbol.for("react.memo"),Sx=Symbol.for("react.lazy"),up=Symbol.iterator;function Mx(t){return t===null||typeof t!="object"?null:(t=up&&t[up]||t["@@iterator"],typeof t=="function"?t:null)}var w0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T0=Object.assign,b0={};function oo(t,e,n){this.props=t,this.context=e,this.refs=b0,this.updater=n||w0}oo.prototype.isReactComponent={};oo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};oo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function A0(){}A0.prototype=oo.prototype;function zf(t,e,n){this.props=t,this.context=e,this.refs=b0,this.updater=n||w0}var Bf=zf.prototype=new A0;Bf.constructor=zf;T0(Bf,oo.prototype);Bf.isPureReactComponent=!0;var dp=Array.isArray,R0=Object.prototype.hasOwnProperty,Hf={current:null},C0={key:!0,ref:!0,__self:!0,__source:!0};function P0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)R0.call(e,i)&&!C0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:xa,type:t,key:s,ref:o,props:r,_owner:Hf.current}}function Ex(t,e){return{$$typeof:xa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Vf(t){return typeof t=="object"&&t!==null&&t.$$typeof===xa}function wx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var fp=/\/+/g;function au(t,e){return typeof t=="object"&&t!==null&&t.key!=null?wx(""+t.key):e.toString(36)}function Cl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case xa:case fx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+au(o,0):i,dp(r)?(n="",t!=null&&(n=t.replace(fp,"$&/")+"/"),Cl(r,e,n,"",function(c){return c})):r!=null&&(Vf(r)&&(r=Ex(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(fp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",dp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+au(s,a);o+=Cl(s,e,n,l,r)}else if(l=Mx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+au(s,a++),o+=Cl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ia(t,e,n){if(t==null)return t;var i=[],r=0;return Cl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Tx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var pn={current:null},Pl={transition:null},bx={ReactCurrentDispatcher:pn,ReactCurrentBatchConfig:Pl,ReactCurrentOwner:Hf};Ke.Children={map:Ia,forEach:function(t,e,n){Ia(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ia(t,function(){e++}),e},toArray:function(t){return Ia(t,function(e){return e})||[]},only:function(t){if(!Vf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ke.Component=oo;Ke.Fragment=hx;Ke.Profiler=mx;Ke.PureComponent=zf;Ke.StrictMode=px;Ke.Suspense=yx;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bx;Ke.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=T0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Hf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)R0.call(e,l)&&!C0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:xa,type:t.type,key:r,ref:s,props:i,_owner:o}};Ke.createContext=function(t){return t={$$typeof:vx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:gx,_context:t},t.Consumer=t};Ke.createElement=P0;Ke.createFactory=function(t){var e=P0.bind(null,t);return e.type=t,e};Ke.createRef=function(){return{current:null}};Ke.forwardRef=function(t){return{$$typeof:_x,render:t}};Ke.isValidElement=Vf;Ke.lazy=function(t){return{$$typeof:Sx,_payload:{_status:-1,_result:t},_init:Tx}};Ke.memo=function(t,e){return{$$typeof:xx,type:t,compare:e===void 0?null:e}};Ke.startTransition=function(t){var e=Pl.transition;Pl.transition={};try{t()}finally{Pl.transition=e}};Ke.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};Ke.useCallback=function(t,e){return pn.current.useCallback(t,e)};Ke.useContext=function(t){return pn.current.useContext(t)};Ke.useDebugValue=function(){};Ke.useDeferredValue=function(t){return pn.current.useDeferredValue(t)};Ke.useEffect=function(t,e){return pn.current.useEffect(t,e)};Ke.useId=function(){return pn.current.useId()};Ke.useImperativeHandle=function(t,e,n){return pn.current.useImperativeHandle(t,e,n)};Ke.useInsertionEffect=function(t,e){return pn.current.useInsertionEffect(t,e)};Ke.useLayoutEffect=function(t,e){return pn.current.useLayoutEffect(t,e)};Ke.useMemo=function(t,e){return pn.current.useMemo(t,e)};Ke.useReducer=function(t,e,n){return pn.current.useReducer(t,e,n)};Ke.useRef=function(t){return pn.current.useRef(t)};Ke.useState=function(t){return pn.current.useState(t)};Ke.useSyncExternalStore=function(t,e,n){return pn.current.useSyncExternalStore(t,e,n)};Ke.useTransition=function(){return pn.current.useTransition()};Ke.version="18.2.0";E0.exports=Ke;var Be=E0.exports;const Ax=dx(Be);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rx=Be,Cx=Symbol.for("react.element"),Px=Symbol.for("react.fragment"),Lx=Object.prototype.hasOwnProperty,Dx=Rx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ix={key:!0,ref:!0,__self:!0,__source:!0};function L0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Lx.call(e,i)&&!Ix.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Cx,type:t,key:s,ref:o,props:r,_owner:Dx.current}}Lc.Fragment=Px;Lc.jsx=L0;Lc.jsxs=L0;M0.exports=Lc;var b=M0.exports,Md={},D0={exports:{}},Dn={},I0={exports:{}},N0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(U,B){var z=U.length;U.push(B);e:for(;0<z;){var Y=z-1>>>1,Z=U[Y];if(0<r(Z,B))U[Y]=B,U[z]=Z,z=Y;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var B=U[0],z=U.pop();if(z!==B){U[0]=z;e:for(var Y=0,Z=U.length,q=Z>>>1;Y<q;){var J=2*(Y+1)-1,ue=U[J],se=J+1,de=U[se];if(0>r(ue,z))se<Z&&0>r(de,ue)?(U[Y]=de,U[se]=z,Y=se):(U[Y]=ue,U[J]=z,Y=J);else if(se<Z&&0>r(de,z))U[Y]=de,U[se]=z,Y=se;else break e}}return B}function r(U,B){var z=U.sortIndex-B.sortIndex;return z!==0?z:U.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,h=3,p=!1,_=!1,y=!1,m=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(U){for(var B=n(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=U)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(c)}}function x(U){if(y=!1,v(U),!_)if(n(l)!==null)_=!0,X(A);else{var B=n(c);B!==null&&K(x,B.startTime-U)}}function A(U,B){_=!1,y&&(y=!1,d(P),P=-1),p=!0;var z=h;try{for(v(B),f=n(l);f!==null&&(!(f.expirationTime>B)||U&&!O());){var Y=f.callback;if(typeof Y=="function"){f.callback=null,h=f.priorityLevel;var Z=Y(f.expirationTime<=B);B=t.unstable_now(),typeof Z=="function"?f.callback=Z:f===n(l)&&i(l),v(B)}else i(l);f=n(l)}if(f!==null)var q=!0;else{var J=n(c);J!==null&&K(x,J.startTime-B),q=!1}return q}finally{f=null,h=z,p=!1}}var M=!1,w=null,P=-1,S=5,E=-1;function O(){return!(t.unstable_now()-E<S)}function V(){if(w!==null){var U=t.unstable_now();E=U;var B=!0;try{B=w(!0,U)}finally{B?Q():(M=!1,w=null)}}else M=!1}var Q;if(typeof g=="function")Q=function(){g(V)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,k=L.port2;L.port1.onmessage=V,Q=function(){k.postMessage(null)}}else Q=function(){m(V,0)};function X(U){w=U,M||(M=!0,Q())}function K(U,B){P=m(function(){U(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(U){U.callback=null},t.unstable_continueExecution=function(){_||p||(_=!0,X(A))},t.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<U?Math.floor(1e3/U):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(U){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var z=h;h=B;try{return U()}finally{h=z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(U,B){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var z=h;h=U;try{return B()}finally{h=z}},t.unstable_scheduleCallback=function(U,B,z){var Y=t.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?Y+z:Y):z=Y,U){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=z+Z,U={id:u++,callback:B,priorityLevel:U,startTime:z,expirationTime:Z,sortIndex:-1},z>Y?(U.sortIndex=z,e(c,U),n(l)===null&&U===n(c)&&(y?(d(P),P=-1):y=!0,K(x,z-Y))):(U.sortIndex=Z,e(l,U),_||p||(_=!0,X(A))),U},t.unstable_shouldYield=O,t.unstable_wrapCallback=function(U){var B=h;return function(){var z=h;h=B;try{return U.apply(this,arguments)}finally{h=z}}}})(N0);I0.exports=N0;var Nx=I0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U0=Be,Ln=Nx;function re(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var O0=new Set,Jo={};function es(t,e){js(t,e),js(t+"Capture",e)}function js(t,e){for(Jo[t]=e,t=0;t<e.length;t++)O0.add(e[t])}var ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ed=Object.prototype.hasOwnProperty,Ux=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hp={},pp={};function Ox(t){return Ed.call(pp,t)?!0:Ed.call(hp,t)?!1:Ux.test(t)?pp[t]=!0:(hp[t]=!0,!1)}function Fx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function kx(t,e,n,i){if(e===null||typeof e>"u"||Fx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function mn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){qt[t]=new mn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];qt[e]=new mn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){qt[t]=new mn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){qt[t]=new mn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){qt[t]=new mn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){qt[t]=new mn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){qt[t]=new mn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){qt[t]=new mn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){qt[t]=new mn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gf=/[\-:]([a-z])/g;function Wf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gf,Wf);qt[e]=new mn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gf,Wf);qt[e]=new mn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gf,Wf);qt[e]=new mn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){qt[t]=new mn(t,1,!1,t.toLowerCase(),null,!1,!1)});qt.xlinkHref=new mn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){qt[t]=new mn(t,1,!1,t.toLowerCase(),null,!0,!0)});function jf(t,e,n,i){var r=qt.hasOwnProperty(e)?qt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(kx(e,n,r,i)&&(n=null),i||r===null?Ox(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Wi=U0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Na=Symbol.for("react.element"),Ss=Symbol.for("react.portal"),Ms=Symbol.for("react.fragment"),Xf=Symbol.for("react.strict_mode"),wd=Symbol.for("react.profiler"),F0=Symbol.for("react.provider"),k0=Symbol.for("react.context"),qf=Symbol.for("react.forward_ref"),Td=Symbol.for("react.suspense"),bd=Symbol.for("react.suspense_list"),$f=Symbol.for("react.memo"),Zi=Symbol.for("react.lazy"),z0=Symbol.for("react.offscreen"),mp=Symbol.iterator;function _o(t){return t===null||typeof t!="object"?null:(t=mp&&t[mp]||t["@@iterator"],typeof t=="function"?t:null)}var gt=Object.assign,lu;function Io(t){if(lu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);lu=e&&e[1]||""}return`
`+lu+t}var cu=!1;function uu(t,e){if(!t||cu)return"";cu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{cu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Io(t):""}function zx(t){switch(t.tag){case 5:return Io(t.type);case 16:return Io("Lazy");case 13:return Io("Suspense");case 19:return Io("SuspenseList");case 0:case 2:case 15:return t=uu(t.type,!1),t;case 11:return t=uu(t.type.render,!1),t;case 1:return t=uu(t.type,!0),t;default:return""}}function Ad(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ms:return"Fragment";case Ss:return"Portal";case wd:return"Profiler";case Xf:return"StrictMode";case Td:return"Suspense";case bd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case k0:return(t.displayName||"Context")+".Consumer";case F0:return(t._context.displayName||"Context")+".Provider";case qf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case $f:return e=t.displayName||null,e!==null?e:Ad(t.type)||"Memo";case Zi:e=t._payload,t=t._init;try{return Ad(t(e))}catch{}}return null}function Bx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ad(e);case 8:return e===Xf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function _r(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function B0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Hx(t){var e=B0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ua(t){t._valueTracker||(t._valueTracker=Hx(t))}function H0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=B0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Zl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Rd(t,e){var n=e.checked;return gt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function gp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=_r(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function V0(t,e){e=e.checked,e!=null&&jf(t,"checked",e,!1)}function Cd(t,e){V0(t,e);var n=_r(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Pd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Pd(t,e.type,_r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function vp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Pd(t,e,n){(e!=="number"||Zl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var No=Array.isArray;function Us(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+_r(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ld(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(re(91));return gt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function _p(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(re(92));if(No(n)){if(1<n.length)throw Error(re(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:_r(n)}}function G0(t,e){var n=_r(e.value),i=_r(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function yp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function W0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?W0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Oa,j0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Oa=Oa||document.createElement("div"),Oa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Oa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Qo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Vx=["Webkit","ms","Moz","O"];Object.keys(ko).forEach(function(t){Vx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ko[e]=ko[t]})});function X0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ko.hasOwnProperty(t)&&ko[t]?(""+e).trim():e+"px"}function q0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=X0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Gx=gt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Id(t,e){if(e){if(Gx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(re(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(re(62))}}function Nd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ud=null;function Yf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Od=null,Os=null,Fs=null;function xp(t){if(t=Ea(t)){if(typeof Od!="function")throw Error(re(280));var e=t.stateNode;e&&(e=Oc(e),Od(t.stateNode,t.type,e))}}function $0(t){Os?Fs?Fs.push(t):Fs=[t]:Os=t}function Y0(){if(Os){var t=Os,e=Fs;if(Fs=Os=null,xp(t),e)for(t=0;t<e.length;t++)xp(e[t])}}function K0(t,e){return t(e)}function Z0(){}var du=!1;function J0(t,e,n){if(du)return t(e,n);du=!0;try{return K0(t,e,n)}finally{du=!1,(Os!==null||Fs!==null)&&(Z0(),Y0())}}function ea(t,e){var n=t.stateNode;if(n===null)return null;var i=Oc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(re(231,e,typeof n));return n}var Fd=!1;if(ki)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Fd=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Fd=!1}function Wx(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var zo=!1,Jl=null,Ql=!1,kd=null,jx={onError:function(t){zo=!0,Jl=t}};function Xx(t,e,n,i,r,s,o,a,l){zo=!1,Jl=null,Wx.apply(jx,arguments)}function qx(t,e,n,i,r,s,o,a,l){if(Xx.apply(this,arguments),zo){if(zo){var c=Jl;zo=!1,Jl=null}else throw Error(re(198));Ql||(Ql=!0,kd=c)}}function ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Q0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Sp(t){if(ts(t)!==t)throw Error(re(188))}function $x(t){var e=t.alternate;if(!e){if(e=ts(t),e===null)throw Error(re(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Sp(r),t;if(s===i)return Sp(r),e;s=s.sibling}throw Error(re(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(re(189))}}if(n.alternate!==i)throw Error(re(190))}if(n.tag!==3)throw Error(re(188));return n.stateNode.current===n?t:e}function ev(t){return t=$x(t),t!==null?tv(t):null}function tv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=tv(t);if(e!==null)return e;t=t.sibling}return null}var nv=Ln.unstable_scheduleCallback,Mp=Ln.unstable_cancelCallback,Yx=Ln.unstable_shouldYield,Kx=Ln.unstable_requestPaint,St=Ln.unstable_now,Zx=Ln.unstable_getCurrentPriorityLevel,Kf=Ln.unstable_ImmediatePriority,iv=Ln.unstable_UserBlockingPriority,ec=Ln.unstable_NormalPriority,Jx=Ln.unstable_LowPriority,rv=Ln.unstable_IdlePriority,Dc=null,mi=null;function Qx(t){if(mi&&typeof mi.onCommitFiberRoot=="function")try{mi.onCommitFiberRoot(Dc,t,void 0,(t.current.flags&128)===128)}catch{}}var si=Math.clz32?Math.clz32:nS,eS=Math.log,tS=Math.LN2;function nS(t){return t>>>=0,t===0?32:31-(eS(t)/tS|0)|0}var Fa=64,ka=4194304;function Uo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function tc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Uo(a):(s&=o,s!==0&&(i=Uo(s)))}else o=n&~r,o!==0?i=Uo(o):s!==0&&(i=Uo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-si(e),r=1<<n,i|=t[n],e&=~r;return i}function iS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-si(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=iS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function zd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function sv(){var t=Fa;return Fa<<=1,!(Fa&4194240)&&(Fa=64),t}function fu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Sa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-si(e),t[e]=n}function sS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-si(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Zf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-si(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var tt=0;function ov(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var av,Jf,lv,cv,uv,Bd=!1,za=[],or=null,ar=null,lr=null,ta=new Map,na=new Map,Qi=[],oS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ep(t,e){switch(t){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":lr=null;break;case"pointerover":case"pointerout":ta.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(e.pointerId)}}function xo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ea(e),e!==null&&Jf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function aS(t,e,n,i,r){switch(e){case"focusin":return or=xo(or,t,e,n,i,r),!0;case"dragenter":return ar=xo(ar,t,e,n,i,r),!0;case"mouseover":return lr=xo(lr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ta.set(s,xo(ta.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,na.set(s,xo(na.get(s)||null,t,e,n,i,r)),!0}return!1}function dv(t){var e=Or(t.target);if(e!==null){var n=ts(e);if(n!==null){if(e=n.tag,e===13){if(e=Q0(n),e!==null){t.blockedOn=e,uv(t.priority,function(){lv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ll(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ud=i,n.target.dispatchEvent(i),Ud=null}else return e=Ea(n),e!==null&&Jf(e),t.blockedOn=n,!1;e.shift()}return!0}function wp(t,e,n){Ll(t)&&n.delete(e)}function lS(){Bd=!1,or!==null&&Ll(or)&&(or=null),ar!==null&&Ll(ar)&&(ar=null),lr!==null&&Ll(lr)&&(lr=null),ta.forEach(wp),na.forEach(wp)}function So(t,e){t.blockedOn===e&&(t.blockedOn=null,Bd||(Bd=!0,Ln.unstable_scheduleCallback(Ln.unstable_NormalPriority,lS)))}function ia(t){function e(r){return So(r,t)}if(0<za.length){So(za[0],t);for(var n=1;n<za.length;n++){var i=za[n];i.blockedOn===t&&(i.blockedOn=null)}}for(or!==null&&So(or,t),ar!==null&&So(ar,t),lr!==null&&So(lr,t),ta.forEach(e),na.forEach(e),n=0;n<Qi.length;n++)i=Qi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Qi.length&&(n=Qi[0],n.blockedOn===null);)dv(n),n.blockedOn===null&&Qi.shift()}var ks=Wi.ReactCurrentBatchConfig,nc=!0;function cS(t,e,n,i){var r=tt,s=ks.transition;ks.transition=null;try{tt=1,Qf(t,e,n,i)}finally{tt=r,ks.transition=s}}function uS(t,e,n,i){var r=tt,s=ks.transition;ks.transition=null;try{tt=4,Qf(t,e,n,i)}finally{tt=r,ks.transition=s}}function Qf(t,e,n,i){if(nc){var r=Hd(t,e,n,i);if(r===null)Mu(t,e,i,ic,n),Ep(t,i);else if(aS(r,t,e,n,i))i.stopPropagation();else if(Ep(t,i),e&4&&-1<oS.indexOf(t)){for(;r!==null;){var s=Ea(r);if(s!==null&&av(s),s=Hd(t,e,n,i),s===null&&Mu(t,e,i,ic,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Mu(t,e,i,null,n)}}var ic=null;function Hd(t,e,n,i){if(ic=null,t=Yf(i),t=Or(t),t!==null)if(e=ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Q0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ic=t,null}function fv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Zx()){case Kf:return 1;case iv:return 4;case ec:case Jx:return 16;case rv:return 536870912;default:return 16}default:return 16}}var tr=null,eh=null,Dl=null;function hv(){if(Dl)return Dl;var t,e=eh,n=e.length,i,r="value"in tr?tr.value:tr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Dl=r.slice(t,1<i?1-i:void 0)}function Il(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ba(){return!0}function Tp(){return!1}function In(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ba:Tp,this.isPropagationStopped=Tp,this}return gt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ba)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ba)},persist:function(){},isPersistent:Ba}),e}var ao={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},th=In(ao),Ma=gt({},ao,{view:0,detail:0}),dS=In(Ma),hu,pu,Mo,Ic=gt({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(hu=t.screenX-Mo.screenX,pu=t.screenY-Mo.screenY):pu=hu=0,Mo=t),hu)},movementY:function(t){return"movementY"in t?t.movementY:pu}}),bp=In(Ic),fS=gt({},Ic,{dataTransfer:0}),hS=In(fS),pS=gt({},Ma,{relatedTarget:0}),mu=In(pS),mS=gt({},ao,{animationName:0,elapsedTime:0,pseudoElement:0}),gS=In(mS),vS=gt({},ao,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_S=In(vS),yS=gt({},ao,{data:0}),Ap=In(yS),xS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},MS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ES(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=MS[t])?!!e[t]:!1}function nh(){return ES}var wS=gt({},Ma,{key:function(t){if(t.key){var e=xS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nh,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),TS=In(wS),bS=gt({},Ic,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rp=In(bS),AS=gt({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nh}),RS=In(AS),CS=gt({},ao,{propertyName:0,elapsedTime:0,pseudoElement:0}),PS=In(CS),LS=gt({},Ic,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),DS=In(LS),IS=[9,13,27,32],ih=ki&&"CompositionEvent"in window,Bo=null;ki&&"documentMode"in document&&(Bo=document.documentMode);var NS=ki&&"TextEvent"in window&&!Bo,pv=ki&&(!ih||Bo&&8<Bo&&11>=Bo),Cp=String.fromCharCode(32),Pp=!1;function mv(t,e){switch(t){case"keyup":return IS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Es=!1;function US(t,e){switch(t){case"compositionend":return gv(e);case"keypress":return e.which!==32?null:(Pp=!0,Cp);case"textInput":return t=e.data,t===Cp&&Pp?null:t;default:return null}}function OS(t,e){if(Es)return t==="compositionend"||!ih&&mv(t,e)?(t=hv(),Dl=eh=tr=null,Es=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return pv&&e.locale!=="ko"?null:e.data;default:return null}}var FS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!FS[t.type]:e==="textarea"}function vv(t,e,n,i){$0(i),e=rc(e,"onChange"),0<e.length&&(n=new th("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ho=null,ra=null;function kS(t){Rv(t,0)}function Nc(t){var e=bs(t);if(H0(e))return t}function zS(t,e){if(t==="change")return e}var _v=!1;if(ki){var gu;if(ki){var vu="oninput"in document;if(!vu){var Dp=document.createElement("div");Dp.setAttribute("oninput","return;"),vu=typeof Dp.oninput=="function"}gu=vu}else gu=!1;_v=gu&&(!document.documentMode||9<document.documentMode)}function Ip(){Ho&&(Ho.detachEvent("onpropertychange",yv),ra=Ho=null)}function yv(t){if(t.propertyName==="value"&&Nc(ra)){var e=[];vv(e,ra,t,Yf(t)),J0(kS,e)}}function BS(t,e,n){t==="focusin"?(Ip(),Ho=e,ra=n,Ho.attachEvent("onpropertychange",yv)):t==="focusout"&&Ip()}function HS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nc(ra)}function VS(t,e){if(t==="click")return Nc(e)}function GS(t,e){if(t==="input"||t==="change")return Nc(e)}function WS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ai=typeof Object.is=="function"?Object.is:WS;function sa(t,e){if(ai(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Ed.call(e,r)||!ai(t[r],e[r]))return!1}return!0}function Np(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Up(t,e){var n=Np(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Np(n)}}function xv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?xv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Sv(){for(var t=window,e=Zl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Zl(t.document)}return e}function rh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function jS(t){var e=Sv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&xv(n.ownerDocument.documentElement,n)){if(i!==null&&rh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Up(n,s);var o=Up(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var XS=ki&&"documentMode"in document&&11>=document.documentMode,ws=null,Vd=null,Vo=null,Gd=!1;function Op(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gd||ws==null||ws!==Zl(i)||(i=ws,"selectionStart"in i&&rh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Vo&&sa(Vo,i)||(Vo=i,i=rc(Vd,"onSelect"),0<i.length&&(e=new th("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ws)))}function Ha(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ts={animationend:Ha("Animation","AnimationEnd"),animationiteration:Ha("Animation","AnimationIteration"),animationstart:Ha("Animation","AnimationStart"),transitionend:Ha("Transition","TransitionEnd")},_u={},Mv={};ki&&(Mv=document.createElement("div").style,"AnimationEvent"in window||(delete Ts.animationend.animation,delete Ts.animationiteration.animation,delete Ts.animationstart.animation),"TransitionEvent"in window||delete Ts.transitionend.transition);function Uc(t){if(_u[t])return _u[t];if(!Ts[t])return t;var e=Ts[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Mv)return _u[t]=e[n];return t}var Ev=Uc("animationend"),wv=Uc("animationiteration"),Tv=Uc("animationstart"),bv=Uc("transitionend"),Av=new Map,Fp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sr(t,e){Av.set(t,e),es(e,[t])}for(var yu=0;yu<Fp.length;yu++){var xu=Fp[yu],qS=xu.toLowerCase(),$S=xu[0].toUpperCase()+xu.slice(1);Sr(qS,"on"+$S)}Sr(Ev,"onAnimationEnd");Sr(wv,"onAnimationIteration");Sr(Tv,"onAnimationStart");Sr("dblclick","onDoubleClick");Sr("focusin","onFocus");Sr("focusout","onBlur");Sr(bv,"onTransitionEnd");js("onMouseEnter",["mouseout","mouseover"]);js("onMouseLeave",["mouseout","mouseover"]);js("onPointerEnter",["pointerout","pointerover"]);js("onPointerLeave",["pointerout","pointerover"]);es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));es("onBeforeInput",["compositionend","keypress","textInput","paste"]);es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),YS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oo));function kp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,qx(i,e,void 0,t),t.currentTarget=null}function Rv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;kp(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;kp(r,a,c),s=l}}}if(Ql)throw t=kd,Ql=!1,kd=null,t}function ct(t,e){var n=e[$d];n===void 0&&(n=e[$d]=new Set);var i=t+"__bubble";n.has(i)||(Cv(e,t,2,!1),n.add(i))}function Su(t,e,n){var i=0;e&&(i|=4),Cv(n,t,i,e)}var Va="_reactListening"+Math.random().toString(36).slice(2);function oa(t){if(!t[Va]){t[Va]=!0,O0.forEach(function(n){n!=="selectionchange"&&(YS.has(n)||Su(n,!1,t),Su(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Va]||(e[Va]=!0,Su("selectionchange",!1,e))}}function Cv(t,e,n,i){switch(fv(e)){case 1:var r=cS;break;case 4:r=uS;break;default:r=Qf}n=r.bind(null,e,n,t),r=void 0,!Fd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Mu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Or(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}J0(function(){var c=s,u=Yf(n),f=[];e:{var h=Av.get(t);if(h!==void 0){var p=th,_=t;switch(t){case"keypress":if(Il(n)===0)break e;case"keydown":case"keyup":p=TS;break;case"focusin":_="focus",p=mu;break;case"focusout":_="blur",p=mu;break;case"beforeblur":case"afterblur":p=mu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=bp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=hS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=RS;break;case Ev:case wv:case Tv:p=gS;break;case bv:p=PS;break;case"scroll":p=dS;break;case"wheel":p=DS;break;case"copy":case"cut":case"paste":p=_S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Rp}var y=(e&4)!==0,m=!y&&t==="scroll",d=y?h!==null?h+"Capture":null:h;y=[];for(var g=c,v;g!==null;){v=g;var x=v.stateNode;if(v.tag===5&&x!==null&&(v=x,d!==null&&(x=ea(g,d),x!=null&&y.push(aa(g,x,v)))),m)break;g=g.return}0<y.length&&(h=new p(h,_,null,n,u),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==Ud&&(_=n.relatedTarget||n.fromElement)&&(Or(_)||_[zi]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(_=n.relatedTarget||n.toElement,p=c,_=_?Or(_):null,_!==null&&(m=ts(_),_!==m||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=c),p!==_)){if(y=bp,x="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Rp,x="onPointerLeave",d="onPointerEnter",g="pointer"),m=p==null?h:bs(p),v=_==null?h:bs(_),h=new y(x,g+"leave",p,n,u),h.target=m,h.relatedTarget=v,x=null,Or(u)===c&&(y=new y(d,g+"enter",_,n,u),y.target=v,y.relatedTarget=m,x=y),m=x,p&&_)t:{for(y=p,d=_,g=0,v=y;v;v=ns(v))g++;for(v=0,x=d;x;x=ns(x))v++;for(;0<g-v;)y=ns(y),g--;for(;0<v-g;)d=ns(d),v--;for(;g--;){if(y===d||d!==null&&y===d.alternate)break t;y=ns(y),d=ns(d)}y=null}else y=null;p!==null&&zp(f,h,p,y,!1),_!==null&&m!==null&&zp(f,m,_,y,!0)}}e:{if(h=c?bs(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var A=zS;else if(Lp(h))if(_v)A=GS;else{A=HS;var M=BS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(A=VS);if(A&&(A=A(t,c))){vv(f,A,n,u);break e}M&&M(t,h,c),t==="focusout"&&(M=h._wrapperState)&&M.controlled&&h.type==="number"&&Pd(h,"number",h.value)}switch(M=c?bs(c):window,t){case"focusin":(Lp(M)||M.contentEditable==="true")&&(ws=M,Vd=c,Vo=null);break;case"focusout":Vo=Vd=ws=null;break;case"mousedown":Gd=!0;break;case"contextmenu":case"mouseup":case"dragend":Gd=!1,Op(f,n,u);break;case"selectionchange":if(XS)break;case"keydown":case"keyup":Op(f,n,u)}var w;if(ih)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Es?mv(t,n)&&(P="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(pv&&n.locale!=="ko"&&(Es||P!=="onCompositionStart"?P==="onCompositionEnd"&&Es&&(w=hv()):(tr=u,eh="value"in tr?tr.value:tr.textContent,Es=!0)),M=rc(c,P),0<M.length&&(P=new Ap(P,t,null,n,u),f.push({event:P,listeners:M}),w?P.data=w:(w=gv(n),w!==null&&(P.data=w)))),(w=NS?US(t,n):OS(t,n))&&(c=rc(c,"onBeforeInput"),0<c.length&&(u=new Ap("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=w))}Rv(f,e)})}function aa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function rc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ea(t,n),s!=null&&i.unshift(aa(t,s,r)),s=ea(t,e),s!=null&&i.push(aa(t,s,r))),t=t.return}return i}function ns(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function zp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ea(n,s),l!=null&&o.unshift(aa(n,l,a))):r||(l=ea(n,s),l!=null&&o.push(aa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var KS=/\r\n?/g,ZS=/\u0000|\uFFFD/g;function Bp(t){return(typeof t=="string"?t:""+t).replace(KS,`
`).replace(ZS,"")}function Ga(t,e,n){if(e=Bp(e),Bp(t)!==e&&n)throw Error(re(425))}function sc(){}var Wd=null,jd=null;function Xd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qd=typeof setTimeout=="function"?setTimeout:void 0,JS=typeof clearTimeout=="function"?clearTimeout:void 0,Hp=typeof Promise=="function"?Promise:void 0,QS=typeof queueMicrotask=="function"?queueMicrotask:typeof Hp<"u"?function(t){return Hp.resolve(null).then(t).catch(e1)}:qd;function e1(t){setTimeout(function(){throw t})}function Eu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ia(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ia(e)}function cr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Vp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var lo=Math.random().toString(36).slice(2),hi="__reactFiber$"+lo,la="__reactProps$"+lo,zi="__reactContainer$"+lo,$d="__reactEvents$"+lo,t1="__reactListeners$"+lo,n1="__reactHandles$"+lo;function Or(t){var e=t[hi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[zi]||n[hi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Vp(t);t!==null;){if(n=t[hi])return n;t=Vp(t)}return e}t=n,n=t.parentNode}return null}function Ea(t){return t=t[hi]||t[zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(re(33))}function Oc(t){return t[la]||null}var Yd=[],As=-1;function Mr(t){return{current:t}}function dt(t){0>As||(t.current=Yd[As],Yd[As]=null,As--)}function lt(t,e){As++,Yd[As]=t.current,t.current=e}var yr={},rn=Mr(yr),yn=Mr(!1),Xr=yr;function Xs(t,e){var n=t.type.contextTypes;if(!n)return yr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function xn(t){return t=t.childContextTypes,t!=null}function oc(){dt(yn),dt(rn)}function Gp(t,e,n){if(rn.current!==yr)throw Error(re(168));lt(rn,e),lt(yn,n)}function Pv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(re(108,Bx(t)||"Unknown",r));return gt({},n,i)}function ac(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||yr,Xr=rn.current,lt(rn,t),lt(yn,yn.current),!0}function Wp(t,e,n){var i=t.stateNode;if(!i)throw Error(re(169));n?(t=Pv(t,e,Xr),i.__reactInternalMemoizedMergedChildContext=t,dt(yn),dt(rn),lt(rn,t)):dt(yn),lt(yn,n)}var Ci=null,Fc=!1,wu=!1;function Lv(t){Ci===null?Ci=[t]:Ci.push(t)}function i1(t){Fc=!0,Lv(t)}function Er(){if(!wu&&Ci!==null){wu=!0;var t=0,e=tt;try{var n=Ci;for(tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ci=null,Fc=!1}catch(r){throw Ci!==null&&(Ci=Ci.slice(t+1)),nv(Kf,Er),r}finally{tt=e,wu=!1}}return null}var Rs=[],Cs=0,lc=null,cc=0,On=[],Fn=0,qr=null,Li=1,Di="";function Pr(t,e){Rs[Cs++]=cc,Rs[Cs++]=lc,lc=t,cc=e}function Dv(t,e,n){On[Fn++]=Li,On[Fn++]=Di,On[Fn++]=qr,qr=t;var i=Li;t=Di;var r=32-si(i)-1;i&=~(1<<r),n+=1;var s=32-si(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Li=1<<32-si(e)+r|n<<r|i,Di=s+t}else Li=1<<s|n<<r|i,Di=t}function sh(t){t.return!==null&&(Pr(t,1),Dv(t,1,0))}function oh(t){for(;t===lc;)lc=Rs[--Cs],Rs[Cs]=null,cc=Rs[--Cs],Rs[Cs]=null;for(;t===qr;)qr=On[--Fn],On[Fn]=null,Di=On[--Fn],On[Fn]=null,Li=On[--Fn],On[Fn]=null}var Pn=null,Cn=null,ft=!1,ti=null;function Iv(t,e){var n=Gn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function jp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Pn=t,Cn=cr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Pn=t,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=qr!==null?{id:Li,overflow:Di}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Gn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Pn=t,Cn=null,!0):!1;default:return!1}}function Kd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zd(t){if(ft){var e=Cn;if(e){var n=e;if(!jp(t,e)){if(Kd(t))throw Error(re(418));e=cr(n.nextSibling);var i=Pn;e&&jp(t,e)?Iv(i,n):(t.flags=t.flags&-4097|2,ft=!1,Pn=t)}}else{if(Kd(t))throw Error(re(418));t.flags=t.flags&-4097|2,ft=!1,Pn=t}}}function Xp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Pn=t}function Wa(t){if(t!==Pn)return!1;if(!ft)return Xp(t),ft=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Xd(t.type,t.memoizedProps)),e&&(e=Cn)){if(Kd(t))throw Nv(),Error(re(418));for(;e;)Iv(t,e),e=cr(e.nextSibling)}if(Xp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Cn=cr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Cn=null}}else Cn=Pn?cr(t.stateNode.nextSibling):null;return!0}function Nv(){for(var t=Cn;t;)t=cr(t.nextSibling)}function qs(){Cn=Pn=null,ft=!1}function ah(t){ti===null?ti=[t]:ti.push(t)}var r1=Wi.ReactCurrentBatchConfig;function Jn(t,e){if(t&&t.defaultProps){e=gt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}var uc=Mr(null),dc=null,Ps=null,lh=null;function ch(){lh=Ps=dc=null}function uh(t){var e=uc.current;dt(uc),t._currentValue=e}function Jd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function zs(t,e){dc=t,lh=Ps=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(vn=!0),t.firstContext=null)}function jn(t){var e=t._currentValue;if(lh!==t)if(t={context:t,memoizedValue:e,next:null},Ps===null){if(dc===null)throw Error(re(308));Ps=t,dc.dependencies={lanes:0,firstContext:t}}else Ps=Ps.next=t;return e}var Fr=null;function dh(t){Fr===null?Fr=[t]:Fr.push(t)}function Uv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,dh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Bi(t,i)}function Bi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ji=!1;function fh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ov(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Oi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ur(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Bi(t,n)}return r=i.interleaved,r===null?(e.next=e,dh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Bi(t,n)}function Nl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zf(t,n)}}function qp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function fc(t,e,n,i){var r=t.updateQueue;Ji=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,y=a;switch(h=e,p=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){f=_.call(p,f,h);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,h=typeof _=="function"?_.call(p,f,h):_,h==null)break e;f=gt({},f,h);break e;case 2:Ji=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(1);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Yr|=o,t.lanes=o,t.memoizedState=f}}function $p(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(re(191,r));r.call(i)}}}var Fv=new U0.Component().refs;function Qd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:gt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var kc={isMounted:function(t){return(t=t._reactInternals)?ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=dn(),r=fr(t),s=Oi(i,r);s.payload=e,n!=null&&(s.callback=n),e=ur(t,s,r),e!==null&&(oi(e,t,r,i),Nl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=dn(),r=fr(t),s=Oi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=ur(t,s,r),e!==null&&(oi(e,t,r,i),Nl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=dn(),i=fr(t),r=Oi(n,i);r.tag=2,e!=null&&(r.callback=e),e=ur(t,r,i),e!==null&&(oi(e,t,i,n),Nl(e,t,i))}};function Yp(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!sa(n,i)||!sa(r,s):!0}function kv(t,e,n){var i=!1,r=yr,s=e.contextType;return typeof s=="object"&&s!==null?s=jn(s):(r=xn(e)?Xr:rn.current,i=e.contextTypes,s=(i=i!=null)?Xs(t,r):yr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=kc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Kp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&kc.enqueueReplaceState(e,e.state,null)}function ef(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs=Fv,fh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=jn(s):(s=xn(e)?Xr:rn.current,r.context=Xs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Qd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&kc.enqueueReplaceState(r,r.state,null),fc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Eo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(re(309));var i=n.stateNode}if(!i)throw Error(re(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;a===Fv&&(a=r.refs={}),o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(re(284));if(!n._owner)throw Error(re(290,t))}return t}function ja(t,e){throw t=Object.prototype.toString.call(e),Error(re(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Zp(t){var e=t._init;return e(t._payload)}function zv(t){function e(d,g){if(t){var v=d.deletions;v===null?(d.deletions=[g],d.flags|=16):v.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=hr(d,g),d.index=0,d.sibling=null,d}function s(d,g,v){return d.index=v,t?(v=d.alternate,v!==null?(v=v.index,v<g?(d.flags|=2,g):v):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,g,v,x){return g===null||g.tag!==6?(g=Lu(v,d.mode,x),g.return=d,g):(g=r(g,v),g.return=d,g)}function l(d,g,v,x){var A=v.type;return A===Ms?u(d,g,v.props.children,x,v.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Zi&&Zp(A)===g.type)?(x=r(g,v.props),x.ref=Eo(d,g,v),x.return=d,x):(x=Bl(v.type,v.key,v.props,null,d.mode,x),x.ref=Eo(d,g,v),x.return=d,x)}function c(d,g,v,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=Du(v,d.mode,x),g.return=d,g):(g=r(g,v.children||[]),g.return=d,g)}function u(d,g,v,x,A){return g===null||g.tag!==7?(g=Hr(v,d.mode,x,A),g.return=d,g):(g=r(g,v),g.return=d,g)}function f(d,g,v){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Lu(""+g,d.mode,v),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Na:return v=Bl(g.type,g.key,g.props,null,d.mode,v),v.ref=Eo(d,null,g),v.return=d,v;case Ss:return g=Du(g,d.mode,v),g.return=d,g;case Zi:var x=g._init;return f(d,x(g._payload),v)}if(No(g)||_o(g))return g=Hr(g,d.mode,v,null),g.return=d,g;ja(d,g)}return null}function h(d,g,v,x){var A=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return A!==null?null:a(d,g,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Na:return v.key===A?l(d,g,v,x):null;case Ss:return v.key===A?c(d,g,v,x):null;case Zi:return A=v._init,h(d,g,A(v._payload),x)}if(No(v)||_o(v))return A!==null?null:u(d,g,v,x,null);ja(d,v)}return null}function p(d,g,v,x,A){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(v)||null,a(g,d,""+x,A);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Na:return d=d.get(x.key===null?v:x.key)||null,l(g,d,x,A);case Ss:return d=d.get(x.key===null?v:x.key)||null,c(g,d,x,A);case Zi:var M=x._init;return p(d,g,v,M(x._payload),A)}if(No(x)||_o(x))return d=d.get(v)||null,u(g,d,x,A,null);ja(g,x)}return null}function _(d,g,v,x){for(var A=null,M=null,w=g,P=g=0,S=null;w!==null&&P<v.length;P++){w.index>P?(S=w,w=null):S=w.sibling;var E=h(d,w,v[P],x);if(E===null){w===null&&(w=S);break}t&&w&&E.alternate===null&&e(d,w),g=s(E,g,P),M===null?A=E:M.sibling=E,M=E,w=S}if(P===v.length)return n(d,w),ft&&Pr(d,P),A;if(w===null){for(;P<v.length;P++)w=f(d,v[P],x),w!==null&&(g=s(w,g,P),M===null?A=w:M.sibling=w,M=w);return ft&&Pr(d,P),A}for(w=i(d,w);P<v.length;P++)S=p(w,d,P,v[P],x),S!==null&&(t&&S.alternate!==null&&w.delete(S.key===null?P:S.key),g=s(S,g,P),M===null?A=S:M.sibling=S,M=S);return t&&w.forEach(function(O){return e(d,O)}),ft&&Pr(d,P),A}function y(d,g,v,x){var A=_o(v);if(typeof A!="function")throw Error(re(150));if(v=A.call(v),v==null)throw Error(re(151));for(var M=A=null,w=g,P=g=0,S=null,E=v.next();w!==null&&!E.done;P++,E=v.next()){w.index>P?(S=w,w=null):S=w.sibling;var O=h(d,w,E.value,x);if(O===null){w===null&&(w=S);break}t&&w&&O.alternate===null&&e(d,w),g=s(O,g,P),M===null?A=O:M.sibling=O,M=O,w=S}if(E.done)return n(d,w),ft&&Pr(d,P),A;if(w===null){for(;!E.done;P++,E=v.next())E=f(d,E.value,x),E!==null&&(g=s(E,g,P),M===null?A=E:M.sibling=E,M=E);return ft&&Pr(d,P),A}for(w=i(d,w);!E.done;P++,E=v.next())E=p(w,d,P,E.value,x),E!==null&&(t&&E.alternate!==null&&w.delete(E.key===null?P:E.key),g=s(E,g,P),M===null?A=E:M.sibling=E,M=E);return t&&w.forEach(function(V){return e(d,V)}),ft&&Pr(d,P),A}function m(d,g,v,x){if(typeof v=="object"&&v!==null&&v.type===Ms&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Na:e:{for(var A=v.key,M=g;M!==null;){if(M.key===A){if(A=v.type,A===Ms){if(M.tag===7){n(d,M.sibling),g=r(M,v.props.children),g.return=d,d=g;break e}}else if(M.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Zi&&Zp(A)===M.type){n(d,M.sibling),g=r(M,v.props),g.ref=Eo(d,M,v),g.return=d,d=g;break e}n(d,M);break}else e(d,M);M=M.sibling}v.type===Ms?(g=Hr(v.props.children,d.mode,x,v.key),g.return=d,d=g):(x=Bl(v.type,v.key,v.props,null,d.mode,x),x.ref=Eo(d,g,v),x.return=d,d=x)}return o(d);case Ss:e:{for(M=v.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){n(d,g.sibling),g=r(g,v.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=Du(v,d.mode,x),g.return=d,d=g}return o(d);case Zi:return M=v._init,m(d,g,M(v._payload),x)}if(No(v))return _(d,g,v,x);if(_o(v))return y(d,g,v,x);ja(d,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,v),g.return=d,d=g):(n(d,g),g=Lu(v,d.mode,x),g.return=d,d=g),o(d)):n(d,g)}return m}var $s=zv(!0),Bv=zv(!1),wa={},gi=Mr(wa),ca=Mr(wa),ua=Mr(wa);function kr(t){if(t===wa)throw Error(re(174));return t}function hh(t,e){switch(lt(ua,e),lt(ca,t),lt(gi,wa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Dd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Dd(e,t)}dt(gi),lt(gi,e)}function Ys(){dt(gi),dt(ca),dt(ua)}function Hv(t){kr(ua.current);var e=kr(gi.current),n=Dd(e,t.type);e!==n&&(lt(ca,t),lt(gi,n))}function ph(t){ca.current===t&&(dt(gi),dt(ca))}var pt=Mr(0);function hc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Tu=[];function mh(){for(var t=0;t<Tu.length;t++)Tu[t]._workInProgressVersionPrimary=null;Tu.length=0}var Ul=Wi.ReactCurrentDispatcher,bu=Wi.ReactCurrentBatchConfig,$r=0,mt=null,Rt=null,Ft=null,pc=!1,Go=!1,da=0,s1=0;function Yt(){throw Error(re(321))}function gh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ai(t[n],e[n]))return!1;return!0}function vh(t,e,n,i,r,s){if($r=s,mt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ul.current=t===null||t.memoizedState===null?c1:u1,t=n(i,r),Go){s=0;do{if(Go=!1,da=0,25<=s)throw Error(re(301));s+=1,Ft=Rt=null,e.updateQueue=null,Ul.current=d1,t=n(i,r)}while(Go)}if(Ul.current=mc,e=Rt!==null&&Rt.next!==null,$r=0,Ft=Rt=mt=null,pc=!1,e)throw Error(re(300));return t}function _h(){var t=da!==0;return da=0,t}function di(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?mt.memoizedState=Ft=t:Ft=Ft.next=t,Ft}function Xn(){if(Rt===null){var t=mt.alternate;t=t!==null?t.memoizedState:null}else t=Rt.next;var e=Ft===null?mt.memoizedState:Ft.next;if(e!==null)Ft=e,Rt=t;else{if(t===null)throw Error(re(310));Rt=t,t={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},Ft===null?mt.memoizedState=Ft=t:Ft=Ft.next=t}return Ft}function fa(t,e){return typeof e=="function"?e(t):e}function Au(t){var e=Xn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=Rt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if(($r&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,mt.lanes|=u,Yr|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ai(i,e.memoizedState)||(vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,mt.lanes|=s,Yr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ru(t){var e=Xn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ai(s,e.memoizedState)||(vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Vv(){}function Gv(t,e){var n=mt,i=Xn(),r=e(),s=!ai(i.memoizedState,r);if(s&&(i.memoizedState=r,vn=!0),i=i.queue,yh(Xv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ft!==null&&Ft.memoizedState.tag&1){if(n.flags|=2048,ha(9,jv.bind(null,n,i,r,e),void 0,null),zt===null)throw Error(re(349));$r&30||Wv(n,e,r)}return r}function Wv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function jv(t,e,n,i){e.value=n,e.getSnapshot=i,qv(e)&&$v(t)}function Xv(t,e,n){return n(function(){qv(e)&&$v(t)})}function qv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ai(t,n)}catch{return!0}}function $v(t){var e=Bi(t,1);e!==null&&oi(e,t,1,-1)}function Jp(t){var e=di();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},e.queue=t,t=t.dispatch=l1.bind(null,mt,t),[e.memoizedState,t]}function ha(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Yv(){return Xn().memoizedState}function Ol(t,e,n,i){var r=di();mt.flags|=t,r.memoizedState=ha(1|e,n,void 0,i===void 0?null:i)}function zc(t,e,n,i){var r=Xn();i=i===void 0?null:i;var s=void 0;if(Rt!==null){var o=Rt.memoizedState;if(s=o.destroy,i!==null&&gh(i,o.deps)){r.memoizedState=ha(e,n,s,i);return}}mt.flags|=t,r.memoizedState=ha(1|e,n,s,i)}function Qp(t,e){return Ol(8390656,8,t,e)}function yh(t,e){return zc(2048,8,t,e)}function Kv(t,e){return zc(4,2,t,e)}function Zv(t,e){return zc(4,4,t,e)}function Jv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Qv(t,e,n){return n=n!=null?n.concat([t]):null,zc(4,4,Jv.bind(null,e,t),n)}function xh(){}function e_(t,e){var n=Xn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&gh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function t_(t,e){var n=Xn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&gh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function n_(t,e,n){return $r&21?(ai(n,e)||(n=sv(),mt.lanes|=n,Yr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,vn=!0),t.memoizedState=n)}function o1(t,e){var n=tt;tt=n!==0&&4>n?n:4,t(!0);var i=bu.transition;bu.transition={};try{t(!1),e()}finally{tt=n,bu.transition=i}}function i_(){return Xn().memoizedState}function a1(t,e,n){var i=fr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},r_(t))s_(e,n);else if(n=Uv(t,e,n,i),n!==null){var r=dn();oi(n,t,i,r),o_(n,e,i)}}function l1(t,e,n){var i=fr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(r_(t))s_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ai(a,o)){var l=e.interleaved;l===null?(r.next=r,dh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Uv(t,e,r,i),n!==null&&(r=dn(),oi(n,t,i,r),o_(n,e,i))}}function r_(t){var e=t.alternate;return t===mt||e!==null&&e===mt}function s_(t,e){Go=pc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function o_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zf(t,n)}}var mc={readContext:jn,useCallback:Yt,useContext:Yt,useEffect:Yt,useImperativeHandle:Yt,useInsertionEffect:Yt,useLayoutEffect:Yt,useMemo:Yt,useReducer:Yt,useRef:Yt,useState:Yt,useDebugValue:Yt,useDeferredValue:Yt,useTransition:Yt,useMutableSource:Yt,useSyncExternalStore:Yt,useId:Yt,unstable_isNewReconciler:!1},c1={readContext:jn,useCallback:function(t,e){return di().memoizedState=[t,e===void 0?null:e],t},useContext:jn,useEffect:Qp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ol(4194308,4,Jv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ol(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ol(4,2,t,e)},useMemo:function(t,e){var n=di();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=di();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=a1.bind(null,mt,t),[i.memoizedState,t]},useRef:function(t){var e=di();return t={current:t},e.memoizedState=t},useState:Jp,useDebugValue:xh,useDeferredValue:function(t){return di().memoizedState=t},useTransition:function(){var t=Jp(!1),e=t[0];return t=o1.bind(null,t[1]),di().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=mt,r=di();if(ft){if(n===void 0)throw Error(re(407));n=n()}else{if(n=e(),zt===null)throw Error(re(349));$r&30||Wv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Qp(Xv.bind(null,i,s,t),[t]),i.flags|=2048,ha(9,jv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=di(),e=zt.identifierPrefix;if(ft){var n=Di,i=Li;n=(i&~(1<<32-si(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=da++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=s1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},u1={readContext:jn,useCallback:e_,useContext:jn,useEffect:yh,useImperativeHandle:Qv,useInsertionEffect:Kv,useLayoutEffect:Zv,useMemo:t_,useReducer:Au,useRef:Yv,useState:function(){return Au(fa)},useDebugValue:xh,useDeferredValue:function(t){var e=Xn();return n_(e,Rt.memoizedState,t)},useTransition:function(){var t=Au(fa)[0],e=Xn().memoizedState;return[t,e]},useMutableSource:Vv,useSyncExternalStore:Gv,useId:i_,unstable_isNewReconciler:!1},d1={readContext:jn,useCallback:e_,useContext:jn,useEffect:yh,useImperativeHandle:Qv,useInsertionEffect:Kv,useLayoutEffect:Zv,useMemo:t_,useReducer:Ru,useRef:Yv,useState:function(){return Ru(fa)},useDebugValue:xh,useDeferredValue:function(t){var e=Xn();return Rt===null?e.memoizedState=t:n_(e,Rt.memoizedState,t)},useTransition:function(){var t=Ru(fa)[0],e=Xn().memoizedState;return[t,e]},useMutableSource:Vv,useSyncExternalStore:Gv,useId:i_,unstable_isNewReconciler:!1};function Ks(t,e){try{var n="",i=e;do n+=zx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Cu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function tf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var f1=typeof WeakMap=="function"?WeakMap:Map;function a_(t,e,n){n=Oi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){vc||(vc=!0,ff=i),tf(t,e)},n}function l_(t,e,n){n=Oi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){tf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){tf(t,e),typeof i!="function"&&(dr===null?dr=new Set([this]):dr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function em(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new f1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=b1.bind(null,t,e,n),e.then(t,t))}function tm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function nm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Oi(-1,1),e.tag=2,ur(n,e,1))),n.lanes|=1),t)}var h1=Wi.ReactCurrentOwner,vn=!1;function cn(t,e,n,i){e.child=t===null?Bv(e,null,n,i):$s(e,t.child,n,i)}function im(t,e,n,i,r){n=n.render;var s=e.ref;return zs(e,r),i=vh(t,e,n,i,s,r),n=_h(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(ft&&n&&sh(e),e.flags|=1,cn(t,e,i,r),e.child)}function rm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Rh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,c_(t,e,s,i,r)):(t=Bl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:sa,n(o,i)&&t.ref===e.ref)return Hi(t,e,r)}return e.flags|=1,t=hr(s,i),t.ref=e.ref,t.return=e,e.child=t}function c_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(sa(s,i)&&t.ref===e.ref)if(vn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(vn=!0);else return e.lanes=t.lanes,Hi(t,e,r)}return nf(t,e,n,i,r)}function u_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},lt(Ds,Rn),Rn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,lt(Ds,Rn),Rn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,lt(Ds,Rn),Rn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,lt(Ds,Rn),Rn|=i;return cn(t,e,r,n),e.child}function d_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function nf(t,e,n,i,r){var s=xn(n)?Xr:rn.current;return s=Xs(e,s),zs(e,r),n=vh(t,e,n,i,s,r),i=_h(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(ft&&i&&sh(e),e.flags|=1,cn(t,e,n,r),e.child)}function sm(t,e,n,i,r){if(xn(n)){var s=!0;ac(e)}else s=!1;if(zs(e,r),e.stateNode===null)Fl(t,e),kv(e,n,i),ef(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=jn(c):(c=xn(n)?Xr:rn.current,c=Xs(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Kp(e,o,i,c),Ji=!1;var h=e.memoizedState;o.state=h,fc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||yn.current||Ji?(typeof u=="function"&&(Qd(e,n,u,i),l=e.memoizedState),(a=Ji||Yp(e,n,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Ov(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Jn(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=jn(l):(l=xn(n)?Xr:rn.current,l=Xs(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&Kp(e,o,i,l),Ji=!1,h=e.memoizedState,o.state=h,fc(e,i,o,r);var _=e.memoizedState;a!==f||h!==_||yn.current||Ji?(typeof p=="function"&&(Qd(e,n,p,i),_=e.memoizedState),(c=Ji||Yp(e,n,c,i,h,_,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return rf(t,e,n,i,s,r)}function rf(t,e,n,i,r,s){d_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Wp(e,n,!1),Hi(t,e,s);i=e.stateNode,h1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=$s(e,t.child,null,s),e.child=$s(e,null,a,s)):cn(t,e,a,s),e.memoizedState=i.state,r&&Wp(e,n,!0),e.child}function f_(t){var e=t.stateNode;e.pendingContext?Gp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Gp(t,e.context,!1),hh(t,e.containerInfo)}function om(t,e,n,i,r){return qs(),ah(r),e.flags|=256,cn(t,e,n,i),e.child}var sf={dehydrated:null,treeContext:null,retryLane:0};function of(t){return{baseLanes:t,cachePool:null,transitions:null}}function h_(t,e,n){var i=e.pendingProps,r=pt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),lt(pt,r&1),t===null)return Zd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Vc(o,i,0,null),t=Hr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=of(n),e.memoizedState=sf,t):Sh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return p1(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=hr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=hr(a,s):(s=Hr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?of(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=sf,i}return s=t.child,t=s.sibling,i=hr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Sh(t,e){return e=Vc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Xa(t,e,n,i){return i!==null&&ah(i),$s(e,t.child,null,n),t=Sh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function p1(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Cu(Error(re(422))),Xa(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Vc({mode:"visible",children:i.children},r,0,null),s=Hr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&$s(e,t.child,null,o),e.child.memoizedState=of(o),e.memoizedState=sf,s);if(!(e.mode&1))return Xa(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(re(419)),i=Cu(s,i,void 0),Xa(t,e,o,i)}if(a=(o&t.childLanes)!==0,vn||a){if(i=zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Bi(t,r),oi(i,t,r,-1))}return Ah(),i=Cu(Error(re(421))),Xa(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=A1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Cn=cr(r.nextSibling),Pn=e,ft=!0,ti=null,t!==null&&(On[Fn++]=Li,On[Fn++]=Di,On[Fn++]=qr,Li=t.id,Di=t.overflow,qr=e),e=Sh(e,i.children),e.flags|=4096,e)}function am(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Jd(t.return,e,n)}function Pu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function p_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(cn(t,e,i.children,n),i=pt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&am(t,n,e);else if(t.tag===19)am(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(lt(pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&hc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Pu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&hc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Pu(e,!0,n,null,s);break;case"together":Pu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Fl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Hi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Yr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(re(153));if(e.child!==null){for(t=e.child,n=hr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=hr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function m1(t,e,n){switch(e.tag){case 3:f_(e),qs();break;case 5:Hv(e);break;case 1:xn(e.type)&&ac(e);break;case 4:hh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;lt(uc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(lt(pt,pt.current&1),e.flags|=128,null):n&e.child.childLanes?h_(t,e,n):(lt(pt,pt.current&1),t=Hi(t,e,n),t!==null?t.sibling:null);lt(pt,pt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return p_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),lt(pt,pt.current),i)break;return null;case 22:case 23:return e.lanes=0,u_(t,e,n)}return Hi(t,e,n)}var m_,af,g_,v_;m_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};af=function(){};g_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,kr(gi.current);var s=null;switch(n){case"input":r=Rd(t,r),i=Rd(t,i),s=[];break;case"select":r=gt({},r,{value:void 0}),i=gt({},i,{value:void 0}),s=[];break;case"textarea":r=Ld(t,r),i=Ld(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=sc)}Id(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Jo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Jo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ct("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};v_=function(t,e,n,i){n!==i&&(e.flags|=4)};function wo(t,e){if(!ft)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function g1(t,e,n){var i=e.pendingProps;switch(oh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(e),null;case 1:return xn(e.type)&&oc(),Kt(e),null;case 3:return i=e.stateNode,Ys(),dt(yn),dt(rn),mh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Wa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ti!==null&&(mf(ti),ti=null))),af(t,e),Kt(e),null;case 5:ph(e);var r=kr(ua.current);if(n=e.type,t!==null&&e.stateNode!=null)g_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(re(166));return Kt(e),null}if(t=kr(gi.current),Wa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[hi]=e,i[la]=s,t=(e.mode&1)!==0,n){case"dialog":ct("cancel",i),ct("close",i);break;case"iframe":case"object":case"embed":ct("load",i);break;case"video":case"audio":for(r=0;r<Oo.length;r++)ct(Oo[r],i);break;case"source":ct("error",i);break;case"img":case"image":case"link":ct("error",i),ct("load",i);break;case"details":ct("toggle",i);break;case"input":gp(i,s),ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ct("invalid",i);break;case"textarea":_p(i,s),ct("invalid",i)}Id(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ga(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ga(i.textContent,a,t),r=["children",""+a]):Jo.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ct("scroll",i)}switch(n){case"input":Ua(i),vp(i,s,!0);break;case"textarea":Ua(i),yp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=sc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=W0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[hi]=e,t[la]=i,m_(t,e,!1,!1),e.stateNode=t;e:{switch(o=Nd(n,i),n){case"dialog":ct("cancel",t),ct("close",t),r=i;break;case"iframe":case"object":case"embed":ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<Oo.length;r++)ct(Oo[r],t);r=i;break;case"source":ct("error",t),r=i;break;case"img":case"image":case"link":ct("error",t),ct("load",t),r=i;break;case"details":ct("toggle",t),r=i;break;case"input":gp(t,i),r=Rd(t,i),ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=gt({},i,{value:void 0}),ct("invalid",t);break;case"textarea":_p(t,i),r=Ld(t,i),ct("invalid",t);break;default:r=i}Id(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?q0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&j0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Qo(t,l):typeof l=="number"&&Qo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Jo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ct("scroll",t):l!=null&&jf(t,s,l,o))}switch(n){case"input":Ua(t),vp(t,i,!1);break;case"textarea":Ua(t),yp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+_r(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Us(t,!!i.multiple,s,!1):i.defaultValue!=null&&Us(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=sc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Kt(e),null;case 6:if(t&&e.stateNode!=null)v_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(re(166));if(n=kr(ua.current),kr(gi.current),Wa(e)){if(i=e.stateNode,n=e.memoizedProps,i[hi]=e,(s=i.nodeValue!==n)&&(t=Pn,t!==null))switch(t.tag){case 3:Ga(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ga(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[hi]=e,e.stateNode=i}return Kt(e),null;case 13:if(dt(pt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ft&&Cn!==null&&e.mode&1&&!(e.flags&128))Nv(),qs(),e.flags|=98560,s=!1;else if(s=Wa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(re(317));s[hi]=e}else qs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kt(e),s=!1}else ti!==null&&(mf(ti),ti=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||pt.current&1?Ct===0&&(Ct=3):Ah())),e.updateQueue!==null&&(e.flags|=4),Kt(e),null);case 4:return Ys(),af(t,e),t===null&&oa(e.stateNode.containerInfo),Kt(e),null;case 10:return uh(e.type._context),Kt(e),null;case 17:return xn(e.type)&&oc(),Kt(e),null;case 19:if(dt(pt),s=e.memoizedState,s===null)return Kt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)wo(s,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=hc(t),o!==null){for(e.flags|=128,wo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return lt(pt,pt.current&1|2),e.child}t=t.sibling}s.tail!==null&&St()>Zs&&(e.flags|=128,i=!0,wo(s,!1),e.lanes=4194304)}else{if(!i)if(t=hc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),wo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ft)return Kt(e),null}else 2*St()-s.renderingStartTime>Zs&&n!==1073741824&&(e.flags|=128,i=!0,wo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=St(),e.sibling=null,n=pt.current,lt(pt,i?n&1|2:n&1),e):(Kt(e),null);case 22:case 23:return bh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Rn&1073741824&&(Kt(e),e.subtreeFlags&6&&(e.flags|=8192)):Kt(e),null;case 24:return null;case 25:return null}throw Error(re(156,e.tag))}function v1(t,e){switch(oh(e),e.tag){case 1:return xn(e.type)&&oc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ys(),dt(yn),dt(rn),mh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ph(e),null;case 13:if(dt(pt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(re(340));qs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return dt(pt),null;case 4:return Ys(),null;case 10:return uh(e.type._context),null;case 22:case 23:return bh(),null;case 24:return null;default:return null}}var qa=!1,en=!1,_1=typeof WeakSet=="function"?WeakSet:Set,ve=null;function Ls(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){yt(t,e,i)}else n.current=null}function lf(t,e,n){try{n()}catch(i){yt(t,e,i)}}var lm=!1;function y1(t,e){if(Wd=nc,t=Sv(),rh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(jd={focusedElem:t,selectionRange:n},nc=!1,ve=e;ve!==null;)if(e=ve,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ve=t;else for(;ve!==null;){e=ve;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,m=_.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Jn(e.type,y),m);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(re(163))}}catch(x){yt(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,ve=t;break}ve=e.return}return _=lm,lm=!1,_}function Wo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&lf(e,n,s)}r=r.next}while(r!==i)}}function Bc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function cf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function __(t){var e=t.alternate;e!==null&&(t.alternate=null,__(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[hi],delete e[la],delete e[$d],delete e[t1],delete e[n1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function y_(t){return t.tag===5||t.tag===3||t.tag===4}function cm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||y_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=sc));else if(i!==4&&(t=t.child,t!==null))for(uf(t,e,n),t=t.sibling;t!==null;)uf(t,e,n),t=t.sibling}function df(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(df(t,e,n),t=t.sibling;t!==null;)df(t,e,n),t=t.sibling}var Vt=null,Qn=!1;function ji(t,e,n){for(n=n.child;n!==null;)x_(t,e,n),n=n.sibling}function x_(t,e,n){if(mi&&typeof mi.onCommitFiberUnmount=="function")try{mi.onCommitFiberUnmount(Dc,n)}catch{}switch(n.tag){case 5:en||Ls(n,e);case 6:var i=Vt,r=Qn;Vt=null,ji(t,e,n),Vt=i,Qn=r,Vt!==null&&(Qn?(t=Vt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Vt.removeChild(n.stateNode));break;case 18:Vt!==null&&(Qn?(t=Vt,n=n.stateNode,t.nodeType===8?Eu(t.parentNode,n):t.nodeType===1&&Eu(t,n),ia(t)):Eu(Vt,n.stateNode));break;case 4:i=Vt,r=Qn,Vt=n.stateNode.containerInfo,Qn=!0,ji(t,e,n),Vt=i,Qn=r;break;case 0:case 11:case 14:case 15:if(!en&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&lf(n,e,o),r=r.next}while(r!==i)}ji(t,e,n);break;case 1:if(!en&&(Ls(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){yt(n,e,a)}ji(t,e,n);break;case 21:ji(t,e,n);break;case 22:n.mode&1?(en=(i=en)||n.memoizedState!==null,ji(t,e,n),en=i):ji(t,e,n);break;default:ji(t,e,n)}}function um(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new _1),e.forEach(function(i){var r=R1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function qn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Vt=a.stateNode,Qn=!1;break e;case 3:Vt=a.stateNode.containerInfo,Qn=!0;break e;case 4:Vt=a.stateNode.containerInfo,Qn=!0;break e}a=a.return}if(Vt===null)throw Error(re(160));x_(s,o,r),Vt=null,Qn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){yt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)S_(e,t),e=e.sibling}function S_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(qn(e,t),ui(t),i&4){try{Wo(3,t,t.return),Bc(3,t)}catch(y){yt(t,t.return,y)}try{Wo(5,t,t.return)}catch(y){yt(t,t.return,y)}}break;case 1:qn(e,t),ui(t),i&512&&n!==null&&Ls(n,n.return);break;case 5:if(qn(e,t),ui(t),i&512&&n!==null&&Ls(n,n.return),t.flags&32){var r=t.stateNode;try{Qo(r,"")}catch(y){yt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&V0(r,s),Nd(a,o);var c=Nd(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?q0(r,f):u==="dangerouslySetInnerHTML"?j0(r,f):u==="children"?Qo(r,f):jf(r,u,f,c)}switch(a){case"input":Cd(r,s);break;case"textarea":G0(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Us(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Us(r,!!s.multiple,s.defaultValue,!0):Us(r,!!s.multiple,s.multiple?[]:"",!1))}r[la]=s}catch(y){yt(t,t.return,y)}}break;case 6:if(qn(e,t),ui(t),i&4){if(t.stateNode===null)throw Error(re(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){yt(t,t.return,y)}}break;case 3:if(qn(e,t),ui(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ia(e.containerInfo)}catch(y){yt(t,t.return,y)}break;case 4:qn(e,t),ui(t);break;case 13:qn(e,t),ui(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(wh=St())),i&4&&um(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(en=(c=en)||u,qn(e,t),en=c):qn(e,t),ui(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(ve=t,u=t.child;u!==null;){for(f=ve=u;ve!==null;){switch(h=ve,p=h.child,h.tag){case 0:case 11:case 14:case 15:Wo(4,h,h.return);break;case 1:Ls(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){yt(i,n,y)}}break;case 5:Ls(h,h.return);break;case 22:if(h.memoizedState!==null){fm(f);continue}}p!==null?(p.return=h,ve=p):fm(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=X0("display",o))}catch(y){yt(t,t.return,y)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){yt(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:qn(e,t),ui(t),i&4&&um(t);break;case 21:break;default:qn(e,t),ui(t)}}function ui(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(y_(n)){var i=n;break e}n=n.return}throw Error(re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Qo(r,""),i.flags&=-33);var s=cm(t);df(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=cm(t);uf(t,a,o);break;default:throw Error(re(161))}}catch(l){yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function x1(t,e,n){ve=t,M_(t)}function M_(t,e,n){for(var i=(t.mode&1)!==0;ve!==null;){var r=ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||qa;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||en;a=qa;var c=en;if(qa=o,(en=l)&&!c)for(ve=r;ve!==null;)o=ve,l=o.child,o.tag===22&&o.memoizedState!==null?hm(r):l!==null?(l.return=o,ve=l):hm(r);for(;s!==null;)ve=s,M_(s),s=s.sibling;ve=r,qa=a,en=c}dm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ve=s):dm(t)}}function dm(t){for(;ve!==null;){var e=ve;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:en||Bc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!en)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Jn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&$p(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}$p(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&ia(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(re(163))}en||e.flags&512&&cf(e)}catch(h){yt(e,e.return,h)}}if(e===t){ve=null;break}if(n=e.sibling,n!==null){n.return=e.return,ve=n;break}ve=e.return}}function fm(t){for(;ve!==null;){var e=ve;if(e===t){ve=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ve=n;break}ve=e.return}}function hm(t){for(;ve!==null;){var e=ve;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Bc(4,e)}catch(l){yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){yt(e,r,l)}}var s=e.return;try{cf(e)}catch(l){yt(e,s,l)}break;case 5:var o=e.return;try{cf(e)}catch(l){yt(e,o,l)}}}catch(l){yt(e,e.return,l)}if(e===t){ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ve=a;break}ve=e.return}}var S1=Math.ceil,gc=Wi.ReactCurrentDispatcher,Mh=Wi.ReactCurrentOwner,Wn=Wi.ReactCurrentBatchConfig,Qe=0,zt=null,Tt=null,Xt=0,Rn=0,Ds=Mr(0),Ct=0,pa=null,Yr=0,Hc=0,Eh=0,jo=null,gn=null,wh=0,Zs=1/0,Ri=null,vc=!1,ff=null,dr=null,$a=!1,nr=null,_c=0,Xo=0,hf=null,kl=-1,zl=0;function dn(){return Qe&6?St():kl!==-1?kl:kl=St()}function fr(t){return t.mode&1?Qe&2&&Xt!==0?Xt&-Xt:r1.transition!==null?(zl===0&&(zl=sv()),zl):(t=tt,t!==0||(t=window.event,t=t===void 0?16:fv(t.type)),t):1}function oi(t,e,n,i){if(50<Xo)throw Xo=0,hf=null,Error(re(185));Sa(t,n,i),(!(Qe&2)||t!==zt)&&(t===zt&&(!(Qe&2)&&(Hc|=n),Ct===4&&er(t,Xt)),Sn(t,i),n===1&&Qe===0&&!(e.mode&1)&&(Zs=St()+500,Fc&&Er()))}function Sn(t,e){var n=t.callbackNode;rS(t,e);var i=tc(t,t===zt?Xt:0);if(i===0)n!==null&&Mp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Mp(n),e===1)t.tag===0?i1(pm.bind(null,t)):Lv(pm.bind(null,t)),QS(function(){!(Qe&6)&&Er()}),n=null;else{switch(ov(i)){case 1:n=Kf;break;case 4:n=iv;break;case 16:n=ec;break;case 536870912:n=rv;break;default:n=ec}n=P_(n,E_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function E_(t,e){if(kl=-1,zl=0,Qe&6)throw Error(re(327));var n=t.callbackNode;if(Bs()&&t.callbackNode!==n)return null;var i=tc(t,t===zt?Xt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=yc(t,i);else{e=i;var r=Qe;Qe|=2;var s=T_();(zt!==t||Xt!==e)&&(Ri=null,Zs=St()+500,Br(t,e));do try{w1();break}catch(a){w_(t,a)}while(1);ch(),gc.current=s,Qe=r,Tt!==null?e=0:(zt=null,Xt=0,e=Ct)}if(e!==0){if(e===2&&(r=zd(t),r!==0&&(i=r,e=pf(t,r))),e===1)throw n=pa,Br(t,0),er(t,i),Sn(t,St()),n;if(e===6)er(t,i);else{if(r=t.current.alternate,!(i&30)&&!M1(r)&&(e=yc(t,i),e===2&&(s=zd(t),s!==0&&(i=s,e=pf(t,s))),e===1))throw n=pa,Br(t,0),er(t,i),Sn(t,St()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(re(345));case 2:Lr(t,gn,Ri);break;case 3:if(er(t,i),(i&130023424)===i&&(e=wh+500-St(),10<e)){if(tc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){dn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=qd(Lr.bind(null,t,gn,Ri),e);break}Lr(t,gn,Ri);break;case 4:if(er(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-si(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=St()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*S1(i/1960))-i,10<i){t.timeoutHandle=qd(Lr.bind(null,t,gn,Ri),i);break}Lr(t,gn,Ri);break;case 5:Lr(t,gn,Ri);break;default:throw Error(re(329))}}}return Sn(t,St()),t.callbackNode===n?E_.bind(null,t):null}function pf(t,e){var n=jo;return t.current.memoizedState.isDehydrated&&(Br(t,e).flags|=256),t=yc(t,e),t!==2&&(e=gn,gn=n,e!==null&&mf(e)),t}function mf(t){gn===null?gn=t:gn.push.apply(gn,t)}function M1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ai(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function er(t,e){for(e&=~Eh,e&=~Hc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-si(e),i=1<<n;t[n]=-1,e&=~i}}function pm(t){if(Qe&6)throw Error(re(327));Bs();var e=tc(t,0);if(!(e&1))return Sn(t,St()),null;var n=yc(t,e);if(t.tag!==0&&n===2){var i=zd(t);i!==0&&(e=i,n=pf(t,i))}if(n===1)throw n=pa,Br(t,0),er(t,e),Sn(t,St()),n;if(n===6)throw Error(re(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Lr(t,gn,Ri),Sn(t,St()),null}function Th(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(Zs=St()+500,Fc&&Er())}}function Kr(t){nr!==null&&nr.tag===0&&!(Qe&6)&&Bs();var e=Qe;Qe|=1;var n=Wn.transition,i=tt;try{if(Wn.transition=null,tt=1,t)return t()}finally{tt=i,Wn.transition=n,Qe=e,!(Qe&6)&&Er()}}function bh(){Rn=Ds.current,dt(Ds)}function Br(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,JS(n)),Tt!==null)for(n=Tt.return;n!==null;){var i=n;switch(oh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&oc();break;case 3:Ys(),dt(yn),dt(rn),mh();break;case 5:ph(i);break;case 4:Ys();break;case 13:dt(pt);break;case 19:dt(pt);break;case 10:uh(i.type._context);break;case 22:case 23:bh()}n=n.return}if(zt=t,Tt=t=hr(t.current,null),Xt=Rn=e,Ct=0,pa=null,Eh=Hc=Yr=0,gn=jo=null,Fr!==null){for(e=0;e<Fr.length;e++)if(n=Fr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Fr=null}return t}function w_(t,e){do{var n=Tt;try{if(ch(),Ul.current=mc,pc){for(var i=mt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}pc=!1}if($r=0,Ft=Rt=mt=null,Go=!1,da=0,Mh.current=null,n===null||n.return===null){Ct=1,pa=e,Tt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Xt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=tm(o);if(p!==null){p.flags&=-257,nm(p,o,a,s,e),p.mode&1&&em(s,c,e),e=p,l=c;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){em(s,c,e),Ah();break e}l=Error(re(426))}}else if(ft&&a.mode&1){var m=tm(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),nm(m,o,a,s,e),ah(Ks(l,a));break e}}s=l=Ks(l,a),Ct!==4&&(Ct=2),jo===null?jo=[s]:jo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=a_(s,l,e);qp(s,d);break e;case 1:a=l;var g=s.type,v=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(dr===null||!dr.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=l_(s,a,e);qp(s,x);break e}}s=s.return}while(s!==null)}A_(n)}catch(A){e=A,Tt===n&&n!==null&&(Tt=n=n.return);continue}break}while(1)}function T_(){var t=gc.current;return gc.current=mc,t===null?mc:t}function Ah(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),zt===null||!(Yr&268435455)&&!(Hc&268435455)||er(zt,Xt)}function yc(t,e){var n=Qe;Qe|=2;var i=T_();(zt!==t||Xt!==e)&&(Ri=null,Br(t,e));do try{E1();break}catch(r){w_(t,r)}while(1);if(ch(),Qe=n,gc.current=i,Tt!==null)throw Error(re(261));return zt=null,Xt=0,Ct}function E1(){for(;Tt!==null;)b_(Tt)}function w1(){for(;Tt!==null&&!Yx();)b_(Tt)}function b_(t){var e=C_(t.alternate,t,Rn);t.memoizedProps=t.pendingProps,e===null?A_(t):Tt=e,Mh.current=null}function A_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=v1(n,e),n!==null){n.flags&=32767,Tt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,Tt=null;return}}else if(n=g1(n,e,Rn),n!==null){Tt=n;return}if(e=e.sibling,e!==null){Tt=e;return}Tt=e=t}while(e!==null);Ct===0&&(Ct=5)}function Lr(t,e,n){var i=tt,r=Wn.transition;try{Wn.transition=null,tt=1,T1(t,e,n,i)}finally{Wn.transition=r,tt=i}return null}function T1(t,e,n,i){do Bs();while(nr!==null);if(Qe&6)throw Error(re(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(re(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(sS(t,s),t===zt&&(Tt=zt=null,Xt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||$a||($a=!0,P_(ec,function(){return Bs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Wn.transition,Wn.transition=null;var o=tt;tt=1;var a=Qe;Qe|=4,Mh.current=null,y1(t,n),S_(n,t),jS(jd),nc=!!Wd,jd=Wd=null,t.current=n,x1(n),Kx(),Qe=a,tt=o,Wn.transition=s}else t.current=n;if($a&&($a=!1,nr=t,_c=r),s=t.pendingLanes,s===0&&(dr=null),Qx(n.stateNode),Sn(t,St()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(vc)throw vc=!1,t=ff,ff=null,t;return _c&1&&t.tag!==0&&Bs(),s=t.pendingLanes,s&1?t===hf?Xo++:(Xo=0,hf=t):Xo=0,Er(),null}function Bs(){if(nr!==null){var t=ov(_c),e=Wn.transition,n=tt;try{if(Wn.transition=null,tt=16>t?16:t,nr===null)var i=!1;else{if(t=nr,nr=null,_c=0,Qe&6)throw Error(re(331));var r=Qe;for(Qe|=4,ve=t.current;ve!==null;){var s=ve,o=s.child;if(ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ve=c;ve!==null;){var u=ve;switch(u.tag){case 0:case 11:case 15:Wo(8,u,s)}var f=u.child;if(f!==null)f.return=u,ve=f;else for(;ve!==null;){u=ve;var h=u.sibling,p=u.return;if(__(u),u===c){ve=null;break}if(h!==null){h.return=p,ve=h;break}ve=p}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ve=o;else e:for(;ve!==null;){if(s=ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Wo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ve=d;break e}ve=s.return}}var g=t.current;for(ve=g;ve!==null;){o=ve;var v=o.child;if(o.subtreeFlags&2064&&v!==null)v.return=o,ve=v;else e:for(o=g;ve!==null;){if(a=ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Bc(9,a)}}catch(A){yt(a,a.return,A)}if(a===o){ve=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,ve=x;break e}ve=a.return}}if(Qe=r,Er(),mi&&typeof mi.onPostCommitFiberRoot=="function")try{mi.onPostCommitFiberRoot(Dc,t)}catch{}i=!0}return i}finally{tt=n,Wn.transition=e}}return!1}function mm(t,e,n){e=Ks(n,e),e=a_(t,e,1),t=ur(t,e,1),e=dn(),t!==null&&(Sa(t,1,e),Sn(t,e))}function yt(t,e,n){if(t.tag===3)mm(t,t,n);else for(;e!==null;){if(e.tag===3){mm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(dr===null||!dr.has(i))){t=Ks(n,t),t=l_(e,t,1),e=ur(e,t,1),t=dn(),e!==null&&(Sa(e,1,t),Sn(e,t));break}}e=e.return}}function b1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=dn(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(Xt&n)===n&&(Ct===4||Ct===3&&(Xt&130023424)===Xt&&500>St()-wh?Br(t,0):Eh|=n),Sn(t,e)}function R_(t,e){e===0&&(t.mode&1?(e=ka,ka<<=1,!(ka&130023424)&&(ka=4194304)):e=1);var n=dn();t=Bi(t,e),t!==null&&(Sa(t,e,n),Sn(t,n))}function A1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),R_(t,n)}function R1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(re(314))}i!==null&&i.delete(e),R_(t,n)}var C_;C_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||yn.current)vn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return vn=!1,m1(t,e,n);vn=!!(t.flags&131072)}else vn=!1,ft&&e.flags&1048576&&Dv(e,cc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Fl(t,e),t=e.pendingProps;var r=Xs(e,rn.current);zs(e,n),r=vh(null,e,i,t,r,n);var s=_h();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,xn(i)?(s=!0,ac(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,fh(e),r.updater=kc,e.stateNode=r,r._reactInternals=e,ef(e,i,t,n),e=rf(null,e,i,!0,s,n)):(e.tag=0,ft&&s&&sh(e),cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Fl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=P1(i),t=Jn(i,t),r){case 0:e=nf(null,e,i,t,n);break e;case 1:e=sm(null,e,i,t,n);break e;case 11:e=im(null,e,i,t,n);break e;case 14:e=rm(null,e,i,Jn(i.type,t),n);break e}throw Error(re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Jn(i,r),nf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Jn(i,r),sm(t,e,i,r,n);case 3:e:{if(f_(e),t===null)throw Error(re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ov(t,e),fc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ks(Error(re(423)),e),e=om(t,e,i,n,r);break e}else if(i!==r){r=Ks(Error(re(424)),e),e=om(t,e,i,n,r);break e}else for(Cn=cr(e.stateNode.containerInfo.firstChild),Pn=e,ft=!0,ti=null,n=Bv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qs(),i===r){e=Hi(t,e,n);break e}cn(t,e,i,n)}e=e.child}return e;case 5:return Hv(e),t===null&&Zd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Xd(i,r)?o=null:s!==null&&Xd(i,s)&&(e.flags|=32),d_(t,e),cn(t,e,o,n),e.child;case 6:return t===null&&Zd(e),null;case 13:return h_(t,e,n);case 4:return hh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=$s(e,null,i,n):cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Jn(i,r),im(t,e,i,r,n);case 7:return cn(t,e,e.pendingProps,n),e.child;case 8:return cn(t,e,e.pendingProps.children,n),e.child;case 12:return cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,lt(uc,i._currentValue),i._currentValue=o,s!==null)if(ai(s.value,o)){if(s.children===r.children&&!yn.current){e=Hi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Oi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Jd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(re(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Jd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,zs(e,n),r=jn(r),i=i(r),e.flags|=1,cn(t,e,i,n),e.child;case 14:return i=e.type,r=Jn(i,e.pendingProps),r=Jn(i.type,r),rm(t,e,i,r,n);case 15:return c_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Jn(i,r),Fl(t,e),e.tag=1,xn(i)?(t=!0,ac(e)):t=!1,zs(e,n),kv(e,i,r),ef(e,i,r,n),rf(null,e,i,!0,t,n);case 19:return p_(t,e,n);case 22:return u_(t,e,n)}throw Error(re(156,e.tag))};function P_(t,e){return nv(t,e)}function C1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,n,i){return new C1(t,e,n,i)}function Rh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function P1(t){if(typeof t=="function")return Rh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===qf)return 11;if(t===$f)return 14}return 2}function hr(t,e){var n=t.alternate;return n===null?(n=Gn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Bl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Rh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ms:return Hr(n.children,r,s,e);case Xf:o=8,r|=8;break;case wd:return t=Gn(12,n,e,r|2),t.elementType=wd,t.lanes=s,t;case Td:return t=Gn(13,n,e,r),t.elementType=Td,t.lanes=s,t;case bd:return t=Gn(19,n,e,r),t.elementType=bd,t.lanes=s,t;case z0:return Vc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case F0:o=10;break e;case k0:o=9;break e;case qf:o=11;break e;case $f:o=14;break e;case Zi:o=16,i=null;break e}throw Error(re(130,t==null?t:typeof t,""))}return e=Gn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Hr(t,e,n,i){return t=Gn(7,t,i,e),t.lanes=n,t}function Vc(t,e,n,i){return t=Gn(22,t,i,e),t.elementType=z0,t.lanes=n,t.stateNode={isHidden:!1},t}function Lu(t,e,n){return t=Gn(6,t,null,e),t.lanes=n,t}function Du(t,e,n){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function L1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fu(0),this.expirationTimes=fu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ch(t,e,n,i,r,s,o,a,l){return t=new L1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Gn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},fh(s),t}function D1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ss,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function L_(t){if(!t)return yr;t=t._reactInternals;e:{if(ts(t)!==t||t.tag!==1)throw Error(re(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(re(171))}if(t.tag===1){var n=t.type;if(xn(n))return Pv(t,n,e)}return e}function D_(t,e,n,i,r,s,o,a,l){return t=Ch(n,i,!0,t,r,s,o,a,l),t.context=L_(null),n=t.current,i=dn(),r=fr(n),s=Oi(i,r),s.callback=e??null,ur(n,s,r),t.current.lanes=r,Sa(t,r,i),Sn(t,i),t}function Gc(t,e,n,i){var r=e.current,s=dn(),o=fr(r);return n=L_(n),e.context===null?e.context=n:e.pendingContext=n,e=Oi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ur(r,e,o),t!==null&&(oi(t,r,o,s),Nl(t,r,o)),o}function xc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function gm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Ph(t,e){gm(t,e),(t=t.alternate)&&gm(t,e)}function I1(){return null}var I_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Lh(t){this._internalRoot=t}Wc.prototype.render=Lh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(re(409));Gc(t,e,null,null)};Wc.prototype.unmount=Lh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Kr(function(){Gc(null,t,null,null)}),e[zi]=null}};function Wc(t){this._internalRoot=t}Wc.prototype.unstable_scheduleHydration=function(t){if(t){var e=cv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Qi.length&&e!==0&&e<Qi[n].priority;n++);Qi.splice(n,0,t),n===0&&dv(t)}};function Dh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function jc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function vm(){}function N1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=xc(o);s.call(c)}}var o=D_(e,i,t,0,null,!1,!1,"",vm);return t._reactRootContainer=o,t[zi]=o.current,oa(t.nodeType===8?t.parentNode:t),Kr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=xc(l);a.call(c)}}var l=Ch(t,0,!1,null,null,!1,!1,"",vm);return t._reactRootContainer=l,t[zi]=l.current,oa(t.nodeType===8?t.parentNode:t),Kr(function(){Gc(e,l,n,i)}),l}function Xc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=xc(o);a.call(l)}}Gc(e,o,t,r)}else o=N1(n,e,t,r,i);return xc(o)}av=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Uo(e.pendingLanes);n!==0&&(Zf(e,n|1),Sn(e,St()),!(Qe&6)&&(Zs=St()+500,Er()))}break;case 13:Kr(function(){var i=Bi(t,1);if(i!==null){var r=dn();oi(i,t,1,r)}}),Ph(t,1)}};Jf=function(t){if(t.tag===13){var e=Bi(t,134217728);if(e!==null){var n=dn();oi(e,t,134217728,n)}Ph(t,134217728)}};lv=function(t){if(t.tag===13){var e=fr(t),n=Bi(t,e);if(n!==null){var i=dn();oi(n,t,e,i)}Ph(t,e)}};cv=function(){return tt};uv=function(t,e){var n=tt;try{return tt=t,e()}finally{tt=n}};Od=function(t,e,n){switch(e){case"input":if(Cd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Oc(i);if(!r)throw Error(re(90));H0(i),Cd(i,r)}}}break;case"textarea":G0(t,n);break;case"select":e=n.value,e!=null&&Us(t,!!n.multiple,e,!1)}};K0=Th;Z0=Kr;var U1={usingClientEntryPoint:!1,Events:[Ea,bs,Oc,$0,Y0,Th]},To={findFiberByHostInstance:Or,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},O1={bundleType:To.bundleType,version:To.version,rendererPackageName:To.rendererPackageName,rendererConfig:To.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Wi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ev(t),t===null?null:t.stateNode},findFiberByHostInstance:To.findFiberByHostInstance||I1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ya=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ya.isDisabled&&Ya.supportsFiber)try{Dc=Ya.inject(O1),mi=Ya}catch{}}Dn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U1;Dn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Dh(e))throw Error(re(200));return D1(t,e,null,n)};Dn.createRoot=function(t,e){if(!Dh(t))throw Error(re(299));var n=!1,i="",r=I_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ch(t,1,!1,null,null,n,!1,i,r),t[zi]=e.current,oa(t.nodeType===8?t.parentNode:t),new Lh(e)};Dn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(re(188)):(t=Object.keys(t).join(","),Error(re(268,t)));return t=ev(e),t=t===null?null:t.stateNode,t};Dn.flushSync=function(t){return Kr(t)};Dn.hydrate=function(t,e,n){if(!jc(e))throw Error(re(200));return Xc(null,t,e,!0,n)};Dn.hydrateRoot=function(t,e,n){if(!Dh(t))throw Error(re(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=I_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=D_(e,null,t,1,n??null,r,!1,s,o),t[zi]=e.current,oa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Wc(e)};Dn.render=function(t,e,n){if(!jc(e))throw Error(re(200));return Xc(null,t,e,!1,n)};Dn.unmountComponentAtNode=function(t){if(!jc(t))throw Error(re(40));return t._reactRootContainer?(Kr(function(){Xc(null,null,t,!1,function(){t._reactRootContainer=null,t[zi]=null})}),!0):!1};Dn.unstable_batchedUpdates=Th;Dn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!jc(n))throw Error(re(200));if(t==null||t._reactInternals===void 0)throw Error(re(38));return Xc(t,e,n,!1,i)};Dn.version="18.2.0-next-9e3b772b8-20220608";function N_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N_)}catch(t){console.error(t)}}N_(),D0.exports=Dn;var F1=D0.exports,_m=F1;Md.createRoot=_m.createRoot,Md.hydrateRoot=_m.hydrateRoot;/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="160",k1=0,ym=1,z1=2,U_=1,B1=2,Ai=3,Vi=0,fn=1,Hn=2,pr=0,Hs=1,xr=2,xm=3,Sm=4,H1=5,Nr=100,V1=101,G1=102,Mm=103,Em=104,W1=200,j1=201,X1=202,q1=203,gf=204,vf=205,$1=206,Y1=207,K1=208,Z1=209,J1=210,Q1=211,eM=212,tM=213,nM=214,iM=0,rM=1,sM=2,Sc=3,oM=4,aM=5,lM=6,cM=7,O_=0,uM=1,dM=2,mr=0,fM=1,hM=2,pM=3,F_=4,mM=5,gM=6,k_=300,Js=301,Qs=302,_f=303,yf=304,qc=306,xf=1e3,ii=1001,Sf=1002,un=1003,wm=1004,Iu=1005,kn=1006,vM=1007,ma=1008,gr=1009,_M=1010,yM=1011,Nh=1012,z_=1013,ir=1014,rr=1015,ga=1016,B_=1017,H_=1018,Vr=1020,xM=1021,ri=1023,SM=1024,MM=1025,Gr=1026,eo=1027,EM=1028,V_=1029,wM=1030,G_=1031,W_=1033,Nu=33776,Uu=33777,Ou=33778,Fu=33779,Tm=35840,bm=35841,Am=35842,Rm=35843,j_=36196,Cm=37492,Pm=37496,Lm=37808,Dm=37809,Im=37810,Nm=37811,Um=37812,Om=37813,Fm=37814,km=37815,zm=37816,Bm=37817,Hm=37818,Vm=37819,Gm=37820,Wm=37821,ku=36492,jm=36494,Xm=36495,TM=36283,qm=36284,$m=36285,Ym=36286,X_=3e3,Wr=3001,bM=3200,AM=3201,q_=0,RM=1,Vn="",Wt="srgb",Gi="srgb-linear",Uh="display-p3",$c="display-p3-linear",Mc="linear",ut="srgb",Ec="rec709",wc="p3",is=7680,Km=519,CM=512,PM=513,LM=514,$_=515,DM=516,IM=517,NM=518,UM=519,Zm=35044,Jm="300 es",Mf=1035,Ii=2e3,Tc=2001;class co{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qm=1234567;const qo=Math.PI/180,va=180/Math.PI;function uo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[t&255]+Zt[t>>8&255]+Zt[t>>16&255]+Zt[t>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[n&63|128]+Zt[n>>8&255]+"-"+Zt[n>>16&255]+Zt[n>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function tn(t,e,n){return Math.max(e,Math.min(n,t))}function Oh(t,e){return(t%e+e)%e}function OM(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function FM(t,e,n){return t!==e?(n-t)/(e-t):0}function $o(t,e,n){return(1-n)*t+n*e}function kM(t,e,n,i){return $o(t,e,1-Math.exp(-n*i))}function zM(t,e=1){return e-Math.abs(Oh(t,e*2)-e)}function BM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function HM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function VM(t,e){return t+Math.floor(Math.random()*(e-t+1))}function GM(t,e){return t+Math.random()*(e-t)}function WM(t){return t*(.5-Math.random())}function jM(t){t!==void 0&&(Qm=t);let e=Qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function XM(t){return t*qo}function qM(t){return t*va}function Ef(t){return(t&t-1)===0&&t!==0}function $M(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function bc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function YM(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),p=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*u,l*f,l*h,a*c);break;case"YZY":t.set(l*h,a*u,l*f,a*c);break;case"ZXZ":t.set(l*f,l*h,a*u,a*c);break;case"XZX":t.set(a*u,l*_,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*_,a*c);break;case"ZYZ":t.set(l*_,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function an(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const KM={DEG2RAD:qo,RAD2DEG:va,generateUUID:uo,clamp:tn,euclideanModulo:Oh,mapLinear:OM,inverseLerp:FM,lerp:$o,damp:kM,pingpong:zM,smoothstep:BM,smootherstep:HM,randInt:VM,randFloat:GM,randFloatSpread:WM,seededRandom:jM,degToRad:XM,radToDeg:qM,isPowerOfTwo:Ef,ceilPowerOfTwo:$M,floorPowerOfTwo:bc,setQuaternionFromProperEuler:YM,normalize:an,denormalize:xs};class Xe{constructor(e=0,n=0){Xe.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,n,i,r,s,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],_=i[8],y=r[0],m=r[3],d=r[6],g=r[1],v=r[4],x=r[7],A=r[2],M=r[5],w=r[8];return s[0]=o*y+a*g+l*A,s[3]=o*m+a*v+l*M,s[6]=o*d+a*x+l*w,s[1]=c*y+u*g+f*A,s[4]=c*m+u*v+f*M,s[7]=c*d+u*x+f*w,s[2]=h*y+p*g+_*A,s[5]=h*m+p*v+_*M,s[8]=h*d+p*x+_*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,_=n*f+i*h+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(zu.makeScale(e,n)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,n){return this.premultiply(zu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zu=new je;function Y_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ac(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ZM(){const t=Ac("canvas");return t.style.display="block",t}const eg={};function Yo(t){t in eg||(eg[t]=!0,console.warn(t))}const tg=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ng=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ka={[Gi]:{transfer:Mc,primaries:Ec,toReference:t=>t,fromReference:t=>t},[Wt]:{transfer:ut,primaries:Ec,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[$c]:{transfer:Mc,primaries:wc,toReference:t=>t.applyMatrix3(ng),fromReference:t=>t.applyMatrix3(tg)},[Uh]:{transfer:ut,primaries:wc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(ng),fromReference:t=>t.applyMatrix3(tg).convertLinearToSRGB()}},JM=new Set([Gi,$c]),it={enabled:!0,_workingColorSpace:Gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!JM.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Ka[e].toReference,r=Ka[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Ka[t].primaries},getTransfer:function(t){return t===Vn?Mc:Ka[t].transfer}};function Vs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Bu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let rs;class K_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=Ac("canvas")),rs.width=e.width,rs.height=e.height;const i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ac("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vs(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Vs(n[i]/255)*255):n[i]=Vs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let QM=0;class Z_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=uo(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hu(r[o].image)):s.push(Hu(r[o]))}else s=Hu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Hu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?K_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eE=0;class Mn extends co{constructor(e=Mn.DEFAULT_IMAGE,n=Mn.DEFAULT_MAPPING,i=ii,r=ii,s=kn,o=ma,a=ri,l=gr,c=Mn.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=uo(),this.name="",this.source=new Z_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Wr?Wt:Vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==k_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xf:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Sf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xf:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Sf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?Wr:X_}set encoding(e){Yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wr?Wt:Vn}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=k_;Mn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,n=0,i=0,r=1){kt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],_=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(c+1)/2,x=(p+1)/2,A=(d+1)/2,M=(u+h)/4,w=(f+y)/4,P=(_+m)/4;return v>x&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=w/i):x>A?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=M/r,s=P/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=w/s,r=P/s),this.set(i,r,s,n),this}let g=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(f-y)/g,this.z=(h-u)/g,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tE extends co{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new kt(0,0,e,n),this.scissorTest=!1,this.viewport=new kt(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(Yo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Wr?Wt:Vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Z_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zr extends tE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class J_ extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nE extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],p=s[o+1],_=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(a===1){e[n+0]=h,e[n+1]=p,e[n+2]=_,e[n+3]=y;return}if(f!==y||l!==h||c!==p||u!==_){let m=1-a;const d=l*h+c*p+u*_+f*y,g=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const A=Math.sqrt(v),M=Math.atan2(A,d*g);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}const x=a*g;if(l=l*m+h*x,c=c*m+p*x,u=u*m+_*x,f=f*m+y*x,m===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+u*f+l*p-c*h,e[n+1]=l*_+u*h+c*f-a*p,e[n+2]=c*_+u*p+a*h-l*f,e[n+3]=u*_-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"YXZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"ZXY":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"ZYX":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"YZX":this._x=h*u*f+c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f-h*p*_;break;case"XZY":this._x=h*u*f-c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-n)*u)/c,h=Math.sin(n*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,n=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ig.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ig.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vu=new N,ig=new Ni;class Ta{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint($n.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint($n.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=$n.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Ja.subVectors(this.max,bo),ss.subVectors(e.a,bo),os.subVectors(e.b,bo),as.subVectors(e.c,bo),Xi.subVectors(os,ss),qi.subVectors(as,os),br.subVectors(ss,as);let n=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-br.z,br.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,br.z,0,-br.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-br.y,br.x,0];return!Gu(n,ss,os,as,Ja)||(n=[1,0,0,0,1,0,0,0,1],!Gu(n,ss,os,as,Ja))?!1:(Qa.crossVectors(Xi,qi),n=[Qa.x,Qa.y,Qa.z],Gu(n,ss,os,as,Ja))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xi=[new N,new N,new N,new N,new N,new N,new N,new N],$n=new N,Za=new Ta,ss=new N,os=new N,as=new N,Xi=new N,qi=new N,br=new N,bo=new N,Ja=new N,Qa=new N,Ar=new N;function Gu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Ar.fromArray(t,s);const a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=e.dot(Ar),c=n.dot(Ar),u=i.dot(Ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const iE=new Ta,Ao=new N,Wu=new N;class Yc{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):iE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const n=Ao.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ao,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Wu)),this.expandByPoint(Ao.copy(e.center).sub(Wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new N,ju=new N,el=new N,$i=new N,Xu=new N,tl=new N,qu=new N;class Fh{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ju.copy(e).add(n).multiplyScalar(.5),el.copy(n).sub(e).normalize(),$i.copy(this.origin).sub(ju);const s=e.distanceTo(n)*.5,o=-this.direction.dot(el),a=$i.dot(this.direction),l=-$i.dot(el),c=$i.lengthSq(),u=Math.abs(1-o*o);let f,h,p,_;if(u>0)if(f=o*l-a,h=o*a-l,_=s*u,f>=0)if(h>=-_)if(h<=_){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ju).addScaledVector(el,h),p}intersectSphere(e,n){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),r=Si.dot(Si)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,i,r,s){Xu.subVectors(n,e),tl.subVectors(i,e),qu.crossVectors(Xu,tl);let o=this.direction.dot(qu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);const l=a*this.direction.dot(tl.crossVectors($i,tl));if(l<0)return null;const c=a*this.direction.dot(Xu.cross($i));if(c<0||l+c>o)return null;const u=-a*$i.dot(qu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,n,i,r,s,o,a,l,c,u,f,h,p,_,y,m){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,f,h,p,_,y,m)}set(e,n,i,r,s,o,a,l,c,u,f,h,p,_,y,m){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=_,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,_=a*u,y=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+_*c,n[5]=h-y*c,n[9]=-a*l,n[2]=y-h*c,n[6]=_+p*c,n[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,_=c*u,y=c*f;n[0]=h+y*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*u,n[9]=-a,n[2]=p*a-_,n[6]=y+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,_=c*u,y=c*f;n[0]=h-y*a,n[4]=-o*f,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*u,n[9]=y-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,_=a*u,y=a*f;n[0]=l*u,n[4]=_*c-p,n[8]=h*c+y,n[1]=l*f,n[5]=y*c+h,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*u,n[4]=y-h*f,n[8]=_*f+p,n[1]=f,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+_,n[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+y,n[5]=o*u,n[9]=p*f-_,n[2]=_*f-p,n[6]=a*u,n[10]=y*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rE,e,sE)}lookAt(e,n,i){const r=this.elements;return bn.subVectors(e,n),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Yi.crossVectors(i,bn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Yi.crossVectors(i,bn)),Yi.normalize(),nl.crossVectors(bn,Yi),r[0]=Yi.x,r[4]=nl.x,r[8]=bn.x,r[1]=Yi.y,r[5]=nl.y,r[9]=bn.y,r[2]=Yi.z,r[6]=nl.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],_=i[2],y=i[6],m=i[10],d=i[14],g=i[3],v=i[7],x=i[11],A=i[15],M=r[0],w=r[4],P=r[8],S=r[12],E=r[1],O=r[5],V=r[9],Q=r[13],L=r[2],k=r[6],X=r[10],K=r[14],U=r[3],B=r[7],z=r[11],Y=r[15];return s[0]=o*M+a*E+l*L+c*U,s[4]=o*w+a*O+l*k+c*B,s[8]=o*P+a*V+l*X+c*z,s[12]=o*S+a*Q+l*K+c*Y,s[1]=u*M+f*E+h*L+p*U,s[5]=u*w+f*O+h*k+p*B,s[9]=u*P+f*V+h*X+p*z,s[13]=u*S+f*Q+h*K+p*Y,s[2]=_*M+y*E+m*L+d*U,s[6]=_*w+y*O+m*k+d*B,s[10]=_*P+y*V+m*X+d*z,s[14]=_*S+y*Q+m*K+d*Y,s[3]=g*M+v*E+x*L+A*U,s[7]=g*w+v*O+x*k+A*B,s[11]=g*P+v*V+x*X+A*z,s[15]=g*S+v*Q+x*K+A*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],_=e[3],y=e[7],m=e[11],d=e[15];return _*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*p-i*l*p)+y*(+n*l*p-n*c*h+s*o*h-r*o*p+r*c*u-s*l*u)+m*(+n*c*f-n*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-n*l*f+n*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],_=e[12],y=e[13],m=e[14],d=e[15],g=f*m*c-y*h*c+y*l*p-a*m*p-f*l*d+a*h*d,v=_*h*c-u*m*c-_*l*p+o*m*p+u*l*d-o*h*d,x=u*y*c-_*f*c+_*a*p-o*y*p-u*a*d+o*f*d,A=_*f*l-u*y*l-_*a*h+o*y*h+u*a*m-o*f*m,M=n*g+i*v+r*x+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=g*w,e[1]=(y*h*s-f*m*s-y*r*p+i*m*p+f*r*d-i*h*d)*w,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*d+i*l*d)*w,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*p-i*l*p)*w,e[4]=v*w,e[5]=(u*m*s-_*h*s+_*r*p-n*m*p-u*r*d+n*h*d)*w,e[6]=(_*l*s-o*m*s-_*r*c+n*m*c+o*r*d-n*l*d)*w,e[7]=(o*h*s-u*l*s+u*r*c-n*h*c-o*r*p+n*l*p)*w,e[8]=x*w,e[9]=(_*f*s-u*y*s-_*i*p+n*y*p+u*i*d-n*f*d)*w,e[10]=(o*y*s-_*a*s+_*i*c-n*y*c-o*i*d+n*a*d)*w,e[11]=(u*a*s-o*f*s-u*i*c+n*f*c+o*i*p-n*a*p)*w,e[12]=A*w,e[13]=(u*y*r-_*f*r+_*i*h-n*y*h-u*i*m+n*f*m)*w,e[14]=(_*a*r-o*y*r-_*i*l+n*y*l+o*i*m-n*a*m)*w,e[15]=(o*f*r-u*a*r+u*i*l-n*f*l-o*i*h+n*a*h)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,_=s*f,y=o*u,m=o*f,d=a*f,g=l*c,v=l*u,x=l*f,A=i.x,M=i.y,w=i.z;return r[0]=(1-(y+d))*A,r[1]=(p+x)*A,r[2]=(_-v)*A,r[3]=0,r[4]=(p-x)*M,r[5]=(1-(h+d))*M,r[6]=(m+g)*M,r[7]=0,r[8]=(_+v)*w,r[9]=(m-g)*w,r[10]=(1-(h+y))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ls.set(r[0],r[1],r[2]).length();const o=ls.set(r[4],r[5],r[6]).length(),a=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yn.copy(this);const c=1/s,u=1/o,f=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,n.setFromRotationMatrix(Yn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ii){const l=this.elements,c=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),h=(i+r)/(i-r);let p,_;if(a===Ii)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Tc)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ii){const l=this.elements,c=1/(n-e),u=1/(i-r),f=1/(o-s),h=(n+e)*c,p=(i+r)*u;let _,y;if(a===Ii)_=(o+s)*f,y=-2*f;else if(a===Tc)_=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ls=new N,Yn=new At,rE=new N(0,0,0),sE=new N(1,1,1),Yi=new N,nl=new N,bn=new N,rg=new At,sg=new Ni;class ba{constructor(e=0,n=0,i=0,r=ba.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return sg.setFromEuler(this),this.setFromQuaternion(sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ba.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oE=0;const og=new N,cs=new Ni,Mi=new At,il=new N,Ro=new N,aE=new N,lE=new Ni,ag=new N(1,0,0),lg=new N(0,1,0),cg=new N(0,0,1),cE={type:"added"},uE={type:"removed"};class Bt extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new N,n=new ba,i=new Ni,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return cs.setFromAxisAngle(e,n),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,n){return cs.setFromAxisAngle(e,n),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(lg,e)}rotateZ(e){return this.rotateOnAxis(cg,e)}translateOnAxis(e,n){return og.copy(e).applyQuaternion(this.quaternion),this.position.add(og.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(lg,e)}translateZ(e){return this.translateOnAxis(cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ro,il,this.up):Mi.lookAt(il,Ro,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(Mi),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(cE)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(uE)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,aE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,lE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new N(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new N,Ei=new N,$u=new N,wi=new N,us=new N,ds=new N,ug=new N,Yu=new N,Ku=new N,Zu=new N;let rl=!1;class ni{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Kn.subVectors(e,n),r.cross(Kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Kn.subVectors(r,n),Ei.subVectors(i,n),$u.subVectors(e,n);const o=Kn.dot(Kn),a=Kn.dot(Ei),l=Kn.dot($u),c=Ei.dot(Ei),u=Ei.dot($u),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,_=(o*u-a*l)*h;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(e,n,i,r,s,o,a,l){return rl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rl=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static isFrontFacing(e,n,i,r){return Kn.subVectors(i,n),Ei.subVectors(e,n),Kn.cross(Ei).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ni.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return rl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rl=!0),ni.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return ni.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;us.subVectors(r,i),ds.subVectors(s,i),Yu.subVectors(e,i);const l=us.dot(Yu),c=ds.dot(Yu);if(l<=0&&c<=0)return n.copy(i);Ku.subVectors(e,r);const u=us.dot(Ku),f=ds.dot(Ku);if(u>=0&&f<=u)return n.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(us,o);Zu.subVectors(e,s);const p=us.dot(Zu),_=ds.dot(Zu);if(_>=0&&p<=_)return n.copy(s);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(ds,a);const m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return ug.subVectors(s,r),a=(f-u)/(f-u+(p-_)),n.copy(r).addScaledVector(ug,a);const d=1/(m+y+h);return o=y*d,a=h*d,n.copy(i).addScaledVector(us,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Q_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Ju(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ce{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=Oh(e,1),n=tn(n,0,1),i=tn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ju(o,s,e+1/3),this.g=Ju(o,s,e),this.b=Ju(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,n=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Wt){const i=Q_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Bu(e.r),this.g=Bu(e.g),this.b=Bu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return it.fromWorkingColorSpace(Jt.copy(this),e),Math.round(tn(Jt.r*255,0,255))*65536+Math.round(tn(Jt.g*255,0,255))*256+Math.round(tn(Jt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.fromWorkingColorSpace(Jt.copy(this),n);const i=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=it.workingColorSpace){return it.fromWorkingColorSpace(Jt.copy(this),n),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Wt){it.fromWorkingColorSpace(Jt.copy(this),e);const n=Jt.r,i=Jt.g,r=Jt.b;return e!==Wt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+n,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ki),e.getHSL(sl);const i=$o(Ki.h,sl.h,n),r=$o(Ki.s,sl.s,n),s=$o(Ki.l,sl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Ce;Ce.NAMES=Q_;let dE=0;class fo extends co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=Hs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gf,this.blendDst=vf,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Sc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gf&&(i.blendSrc=this.blendSrc),this.blendDst!==vf&&(i.blendDst=this.blendDst),this.blendEquation!==Nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sr extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=O_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new N,ol=new Xe;class hn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Zm,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ol.fromBufferAttribute(this,n),ol.applyMatrix3(e),this.setXY(n,ol.x,ol.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix3(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix4(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyNormalMatrix(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.transformDirection(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=xs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=xs(n,this.array)),n}setX(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=xs(n,this.array)),n}setY(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=xs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=xs(n,this.array)),n}setW(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zm&&(e.usage=this.usage),e}}class ey extends hn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ty extends hn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Pt extends hn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let fE=0;const Un=new At,Qu=new Bt,fs=new N,An=new Ta,Co=new Ta,Ot=new N;class wn extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y_(e)?ty:ey)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,n,i){return Un.makeTranslation(e,n,i),this.applyMatrix4(Un),this}scale(e,n,i){return Un.makeScale(e,n,i),this.applyMatrix4(Un),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Pt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];An.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(An.min,Co.min),An.expandByPoint(Ot),Ot.addVectors(An.max,Co.max),An.expandByPoint(Ot)):(An.expandByPoint(Co.min),An.expandByPoint(Co.max))}An.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ot.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ot));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ot.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Ot.add(fs)),r=Math.max(r,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let E=0;E<a;E++)c[E]=new N,u[E]=new N;const f=new N,h=new N,p=new N,_=new Xe,y=new Xe,m=new Xe,d=new N,g=new N;function v(E,O,V){f.fromArray(r,E*3),h.fromArray(r,O*3),p.fromArray(r,V*3),_.fromArray(o,E*2),y.fromArray(o,O*2),m.fromArray(o,V*2),h.sub(f),p.sub(f),y.sub(_),m.sub(_);const Q=1/(y.x*m.y-m.x*y.y);isFinite(Q)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(Q),g.copy(p).multiplyScalar(y.x).addScaledVector(h,-m.x).multiplyScalar(Q),c[E].add(d),c[O].add(d),c[V].add(d),u[E].add(g),u[O].add(g),u[V].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let E=0,O=x.length;E<O;++E){const V=x[E],Q=V.start,L=V.count;for(let k=Q,X=Q+L;k<X;k+=3)v(i[k+0],i[k+1],i[k+2])}const A=new N,M=new N,w=new N,P=new N;function S(E){w.fromArray(s,E*3),P.copy(w);const O=c[E];A.copy(O),A.sub(w.multiplyScalar(w.dot(O))).normalize(),M.crossVectors(P,O);const Q=M.dot(u[E])<0?-1:1;l[E*4]=A.x,l[E*4+1]=A.y,l[E*4+2]=A.z,l[E*4+3]=Q}for(let E=0,O=x.length;E<O;++E){const V=x[E],Q=V.start,L=V.count;for(let k=Q,X=Q+L;k<X;k+=3)S(i[k+0]),S(i[k+1]),S(i[k+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ot.fromBufferAttribute(e,n),Ot.normalize(),e.setXYZ(n,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)h[_++]=c[p++]}return new hn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new wn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dg=new At,Rr=new Fh,al=new Yc,fg=new N,hs=new N,ps=new N,ms=new N,ed=new N,ll=new N,cl=new Xe,ul=new Xe,dl=new Xe,hg=new N,pg=new N,mg=new N,fl=new N,hl=new N;class Je extends Bt{constructor(e=new wn,n=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ll.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(ed.fromBufferAttribute(f,e),o?ll.addScaledVector(ed,u):ll.addScaledVector(ed.sub(n),u))}n.add(ll)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),Rr.copy(e.ray).recast(e.near),!(al.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(al,fg)===null||Rr.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(dg.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(dg),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Rr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){const m=h[_],d=o[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,A=v;x<A;x+=3){const M=a.getX(x),w=a.getX(x+1),P=a.getX(x+2);r=pl(this,d,e,i,c,u,f,M,w,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){const g=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);r=pl(this,o,e,i,c,u,f,g,v,x),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){const m=h[_],d=o[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,A=v;x<A;x+=3){const M=x,w=x+1,P=x+2;r=pl(this,d,e,i,c,u,f,M,w,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){const g=m,v=m+1,x=m+2;r=pl(this,o,e,i,c,u,f,g,v,x),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function hE(t,e,n,i,r,s,o,a){let l;if(e.side===fn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Vi,a),l===null)return null;hl.copy(a),hl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:t}}function pl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,hs),t.getVertexPosition(l,ps),t.getVertexPosition(c,ms);const u=hE(t,e,n,i,hs,ps,ms,fl);if(u){r&&(cl.fromBufferAttribute(r,a),ul.fromBufferAttribute(r,l),dl.fromBufferAttribute(r,c),u.uv=ni.getInterpolation(fl,hs,ps,ms,cl,ul,dl,new Xe)),s&&(cl.fromBufferAttribute(s,a),ul.fromBufferAttribute(s,l),dl.fromBufferAttribute(s,c),u.uv1=ni.getInterpolation(fl,hs,ps,ms,cl,ul,dl,new Xe),u.uv2=u.uv1),o&&(hg.fromBufferAttribute(o,a),pg.fromBufferAttribute(o,l),mg.fromBufferAttribute(o,c),u.normal=ni.getInterpolation(fl,hs,ps,ms,hg,pg,mg,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};ni.getNormal(hs,ps,ms,f.normal),u.face=f}return u}class Ui extends wn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function _(y,m,d,g,v,x,A,M,w,P,S){const E=x/w,O=A/P,V=x/2,Q=A/2,L=M/2,k=w+1,X=P+1;let K=0,U=0;const B=new N;for(let z=0;z<X;z++){const Y=z*O-Q;for(let Z=0;Z<k;Z++){const q=Z*E-V;B[y]=q*g,B[m]=Y*v,B[d]=L,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[d]=M>0?1:-1,u.push(B.x,B.y,B.z),f.push(Z/w),f.push(1-z/P),K+=1}}for(let z=0;z<P;z++)for(let Y=0;Y<w;Y++){const Z=h+Y+k*z,q=h+Y+k*(z+1),J=h+(Y+1)+k*(z+1),ue=h+(Y+1)+k*z;l.push(Z,q,ue),l.push(q,J,ue),U+=6}a.addGroup(p,U,S),p+=U,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function to(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function ln(t){const e={};for(let n=0;n<t.length;n++){const i=to(t[n]);for(const r in i)e[r]=i[r]}return e}function pE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ny(t){return t.getRenderTarget()===null?t.outputColorSpace:it.workingColorSpace}const mE={clone:to,merge:ln};var gE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gE,this.fragmentShader=vE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=pE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class iy extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ii}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class zn extends iy{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(qo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const gs=-90,vs=1;class _E extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(gs,vs,e,n);r.layers=this.layers,this.add(r);const s=new zn(gs,vs,e,n);s.layers=this.layers,this.add(s);const o=new zn(gs,vs,e,n);o.layers=this.layers,this.add(o);const a=new zn(gs,vs,e,n);a.layers=this.layers,this.add(a);const l=new zn(gs,vs,e,n);l.layers=this.layers,this.add(l);const c=new zn(gs,vs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ry extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:Js,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yE extends Zr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Yo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Wr?Wt:Vn),this.texture=new ry(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:kn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:pr});s.uniforms.tEquirect.value=n;const o=new Je(r,s),a=n.minFilter;return n.minFilter===ma&&(n.minFilter=kn),new _E(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const td=new N,xE=new N,SE=new je;class Dr{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=td.subVectors(i,n).cross(xE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(td),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||SE.getNormalMatrix(e),r=this.coplanarPoint(td).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cr=new Yc,ml=new N;class zh{constructor(e=new Dr,n=new Dr,i=new Dr,r=new Dr,s=new Dr,o=new Dr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ii){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],p=r[8],_=r[9],y=r[10],m=r[11],d=r[12],g=r[13],v=r[14],x=r[15];if(i[0].setComponents(l-s,h-c,m-p,x-d).normalize(),i[1].setComponents(l+s,h+c,m+p,x+d).normalize(),i[2].setComponents(l+o,h+u,m+_,x+g).normalize(),i[3].setComponents(l-o,h-u,m-_,x-g).normalize(),i[4].setComponents(l-a,h-f,m-y,x-v).normalize(),n===Ii)i[5].setComponents(l+a,h+f,m+y,x+v).normalize();else if(n===Tc)i[5].setComponents(a,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){return Cr.center.set(0,0,0),Cr.radius=.7071067811865476,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sy(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function ME(t,e){const n=e.isWebGL2,i=new WeakMap;function r(c,u){const f=c.array,h=c.usage,p=f.byteLength,_=t.createBuffer();t.bindBuffer(u,_),t.bufferData(u,f,h),c.onUploadCallback();let y;if(f instanceof Float32Array)y=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)y=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=t.SHORT;else if(f instanceof Uint32Array)y=t.UNSIGNED_INT;else if(f instanceof Int32Array)y=t.INT;else if(f instanceof Int8Array)y=t.BYTE;else if(f instanceof Uint8Array)y=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,u,f){const h=u.array,p=u._updateRange,_=u.updateRanges;if(t.bindBuffer(f,c),p.count===-1&&_.length===0&&t.bufferSubData(f,0,h),_.length!==0){for(let y=0,m=_.length;y<m;y++){const d=_[y];n?t.bufferSubData(f,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count):t.bufferSubData(f,d.start*h.BYTES_PER_ELEMENT,h.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):t.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(t.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=i.get(c);(!h||h.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);if(f===void 0)i.set(c,r(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}class no extends wn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=n/l,p=[],_=[],y=[],m=[];for(let d=0;d<u;d++){const g=d*h-o;for(let v=0;v<c;v++){const x=v*f-s;_.push(x,-g,0),y.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const v=g+c*d,x=g+c*(d+1),A=g+1+c*(d+1),M=g+1+c*d;p.push(v,x,M),p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.width,e.height,e.widthSegments,e.heightSegments)}}var EE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wE=`#ifdef USE_ALPHAHASH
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
#endif`,TE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,RE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CE=`#ifdef USE_AOMAP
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
#endif`,PE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LE=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,DE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,IE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OE=`#ifdef USE_IRIDESCENCE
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
#endif`,FE=`#ifdef USE_BUMPMAP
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,GE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,XE=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,qE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$E=`vec3 transformedNormal = objectNormal;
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
#endif`,YE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QE="gl_FragColor = linearToOutputTexel( gl_FragColor );",ew=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,tw=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,nw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iw=`#ifdef USE_ENVMAP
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
#endif`,rw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sw=`#ifdef USE_ENVMAP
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
#endif`,ow=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uw=`#ifdef USE_GRADIENTMAP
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
}`,dw=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,fw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mw=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,gw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,vw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sw=`PhysicalMaterial material;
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
#endif`,Mw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Ew=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,ww=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Aw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Pw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iw=`#if defined( USE_POINTS_UV )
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
#endif`,Nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ow=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,kw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,zw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Bw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ww=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jw=`#ifdef USE_NORMALMAP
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
#endif`,Xw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$w=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Jw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,sT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,oT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cT=`#ifdef USE_SKINNING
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
#endif`,uT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dT=`#ifdef USE_SKINNING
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
#endif`,fT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mT=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gT=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vT=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ST=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ET=`uniform sampler2D t2D;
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
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`#include <common>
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
}`,CT=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,PT=`#define DISTANCE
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
}`,LT=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,DT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NT=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,OT=`#include <common>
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
}`,FT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kT=`#define LAMBERT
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
}`,zT=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,BT=`#define MATCAP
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
}`,HT=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,VT=`#define NORMAL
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
}`,GT=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,WT=`#define PHONG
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
}`,jT=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,XT=`#define STANDARD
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
}`,qT=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$T=`#define TOON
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
}`,YT=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,KT=`uniform float size;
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
}`,ZT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,JT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,QT=`uniform vec3 color;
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
}`,eb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,tb=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ze={alphahash_fragment:EE,alphahash_pars_fragment:wE,alphamap_fragment:TE,alphamap_pars_fragment:bE,alphatest_fragment:AE,alphatest_pars_fragment:RE,aomap_fragment:CE,aomap_pars_fragment:PE,batching_pars_vertex:LE,batching_vertex:DE,begin_vertex:IE,beginnormal_vertex:NE,bsdfs:UE,iridescence_fragment:OE,bumpmap_pars_fragment:FE,clipping_planes_fragment:kE,clipping_planes_pars_fragment:zE,clipping_planes_pars_vertex:BE,clipping_planes_vertex:HE,color_fragment:VE,color_pars_fragment:GE,color_pars_vertex:WE,color_vertex:jE,common:XE,cube_uv_reflection_fragment:qE,defaultnormal_vertex:$E,displacementmap_pars_vertex:YE,displacementmap_vertex:KE,emissivemap_fragment:ZE,emissivemap_pars_fragment:JE,colorspace_fragment:QE,colorspace_pars_fragment:ew,envmap_fragment:tw,envmap_common_pars_fragment:nw,envmap_pars_fragment:iw,envmap_pars_vertex:rw,envmap_physical_pars_fragment:gw,envmap_vertex:sw,fog_vertex:ow,fog_pars_vertex:aw,fog_fragment:lw,fog_pars_fragment:cw,gradientmap_pars_fragment:uw,lightmap_fragment:dw,lightmap_pars_fragment:fw,lights_lambert_fragment:hw,lights_lambert_pars_fragment:pw,lights_pars_begin:mw,lights_toon_fragment:vw,lights_toon_pars_fragment:_w,lights_phong_fragment:yw,lights_phong_pars_fragment:xw,lights_physical_fragment:Sw,lights_physical_pars_fragment:Mw,lights_fragment_begin:Ew,lights_fragment_maps:ww,lights_fragment_end:Tw,logdepthbuf_fragment:bw,logdepthbuf_pars_fragment:Aw,logdepthbuf_pars_vertex:Rw,logdepthbuf_vertex:Cw,map_fragment:Pw,map_pars_fragment:Lw,map_particle_fragment:Dw,map_particle_pars_fragment:Iw,metalnessmap_fragment:Nw,metalnessmap_pars_fragment:Uw,morphcolor_vertex:Ow,morphnormal_vertex:Fw,morphtarget_pars_vertex:kw,morphtarget_vertex:zw,normal_fragment_begin:Bw,normal_fragment_maps:Hw,normal_pars_fragment:Vw,normal_pars_vertex:Gw,normal_vertex:Ww,normalmap_pars_fragment:jw,clearcoat_normal_fragment_begin:Xw,clearcoat_normal_fragment_maps:qw,clearcoat_pars_fragment:$w,iridescence_pars_fragment:Yw,opaque_fragment:Kw,packing:Zw,premultiplied_alpha_fragment:Jw,project_vertex:Qw,dithering_fragment:eT,dithering_pars_fragment:tT,roughnessmap_fragment:nT,roughnessmap_pars_fragment:iT,shadowmap_pars_fragment:rT,shadowmap_pars_vertex:sT,shadowmap_vertex:oT,shadowmask_pars_fragment:aT,skinbase_vertex:lT,skinning_pars_vertex:cT,skinning_vertex:uT,skinnormal_vertex:dT,specularmap_fragment:fT,specularmap_pars_fragment:hT,tonemapping_fragment:pT,tonemapping_pars_fragment:mT,transmission_fragment:gT,transmission_pars_fragment:vT,uv_pars_fragment:_T,uv_pars_vertex:yT,uv_vertex:xT,worldpos_vertex:ST,background_vert:MT,background_frag:ET,backgroundCube_vert:wT,backgroundCube_frag:TT,cube_vert:bT,cube_frag:AT,depth_vert:RT,depth_frag:CT,distanceRGBA_vert:PT,distanceRGBA_frag:LT,equirect_vert:DT,equirect_frag:IT,linedashed_vert:NT,linedashed_frag:UT,meshbasic_vert:OT,meshbasic_frag:FT,meshlambert_vert:kT,meshlambert_frag:zT,meshmatcap_vert:BT,meshmatcap_frag:HT,meshnormal_vert:VT,meshnormal_frag:GT,meshphong_vert:WT,meshphong_frag:jT,meshphysical_vert:XT,meshphysical_frag:qT,meshtoon_vert:$T,meshtoon_frag:YT,points_vert:KT,points_frag:ZT,shadow_vert:JT,shadow_frag:QT,sprite_vert:eb,sprite_frag:tb},ce={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},fi={basic:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:ln([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:ln([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:ln([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:ln([ce.points,ce.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:ln([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:ln([ce.common,ce.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:ln([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:ln([ce.sprite,ce.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:ln([ce.common,ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:ln([ce.lights,ce.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};fi.physical={uniforms:ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const gl={r:0,b:0,g:0};function nb(t,e,n,i,r,s,o){const a=new Ce(0);let l=s===!0?0:1,c,u,f=null,h=0,p=null;function _(m,d){let g=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?n:e).get(v)),v===null?y(a,l):v&&v.isColor&&(y(v,1),g=!0);const x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||g)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),v&&(v.isCubeTexture||v.mapping===qc)?(u===void 0&&(u=new Je(new Ui(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:to(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=it.getTransfer(v.colorSpace)!==ut,(f!==v||h!==v.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=v,h=v.version,p=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Je(new no(2,2),new _n({name:"BackgroundMaterial",uniforms:to(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,d){m.getRGB(gl,ny(t)),i.buffers.color.setClear(gl.r,gl.g,gl.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:_}}function ib(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function f(L,k,X,K,U){let B=!1;if(o){const z=y(K,X,k);c!==z&&(c=z,p(c.object)),B=d(L,K,X,U),B&&g(L,K,X,U)}else{const z=k.wireframe===!0;(c.geometry!==K.id||c.program!==X.id||c.wireframe!==z)&&(c.geometry=K.id,c.program=X.id,c.wireframe=z,B=!0)}U!==null&&n.update(U,t.ELEMENT_ARRAY_BUFFER),(B||u)&&(u=!1,P(L,k,X,K),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(U).buffer))}function h(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(L){return i.isWebGL2?t.bindVertexArray(L):s.bindVertexArrayOES(L)}function _(L){return i.isWebGL2?t.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function y(L,k,X){const K=X.wireframe===!0;let U=a[L.id];U===void 0&&(U={},a[L.id]=U);let B=U[k.id];B===void 0&&(B={},U[k.id]=B);let z=B[K];return z===void 0&&(z=m(h()),B[K]=z),z}function m(L){const k=[],X=[],K=[];for(let U=0;U<r;U++)k[U]=0,X[U]=0,K[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:K,object:L,attributes:{},index:null}}function d(L,k,X,K){const U=c.attributes,B=k.attributes;let z=0;const Y=X.getAttributes();for(const Z in Y)if(Y[Z].location>=0){const J=U[Z];let ue=B[Z];if(ue===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;z++}return c.attributesNum!==z||c.index!==K}function g(L,k,X,K){const U={},B=k.attributes;let z=0;const Y=X.getAttributes();for(const Z in Y)if(Y[Z].location>=0){let J=B[Z];J===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));const ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),U[Z]=ue,z++}c.attributes=U,c.attributesNum=z,c.index=K}function v(){const L=c.newAttributes;for(let k=0,X=L.length;k<X;k++)L[k]=0}function x(L){A(L,0)}function A(L,k){const X=c.newAttributes,K=c.enabledAttributes,U=c.attributeDivisors;X[L]=1,K[L]===0&&(t.enableVertexAttribArray(L),K[L]=1),U[L]!==k&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,k),U[L]=k)}function M(){const L=c.newAttributes,k=c.enabledAttributes;for(let X=0,K=k.length;X<K;X++)k[X]!==L[X]&&(t.disableVertexAttribArray(X),k[X]=0)}function w(L,k,X,K,U,B,z){z===!0?t.vertexAttribIPointer(L,k,X,U,B):t.vertexAttribPointer(L,k,X,K,U,B)}function P(L,k,X,K){if(i.isWebGL2===!1&&(L.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const U=K.attributes,B=X.getAttributes(),z=k.defaultAttributeValues;for(const Y in B){const Z=B[Y];if(Z.location>=0){let q=U[Y];if(q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const J=q.normalized,ue=q.itemSize,se=n.get(q);if(se===void 0)continue;const de=se.buffer,we=se.type,Ae=se.bytesPerElement,Me=i.isWebGL2===!0&&(we===t.INT||we===t.UNSIGNED_INT||q.gpuType===z_);if(q.isInterleavedBufferAttribute){const Ye=q.data,H=Ye.stride,It=q.offset;if(Ye.isInstancedInterleavedBuffer){for(let Ee=0;Ee<Z.locationSize;Ee++)A(Z.location+Ee,Ye.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Ee=0;Ee<Z.locationSize;Ee++)x(Z.location+Ee);t.bindBuffer(t.ARRAY_BUFFER,de);for(let Ee=0;Ee<Z.locationSize;Ee++)w(Z.location+Ee,ue/Z.locationSize,we,J,H*Ae,(It+ue/Z.locationSize*Ee)*Ae,Me)}else{if(q.isInstancedBufferAttribute){for(let Ye=0;Ye<Z.locationSize;Ye++)A(Z.location+Ye,q.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ye=0;Ye<Z.locationSize;Ye++)x(Z.location+Ye);t.bindBuffer(t.ARRAY_BUFFER,de);for(let Ye=0;Ye<Z.locationSize;Ye++)w(Z.location+Ye,ue/Z.locationSize,we,J,ue*Ae,ue/Z.locationSize*Ye*Ae,Me)}}else if(z!==void 0){const J=z[Y];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(Z.location,J);break;case 3:t.vertexAttrib3fv(Z.location,J);break;case 4:t.vertexAttrib4fv(Z.location,J);break;default:t.vertexAttrib1fv(Z.location,J)}}}}M()}function S(){V();for(const L in a){const k=a[L];for(const X in k){const K=k[X];for(const U in K)_(K[U].object),delete K[U];delete k[X]}delete a[L]}}function E(L){if(a[L.id]===void 0)return;const k=a[L.id];for(const X in k){const K=k[X];for(const U in K)_(K[U].object),delete K[U];delete k[X]}delete a[L.id]}function O(L){for(const k in a){const X=a[k];if(X[L.id]===void 0)continue;const K=X[L.id];for(const U in K)_(K[U].object),delete K[U];delete X[L.id]}}function V(){Q(),u=!0,c!==l&&(c=l,p(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:V,resetDefaultState:Q,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:O,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function rb(t,e,n,i){const r=i.isWebGL2;let s;function o(u){s=u}function a(u,f){t.drawArrays(s,u,f),n.update(f,s,1)}function l(u,f,h){if(h===0)return;let p,_;if(r)p=t,_="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](s,u,f,h),n.update(f,s,h)}function c(u,f,h){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h;_++)this.render(u[_],f[_]);else{p.multiDrawArraysWEBGL(s,u,0,f,0,h);let _=0;for(let y=0;y<h;y++)_+=f[y];n.update(_,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function sb(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),d=t.getParameter(t.MAX_VARYING_VECTORS),g=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=h>0,x=o||e.has("OES_texture_float"),A=v&&x,M=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:g,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:A,maxSamples:M}}function ob(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Dr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=t.get(f);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const g=s?0:i,v=g*4;let x=d.clippingState||null;l.value=x,x=u(_,h,v,p);for(let A=0;A!==v;++A)x[A]=n[A];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,_){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,_!==!0||m===null){const d=p+y*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==y;++v,x+=4)o.copy(f[v]).applyMatrix4(g,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function ab(t){let e=new WeakMap;function n(o,a){return a===_f?o.mapping=Js:a===yf&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_f||a===yf)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yE(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class oy extends iy{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Is=4,gg=[.125,.215,.35,.446,.526,.582],Ur=20,nd=new oy,vg=new Ce;let id=null,rd=0,sd=0;const Ir=(1+Math.sqrt(5))/2,_s=1/Ir,_g=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Ir,_s),new N(0,Ir,-_s),new N(_s,0,Ir),new N(-_s,0,Ir),new N(Ir,_s,0),new N(-Ir,_s,0)];class yg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(id,rd,sd),e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:ga,format:ri,colorSpace:Gi,depthBuffer:!1},r=xg(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xg(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lb(s)),this._blurMaterial=cb(s,e,n)}return r}_compileMaterial(e){const n=new Je(this._lodPlanes[0],e);this._renderer.compile(n,nd)}_sceneToCubeUV(e,n,i,r){const a=new zn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(vg),u.toneMapping=mr,u.autoClear=!1;const p=new sr({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new Je(new Ui,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(vg),y=!0);for(let d=0;d<6;d++){const g=d%3;g===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):g===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const v=this._cubeSize;vl(r,g*v,d>2?v:0,v,v),u.setRenderTarget(r),y&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Js||e.mapping===Qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sg());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;vl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,nd)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_g[(r-1)%_g.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Je(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ur-1),y=s/_,m=isFinite(s)?1+Math.floor(u*y):Ur;m>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);const d=[];let g=0;for(let w=0;w<Ur;++w){const P=w/y,S=Math.exp(-P*P/2);d.push(S),w===0?g+=S:w<m&&(g+=2*S)}for(let w=0;w<d.length;w++)d[w]=d[w]/g;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=_,h.mipInt.value=v-i;const x=this._sizeLods[r],A=3*x*(r>v-Is?r-v+Is:0),M=4*(this._cubeSize-x);vl(n,A,M,3*x,2*x),l.setRenderTarget(n),l.render(f,nd)}}function lb(t){const e=[],n=[],i=[];let r=t;const s=t-Is+1+gg.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Is?l=gg[o-t+Is-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,y=3,m=2,d=1,g=new Float32Array(y*_*p),v=new Float32Array(m*_*p),x=new Float32Array(d*_*p);for(let M=0;M<p;M++){const w=M%3*2/3-1,P=M>2?0:-1,S=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];g.set(S,y*_*M),v.set(h,m*_*M);const E=[M,M,M,M,M,M];x.set(E,d*_*M)}const A=new wn;A.setAttribute("position",new hn(g,y)),A.setAttribute("uv",new hn(v,m)),A.setAttribute("faceIndex",new hn(x,d)),e.push(A),r>Is&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function xg(t,e,n){const i=new Zr(t,e,n);return i.texture.mapping=qc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function cb(t,e,n){const i=new Float32Array(Ur),r=new N(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Sg(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Mg(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function ub(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===_f||l===yf,u=l===Js||l===Qs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new yg(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{const f=a.image;if(c&&f&&f.height>0||u&&f&&r(f)){n===null&&(n=new yg(t));const h=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,h),a.addEventListener("dispose",s),h.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function db(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fb(t,e,n,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);for(const _ in h.morphAttributes){const y=h.morphAttributes[_];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,n.memory.geometries++),h}function l(f){const h=f.attributes;for(const _ in h)e.update(h[_],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const _ in p){const y=p[_];for(let m=0,d=y.length;m<d;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(f){const h=[],p=f.index,_=f.attributes.position;let y=0;if(p!==null){const g=p.array;y=p.version;for(let v=0,x=g.length;v<x;v+=3){const A=g[v+0],M=g[v+1],w=g[v+2];h.push(A,M,M,w,w,A)}}else if(_!==void 0){const g=_.array;y=_.version;for(let v=0,x=g.length/3-1;v<x;v+=3){const A=v+0,M=v+1,w=v+2;h.push(A,M,M,w,w,A)}}else return;const m=new(Y_(h)?ty:ey)(h,1);m.version=y;const d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function hb(t,e,n,i){const r=i.isWebGL2;let s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,_){t.drawElements(s,_,a,p*l),n.update(_,s,1)}function f(p,_,y){if(y===0)return;let m,d;if(r)m=t,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](s,_,a,p*l,y),n.update(_,s,y)}function h(p,_,y){if(y===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(p[d]/l,_[d]);else{m.multiDrawElementsWEBGL(s,_,0,a,p,0,y);let d=0;for(let g=0;g<y;g++)d+=_[g];n.update(d,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function pb(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function mb(t,e){return t[0]-e[0]}function gb(t,e){return Math.abs(e[1])-Math.abs(t[1])}function vb(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new kt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){const h=c.morphTargetInfluences;if(e.isWebGL2===!0){const _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=_!==void 0?_.length:0;let m=s.get(u);if(m===void 0||m.count!==y){let k=function(){Q.dispose(),s.delete(u),u.removeEventListener("dispose",k)};var p=k;m!==void 0&&m.texture.dispose();const v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let S=0;v===!0&&(S=1),x===!0&&(S=2),A===!0&&(S=3);let E=u.attributes.position.count*S,O=1;E>e.maxTextureSize&&(O=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const V=new Float32Array(E*O*4*y),Q=new J_(V,E,O,y);Q.type=rr,Q.needsUpdate=!0;const L=S*4;for(let X=0;X<y;X++){const K=M[X],U=w[X],B=P[X],z=E*O*4*X;for(let Y=0;Y<K.count;Y++){const Z=Y*L;v===!0&&(o.fromBufferAttribute(K,Y),V[z+Z+0]=o.x,V[z+Z+1]=o.y,V[z+Z+2]=o.z,V[z+Z+3]=0),x===!0&&(o.fromBufferAttribute(U,Y),V[z+Z+4]=o.x,V[z+Z+5]=o.y,V[z+Z+6]=o.z,V[z+Z+7]=0),A===!0&&(o.fromBufferAttribute(B,Y),V[z+Z+8]=o.x,V[z+Z+9]=o.y,V[z+Z+10]=o.z,V[z+Z+11]=B.itemSize===4?o.w:1)}}m={count:y,texture:Q,size:new Xe(E,O)},s.set(u,m),u.addEventListener("dispose",k)}let d=0;for(let v=0;v<h.length;v++)d+=h[v];const g=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(t,"morphTargetBaseInfluence",g),f.getUniforms().setValue(t,"morphTargetInfluences",h),f.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const _=h===void 0?0:h.length;let y=i[u.id];if(y===void 0||y.length!==_){y=[];for(let x=0;x<_;x++)y[x]=[x,0];i[u.id]=y}for(let x=0;x<_;x++){const A=y[x];A[0]=x,A[1]=h[x]}y.sort(gb);for(let x=0;x<8;x++)x<_&&y[x][1]?(a[x][0]=y[x][0],a[x][1]=y[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(mb);const m=u.morphAttributes.position,d=u.morphAttributes.normal;let g=0;for(let x=0;x<8;x++){const A=a[x],M=A[0],w=A[1];M!==Number.MAX_SAFE_INTEGER&&w?(m&&u.getAttribute("morphTarget"+x)!==m[M]&&u.setAttribute("morphTarget"+x,m[M]),d&&u.getAttribute("morphNormal"+x)!==d[M]&&u.setAttribute("morphNormal"+x,d[M]),r[x]=w,g+=w):(m&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),d&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),r[x]=0)}const v=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(t,"morphTargetBaseInfluence",v),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function _b(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class ay extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:Gr,u!==Gr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gr&&(i=ir),i===void 0&&u===eo&&(i=Vr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const ly=new Mn,cy=new ay(1,1);cy.compareFunction=$_;const uy=new J_,dy=new nE,fy=new ry,Eg=[],wg=[],Tg=new Float32Array(16),bg=new Float32Array(9),Ag=new Float32Array(4);function ho(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Eg[r];if(s===void 0&&(s=new Float32Array(r),Eg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Lt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Dt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kc(t,e){let n=wg[e];n===void 0&&(n=new Int32Array(e),wg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function yb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function xb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2fv(this.addr,e),Dt(n,e)}}function Sb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Lt(n,e))return;t.uniform3fv(this.addr,e),Dt(n,e)}}function Mb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4fv(this.addr,e),Dt(n,e)}}function Eb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;Ag.set(i),t.uniformMatrix2fv(this.addr,!1,Ag),Dt(n,i)}}function wb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;bg.set(i),t.uniformMatrix3fv(this.addr,!1,bg),Dt(n,i)}}function Tb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;Tg.set(i),t.uniformMatrix4fv(this.addr,!1,Tg),Dt(n,i)}}function bb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ab(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2iv(this.addr,e),Dt(n,e)}}function Rb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Lt(n,e))return;t.uniform3iv(this.addr,e),Dt(n,e)}}function Cb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4iv(this.addr,e),Dt(n,e)}}function Pb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Lb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2uiv(this.addr,e),Dt(n,e)}}function Db(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Lt(n,e))return;t.uniform3uiv(this.addr,e),Dt(n,e)}}function Ib(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4uiv(this.addr,e),Dt(n,e)}}function Nb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?cy:ly;n.setTexture2D(e||s,r)}function Ub(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||dy,r)}function Ob(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||fy,r)}function Fb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||uy,r)}function kb(t){switch(t){case 5126:return yb;case 35664:return xb;case 35665:return Sb;case 35666:return Mb;case 35674:return Eb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return bb;case 35667:case 35671:return Ab;case 35668:case 35672:return Rb;case 35669:case 35673:return Cb;case 5125:return Pb;case 36294:return Lb;case 36295:return Db;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return Fb}}function zb(t,e){t.uniform1fv(this.addr,e)}function Bb(t,e){const n=ho(e,this.size,2);t.uniform2fv(this.addr,n)}function Hb(t,e){const n=ho(e,this.size,3);t.uniform3fv(this.addr,n)}function Vb(t,e){const n=ho(e,this.size,4);t.uniform4fv(this.addr,n)}function Gb(t,e){const n=ho(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Wb(t,e){const n=ho(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function jb(t,e){const n=ho(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Xb(t,e){t.uniform1iv(this.addr,e)}function qb(t,e){t.uniform2iv(this.addr,e)}function $b(t,e){t.uniform3iv(this.addr,e)}function Yb(t,e){t.uniform4iv(this.addr,e)}function Kb(t,e){t.uniform1uiv(this.addr,e)}function Zb(t,e){t.uniform2uiv(this.addr,e)}function Jb(t,e){t.uniform3uiv(this.addr,e)}function Qb(t,e){t.uniform4uiv(this.addr,e)}function eA(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||ly,s[o])}function tA(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||dy,s[o])}function nA(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||fy,s[o])}function iA(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||uy,s[o])}function rA(t){switch(t){case 5126:return zb;case 35664:return Bb;case 35665:return Hb;case 35666:return Vb;case 35674:return Gb;case 35675:return Wb;case 35676:return jb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return $b;case 35669:case 35673:return Yb;case 5125:return Kb;case 36294:return Zb;case 36295:return Jb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return eA;case 35679:case 36299:case 36307:return tA;case 35680:case 36300:case 36308:case 36293:return nA;case 36289:case 36303:case 36311:case 36292:return iA}}class sA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=kb(n.type)}}class oA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=rA(n.type)}}class aA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const od=/(\w+)(\])?(\[|\.)?/g;function Rg(t,e){t.seq.push(e),t.map[e.id]=e}function lA(t,e,n){const i=t.name,r=i.length;for(od.lastIndex=0;;){const s=od.exec(i),o=od.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Rg(n,c===void 0?new sA(a,t,e):new oA(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new aA(a),Rg(n,f)),n=f}}}class Hl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);lA(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Cg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const cA=37297;let uA=0;function dA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function fA(t){const e=it.getPrimaries(it.workingColorSpace),n=it.getPrimaries(t);let i;switch(e===n?i="":e===wc&&n===Ec?i="LinearDisplayP3ToLinearSRGB":e===Ec&&n===wc&&(i="LinearSRGBToLinearDisplayP3"),t){case Gi:case $c:return[i,"LinearTransferOETF"];case Wt:case Uh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Pg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+dA(t.getShaderSource(e),o)}else return r}function hA(t,e){const n=fA(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function pA(t,e){let n;switch(e){case fM:n="Linear";break;case hM:n="Reinhard";break;case pM:n="OptimizedCineon";break;case F_:n="ACESFilmic";break;case gM:n="AgX";break;case mM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function mA(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ns).join(`
`)}function gA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ns).join(`
`)}function vA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function _A(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ns(t){return t!==""}function Lg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yA=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(t){return t.replace(yA,SA)}const xA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function SA(t,e){let n=ze[e];if(n===void 0){const i=xA.get(e);if(i!==void 0)n=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wf(n)}const MA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(t){return t.replace(MA,EA)}function EA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ng(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===U_?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===B1?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function TA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case qc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bA(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function AA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case O_:e="ENVMAP_BLENDING_MULTIPLY";break;case uM:e="ENVMAP_BLENDING_MIX";break;case dM:e="ENVMAP_BLENDING_ADD";break}return e}function RA(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function CA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=wA(n),c=TA(n),u=bA(n),f=AA(n),h=RA(n),p=n.isWebGL2?"":mA(n),_=gA(n),y=vA(s),m=r.createProgram();let d,g,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ns).join(`
`),d.length>0&&(d+=`
`),g=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ns).join(`
`),g.length>0&&(g+=`
`)):(d=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),g=[p,Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mr?"#define TONE_MAPPING":"",n.toneMapping!==mr?ze.tonemapping_pars_fragment:"",n.toneMapping!==mr?pA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,hA("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ns).join(`
`)),o=wf(o),o=Lg(o,n),o=Dg(o,n),a=wf(a),a=Lg(a,n),a=Dg(a,n),o=Ig(o),a=Ig(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,g=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=v+d+o,A=v+g+a,M=Cg(r,r.VERTEX_SHADER,x),w=Cg(r,r.FRAGMENT_SHADER,A);r.attachShader(m,M),r.attachShader(m,w),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function P(V){if(t.debug.checkShaderErrors){const Q=r.getProgramInfoLog(m).trim(),L=r.getShaderInfoLog(M).trim(),k=r.getShaderInfoLog(w).trim();let X=!0,K=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,M,w);else{const U=Pg(r,M,"vertex"),B=Pg(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+U+`
`+B)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(L===""||k==="")&&(K=!1);K&&(V.diagnostics={runnable:X,programLog:Q,vertexShader:{log:L,prefix:d},fragmentShader:{log:k,prefix:g}})}r.deleteShader(M),r.deleteShader(w),S=new Hl(r,m),E=_A(r,m)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(m,cA)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}let PA=0;class LA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new DA(e),n.set(e,i)),i}}class DA{constructor(e){this.id=PA++,this.code=e,this.usedTimes=0}}function IA(t,e,n,i,r,s,o){const a=new kh,l=new LA,c=[],u=r.isWebGL2,f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return S===0?"uv":`uv${S}`}function m(S,E,O,V,Q){const L=V.fog,k=Q.geometry,X=S.isMeshStandardMaterial?V.environment:null,K=(S.isMeshStandardMaterial?n:e).get(S.envMap||X),U=K&&K.mapping===qc?K.image.height:null,B=_[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Y=z!==void 0?z.length:0;let Z=0;k.morphAttributes.position!==void 0&&(Z=1),k.morphAttributes.normal!==void 0&&(Z=2),k.morphAttributes.color!==void 0&&(Z=3);let q,J,ue,se;if(B){const sn=fi[B];q=sn.vertexShader,J=sn.fragmentShader}else q=S.vertexShader,J=S.fragmentShader,l.update(S),ue=l.getVertexShaderID(S),se=l.getFragmentShaderID(S);const de=t.getRenderTarget(),we=Q.isInstancedMesh===!0,Ae=Q.isBatchedMesh===!0,Me=!!S.map,Ye=!!S.matcap,H=!!K,It=!!S.aoMap,Ee=!!S.lightMap,Te=!!S.bumpMap,ee=!!S.normalMap,qe=!!S.displacementMap,Pe=!!S.emissiveMap,C=!!S.metalnessMap,T=!!S.roughnessMap,G=S.anisotropy>0,te=S.clearcoat>0,ie=S.iridescence>0,oe=S.sheen>0,xe=S.transmission>0,pe=G&&!!S.anisotropyMap,_e=te&&!!S.clearcoatMap,De=te&&!!S.clearcoatNormalMap,He=te&&!!S.clearcoatRoughnessMap,ne=ie&&!!S.iridescenceMap,nt=ie&&!!S.iridescenceThicknessMap,$e=oe&&!!S.sheenColorMap,Ue=oe&&!!S.sheenRoughnessMap,be=!!S.specularMap,ye=!!S.specularColorMap,ke=!!S.specularIntensityMap,et=xe&&!!S.transmissionMap,vt=xe&&!!S.thicknessMap,Ge=!!S.gradientMap,ae=!!S.alphaMap,D=S.alphaTest>0,fe=!!S.alphaHash,he=!!S.extensions,Ie=!!k.attributes.uv1,Re=!!k.attributes.uv2,rt=!!k.attributes.uv3;let st=mr;return S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(st=t.toneMapping),{isWebGL2:u,shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:J,defines:S.defines,customVertexShaderID:ue,customFragmentShaderID:se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ae,instancing:we,instancingColor:we&&Q.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:de===null?t.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Gi,map:Me,matcap:Ye,envMap:H,envMapMode:H&&K.mapping,envMapCubeUVHeight:U,aoMap:It,lightMap:Ee,bumpMap:Te,normalMap:ee,displacementMap:h&&qe,emissiveMap:Pe,normalMapObjectSpace:ee&&S.normalMapType===RM,normalMapTangentSpace:ee&&S.normalMapType===q_,metalnessMap:C,roughnessMap:T,anisotropy:G,anisotropyMap:pe,clearcoat:te,clearcoatMap:_e,clearcoatNormalMap:De,clearcoatRoughnessMap:He,iridescence:ie,iridescenceMap:ne,iridescenceThicknessMap:nt,sheen:oe,sheenColorMap:$e,sheenRoughnessMap:Ue,specularMap:be,specularColorMap:ye,specularIntensityMap:ke,transmission:xe,transmissionMap:et,thicknessMap:vt,gradientMap:Ge,opaque:S.transparent===!1&&S.blending===Hs,alphaMap:ae,alphaTest:D,alphaHash:fe,combine:S.combine,mapUv:Me&&y(S.map.channel),aoMapUv:It&&y(S.aoMap.channel),lightMapUv:Ee&&y(S.lightMap.channel),bumpMapUv:Te&&y(S.bumpMap.channel),normalMapUv:ee&&y(S.normalMap.channel),displacementMapUv:qe&&y(S.displacementMap.channel),emissiveMapUv:Pe&&y(S.emissiveMap.channel),metalnessMapUv:C&&y(S.metalnessMap.channel),roughnessMapUv:T&&y(S.roughnessMap.channel),anisotropyMapUv:pe&&y(S.anisotropyMap.channel),clearcoatMapUv:_e&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(S.sheenRoughnessMap.channel),specularMapUv:be&&y(S.specularMap.channel),specularColorMapUv:ye&&y(S.specularColorMap.channel),specularIntensityMapUv:ke&&y(S.specularIntensityMap.channel),transmissionMapUv:et&&y(S.transmissionMap.channel),thicknessMapUv:vt&&y(S.thicknessMap.channel),alphaMapUv:ae&&y(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||G),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Ie,vertexUv2s:Re,vertexUv3s:rt,pointsUvs:Q.isPoints===!0&&!!k.attributes.uv&&(Me||ae),fog:!!L,useFog:S.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&O.length>0,shadowMapType:t.shadowMap.type,toneMapping:st,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:he&&S.extensions.derivatives===!0,extensionFragDepth:he&&S.extensions.fragDepth===!0,extensionDrawBuffers:he&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const O in S.defines)E.push(O),E.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(g(E,S),v(E,S),E.push(t.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function g(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function x(S){const E=_[S.type];let O;if(E){const V=fi[E];O=mE.clone(V.uniforms)}else O=S.uniforms;return O}function A(S,E){let O;for(let V=0,Q=c.length;V<Q;V++){const L=c[V];if(L.cacheKey===E){O=L,++O.usedTimes;break}}return O===void 0&&(O=new CA(t,E,S,s),c.push(O)),O}function M(S){if(--S.usedTimes===0){const E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),S.destroy()}}function w(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:P}}function NA(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function UA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ug(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Og(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,h,p,_,y,m){let d=t[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:_,renderOrder:f.renderOrder,z:y,group:m},t[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function a(f,h,p,_,y,m){const d=o(f,h,p,_,y,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):n.push(d)}function l(f,h,p,_,y,m){const d=o(f,h,p,_,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):n.unshift(d)}function c(f,h){n.length>1&&n.sort(f||UA),i.length>1&&i.sort(h||Ug),r.length>1&&r.sort(h||Ug)}function u(){for(let f=e,h=t.length;f<h;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function OA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Og,t.set(i,[o])):r>=s.length?(o=new Og,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new Ce};break;case"SpotLight":n={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":n={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function kA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let zA=0;function BA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function HA(t,e){const n=new FA,i=kA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new N);const s=new N,o=new At,a=new At;function l(u,f){let h=0,p=0,_=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let y=0,m=0,d=0,g=0,v=0,x=0,A=0,M=0,w=0,P=0,S=0;u.sort(BA);const E=f===!0?Math.PI:1;for(let V=0,Q=u.length;V<Q;V++){const L=u[V],k=L.color,X=L.intensity,K=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*X*E,p+=k.g*X*E,_+=k.b*X*E;else if(L.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(L.sh.coefficients[B],X);S++}else if(L.isDirectionalLight){const B=n.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){const z=L.shadow,Y=i.get(L);Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,r.directionalShadow[y]=Y,r.directionalShadowMap[y]=U,r.directionalShadowMatrix[y]=L.shadow.matrix,x++}r.directional[y]=B,y++}else if(L.isSpotLight){const B=n.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(X*E),B.distance=K,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,r.spot[d]=B;const z=L.shadow;if(L.map&&(r.spotLightMap[w]=L.map,w++,z.updateMatrices(L),L.castShadow&&P++),r.spotLightMatrix[d]=z.matrix,L.castShadow){const Y=i.get(L);Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,r.spotShadow[d]=Y,r.spotShadowMap[d]=U,M++}d++}else if(L.isRectAreaLight){const B=n.get(L);B.color.copy(k).multiplyScalar(X),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),r.rectArea[g]=B,g++}else if(L.isPointLight){const B=n.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*E),B.distance=L.distance,B.decay=L.decay,L.castShadow){const z=L.shadow,Y=i.get(L);Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,r.pointShadow[m]=Y,r.pointShadowMap[m]=U,r.pointShadowMatrix[m]=L.shadow.matrix,A++}r.point[m]=B,m++}else if(L.isHemisphereLight){const B=n.get(L);B.skyColor.copy(L.color).multiplyScalar(X*E),B.groundColor.copy(L.groundColor).multiplyScalar(X*E),r.hemi[v]=B,v++}}g>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=_;const O=r.hash;(O.directionalLength!==y||O.pointLength!==m||O.spotLength!==d||O.rectAreaLength!==g||O.hemiLength!==v||O.numDirectionalShadows!==x||O.numPointShadows!==A||O.numSpotShadows!==M||O.numSpotMaps!==w||O.numLightProbes!==S)&&(r.directional.length=y,r.spot.length=d,r.rectArea.length=g,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=M,r.spotShadowMap.length=M,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=M+w-P,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=S,O.directionalLength=y,O.pointLength=m,O.spotLength=d,O.rectAreaLength=g,O.hemiLength=v,O.numDirectionalShadows=x,O.numPointShadows=A,O.numSpotShadows=M,O.numSpotMaps=w,O.numLightProbes=S,r.version=zA++)}function c(u,f){let h=0,p=0,_=0,y=0,m=0;const d=f.matrixWorldInverse;for(let g=0,v=u.length;g<v;g++){const x=u[g];if(x.isDirectionalLight){const A=r.directional[h];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(x.isSpotLight){const A=r.spot[_];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),_++}else if(x.isRectAreaLight){const A=r.rectArea[y];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),a.identity(),o.copy(x.matrixWorld),o.premultiply(d),a.extractRotation(o),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const A=r.point[p];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const A=r.hemi[m];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:r}}function Fg(t,e){const n=new HA(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function VA(t,e){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let l;return a===void 0?(l=new Fg(t,e),n.set(s,[l])):o>=a.length?(l=new Fg(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}class GA extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WA extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XA=`uniform sampler2D shadow_pass;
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
}`;function qA(t,e,n){let i=new zh;const r=new Xe,s=new Xe,o=new kt,a=new GA({depthPacking:AM}),l=new WA,c={},u=n.maxTextureSize,f={[Vi]:fn,[fn]:Vi,[Hn]:Hn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:jA,fragmentShader:XA}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new wn;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Je(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=U_;let d=this.type;this.render=function(M,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=t.getRenderTarget(),E=t.getActiveCubeFace(),O=t.getActiveMipmapLevel(),V=t.state;V.setBlending(pr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Q=d!==Ai&&this.type===Ai,L=d===Ai&&this.type!==Ai;for(let k=0,X=M.length;k<X;k++){const K=M[k],U=K.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const B=U.getFrameExtents();if(r.multiply(B),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/B.x),r.x=s.x*B.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/B.y),r.y=s.y*B.y,U.mapSize.y=s.y)),U.map===null||Q===!0||L===!0){const Y=this.type!==Ai?{minFilter:un,magFilter:un}:{};U.map!==null&&U.map.dispose(),U.map=new Zr(r.x,r.y,Y),U.map.texture.name=K.name+".shadowMap",U.camera.updateProjectionMatrix()}t.setRenderTarget(U.map),t.clear();const z=U.getViewportCount();for(let Y=0;Y<z;Y++){const Z=U.getViewport(Y);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),V.viewport(o),U.updateMatrices(K,Y),i=U.getFrustum(),x(w,P,U.camera,K,this.type)}U.isPointLightShadow!==!0&&this.type===Ai&&g(U,P),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(S,E,O)};function g(M,w){const P=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Zr(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(w,null,P,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(w,null,P,p,y,null)}function v(M,w,P,S){let E=null;const O=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)E=O;else if(E=P.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const V=E.uuid,Q=w.uuid;let L=c[V];L===void 0&&(L={},c[V]=L);let k=L[Q];k===void 0&&(k=E.clone(),L[Q]=k,w.addEventListener("dispose",A)),E=k}if(E.visible=w.visible,E.wireframe=w.wireframe,S===Ai?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=t.properties.get(E);V.light=P}return E}function x(M,w,P,S,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Ai)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);const Q=e.update(M),L=M.material;if(Array.isArray(L)){const k=Q.groups;for(let X=0,K=k.length;X<K;X++){const U=k[X],B=L[U.materialIndex];if(B&&B.visible){const z=v(M,B,S,E);M.onBeforeShadow(t,M,w,P,Q,z,U),t.renderBufferDirect(P,null,Q,z,M,U),M.onAfterShadow(t,M,w,P,Q,z,U)}}}else if(L.visible){const k=v(M,L,S,E);M.onBeforeShadow(t,M,w,P,Q,k,null),t.renderBufferDirect(P,null,Q,k,M,null),M.onAfterShadow(t,M,w,P,Q,k,null)}}const V=M.children;for(let Q=0,L=V.length;Q<L;Q++)x(V[Q],w,P,S,E)}function A(M){M.target.removeEventListener("dispose",A);for(const P in c){const S=c[P],E=M.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function $A(t,e,n){const i=n.isWebGL2;function r(){let D=!1;const fe=new kt;let he=null;const Ie=new kt(0,0,0,0);return{setMask:function(Re){he!==Re&&!D&&(t.colorMask(Re,Re,Re,Re),he=Re)},setLocked:function(Re){D=Re},setClear:function(Re,rt,st,Nt,sn){sn===!0&&(Re*=Nt,rt*=Nt,st*=Nt),fe.set(Re,rt,st,Nt),Ie.equals(fe)===!1&&(t.clearColor(Re,rt,st,Nt),Ie.copy(fe))},reset:function(){D=!1,he=null,Ie.set(-1,0,0,0)}}}function s(){let D=!1,fe=null,he=null,Ie=null;return{setTest:function(Re){Re?Ae(t.DEPTH_TEST):Me(t.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!D&&(t.depthMask(Re),fe=Re)},setFunc:function(Re){if(he!==Re){switch(Re){case iM:t.depthFunc(t.NEVER);break;case rM:t.depthFunc(t.ALWAYS);break;case sM:t.depthFunc(t.LESS);break;case Sc:t.depthFunc(t.LEQUAL);break;case oM:t.depthFunc(t.EQUAL);break;case aM:t.depthFunc(t.GEQUAL);break;case lM:t.depthFunc(t.GREATER);break;case cM:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=Re}},setLocked:function(Re){D=Re},setClear:function(Re){Ie!==Re&&(t.clearDepth(Re),Ie=Re)},reset:function(){D=!1,fe=null,he=null,Ie=null}}}function o(){let D=!1,fe=null,he=null,Ie=null,Re=null,rt=null,st=null,Nt=null,sn=null;return{setTest:function(ot){D||(ot?Ae(t.STENCIL_TEST):Me(t.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!D&&(t.stencilMask(ot),fe=ot)},setFunc:function(ot,on,ci){(he!==ot||Ie!==on||Re!==ci)&&(t.stencilFunc(ot,on,ci),he=ot,Ie=on,Re=ci)},setOp:function(ot,on,ci){(rt!==ot||st!==on||Nt!==ci)&&(t.stencilOp(ot,on,ci),rt=ot,st=on,Nt=ci)},setLocked:function(ot){D=ot},setClear:function(ot){sn!==ot&&(t.clearStencil(ot),sn=ot)},reset:function(){D=!1,fe=null,he=null,Ie=null,Re=null,rt=null,st=null,Nt=null,sn=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,f=new WeakMap;let h={},p={},_=new WeakMap,y=[],m=null,d=!1,g=null,v=null,x=null,A=null,M=null,w=null,P=null,S=new Ce(0,0,0),E=0,O=!1,V=null,Q=null,L=null,k=null,X=null;const K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,B=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=B>=2);let Y=null,Z={};const q=t.getParameter(t.SCISSOR_BOX),J=t.getParameter(t.VIEWPORT),ue=new kt().fromArray(q),se=new kt().fromArray(J);function de(D,fe,he,Ie){const Re=new Uint8Array(4),rt=t.createTexture();t.bindTexture(D,rt),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let st=0;st<he;st++)i&&(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)?t.texImage3D(fe,0,t.RGBA,1,1,Ie,0,t.RGBA,t.UNSIGNED_BYTE,Re):t.texImage2D(fe+st,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Re);return rt}const we={};we[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),we[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(we[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),we[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ae(t.DEPTH_TEST),l.setFunc(Sc),Pe(!1),C(ym),Ae(t.CULL_FACE),ee(pr);function Ae(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function Me(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function Ye(D,fe){return p[D]!==fe?(t.bindFramebuffer(D,fe),p[D]=fe,i&&(D===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=fe),D===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=fe)),!0):!1}function H(D,fe){let he=y,Ie=!1;if(D)if(he=_.get(fe),he===void 0&&(he=[],_.set(fe,he)),D.isWebGLMultipleRenderTargets){const Re=D.texture;if(he.length!==Re.length||he[0]!==t.COLOR_ATTACHMENT0){for(let rt=0,st=Re.length;rt<st;rt++)he[rt]=t.COLOR_ATTACHMENT0+rt;he.length=Re.length,Ie=!0}}else he[0]!==t.COLOR_ATTACHMENT0&&(he[0]=t.COLOR_ATTACHMENT0,Ie=!0);else he[0]!==t.BACK&&(he[0]=t.BACK,Ie=!0);Ie&&(n.isWebGL2?t.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function It(D){return m!==D?(t.useProgram(D),m=D,!0):!1}const Ee={[Nr]:t.FUNC_ADD,[V1]:t.FUNC_SUBTRACT,[G1]:t.FUNC_REVERSE_SUBTRACT};if(i)Ee[Mm]=t.MIN,Ee[Em]=t.MAX;else{const D=e.get("EXT_blend_minmax");D!==null&&(Ee[Mm]=D.MIN_EXT,Ee[Em]=D.MAX_EXT)}const Te={[W1]:t.ZERO,[j1]:t.ONE,[X1]:t.SRC_COLOR,[gf]:t.SRC_ALPHA,[J1]:t.SRC_ALPHA_SATURATE,[K1]:t.DST_COLOR,[$1]:t.DST_ALPHA,[q1]:t.ONE_MINUS_SRC_COLOR,[vf]:t.ONE_MINUS_SRC_ALPHA,[Z1]:t.ONE_MINUS_DST_COLOR,[Y1]:t.ONE_MINUS_DST_ALPHA,[Q1]:t.CONSTANT_COLOR,[eM]:t.ONE_MINUS_CONSTANT_COLOR,[tM]:t.CONSTANT_ALPHA,[nM]:t.ONE_MINUS_CONSTANT_ALPHA};function ee(D,fe,he,Ie,Re,rt,st,Nt,sn,ot){if(D===pr){d===!0&&(Me(t.BLEND),d=!1);return}if(d===!1&&(Ae(t.BLEND),d=!0),D!==H1){if(D!==g||ot!==O){if((v!==Nr||M!==Nr)&&(t.blendEquation(t.FUNC_ADD),v=Nr,M=Nr),ot)switch(D){case Hs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xr:t.blendFunc(t.ONE,t.ONE);break;case xm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Hs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xr:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case xm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,A=null,w=null,P=null,S.set(0,0,0),E=0,g=D,O=ot}return}Re=Re||fe,rt=rt||he,st=st||Ie,(fe!==v||Re!==M)&&(t.blendEquationSeparate(Ee[fe],Ee[Re]),v=fe,M=Re),(he!==x||Ie!==A||rt!==w||st!==P)&&(t.blendFuncSeparate(Te[he],Te[Ie],Te[rt],Te[st]),x=he,A=Ie,w=rt,P=st),(Nt.equals(S)===!1||sn!==E)&&(t.blendColor(Nt.r,Nt.g,Nt.b,sn),S.copy(Nt),E=sn),g=D,O=!1}function qe(D,fe){D.side===Hn?Me(t.CULL_FACE):Ae(t.CULL_FACE);let he=D.side===fn;fe&&(he=!he),Pe(he),D.blending===Hs&&D.transparent===!1?ee(pr):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);const Ie=D.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),G(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ae(t.SAMPLE_ALPHA_TO_COVERAGE):Me(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){V!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),V=D)}function C(D){D!==k1?(Ae(t.CULL_FACE),D!==Q&&(D===ym?t.cullFace(t.BACK):D===z1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Me(t.CULL_FACE),Q=D}function T(D){D!==L&&(U&&t.lineWidth(D),L=D)}function G(D,fe,he){D?(Ae(t.POLYGON_OFFSET_FILL),(k!==fe||X!==he)&&(t.polygonOffset(fe,he),k=fe,X=he)):Me(t.POLYGON_OFFSET_FILL)}function te(D){D?Ae(t.SCISSOR_TEST):Me(t.SCISSOR_TEST)}function ie(D){D===void 0&&(D=t.TEXTURE0+K-1),Y!==D&&(t.activeTexture(D),Y=D)}function oe(D,fe,he){he===void 0&&(Y===null?he=t.TEXTURE0+K-1:he=Y);let Ie=Z[he];Ie===void 0&&(Ie={type:void 0,texture:void 0},Z[he]=Ie),(Ie.type!==D||Ie.texture!==fe)&&(Y!==he&&(t.activeTexture(he),Y=he),t.bindTexture(D,fe||we[D]),Ie.type=D,Ie.texture=fe)}function xe(){const D=Z[Y];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{t.compressedTexImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{t.texSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{t.texSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{t.texStorage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{t.texStorage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{t.texImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(D){ue.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),ue.copy(D))}function et(D){se.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function vt(D,fe){let he=f.get(fe);he===void 0&&(he=new WeakMap,f.set(fe,he));let Ie=he.get(D);Ie===void 0&&(Ie=t.getUniformBlockIndex(fe,D.name),he.set(D,Ie))}function Ge(D,fe){const Ie=f.get(fe).get(D);u.get(fe)!==Ie&&(t.uniformBlockBinding(fe,Ie,D.__bindingPointIndex),u.set(fe,Ie))}function ae(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Y=null,Z={},p={},_=new WeakMap,y=[],m=null,d=!1,g=null,v=null,x=null,A=null,M=null,w=null,P=null,S=new Ce(0,0,0),E=0,O=!1,V=null,Q=null,L=null,k=null,X=null,ue.set(0,0,t.canvas.width,t.canvas.height),se.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ae,disable:Me,bindFramebuffer:Ye,drawBuffers:H,useProgram:It,setBlending:ee,setMaterial:qe,setFlipSided:Pe,setCullFace:C,setLineWidth:T,setPolygonOffset:G,setScissorTest:te,activeTexture:ie,bindTexture:oe,unbindTexture:xe,compressedTexImage2D:pe,compressedTexImage3D:_e,texImage2D:be,texImage3D:ye,updateUBOMapping:vt,uniformBlockBinding:Ge,texStorage2D:$e,texStorage3D:Ue,texSubImage2D:De,texSubImage3D:He,compressedTexSubImage2D:ne,compressedTexSubImage3D:nt,scissor:ke,viewport:et,reset:ae}}function YA(t,e,n,i,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,T){return p?new OffscreenCanvas(C,T):Ac("canvas")}function y(C,T,G,te){let ie=1;if((C.width>te||C.height>te)&&(ie=te/Math.max(C.width,C.height)),ie<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const oe=T?bc:Math.floor,xe=oe(ie*C.width),pe=oe(ie*C.height);f===void 0&&(f=_(xe,pe));const _e=G?_(xe,pe):f;return _e.width=xe,_e.height=pe,_e.getContext("2d").drawImage(C,0,0,xe,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+xe+"x"+pe+")."),_e}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return Ef(C.width)&&Ef(C.height)}function d(C){return a?!1:C.wrapS!==ii||C.wrapT!==ii||C.minFilter!==un&&C.minFilter!==kn}function g(C,T){return C.generateMipmaps&&T&&C.minFilter!==un&&C.minFilter!==kn}function v(C){t.generateMipmap(C)}function x(C,T,G,te,ie=!1){if(a===!1)return T;if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe=T;if(T===t.RED&&(G===t.FLOAT&&(oe=t.R32F),G===t.HALF_FLOAT&&(oe=t.R16F),G===t.UNSIGNED_BYTE&&(oe=t.R8)),T===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(oe=t.R8UI),G===t.UNSIGNED_SHORT&&(oe=t.R16UI),G===t.UNSIGNED_INT&&(oe=t.R32UI),G===t.BYTE&&(oe=t.R8I),G===t.SHORT&&(oe=t.R16I),G===t.INT&&(oe=t.R32I)),T===t.RG&&(G===t.FLOAT&&(oe=t.RG32F),G===t.HALF_FLOAT&&(oe=t.RG16F),G===t.UNSIGNED_BYTE&&(oe=t.RG8)),T===t.RGBA){const xe=ie?Mc:it.getTransfer(te);G===t.FLOAT&&(oe=t.RGBA32F),G===t.HALF_FLOAT&&(oe=t.RGBA16F),G===t.UNSIGNED_BYTE&&(oe=xe===ut?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function A(C,T,G){return g(C,G)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==kn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function M(C){return C===un||C===wm||C===Iu?t.NEAREST:t.LINEAR}function w(C){const T=C.target;T.removeEventListener("dispose",w),S(T),T.isVideoTexture&&u.delete(T)}function P(C){const T=C.target;T.removeEventListener("dispose",P),O(T)}function S(C){const T=i.get(C);if(T.__webglInit===void 0)return;const G=C.source,te=h.get(G);if(te){const ie=te[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(C),Object.keys(te).length===0&&h.delete(G)}i.remove(C)}function E(C){const T=i.get(C);t.deleteTexture(T.__webglTexture);const G=C.source,te=h.get(G);delete te[T.__cacheKey],o.memory.textures--}function O(C){const T=C.texture,G=i.get(C),te=i.get(T);if(te.__webglTexture!==void 0&&(t.deleteTexture(te.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(G.__webglFramebuffer[ie]))for(let oe=0;oe<G.__webglFramebuffer[ie].length;oe++)t.deleteFramebuffer(G.__webglFramebuffer[ie][oe]);else t.deleteFramebuffer(G.__webglFramebuffer[ie]);G.__webglDepthbuffer&&t.deleteRenderbuffer(G.__webglDepthbuffer[ie])}else{if(Array.isArray(G.__webglFramebuffer))for(let ie=0;ie<G.__webglFramebuffer.length;ie++)t.deleteFramebuffer(G.__webglFramebuffer[ie]);else t.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&t.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&t.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let ie=0;ie<G.__webglColorRenderbuffer.length;ie++)G.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(G.__webglColorRenderbuffer[ie]);G.__webglDepthRenderbuffer&&t.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ie=0,oe=T.length;ie<oe;ie++){const xe=i.get(T[ie]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(T[ie])}i.remove(T),i.remove(C)}let V=0;function Q(){V=0}function L(){const C=V;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),V+=1,C}function k(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function X(C,T){const G=i.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(G,C,T);return}}n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+T)}function K(C,T){const G=i.get(C);if(C.version>0&&G.__version!==C.version){ue(G,C,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+T)}function U(C,T){const G=i.get(C);if(C.version>0&&G.__version!==C.version){ue(G,C,T);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+T)}function B(C,T){const G=i.get(C);if(C.version>0&&G.__version!==C.version){se(G,C,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+T)}const z={[xf]:t.REPEAT,[ii]:t.CLAMP_TO_EDGE,[Sf]:t.MIRRORED_REPEAT},Y={[un]:t.NEAREST,[wm]:t.NEAREST_MIPMAP_NEAREST,[Iu]:t.NEAREST_MIPMAP_LINEAR,[kn]:t.LINEAR,[vM]:t.LINEAR_MIPMAP_NEAREST,[ma]:t.LINEAR_MIPMAP_LINEAR},Z={[CM]:t.NEVER,[UM]:t.ALWAYS,[PM]:t.LESS,[$_]:t.LEQUAL,[LM]:t.EQUAL,[NM]:t.GEQUAL,[DM]:t.GREATER,[IM]:t.NOTEQUAL};function q(C,T,G){if(G?(t.texParameteri(C,t.TEXTURE_WRAP_S,z[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,z[T.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,z[T.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Y[T.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Y[T.minFilter])):(t.texParameteri(C,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(C,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(T.wrapS!==ii||T.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(C,t.TEXTURE_MAG_FILTER,M(T.magFilter)),t.texParameteri(C,t.TEXTURE_MIN_FILTER,M(T.minFilter)),T.minFilter!==un&&T.minFilter!==kn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const te=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===un||T.minFilter!==Iu&&T.minFilter!==ma||T.type===rr&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===ga&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(t.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function J(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",w));const te=T.source;let ie=h.get(te);ie===void 0&&(ie={},h.set(te,ie));const oe=k(T);if(oe!==C.__cacheKey){ie[oe]===void 0&&(ie[oe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[oe].usedTimes++;const xe=ie[C.__cacheKey];xe!==void 0&&(ie[C.__cacheKey].usedTimes--,xe.usedTimes===0&&E(T)),C.__cacheKey=oe,C.__webglTexture=ie[oe].texture}return G}function ue(C,T,G){let te=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=t.TEXTURE_3D);const ie=J(C,T),oe=T.source;n.bindTexture(te,C.__webglTexture,t.TEXTURE0+G);const xe=i.get(oe);if(oe.version!==xe.__version||ie===!0){n.activeTexture(t.TEXTURE0+G);const pe=it.getPrimaries(it.workingColorSpace),_e=T.colorSpace===Vn?null:it.getPrimaries(T.colorSpace),De=T.colorSpace===Vn||pe===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const He=d(T)&&m(T.image)===!1;let ne=y(T.image,He,!1,r.maxTextureSize);ne=Pe(T,ne);const nt=m(ne)||a,$e=s.convert(T.format,T.colorSpace);let Ue=s.convert(T.type),be=x(T.internalFormat,$e,Ue,T.colorSpace,T.isVideoTexture);q(te,T,nt);let ye;const ke=T.mipmaps,et=a&&T.isVideoTexture!==!0&&be!==j_,vt=xe.__version===void 0||ie===!0,Ge=A(T,ne,nt);if(T.isDepthTexture)be=t.DEPTH_COMPONENT,a?T.type===rr?be=t.DEPTH_COMPONENT32F:T.type===ir?be=t.DEPTH_COMPONENT24:T.type===Vr?be=t.DEPTH24_STENCIL8:be=t.DEPTH_COMPONENT16:T.type===rr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Gr&&be===t.DEPTH_COMPONENT&&T.type!==Nh&&T.type!==ir&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=ir,Ue=s.convert(T.type)),T.format===eo&&be===t.DEPTH_COMPONENT&&(be=t.DEPTH_STENCIL,T.type!==Vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Vr,Ue=s.convert(T.type))),vt&&(et?n.texStorage2D(t.TEXTURE_2D,1,be,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,be,ne.width,ne.height,0,$e,Ue,null));else if(T.isDataTexture)if(ke.length>0&&nt){et&&vt&&n.texStorage2D(t.TEXTURE_2D,Ge,be,ke[0].width,ke[0].height);for(let ae=0,D=ke.length;ae<D;ae++)ye=ke[ae],et?n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ye.width,ye.height,$e,Ue,ye.data):n.texImage2D(t.TEXTURE_2D,ae,be,ye.width,ye.height,0,$e,Ue,ye.data);T.generateMipmaps=!1}else et?(vt&&n.texStorage2D(t.TEXTURE_2D,Ge,be,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ne.width,ne.height,$e,Ue,ne.data)):n.texImage2D(t.TEXTURE_2D,0,be,ne.width,ne.height,0,$e,Ue,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){et&&vt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ge,be,ke[0].width,ke[0].height,ne.depth);for(let ae=0,D=ke.length;ae<D;ae++)ye=ke[ae],T.format!==ri?$e!==null?et?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ne.depth,$e,ye.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,be,ye.width,ye.height,ne.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ne.depth,$e,Ue,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,be,ye.width,ye.height,ne.depth,0,$e,Ue,ye.data)}else{et&&vt&&n.texStorage2D(t.TEXTURE_2D,Ge,be,ke[0].width,ke[0].height);for(let ae=0,D=ke.length;ae<D;ae++)ye=ke[ae],T.format!==ri?$e!==null?et?n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,ye.width,ye.height,$e,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,be,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ye.width,ye.height,$e,Ue,ye.data):n.texImage2D(t.TEXTURE_2D,ae,be,ye.width,ye.height,0,$e,Ue,ye.data)}else if(T.isDataArrayTexture)et?(vt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ge,be,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,$e,Ue,ne.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,$e,Ue,ne.data);else if(T.isData3DTexture)et?(vt&&n.texStorage3D(t.TEXTURE_3D,Ge,be,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,$e,Ue,ne.data)):n.texImage3D(t.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,$e,Ue,ne.data);else if(T.isFramebufferTexture){if(vt)if(et)n.texStorage2D(t.TEXTURE_2D,Ge,be,ne.width,ne.height);else{let ae=ne.width,D=ne.height;for(let fe=0;fe<Ge;fe++)n.texImage2D(t.TEXTURE_2D,fe,be,ae,D,0,$e,Ue,null),ae>>=1,D>>=1}}else if(ke.length>0&&nt){et&&vt&&n.texStorage2D(t.TEXTURE_2D,Ge,be,ke[0].width,ke[0].height);for(let ae=0,D=ke.length;ae<D;ae++)ye=ke[ae],et?n.texSubImage2D(t.TEXTURE_2D,ae,0,0,$e,Ue,ye):n.texImage2D(t.TEXTURE_2D,ae,be,$e,Ue,ye);T.generateMipmaps=!1}else et?(vt&&n.texStorage2D(t.TEXTURE_2D,Ge,be,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,$e,Ue,ne)):n.texImage2D(t.TEXTURE_2D,0,be,$e,Ue,ne);g(T,nt)&&v(te),xe.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function se(C,T,G){if(T.image.length!==6)return;const te=J(C,T),ie=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+G);const oe=i.get(ie);if(ie.version!==oe.__version||te===!0){n.activeTexture(t.TEXTURE0+G);const xe=it.getPrimaries(it.workingColorSpace),pe=T.colorSpace===Vn?null:it.getPrimaries(T.colorSpace),_e=T.colorSpace===Vn||xe===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const De=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let ae=0;ae<6;ae++)!De&&!He?ne[ae]=y(T.image[ae],!1,!0,r.maxCubemapSize):ne[ae]=He?T.image[ae].image:T.image[ae],ne[ae]=Pe(T,ne[ae]);const nt=ne[0],$e=m(nt)||a,Ue=s.convert(T.format,T.colorSpace),be=s.convert(T.type),ye=x(T.internalFormat,Ue,be,T.colorSpace),ke=a&&T.isVideoTexture!==!0,et=oe.__version===void 0||te===!0;let vt=A(T,nt,$e);q(t.TEXTURE_CUBE_MAP,T,$e);let Ge;if(De){ke&&et&&n.texStorage2D(t.TEXTURE_CUBE_MAP,vt,ye,nt.width,nt.height);for(let ae=0;ae<6;ae++){Ge=ne[ae].mipmaps;for(let D=0;D<Ge.length;D++){const fe=Ge[D];T.format!==ri?Ue!==null?ke?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D,0,0,fe.width,fe.height,Ue,fe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D,ye,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D,0,0,fe.width,fe.height,Ue,be,fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D,ye,fe.width,fe.height,0,Ue,be,fe.data)}}}else{Ge=T.mipmaps,ke&&et&&(Ge.length>0&&vt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,vt,ye,ne[0].width,ne[0].height));for(let ae=0;ae<6;ae++)if(He){ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ne[ae].width,ne[ae].height,Ue,be,ne[ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,ne[ae].width,ne[ae].height,0,Ue,be,ne[ae].data);for(let D=0;D<Ge.length;D++){const he=Ge[D].image[ae].image;ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D+1,0,0,he.width,he.height,Ue,be,he.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D+1,ye,he.width,he.height,0,Ue,be,he.data)}}else{ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ue,be,ne[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,Ue,be,ne[ae]);for(let D=0;D<Ge.length;D++){const fe=Ge[D];ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D+1,0,0,Ue,be,fe.image[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,D+1,ye,Ue,be,fe.image[ae])}}}g(T,$e)&&v(t.TEXTURE_CUBE_MAP),oe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function de(C,T,G,te,ie,oe){const xe=s.convert(G.format,G.colorSpace),pe=s.convert(G.type),_e=x(G.internalFormat,xe,pe,G.colorSpace);if(!i.get(T).__hasExternalTextures){const He=Math.max(1,T.width>>oe),ne=Math.max(1,T.height>>oe);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,oe,_e,He,ne,T.depth,0,xe,pe,null):n.texImage2D(ie,oe,_e,He,ne,0,xe,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ee(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ie,i.get(G).__webglTexture,0,Te(T)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ie,i.get(G).__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function we(C,T,G){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let te=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(G||ee(T)){const ie=T.depthTexture;ie&&ie.isDepthTexture&&(ie.type===rr?te=t.DEPTH_COMPONENT32F:ie.type===ir&&(te=t.DEPTH_COMPONENT24));const oe=Te(T);ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,oe,te,T.width,T.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,te,T.width,T.height)}else t.renderbufferStorage(t.RENDERBUFFER,te,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){const te=Te(T);G&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,te,t.DEPTH24_STENCIL8,T.width,T.height):ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,te,t.DEPTH24_STENCIL8,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,C)}else{const te=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ie=0;ie<te.length;ie++){const oe=te[ie],xe=s.convert(oe.format,oe.colorSpace),pe=s.convert(oe.type),_e=x(oe.internalFormat,xe,pe,oe.colorSpace),De=Te(T);G&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,De,_e,T.width,T.height):ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De,_e,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,_e,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ae(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const te=i.get(T.depthTexture).__webglTexture,ie=Te(T);if(T.depthTexture.format===Gr)ee(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(T.depthTexture.format===eo)ee(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Me(C){const T=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ae(T.__webglFramebuffer,C)}else if(G){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]=t.createRenderbuffer(),we(T.__webglDepthbuffer[te],C,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=t.createRenderbuffer(),we(T.__webglDepthbuffer,C,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(C,T,G){const te=i.get(C);T!==void 0&&de(te.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&Me(C)}function H(C){const T=C.texture,G=i.get(C),te=i.get(T);C.addEventListener("dispose",P),C.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=T.version,o.memory.textures++);const ie=C.isWebGLCubeRenderTarget===!0,oe=C.isWebGLMultipleRenderTargets===!0,xe=m(C)||a;if(ie){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(a&&T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let _e=0;_e<T.mipmaps.length;_e++)G.__webglFramebuffer[pe][_e]=t.createFramebuffer()}else G.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)G.__webglFramebuffer[pe]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(oe)if(r.drawBuffers){const pe=C.texture;for(let _e=0,De=pe.length;_e<De;_e++){const He=i.get(pe[_e]);He.__webglTexture===void 0&&(He.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&ee(C)===!1){const pe=oe?T:[T];G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<pe.length;_e++){const De=pe[_e];G.__webglColorRenderbuffer[_e]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);const He=s.convert(De.format,De.colorSpace),ne=s.convert(De.type),nt=x(De.internalFormat,He,ne,De.colorSpace,C.isXRRenderTarget===!0),$e=Te(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,nt,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),we(G.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),q(t.TEXTURE_CUBE_MAP,T,xe);for(let pe=0;pe<6;pe++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)de(G.__webglFramebuffer[pe][_e],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else de(G.__webglFramebuffer[pe],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(T,xe)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(oe){const pe=C.texture;for(let _e=0,De=pe.length;_e<De;_e++){const He=pe[_e],ne=i.get(He);n.bindTexture(t.TEXTURE_2D,ne.__webglTexture),q(t.TEXTURE_2D,He,xe),de(G.__webglFramebuffer,C,He,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,0),g(He,xe)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?pe=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(pe,te.__webglTexture),q(pe,T,xe),a&&T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)de(G.__webglFramebuffer[_e],C,T,t.COLOR_ATTACHMENT0,pe,_e);else de(G.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,pe,0);g(T,xe)&&v(pe),n.unbindTexture()}C.depthBuffer&&Me(C)}function It(C){const T=m(C)||a,G=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let te=0,ie=G.length;te<ie;te++){const oe=G[te];if(g(oe,T)){const xe=C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,pe=i.get(oe).__webglTexture;n.bindTexture(xe,pe),v(xe),n.unbindTexture()}}}function Ee(C){if(a&&C.samples>0&&ee(C)===!1){const T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],G=C.width,te=C.height;let ie=t.COLOR_BUFFER_BIT;const oe=[],xe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(C),_e=C.isWebGLMultipleRenderTargets===!0;if(_e)for(let De=0;De<T.length;De++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<T.length;De++){oe.push(t.COLOR_ATTACHMENT0+De),C.depthBuffer&&oe.push(xe);const He=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(He===!1&&(C.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),_e&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[De]),He===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[xe]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[xe])),_e){const ne=i.get(T[De]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,G,te,0,0,G,te,ie,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,oe)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<T.length;De++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,pe.__webglColorRenderbuffer[De]);const He=i.get(T[De]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,He,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function Te(C){return Math.min(r.maxSamples,C.samples)}function ee(C){const T=i.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Pe(C,T){const G=C.colorSpace,te=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Mf||G!==Gi&&G!==Vn&&(it.getTransfer(G)===ut?a===!1?e.has("EXT_sRGB")===!0&&te===ri?(C.format=Mf,C.minFilter=kn,C.generateMipmaps=!1):T=K_.sRGBToLinear(T):(te!==ri||ie!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}this.allocateTextureUnit=L,this.resetTextureUnits=Q,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=U,this.setTextureCube=B,this.rebindTextures=Ye,this.setupRenderTarget=H,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ee}function KA(t,e,n){const i=n.isWebGL2;function r(s,o=Vn){let a;const l=it.getTransfer(o);if(s===gr)return t.UNSIGNED_BYTE;if(s===B_)return t.UNSIGNED_SHORT_4_4_4_4;if(s===H_)return t.UNSIGNED_SHORT_5_5_5_1;if(s===_M)return t.BYTE;if(s===yM)return t.SHORT;if(s===Nh)return t.UNSIGNED_SHORT;if(s===z_)return t.INT;if(s===ir)return t.UNSIGNED_INT;if(s===rr)return t.FLOAT;if(s===ga)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===xM)return t.ALPHA;if(s===ri)return t.RGBA;if(s===SM)return t.LUMINANCE;if(s===MM)return t.LUMINANCE_ALPHA;if(s===Gr)return t.DEPTH_COMPONENT;if(s===eo)return t.DEPTH_STENCIL;if(s===Mf)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===EM)return t.RED;if(s===V_)return t.RED_INTEGER;if(s===wM)return t.RG;if(s===G_)return t.RG_INTEGER;if(s===W_)return t.RGBA_INTEGER;if(s===Nu||s===Uu||s===Ou||s===Fu)if(l===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Nu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ou)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Nu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ou)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Tm||s===bm||s===Am||s===Rm)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Tm)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===bm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Am)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Rm)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===j_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Cm||s===Pm)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Cm)return l===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Pm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Lm||s===Dm||s===Im||s===Nm||s===Um||s===Om||s===Fm||s===km||s===zm||s===Bm||s===Hm||s===Vm||s===Gm||s===Wm)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Lm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Dm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Im)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Nm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Um)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Om)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Fm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===km)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===zm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Bm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Hm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Vm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Gm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wm)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ku||s===jm||s===Xm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===ku)return l===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===jm)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Xm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===TM||s===qm||s===$m||s===Ym)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===ku)return a.COMPRESSED_RED_RGTC1_EXT;if(s===qm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===$m)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ym)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Vr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class ZA extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pi extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const JA={type:"move"};class ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=n.getJointPose(y,i),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class QA extends co{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,_=null;const y=n.getContextAttributes();let m=null,d=null;const g=[],v=[],x=new Xe;let A=null;const M=new zn;M.layers.enable(1),M.viewport=new kt;const w=new zn;w.layers.enable(2),w.viewport=new kt;const P=[M,w],S=new ZA;S.layers.enable(1),S.layers.enable(2);let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=g[q];return J===void 0&&(J=new ad,g[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=g[q];return J===void 0&&(J=new ad,g[q]=J),J.getGripSpace()},this.getHand=function(q){let J=g[q];return J===void 0&&(J=new ad,g[q]=J),J.getHandSpace()};function V(q){const J=v.indexOf(q.inputSource);if(J===-1)return;const ue=g[J];ue!==void 0&&(ue.update(q.inputSource,q.frame,c||o),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function Q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",L);for(let q=0;q<g.length;q++){const J=v[q];J!==null&&(v[q]=null,g[q].disconnect(J))}E=null,O=null,e.setRenderTarget(m),p=null,h=null,f=null,r=null,d=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Zr(p.framebufferWidth,p.framebufferHeight,{format:ri,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let J=null,ue=null,se=null;y.depth&&(se=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=y.stencil?eo:Gr,ue=y.stencil?Vr:ir);const de={colorFormat:n.RGBA8,depthFormat:se,scaleFactor:s};f=new XRWebGLBinding(r,n),h=f.createProjectionLayer(de),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),d=new Zr(h.textureWidth,h.textureHeight,{format:ri,type:gr,depthTexture:new ay(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const we=e.properties.get(d);we.__ignoreDepthValues=h.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function L(q){for(let J=0;J<q.removed.length;J++){const ue=q.removed[J],se=v.indexOf(ue);se>=0&&(v[se]=null,g[se].disconnect(ue))}for(let J=0;J<q.added.length;J++){const ue=q.added[J];let se=v.indexOf(ue);if(se===-1){for(let we=0;we<g.length;we++)if(we>=v.length){v.push(ue),se=we;break}else if(v[we]===null){v[we]=ue,se=we;break}if(se===-1)break}const de=g[se];de&&de.connect(ue)}}const k=new N,X=new N;function K(q,J,ue){k.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(ue.matrixWorld);const se=k.distanceTo(X),de=J.projectionMatrix.elements,we=ue.projectionMatrix.elements,Ae=de[14]/(de[10]-1),Me=de[14]/(de[10]+1),Ye=(de[9]+1)/de[5],H=(de[9]-1)/de[5],It=(de[8]-1)/de[0],Ee=(we[8]+1)/we[0],Te=Ae*It,ee=Ae*Ee,qe=se/(-It+Ee),Pe=qe*-It;J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pe),q.translateZ(qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const C=Ae+qe,T=Me+qe,G=Te-Pe,te=ee+(se-Pe),ie=Ye*Me/T*C,oe=H*Me/T*C;q.projectionMatrix.makePerspective(G,te,ie,oe,C,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function U(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;S.near=w.near=M.near=q.near,S.far=w.far=M.far=q.far,(E!==S.near||O!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,O=S.far);const J=q.parent,ue=S.cameras;U(S,J);for(let se=0;se<ue.length;se++)U(ue[se],J);ue.length===2?K(S,M,w):S.projectionMatrix.copy(M.projectionMatrix),B(q,S,J)};function B(q,J,ue){ue===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=va*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let z=null;function Y(q,J){if(u=J.getViewerPose(c||o),_=J,u!==null){const ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let se=!1;ue.length!==S.cameras.length&&(S.cameras.length=0,se=!0);for(let de=0;de<ue.length;de++){const we=ue[de];let Ae=null;if(p!==null)Ae=p.getViewport(we);else{const Ye=f.getViewSubImage(h,we);Ae=Ye.viewport,de===0&&(e.setRenderTargetTextures(d,Ye.colorTexture,h.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(d))}let Me=P[de];Me===void 0&&(Me=new zn,Me.layers.enable(de),Me.viewport=new kt,P[de]=Me),Me.matrix.fromArray(we.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(we.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),de===0&&(S.matrix.copy(Me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),se===!0&&S.cameras.push(Me)}}for(let ue=0;ue<g.length;ue++){const se=v[ue],de=g[ue];se!==null&&de!==void 0&&de.update(se,J,c||o)}z&&z(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),_=null}const Z=new sy;Z.setAnimationLoop(Y),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}}function eR(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ny(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,g,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),_(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),y(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,g,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const g=e.get(d).envMap;if(g&&(m.envMap.value=g,m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const v=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,n(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,g,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=v*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,g){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const g=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tR(t,e,n,i){let r={},s={},o=[];const a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(g,v){const x=v.program;i.uniformBlockBinding(g,x)}function c(g,v){let x=r[g.id];x===void 0&&(_(g),x=u(g),r[g.id]=x,g.addEventListener("dispose",m));const A=v.program;i.updateUBOMapping(g,A);const M=e.render.frame;s[g.id]!==M&&(h(g),s[g.id]=M)}function u(g){const v=f();g.__bindingPointIndex=v;const x=t.createBuffer(),A=g.__size,M=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,A,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,x),x}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(g){const v=r[g.id],x=g.uniforms,A=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let M=0,w=x.length;M<w;M++){const P=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,E=P.length;S<E;S++){const O=P[S];if(p(O,M,S,A)===!0){const V=O.__offset,Q=Array.isArray(O.value)?O.value:[O.value];let L=0;for(let k=0;k<Q.length;k++){const X=Q[k],K=y(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,V+L,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,V,O.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,v,x,A){const M=g.value,w=v+"_"+x;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{const P=A[w];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return A[w]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function _(g){const v=g.uniforms;let x=0;const A=16;for(let w=0,P=v.length;w<P;w++){const S=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,O=S.length;E<O;E++){const V=S[E],Q=Array.isArray(V.value)?V.value:[V.value];for(let L=0,k=Q.length;L<k;L++){const X=Q[L],K=y(X),U=x%A;U!==0&&A-U<K.boundary&&(x+=A-U),V.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=K.storage}}}const M=x%A;return M>0&&(x+=A-M),g.__size=x,g.__cache={},this}function y(g){const v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){const v=g.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class hy{constructor(e={}){const{canvas:n=ZM(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=o;const p=new Uint32Array(4),_=new Int32Array(4);let y=null,m=null;const d=[],g=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=mr,this.toneMappingExposure=1;const v=this;let x=!1,A=0,M=0,w=null,P=-1,S=null;const E=new kt,O=new kt;let V=null;const Q=new Ce(0);let L=0,k=n.width,X=n.height,K=1,U=null,B=null;const z=new kt(0,0,k,X),Y=new kt(0,0,k,X);let Z=!1;const q=new zh;let J=!1,ue=!1,se=null;const de=new At,we=new Xe,Ae=new N,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return w===null?K:1}let H=i;function It(R,F){for(let j=0;j<R.length;j++){const $=R[j],W=n.getContext($,F);if(W!==null)return W}return null}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ih}`),n.addEventListener("webglcontextlost",ae,!1),n.addEventListener("webglcontextrestored",D,!1),n.addEventListener("webglcontextcreationerror",fe,!1),H===null){const F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),H=It(F,R),H===null)throw It(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,Te,ee,qe,Pe,C,T,G,te,ie,oe,xe,pe,_e,De,He,ne,nt,$e,Ue,be,ye,ke,et;function vt(){Ee=new db(H),Te=new sb(H,Ee,e),Ee.init(Te),ye=new KA(H,Ee,Te),ee=new $A(H,Ee,Te),qe=new pb(H),Pe=new NA,C=new YA(H,Ee,ee,Pe,Te,ye,qe),T=new ab(v),G=new ub(v),te=new ME(H,Te),ke=new ib(H,Ee,te,Te),ie=new fb(H,te,qe,ke),oe=new _b(H,ie,te,qe),$e=new vb(H,Te,C),He=new ob(Pe),xe=new IA(v,T,G,Ee,Te,ke,He),pe=new eR(v,Pe),_e=new OA,De=new VA(Ee,Te),nt=new nb(v,T,G,ee,oe,h,l),ne=new qA(v,oe,Te),et=new tR(H,qe,Te,ee),Ue=new rb(H,Ee,qe,Te),be=new hb(H,Ee,qe,Te),qe.programs=xe.programs,v.capabilities=Te,v.extensions=Ee,v.properties=Pe,v.renderLists=_e,v.shadowMap=ne,v.state=ee,v.info=qe}vt();const Ge=new QA(v,H);this.xr=Ge,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(k,X,!1))},this.getSize=function(R){return R.set(k,X)},this.setSize=function(R,F,j=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,X=F,n.width=Math.floor(R*K),n.height=Math.floor(F*K),j===!0&&(n.style.width=R+"px",n.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(k*K,X*K).floor()},this.setDrawingBufferSize=function(R,F,j){k=R,X=F,K=j,n.width=Math.floor(R*j),n.height=Math.floor(F*j),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,F,j,$){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,F,j,$),ee.viewport(E.copy(z).multiplyScalar(K).floor())},this.getScissor=function(R){return R.copy(Y)},this.setScissor=function(R,F,j,$){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,F,j,$),ee.scissor(O.copy(Y).multiplyScalar(K).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(R){ee.setScissorTest(Z=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){B=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(R=!0,F=!0,j=!0){let $=0;if(R){let W=!1;if(w!==null){const ge=w.texture.format;W=ge===W_||ge===G_||ge===V_}if(W){const ge=w.texture.type,Se=ge===gr||ge===ir||ge===Nh||ge===Vr||ge===B_||ge===H_,Le=nt.getClearColor(),Ne=nt.getClearAlpha(),Ve=Le.r,Oe=Le.g,Fe=Le.b;Se?(p[0]=Ve,p[1]=Oe,p[2]=Fe,p[3]=Ne,H.clearBufferuiv(H.COLOR,0,p)):(_[0]=Ve,_[1]=Oe,_[2]=Fe,_[3]=Ne,H.clearBufferiv(H.COLOR,0,_))}else $|=H.COLOR_BUFFER_BIT}F&&($|=H.DEPTH_BUFFER_BIT),j&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ae,!1),n.removeEventListener("webglcontextrestored",D,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),De.dispose(),Pe.dispose(),T.dispose(),G.dispose(),oe.dispose(),ke.dispose(),et.dispose(),xe.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",sn),Ge.removeEventListener("sessionend",ot),se&&(se.dispose(),se=null),on.stop()};function ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const R=qe.autoReset,F=ne.enabled,j=ne.autoUpdate,$=ne.needsUpdate,W=ne.type;vt(),qe.autoReset=R,ne.enabled=F,ne.autoUpdate=j,ne.needsUpdate=$,ne.type=W}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){const F=R.target;F.removeEventListener("dispose",he),Ie(F)}function Ie(R){Re(R),Pe.remove(R)}function Re(R){const F=Pe.get(R).programs;F!==void 0&&(F.forEach(function(j){xe.releaseProgram(j)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,j,$,W,ge){F===null&&(F=Me);const Se=W.isMesh&&W.matrixWorld.determinant()<0,Le=sx(R,F,j,$,W);ee.setMaterial($,Se);let Ne=j.index,Ve=1;if($.wireframe===!0){if(Ne=ie.getWireframeAttribute(j),Ne===void 0)return;Ve=2}const Oe=j.drawRange,Fe=j.attributes.position;let xt=Oe.start*Ve,Tn=(Oe.start+Oe.count)*Ve;ge!==null&&(xt=Math.max(xt,ge.start*Ve),Tn=Math.min(Tn,(ge.start+ge.count)*Ve)),Ne!==null?(xt=Math.max(xt,0),Tn=Math.min(Tn,Ne.count)):Fe!=null&&(xt=Math.max(xt,0),Tn=Math.min(Tn,Fe.count));const Ut=Tn-xt;if(Ut<0||Ut===1/0)return;ke.setup(W,$,Le,j,Ne);let yi,ht=Ue;if(Ne!==null&&(yi=te.get(Ne),ht=be,ht.setIndex(yi)),W.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*Ye()),ht.setMode(H.LINES)):ht.setMode(H.TRIANGLES);else if(W.isLine){let We=$.linewidth;We===void 0&&(We=1),ee.setLineWidth(We*Ye()),W.isLineSegments?ht.setMode(H.LINES):W.isLineLoop?ht.setMode(H.LINE_LOOP):ht.setMode(H.LINE_STRIP)}else W.isPoints?ht.setMode(H.POINTS):W.isSprite&&ht.setMode(H.TRIANGLES);if(W.isBatchedMesh)ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ht.renderInstances(xt,Ut,W.count);else if(j.isInstancedBufferGeometry){const We=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,iu=Math.min(j.instanceCount,We);ht.renderInstances(xt,Ut,iu)}else ht.render(xt,Ut)};function rt(R,F,j){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Da(R,F,j),R.side=Vi,R.needsUpdate=!0,Da(R,F,j),R.side=Hn):Da(R,F,j)}this.compile=function(R,F,j=null){j===null&&(j=R),m=De.get(j),m.init(),g.push(m),j.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),R!==j&&R.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(v._useLegacyLights);const $=new Set;return R.traverse(function(W){const ge=W.material;if(ge)if(Array.isArray(ge))for(let Se=0;Se<ge.length;Se++){const Le=ge[Se];rt(Le,j,W),$.add(Le)}else rt(ge,j,W),$.add(ge)}),g.pop(),m=null,$},this.compileAsync=function(R,F,j=null){const $=this.compile(R,F,j);return new Promise(W=>{function ge(){if($.forEach(function(Se){Pe.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){W(R);return}setTimeout(ge,10)}Ee.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let st=null;function Nt(R){st&&st(R)}function sn(){on.stop()}function ot(){on.start()}const on=new sy;on.setAnimationLoop(Nt),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(R){st=R,Ge.setAnimationLoop(R),R===null?on.stop():on.start()},Ge.addEventListener("sessionstart",sn),Ge.addEventListener("sessionend",ot),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(F),F=Ge.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,F,w),m=De.get(R,g.length),m.init(),g.push(m),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(de),ue=this.localClippingEnabled,J=He.init(this.clippingPlanes,ue),y=_e.get(R,d.length),y.init(),d.push(y),ci(R,F,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(U,B),this.info.render.frame++,J===!0&&He.beginShadows();const j=m.state.shadowsArray;if(ne.render(j,R,F),J===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(y,R),m.setupLights(v._useLegacyLights),F.isArrayCamera){const $=F.cameras;for(let W=0,ge=$.length;W<ge;W++){const Se=$[W];rp(y,R,Se,Se.viewport)}}else rp(y,R,F);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(v,R,F),ke.resetDefaultState(),P=-1,S=null,g.pop(),g.length>0?m=g[g.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function ci(R,F,j,$){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){$&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);const Se=oe.update(R),Le=R.material;Le.visible&&y.push(R,Se,Le,j,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){const Se=oe.update(R),Le=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ae.copy(Se.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Le)){const Ne=Se.groups;for(let Ve=0,Oe=Ne.length;Ve<Oe;Ve++){const Fe=Ne[Ve],xt=Le[Fe.materialIndex];xt&&xt.visible&&y.push(R,Se,xt,j,Ae.z,Fe)}}else Le.visible&&y.push(R,Se,Le,j,Ae.z,null)}}const ge=R.children;for(let Se=0,Le=ge.length;Se<Le;Se++)ci(ge[Se],F,j,$)}function rp(R,F,j,$){const W=R.opaque,ge=R.transmissive,Se=R.transparent;m.setupLightsView(j),J===!0&&He.setGlobalState(v.clippingPlanes,j),ge.length>0&&rx(W,ge,F,j),$&&ee.viewport(E.copy($)),W.length>0&&La(W,F,j),ge.length>0&&La(ge,F,j),Se.length>0&&La(Se,F,j),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function rx(R,F,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;const ge=Te.isWebGL2;se===null&&(se=new Zr(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")?ga:gr,minFilter:ma,samples:ge?4:0})),v.getDrawingBufferSize(we),ge?se.setSize(we.x,we.y):se.setSize(bc(we.x),bc(we.y));const Se=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(Q),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();const Le=v.toneMapping;v.toneMapping=mr,La(R,j,$),C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se);let Ne=!1;for(let Ve=0,Oe=F.length;Ve<Oe;Ve++){const Fe=F[Ve],xt=Fe.object,Tn=Fe.geometry,Ut=Fe.material,yi=Fe.group;if(Ut.side===Hn&&xt.layers.test($.layers)){const ht=Ut.side;Ut.side=fn,Ut.needsUpdate=!0,sp(xt,j,$,Tn,Ut,yi),Ut.side=ht,Ut.needsUpdate=!0,Ne=!0}}Ne===!0&&(C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se)),v.setRenderTarget(Se),v.setClearColor(Q,L),v.toneMapping=Le}function La(R,F,j){const $=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ge=R.length;W<ge;W++){const Se=R[W],Le=Se.object,Ne=Se.geometry,Ve=$===null?Se.material:$,Oe=Se.group;Le.layers.test(j.layers)&&sp(Le,F,j,Ne,Ve,Oe)}}function sp(R,F,j,$,W,ge){R.onBeforeRender(v,F,j,$,W,ge),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,F,j,$,R,ge),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,v.renderBufferDirect(j,F,$,W,R,ge),W.side=Vi,W.needsUpdate=!0,v.renderBufferDirect(j,F,$,W,R,ge),W.side=Hn):v.renderBufferDirect(j,F,$,W,R,ge),R.onAfterRender(v,F,j,$,W,ge)}function Da(R,F,j){F.isScene!==!0&&(F=Me);const $=Pe.get(R),W=m.state.lights,ge=m.state.shadowsArray,Se=W.state.version,Le=xe.getParameters(R,W.state,ge,F,j),Ne=xe.getProgramCacheKey(Le);let Ve=$.programs;$.environment=R.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(R.isMeshStandardMaterial?G:T).get(R.envMap||$.environment),Ve===void 0&&(R.addEventListener("dispose",he),Ve=new Map,$.programs=Ve);let Oe=Ve.get(Ne);if(Oe!==void 0){if($.currentProgram===Oe&&$.lightsStateVersion===Se)return ap(R,Le),Oe}else Le.uniforms=xe.getUniforms(R),R.onBuild(j,Le,v),R.onBeforeCompile(Le,v),Oe=xe.acquireProgram(Le,Ne),Ve.set(Ne,Oe),$.uniforms=Le.uniforms;const Fe=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=He.uniform),ap(R,Le),$.needsLights=ax(R),$.lightsStateVersion=Se,$.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Oe,$.uniformsList=null,Oe}function op(R){if(R.uniformsList===null){const F=R.currentProgram.getUniforms();R.uniformsList=Hl.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function ap(R,F){const j=Pe.get(R);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function sx(R,F,j,$,W){F.isScene!==!0&&(F=Me),C.resetTextureUnits();const ge=F.fog,Se=$.isMeshStandardMaterial?F.environment:null,Le=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Gi,Ne=($.isMeshStandardMaterial?G:T).get($.envMap||Se),Ve=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Oe=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Fe=!!j.morphAttributes.position,xt=!!j.morphAttributes.normal,Tn=!!j.morphAttributes.color;let Ut=mr;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ut=v.toneMapping);const yi=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ht=yi!==void 0?yi.length:0,We=Pe.get($),iu=m.state.lights;if(J===!0&&(ue===!0||R!==S)){const Nn=R===S&&$.id===P;He.setState($,R,Nn)}let _t=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==iu.state.version||We.outputColorSpace!==Le||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||We.envMap!==Ne||$.fog===!0&&We.fog!==ge||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==He.numPlanes||We.numIntersection!==He.numIntersection)||We.vertexAlphas!==Ve||We.vertexTangents!==Oe||We.morphTargets!==Fe||We.morphNormals!==xt||We.morphColors!==Tn||We.toneMapping!==Ut||Te.isWebGL2===!0&&We.morphTargetsCount!==ht)&&(_t=!0):(_t=!0,We.__version=$.version);let wr=We.currentProgram;_t===!0&&(wr=Da($,F,W));let lp=!1,vo=!1,ru=!1;const $t=wr.getUniforms(),Tr=We.uniforms;if(ee.useProgram(wr.program)&&(lp=!0,vo=!0,ru=!0),$.id!==P&&(P=$.id,vo=!0),lp||S!==R){$t.setValue(H,"projectionMatrix",R.projectionMatrix),$t.setValue(H,"viewMatrix",R.matrixWorldInverse);const Nn=$t.map.cameraPosition;Nn!==void 0&&Nn.setValue(H,Ae.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&$t.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&$t.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,vo=!0,ru=!0)}if(W.isSkinnedMesh){$t.setOptional(H,W,"bindMatrix"),$t.setOptional(H,W,"bindMatrixInverse");const Nn=W.skeleton;Nn&&(Te.floatVertexTextures?(Nn.boneTexture===null&&Nn.computeBoneTexture(),$t.setValue(H,"boneTexture",Nn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&($t.setOptional(H,W,"batchingTexture"),$t.setValue(H,"batchingTexture",W._matricesTexture,C));const su=j.morphAttributes;if((su.position!==void 0||su.normal!==void 0||su.color!==void 0&&Te.isWebGL2===!0)&&$e.update(W,j,wr),(vo||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,$t.setValue(H,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tr.envMap.value=Ne,Tr.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),vo&&($t.setValue(H,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&ox(Tr,ru),ge&&$.fog===!0&&pe.refreshFogUniforms(Tr,ge),pe.refreshMaterialUniforms(Tr,$,K,X,se),Hl.upload(H,op(We),Tr,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Hl.upload(H,op(We),Tr,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&$t.setValue(H,"center",W.center),$t.setValue(H,"modelViewMatrix",W.modelViewMatrix),$t.setValue(H,"normalMatrix",W.normalMatrix),$t.setValue(H,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Nn=$.uniformsGroups;for(let ou=0,lx=Nn.length;ou<lx;ou++)if(Te.isWebGL2){const cp=Nn[ou];et.update(cp,wr),et.bind(cp,wr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wr}function ox(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function ax(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,F,j){Pe.get(R.texture).__webglTexture=F,Pe.get(R.depthTexture).__webglTexture=j;const $=Pe.get(R);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=j===void 0,$.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,F){const j=Pe.get(R);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,j=0){w=R,A=F,M=j;let $=!0,W=null,ge=!1,Se=!1;if(R){const Ne=Pe.get(R);Ne.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(H.FRAMEBUFFER,null),$=!1):Ne.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ne.__hasExternalTextures&&C.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);const Oe=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?W=Oe[F][j]:W=Oe[F],ge=!0):Te.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?W=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[j]:W=Oe,E.copy(R.viewport),O.copy(R.scissor),V=R.scissorTest}else E.copy(z).multiplyScalar(K).floor(),O.copy(Y).multiplyScalar(K).floor(),V=Z;if(ee.bindFramebuffer(H.FRAMEBUFFER,W)&&Te.drawBuffers&&$&&ee.drawBuffers(R,W),ee.viewport(E),ee.scissor(O),ee.setScissorTest(V),ge){const Ne=Pe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ne.__webglTexture,j)}else if(Se){const Ne=Pe.get(R.texture),Ve=F||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.__webglTexture,j||0,Ve)}P=-1},this.readRenderTargetPixels=function(R,F,j,$,W,ge,Se){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Le=Le[Se]),Le){ee.bindFramebuffer(H.FRAMEBUFFER,Le);try{const Ne=R.texture,Ve=Ne.format,Oe=Ne.type;if(Ve!==ri&&ye.convert(Ve)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Fe=Oe===ga&&(Ee.has("EXT_color_buffer_half_float")||Te.isWebGL2&&Ee.has("EXT_color_buffer_float"));if(Oe!==gr&&ye.convert(Oe)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Oe===rr&&(Te.isWebGL2||Ee.has("OES_texture_float")||Ee.has("WEBGL_color_buffer_float")))&&!Fe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-$&&j>=0&&j<=R.height-W&&H.readPixels(F,j,$,W,ye.convert(Ve),ye.convert(Oe),ge)}finally{const Ne=w!==null?Pe.get(w).__webglFramebuffer:null;ee.bindFramebuffer(H.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(R,F,j=0){const $=Math.pow(2,-j),W=Math.floor(F.image.width*$),ge=Math.floor(F.image.height*$);C.setTexture2D(F,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,R.x,R.y,W,ge),ee.unbindTexture()},this.copyTextureToTexture=function(R,F,j,$=0){const W=F.image.width,ge=F.image.height,Se=ye.convert(j.format),Le=ye.convert(j.type);C.setTexture2D(j,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment),F.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,$,R.x,R.y,W,ge,Se,Le,F.image.data):F.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,$,R.x,R.y,F.mipmaps[0].width,F.mipmaps[0].height,Se,F.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,$,R.x,R.y,Se,Le,F.image),$===0&&j.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(R,F,j,$,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ge=R.max.x-R.min.x+1,Se=R.max.y-R.min.y+1,Le=R.max.z-R.min.z+1,Ne=ye.convert($.format),Ve=ye.convert($.type);let Oe;if($.isData3DTexture)C.setTexture3D($,0),Oe=H.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)C.setTexture2DArray($,0),Oe=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const Fe=H.getParameter(H.UNPACK_ROW_LENGTH),xt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Tn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ut=H.getParameter(H.UNPACK_SKIP_ROWS),yi=H.getParameter(H.UNPACK_SKIP_IMAGES),ht=j.isCompressedTexture?j.mipmaps[W]:j.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,ht.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,R.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,R.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,R.min.z),j.isDataTexture||j.isData3DTexture?H.texSubImage3D(Oe,W,F.x,F.y,F.z,ge,Se,Le,Ne,Ve,ht.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Oe,W,F.x,F.y,F.z,ge,Se,Le,Ne,ht.data)):H.texSubImage3D(Oe,W,F.x,F.y,F.z,ge,Se,Le,Ne,Ve,ht),H.pixelStorei(H.UNPACK_ROW_LENGTH,Fe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Tn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ut),H.pixelStorei(H.UNPACK_SKIP_IMAGES,yi),W===0&&$.generateMipmaps&&H.generateMipmap(Oe),ee.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){A=0,M=0,w=null,ee.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Uh?"display-p3":"srgb",n.unpackColorSpace=it.workingColorSpace===$c?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?Wr:X_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wr?Wt:Gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class nR extends hy{}nR.prototype.isWebGL1Renderer=!0;class iR extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class rR extends fo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kg=new At,Tf=new Fh,_l=new Yc,yl=new N;class Vl extends Bt{constructor(e=new wn,n=new rR){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=s,e.ray.intersectsSphere(_l)===!1)return;kg.copy(r).invert(),Tf.copy(e.ray).applyMatrix4(kg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=h,y=p;_<y;_++){const m=c.getX(_);yl.fromBufferAttribute(f,m),zg(yl,m,l,r,e,n,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=h,y=p;_<y;_++)yl.fromBufferAttribute(f,_),zg(yl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zg(t,e,n,i,r,s,o){const a=Tf.distanceSqToPoint(t);if(a<n){const l=new N;Tf.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class xl extends Mn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _a extends wn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let _=0;const y=[],m=i/2;let d=0;g(),o===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(p,2));function g(){const x=new N,A=new N;let M=0;const w=(n-e)/i;for(let P=0;P<=s;P++){const S=[],E=P/s,O=E*(n-e)+e;for(let V=0;V<=r;V++){const Q=V/r,L=Q*l+a,k=Math.sin(L),X=Math.cos(L);A.x=O*k,A.y=-E*i+m,A.z=O*X,f.push(A.x,A.y,A.z),x.set(k,w,X).normalize(),h.push(x.x,x.y,x.z),p.push(Q,1-E),S.push(_++)}y.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){const E=y[S][P],O=y[S+1][P],V=y[S+1][P+1],Q=y[S][P+1];u.push(E,O,Q),u.push(O,V,Q),M+=6}c.addGroup(d,M,0),d+=M}function v(x){const A=_,M=new Xe,w=new N;let P=0;const S=x===!0?e:n,E=x===!0?1:-1;for(let V=1;V<=r;V++)f.push(0,m*E,0),h.push(0,E,0),p.push(.5,.5),_++;const O=_;for(let V=0;V<=r;V++){const L=V/r*l+a,k=Math.cos(L),X=Math.sin(L);w.x=S*X,w.y=m*E,w.z=S*k,f.push(w.x,w.y,w.z),h.push(0,E,0),M.x=k*.5+.5,M.y=X*.5*E+.5,p.push(M.x,M.y),_++}for(let V=0;V<r;V++){const Q=A+V,L=O+V;x===!0?u.push(L,L+1,Q):u.push(L+1,L,Q),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ko extends _a{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ko(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hh extends wn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(s.slice(),3)),this.setAttribute("uv",new Pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const v=new N,x=new N,A=new N;for(let M=0;M<n.length;M+=3)p(n[M+0],v),p(n[M+1],x),p(n[M+2],A),l(v,x,A,g)}function l(g,v,x,A){const M=A+1,w=[];for(let P=0;P<=M;P++){w[P]=[];const S=g.clone().lerp(x,P/M),E=v.clone().lerp(x,P/M),O=M-P;for(let V=0;V<=O;V++)V===0&&P===M?w[P][V]=S:w[P][V]=S.clone().lerp(E,V/O)}for(let P=0;P<M;P++)for(let S=0;S<2*(M-P)-1;S++){const E=Math.floor(S/2);S%2===0?(h(w[P][E+1]),h(w[P+1][E]),h(w[P][E])):(h(w[P][E+1]),h(w[P+1][E+1]),h(w[P+1][E]))}}function c(g){const v=new N;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(g),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){const g=new N;for(let v=0;v<s.length;v+=3){g.x=s[v+0],g.y=s[v+1],g.z=s[v+2];const x=m(g)/2/Math.PI+.5,A=d(g)/Math.PI+.5;o.push(x,1-A)}_(),f()}function f(){for(let g=0;g<o.length;g+=6){const v=o[g+0],x=o[g+2],A=o[g+4],M=Math.max(v,x,A),w=Math.min(v,x,A);M>.9&&w<.1&&(v<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),A<.2&&(o[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function p(g,v){const x=g*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function _(){const g=new N,v=new N,x=new N,A=new N,M=new Xe,w=new Xe,P=new Xe;for(let S=0,E=0;S<s.length;S+=9,E+=6){g.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),M.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),A.copy(g).add(v).add(x).divideScalar(3);const O=m(A);y(M,E+0,g,O),y(w,E+2,v,O),y(P,E+4,x,O)}}function y(g,v,x,A){A<0&&g.x===1&&(o[v]=g.x-1),x.x===0&&x.z===0&&(o[v]=A/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hh(e.vertices,e.indices,e.radius,e.details)}}class Vh extends Hh{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Vh(e.radius,e.detail)}}class Gs extends wn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new N,h=new N,p=[],_=[],y=[],m=[];for(let d=0;d<=i;d++){const g=[],v=d/i;let x=0;d===0&&o===0?x=.5/n:d===i&&l===Math.PI&&(x=-.5/n);for(let A=0;A<=n;A++){const M=A/n;f.x=-e*Math.cos(r+M*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(r+M*s)*Math.sin(o+v*a),_.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(M+x,1-v),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const v=u[d][g+1],x=u[d][g],A=u[d+1][g],M=u[d+1][g+1];(d!==0||o>0)&&p.push(v,x,M),(d!==i-1||l<Math.PI)&&p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zo extends wn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new N,f=new N,h=new N;for(let p=0;p<=i;p++)for(let _=0;_<=r;_++){const y=_/r*s,m=p/i*Math.PI*2;f.x=(e+n*Math.cos(m))*Math.cos(y),f.y=(e+n*Math.cos(m))*Math.sin(y),f.z=n*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(_/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=r;_++){const y=(r+1)*p+_-1,m=(r+1)*(p-1)+_-1,d=(r+1)*(p-1)+_,g=(r+1)*p+_;o.push(y,m,g),o.push(m,d,g)}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ld extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q_,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gh extends Bt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}class sR extends Gh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const cd=new At,Bg=new N,Hg=new N;class oR{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zh,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Bg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bg),Hg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Hg),n.updateMatrixWorld(),cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class aR extends oR{constructor(){super(new oy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lR extends Gh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new aR}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cR extends Gh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class uR{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Vg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Vg(){return(typeof performance>"u"?Date:performance).now()}class py{constructor(e,n,i=0,r=1/0){this.ray=new Fh(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new kh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(e,n=!0,i=[]){return bf(e,this,i,n),i.sort(Gg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)bf(e[r],this,i,n);return i.sort(Gg),i}}function Gg(t,e){return t.distance-e.distance}function bf(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),i===!0){const r=t.children;for(let s=0,o=r.length;s<o;s++)bf(r[s],e,n,!0)}}class dR{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);const Gl={G:66743e-15,g0:9.80665,AU:149597870700,SOLAR_MASS:1989e27},at=class at{constructor(e=0,n=0,i=0){le(this,"x");le(this,"y");le(this,"z");this.x=e,this.y=n,this.z=i}static fromArray(e){return new at(e[0],e[1],e[2])}static fromObject(e){return new at(e.x,e.y,e.z)}add(e){return new at(this.x+e.x,this.y+e.y,this.z+e.z)}addInPlace(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}subtract(e){return new at(this.x-e.x,this.y-e.y,this.z-e.z)}subtractInPlace(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}multiplyScalar(e){return new at(this.x*e,this.y*e,this.z*e)}multiplyScalarInPlace(e){return this.x*=e,this.y*=e,this.z*=e,this}multiply(e){return new at(this.x*e.x,this.y*e.y,this.z*e.z)}divideScalar(e){if(e===0)throw new Error("Cannot divide by zero");return new at(this.x/e,this.y/e,this.z/e)}divideScalarInPlace(e){if(e===0)throw new Error("Cannot divide by zero");return this.x/=e,this.y/=e,this.z/=e,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}cross(e){return new at(this.y*e.z-this.z*e.y,this.z*e.x-this.x*e.z,this.x*e.y-this.y*e.x)}crossInPlace(e){const n=this.y*e.z-this.z*e.y,i=this.z*e.x-this.x*e.z,r=this.x*e.y-this.y*e.x;return this.x=n,this.y=i,this.z=r,this}lengthSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.lengthSquared())}distanceTo(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return Math.sqrt(n*n+i*i+r*r)}distanceSquaredTo(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}normalize(){const e=this.length();return e===0?new at(0,0,0):this.divideScalar(e)}normalizeInPlace(){const e=this.length();return e===0?this:this.divideScalarInPlace(e)}negate(){return new at(-this.x,-this.y,-this.z)}negateInPlace(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}clamp(e,n){return new at(Math.max(e,Math.min(n,this.x)),Math.max(e,Math.min(n,this.y)),Math.max(e,Math.min(n,this.z)))}lerp(e,n){return new at(this.x+(e.x-this.x)*n,this.y+(e.y-this.y)*n,this.z+(e.z-this.z)*n)}angleTo(e){const n=this.dot(e),i=this.length(),r=new at(e.x,e.y,e.z).length();if(i===0||r===0)return 0;const s=Math.max(-1,Math.min(1,n/(i*r)));return Math.acos(s)}clone(){return new at(this.x,this.y,this.z)}equals(e,n=1e-10){return Math.abs(this.x-e.x)<=n&&Math.abs(this.y-e.y)<=n&&Math.abs(this.z-e.z)<=n}toArray(){return[this.x,this.y,this.z]}toObject(){return{x:this.x,y:this.y,z:this.z}}toString(){return`Vec3(${this.x}, ${this.y}, ${this.z})`}};le(at,"ZERO",new at(0,0,0)),le(at,"ONE",new at(1,1,1)),le(at,"UNIT_X",new at(1,0,0)),le(at,"UNIT_Y",new at(0,1,0)),le(at,"UNIT_Z",new at(0,0,1));let Fi=at;const fR=1e-12,hR=100;function pR(t,e){if(e<0||e>=1)throw new Error("Eccentricity must be in range [0, 1) for elliptical orbits");if(e===0)return t;const n=io(t);let i;e<.8?i=n:i=Math.PI;for(let r=0;r<hR;r++){const s=i-e*Math.sin(i)-n,o=1-e*Math.cos(i);if(Math.abs(s)<fR)break;const a=s/o;i=i-a}return i}function mR(t,e){if(e===0)return t;const n=Math.cos(t),i=Math.sin(t),r=Math.atan2(Math.sqrt(1-e*e)*i,n-e);return io(r)}function gR(t,e){if(e===0)return t;const n=io(t),i=Math.cos(n),r=Math.sin(n),s=Math.atan2(Math.sqrt(1-e*e)*r,e+i);return io(s)}function vR(t,e){return io(t-e*Math.sin(t))}function _R(t,e){const n=gR(t,e);return vR(n,e)}function yR(t,e){const n=pR(t,e);return mR(n,e)}function xR(t,e){if(t<=0)throw new Error("Semi-major axis must be positive");return Math.sqrt(e/t**3)}function SR(t,e,n){const i="semiMajorAxis"in t?t.semiMajorAxis:t.a,r="eccentricity"in t?t.eccentricity:t.e,s="trueAnomaly"in t?t.trueAnomaly:t.nu,o=n,a="epoch"in t?t.epoch:0,l=e-a,c=xR(i,o),u=_R(s,r),f=io(u+c*l);return yR(f,r)}function MR(t,e,n){const i=ER(t),s=SR(t,e,n);return wR(i,s)}function ER(t){return"a"in t?t:{a:t.semiMajorAxis,e:t.eccentricity,i:t.inclination,raan:t.rightAscension,argp:t.argumentOfPeriapsis,nu:t.trueAnomaly}}function wR(t,e){const{a:n,e:i,i:r,raan:s,argp:o}=t,a=e,c=n*(1-i*i)/(1+i*Math.cos(a)),u=new Fi(c*Math.cos(a),c*Math.sin(a),0);return TR(u,s,o,r)}function TR(t,e,n,i){const r=Math.cos(e),s=Math.sin(e),o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=r*o-s*a*l,f=-r*a-s*o*l,h=s*c,p=s*o+r*a*l,_=-s*a+r*o*l,y=-r*c,m=a*c,d=o*c,g=l;return new Fi(u*t.x+f*t.y+h*t.z,p*t.x+_*t.y+y*t.z,m*t.x+d*t.y+g*t.z)}function io(t){let e=t%(2*Math.PI);return e<0&&(e+=2*Math.PI),e}const{g0:Wh}=Gl;function bR(t,e,n){if(t<=0)throw new Error("Specific impulse must be positive");if(e<=0||n<=0)throw new Error("Masses must be positive");if(n>e)throw new Error("Final mass cannot exceed initial mass");return t*Wh*Math.log(e/n)}function AR(t,e){if(t<=0)throw new Error("Thrust must be positive");if(e<=0)throw new Error("Specific impulse must be positive");return t/(e*Wh)}function my(t,e,n){if(n<0)throw new Error("Duration cannot be negative");if(n===0)return{...t};const i=e.normalize();if(i.length()===0)return{...t};const r=AR(t.thrust,t.specificImpulse),s=r*n;if(s>t.fuelMass){const h=t.fuelMass/r;return my(t,e,h)}const o=t.mass,a=o-s,c=t.specificImpulse*Wh*Math.log(o/a),u=i.multiplyScalar(c),f=new Fi(t.velocity.x+u.x,t.velocity.y+u.y,t.velocity.z+u.z);return{position:{...t.position},velocity:f.toObject(),mass:a,dryMass:t.dryMass,fuelMass:t.fuelMass-s,specificImpulse:t.specificImpulse,thrust:t.thrust,orientation:{...t.orientation},time:t.time+n}}function Wg(t,e,n){const i=n+e;return bR(t,i,n)}const Ti=0x6da012f95c9e88,bi=1e-13,Ht=1e-9;class RR{constructor(e={x:0,y:0,z:0},n={x:0,y:0,z:0}){le(this,"playerGalaxyCoordinate");le(this,"playerLocalOffset");this.playerGalaxyCoordinate={...e},this.playerLocalOffset={...n}}updatePlayerPosition(e,n){this.playerGalaxyCoordinate={...e},this.playerLocalOffset={...n}}galaxyToLocal(e,n={x:0,y:0,z:0}){const i={x:e.x-this.playerGalaxyCoordinate.x,y:e.y-this.playerGalaxyCoordinate.y,z:e.z-this.playerGalaxyCoordinate.z};return{x:i.x*Ti*bi+n.x*bi-this.playerLocalOffset.x,y:i.y*Ti*bi+n.y*bi-this.playerLocalOffset.y,z:i.z*Ti*bi+n.z*bi-this.playerLocalOffset.z}}localToGalaxy(e){const n=(e.x+this.playerLocalOffset.x)/bi,i=(e.y+this.playerLocalOffset.y)/bi,r=(e.z+this.playerLocalOffset.z)/bi,s=Math.floor(n/Ti),o=Math.floor(i/Ti),a=Math.floor(r/Ti);return{galaxyCoord:{x:s+this.playerGalaxyCoordinate.x,y:o+this.playerGalaxyCoordinate.y,z:a+this.playerGalaxyCoordinate.z},worldOffset:{x:n-s*Ti,y:i-o*Ti,z:r-a*Ti}}}starIndexToLocalPosition(e){return this.galaxyToLocal(this.playerGalaxyCoordinate,e.position)}planetOrbitPosition(e,n,i){const r=Gl.SOLAR_MASS,s=Gl.G*r,o={semiMajorAxis:e.orbit.semiMajorAxis*Gl.AU,eccentricity:e.orbit.eccentricity,inclination:e.orbit.inclination,rightAscension:e.orbit.longitudeOfAscendingNode,argumentOfPeriapsis:e.orbit.argumentOfPeriapsis,trueAnomaly:e.orbit.trueAnomaly,centralMass:r,epoch:0},a=MR(o,i,s),l=new Fi(n.x+a.x,n.y+a.y,n.z+a.z);return this.galaxyToLocal(this.playerGalaxyCoordinate,l.toObject())}distanceToPoint(e){const n=e.x,i=e.y,r=e.z;return Math.sqrt(n*n+i*i+r*r)}getPlayerGalaxyCoordinate(){return{...this.playerGalaxyCoordinate}}getPlayerLocalOffset(){return{...this.playerLocalOffset}}}const jg=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,CR=`
  uniform vec3 uAtmosphereColor;
  uniform float uIntensity;
  uniform vec3 uCameraPosition;

  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDirection, normal), 0.0), 3.0);
    float rimLight = pow(1.0 - max(dot(viewDirection, normal), 0.0), 2.0);

    vec3 atmosphere = uAtmosphereColor * fresnel * uIntensity;
    atmosphere += uAtmosphereColor * rimLight * uIntensity * 0.5;

    float alpha = smoothstep(0.0, 0.6, fresnel);

    gl_FragColor = vec4(atmosphere, alpha);
  }
`,PR=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vElevation;
  varying float vBiomeIndex;

  uniform sampler2D uHeightMap;
  uniform float uHeightScale;
  uniform sampler2D uBiomeMap;

  void main() {
    vUv = uv;
    vNormal = normal;
    vPosition = position;

    vec4 heightData = texture2D(uHeightMap, uv);
    float elevation = heightData.r * 2.0 - 1.0;
    vElevation = elevation;

    vec4 biomeData = texture2D(uBiomeMap, uv);
    vBiomeIndex = floor(biomeData.r * 255.0 + 0.5);

    vec3 newPosition = position + normal * elevation * uHeightScale;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`,LR=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vElevation;
  varying float vBiomeIndex;

  uniform float uSeaLevel;
  uniform vec3 uLightDirection;
  uniform float uTime;
  uniform sampler2D uCloudTexture;

  const int BIOME_OCEAN = 0;
  const int BIOME_DESERT = 1;
  const int BIOME_FOREST = 2;
  const int BIOME_ICE = 3;
  const int BIOME_GRASSLAND = 4;
  const int BIOME_MOUNTAIN = 5;
  const int BIOME_TUNDRA = 6;
  const int BIOME_JUNGLE = 7;
  const int BIOME_VOLCANIC = 8;

  vec3 getBiomeColor(float biomeIdx, float elevation) {
    int idx = int(floor(biomeIdx + 0.5));

    vec3 color;

    if (idx == BIOME_OCEAN) {
      float depth = smoothstep(uSeaLevel, uSeaLevel - 0.5, elevation);
      color = mix(vec3(0.0, 0.2, 0.5), vec3(0.0, 0.5, 0.8), depth);
    } else if (idx == BIOME_DESERT) {
      color = mix(vec3(0.76, 0.70, 0.50), vec3(0.86, 0.80, 0.55), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_FOREST) {
      color = mix(vec3(0.1, 0.4, 0.15), vec3(0.2, 0.55, 0.2), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_ICE) {
      color = mix(vec3(0.85, 0.92, 0.98), vec3(0.95, 0.98, 1.0), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_GRASSLAND) {
      color = mix(vec3(0.4, 0.6, 0.2), vec3(0.55, 0.7, 0.3), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_MOUNTAIN) {
      float snow = smoothstep(0.5, 0.8, elevation);
      vec3 rock = vec3(0.4, 0.35, 0.32);
      vec3 snowColor = vec3(0.95, 0.95, 0.97);
      color = mix(rock, snowColor, snow);
    } else if (idx == BIOME_TUNDRA) {
      color = mix(vec3(0.5, 0.55, 0.45), vec3(0.7, 0.75, 0.7), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_JUNGLE) {
      color = mix(vec3(0.05, 0.35, 0.1), vec3(0.15, 0.5, 0.2), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_VOLCANIC) {
      float lava = smoothstep(0.0, 0.1, abs(elevation - 0.3));
      vec3 rock = vec3(0.15, 0.12, 0.1);
      vec3 lavaColor = vec3(1.0, 0.3, 0.0);
      color = mix(rock, lavaColor, 1.0 - lava);
    } else {
      color = vec3(0.5, 0.5, 0.5);
    }

    return color;
  }

  void main() {
    vec3 lightDir = normalize(uLightDirection);
    vec3 normal = normalize(vNormal);
    float diffuse = max(dot(normal, lightDir), 0.0);
    float ambient = 0.15;
    float lighting = ambient + diffuse * 0.85;

    vec3 biomeColor = getBiomeColor(vBiomeIndex, vElevation);

    if (vElevation < uSeaLevel && int(floor(vBiomeIndex + 0.5)) != BIOME_OCEAN) {
      float waterDepth = smoothstep(uSeaLevel, uSeaLevel - 0.2, vElevation);
      vec3 waterColor = mix(vec3(0.0, 0.3, 0.6), vec3(0.0, 0.5, 0.8), waterDepth);
      biomeColor = mix(biomeColor, waterColor, waterDepth);
    }

    vec2 cloudUv = vUv + vec2(uTime * 0.00002, uTime * 0.00001);
    float cloudMask = 0.0;
    vec3 finalColor = biomeColor * lighting;

    if (vElevation >= uSeaLevel) {
      cloudMask = texture2D(uCloudTexture, cloudUv).r * 0.3;
      finalColor = mix(finalColor, vec3(1.0, 1.0, 1.0), cloudMask);
    } else {
      vec2 waveOffset = vec2(sin(vUv.x * 100.0 + uTime * 0.001) * 0.001, cos(vUv.y * 100.0 + uTime * 0.001) * 0.001);
      float waveSpec = pow(max(dot(reflect(-lightDir, normal), normalize(vec3(0.0, 1.0, 0.0))), 0.0), 32.0);
      finalColor += vec3(0.4, 0.6, 0.8) * waveSpec * 0.3;
    }

    float fresnel = pow(1.0 - max(dot(normalize(-vPosition), normal), 0.0), 2.0);
    finalColor += vec3(0.2, 0.4, 0.6) * fresnel * 0.15;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,DR=`
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vSize;

  void main() {
    vColor = aColor;
    vSize = aSize;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`,IR=`
  varying vec3 vColor;
  varying float vSize;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);

    if (dist > 0.5) {
      discard;
    }

    float core = smoothstep(0.5, 0.0, dist);
    float glow = smoothstep(0.5, 0.15, dist);
    float outerGlow = smoothstep(0.5, 0.3, dist);

    vec3 coreColor = vec3(1.0, 1.0, 1.0) * core * 1.5;
    vec3 starColor = vColor * glow;
    vec3 glowColor = vColor * outerGlow * 0.5;

    vec3 finalColor = coreColor + starColor + glowColor;

    float alpha = smoothstep(0.5, 0.0, dist);

    gl_FragColor = vec4(finalColor, alpha);
  }
`,NR=`
  varying vec2 vUv;
  varying vec3 vNormal;

  uniform float uSize;

  void main() {
    vUv = uv;
    vNormal = normal;

    vec3 scale = position * uSize;

    vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mvPosition.xyz += scale.x * vec3(modelViewMatrix[0].x, modelViewMatrix[1].x, modelViewMatrix[2].x);
    mvPosition.xyz += scale.y * vec3(modelViewMatrix[0].y, modelViewMatrix[1].y, modelViewMatrix[2].y);

    gl_Position = projectionMatrix * mvPosition;
  }
`,UR=`
  varying vec2 vUv;
  varying vec3 vNormal;

  uniform vec3 uColor;
  uniform float uIntensity;

  void main() {
    vec2 center = vUv - vec2(0.5);
    float dist = length(center);

    if (dist > 0.5) {
      discard;
    }

    float core = smoothstep(0.5, 0.0, dist);
    float glow = exp(-dist * 6.0);

    vec3 coreColor = vec3(1.0, 1.0, 1.0) * pow(core, 2.0) * 2.0;
    vec3 starColor = uColor * glow * uIntensity;
    vec3 outerGlow = uColor * smoothstep(0.5, 0.2, dist) * 0.3;

    vec3 finalColor = coreColor + starColor + outerGlow;
    float alpha = smoothstep(0.5, 0.0, dist);

    gl_FragColor = vec4(finalColor, alpha);
  }
`,OR=`
  attribute float aRandom;

  varying float vRandom;
  varying float vAlpha;

  uniform float uTime;
  uniform float uIntensity;

  void main() {
    vRandom = aRandom;

    vec3 pos = position;

    float t = (uTime * 0.01 + aRandom) * 2.0;
    float noise = sin(t * 3.0) * 0.2 + cos(t * 5.0 + aRandom * 10.0) * 0.1;

    pos.x += (aRandom - 0.5) * noise * 2.0;
    pos.z += (aRandom - 0.5) * noise * 2.0;

    float stretch = uIntensity * (1.0 + noise * 0.3);
    pos.y *= stretch;

    vAlpha = 1.0 - smoothstep(0.0, 1.0, position.y / stretch);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,FR=`
  varying float vRandom;
  varying float vAlpha;

  uniform float uIntensity;

  void main() {
    float t = vAlpha;

    vec3 innerColor = vec3(1.0, 1.0, 0.8);
    vec3 midColor = vec3(1.0, 0.6, 0.1);
    vec3 outerColor = vec3(0.8, 0.2, 0.0);

    vec3 color;
    if (t > 0.7) {
      color = mix(midColor, innerColor, (t - 0.7) / 0.3);
    } else if (t > 0.3) {
      color = mix(outerColor, midColor, (t - 0.3) / 0.4);
    } else {
      color = outerColor * t / 0.3;
    }

    color *= uIntensity;

    float alpha = vAlpha * (0.5 + 0.5 * sin(vRandom * 20.0));

    gl_FragColor = vec4(color, alpha);
  }
`,kR=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zR=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  uniform vec3 uLightDirection;
  uniform float uTime;
  uniform vec3 uBandColor1;
  uniform vec3 uBandColor2;
  uniform vec3 uBandColor3;
  uniform float uBandFrequency;
  uniform float uBandSharpness;
  uniform float uStormIntensity;
  uniform vec2 uStormCenter;
  uniform float uStormSize;
  uniform float uRotationOffset;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }

    return value;
  }

  void main() {
    vec2 uv = vUv;
    uv.y += uRotationOffset * 0.00001;

    float lat = (uv.y - 0.5) * 3.14159;
    float latFactor = cos(lat);

    float bandTime = uTime * 0.00002;

    vec2 noiseUV1 = vec2(uv.x * 8.0 + bandTime * latFactor, uv.y * uBandFrequency);
    vec2 noiseUV2 = vec2(uv.x * 20.0 + bandTime * latFactor * 1.5, uv.y * uBandFrequency * 3.0);

    float bands1 = sin(uv.y * uBandFrequency * 3.14159 * 2.0 + fbm(noiseUV1) * 0.8);
    float bands2 = sin(uv.y * uBandFrequency * 7.0 + fbm(noiseUV2) * 0.5);

    float bandPattern = mix(bands1, bands2, 0.3);
    bandPattern = pow(abs(bandPattern), uBandSharpness);
    bandPattern = bandPattern * 0.5 + 0.5;

    float turbulence = fbm(vec2(uv.x * 15.0 + bandTime, uv.y * 8.0)) * 0.5 - 0.25;
    bandPattern = clamp(bandPattern + turbulence * 0.3, 0.0, 1.0);

    vec3 baseColor;
    if (bandPattern < 0.33) {
      baseColor = mix(uBandColor1, uBandColor2, bandPattern / 0.33);
    } else if (bandPattern < 0.66) {
      baseColor = mix(uBandColor2, uBandColor3, (bandPattern - 0.33) / 0.33);
    } else {
      baseColor = mix(uBandColor3, uBandColor1, (bandPattern - 0.66) / 0.34);
    }

    vec2 stormUV = uv - uStormCenter;
    stormUV.x *= 1.8;
    float stormDist = length(stormUV);

    float stormShape = 0.0;
    if (stormDist < uStormSize) {
      float normalizedDist = stormDist / uStormSize;
      float spiralAngle = atan(stormUV.y, stormUV.x) + normalizedDist * 8.0 - uTime * 0.0003;
      float spiral = sin(spiralAngle * 3.0) * 0.5 + 0.5;
      float edge = smoothstep(uStormSize, uStormSize * 0.3, stormDist);
      float center = smoothstep(uStormSize * 0.4, 0.0, stormDist);
      stormShape = (spiral * 0.6 + center * 0.4) * edge * uStormIntensity;
    }

    vec3 stormColor = mix(vec3(0.9, 0.3, 0.1), vec3(0.6, 0.1, 0.0), stormShape);
    baseColor = mix(baseColor, stormColor, stormShape);

    float swirlNoise = fbm(vec2(uv.x * 25.0 + bandTime * 2.0, uv.y * 12.0)) * 0.15;
    baseColor += vec3(swirlNoise * 0.3);

    vec3 lightDir = normalize(uLightDirection);
    vec3 normal = normalize(vNormal);
    float diffuse = max(dot(normal, lightDir), 0.0);
    float ambient = 0.1;
    float lighting = ambient + diffuse * 0.9;

    float lambert = dot(normal, lightDir);
    float terminator = smoothstep(-0.1, 0.1, lambert);
    vec3 twilightColor = mix(vec3(0.3, 0.1, 0.2), baseColor, terminator);

    vec3 finalColor = mix(twilightColor, baseColor, diffuse) * lighting;

    float fresnel = pow(1.0 - max(dot(normalize(-vPosition), normal), 0.0), 3.0);
    finalColor += uBandColor2 * fresnel * 0.2;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,BR=`
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;

  uniform vec3 uAtmosphereColor;
  uniform float uIntensity;
  uniform vec3 uCameraPosition;
  uniform float uTime;

  void main() {
    vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDirection, normal), 0.0), 2.5);
    float rimLight = pow(1.0 - max(dot(viewDirection, normal), 0.0), 1.5);

    float scanline = sin(vPosition.y * 20.0 + uTime * 0.001) * 0.5 + 0.5;
    float turbulence = scanline * 0.1;

    vec3 atmosphere = uAtmosphereColor * fresnel * (uIntensity + turbulence);
    atmosphere += uAtmosphereColor * rimLight * uIntensity * 0.4;

    float alpha = smoothstep(0.0, 0.5, fresnel) * uIntensity;

    gl_FragColor = vec4(atmosphere, alpha);
  }
`,Sl={O:new Ce(10203391),B:new Ce(11190271),A:new Ce(13293567),F:new Ce(16316415),G:new Ce(16774378),K:new Ce(16765601),M:new Ce(16755910)};class HR{constructor(e,n,i,r){le(this,"scene");le(this,"coordinateTransformer");le(this,"chunks");le(this,"starMaterial");le(this,"billboardMaterial");le(this,"chunkSize");le(this,"renderSettings");le(this,"galaxyStars");this.scene=e,this.coordinateTransformer=n,this.galaxyStars=i,this.chunks=new Map,this.chunkSize=50,this.renderSettings=r,this.starMaterial=new _n({vertexShader:DR,fragmentShader:IR,transparent:!0,depthWrite:!1,blending:xr}),this.billboardMaterial=new _n({vertexShader:NR,fragmentShader:UR,transparent:!0,depthWrite:!1,blending:xr,side:Hn,uniforms:{uColor:{value:new Ce(16777215)},uIntensity:{value:1.5},uSize:{value:5}}})}update(e,n){this.updateVisibleChunks(e),this.updateChunkPositions(),this.updateLOD(e,n)}updateVisibleChunks(e){const n=Math.floor(e.x/this.chunkSize),i=Math.floor(e.y/this.chunkSize),r=Math.floor(e.z/this.chunkSize),s=Math.ceil(this.renderSettings.renderDistance/this.chunkSize),o=new Set;for(let a=-s;a<=s;a++)for(let l=-s;l<=s;l++)for(let c=-s;c<=s;c++){const u=n+a,f=i+l,h=r+c,p=`${u},${f},${h}`;o.add(p),this.chunks.has(p)||this.loadChunk(p,u,f,h)}for(const[a,l]of this.chunks)o.has(a)||(this.unloadChunk(l),this.chunks.delete(a))}loadChunk(e,n,i,r){const s=n*this.chunkSize,o=i*this.chunkSize,a=r*this.chunkSize,l=s+this.chunkSize,c=o+this.chunkSize,u=a+this.chunkSize,f=[];for(const p of this.galaxyStars){const _=this.coordinateTransformer.starIndexToLocalPosition(p);_.x>=s&&_.x<l&&_.y>=o&&_.y<c&&_.z>=a&&_.z<u&&f.push(p)}if(f.length===0){this.chunks.set(e,{key:e,stars:[]});return}const h={key:e,stars:f,billboards:new Map};this.createChunkPoints(h),this.chunks.set(e,h)}createChunkPoints(e){const n=e.stars.length,i=new Float32Array(n*3),r=new Float32Array(n*3),s=new Float32Array(n);for(let l=0;l<n;l++){const c=e.stars[l],u=this.coordinateTransformer.starIndexToLocalPosition(c);i[l*3]=u.x,i[l*3+1]=u.y,i[l*3+2]=u.z;const f=Sl[c.spectralType]||Sl.G,h=Math.min(1.5,c.luminosity*.5+.5);r[l*3]=f.r*h,r[l*3+1]=f.g*h,r[l*3+2]=f.b*h;const p=Math.log10(c.radius+1)*.5+1;s[l]=p}const o=new wn;o.setAttribute("position",new hn(i,3)),o.setAttribute("aColor",new hn(r,3)),o.setAttribute("aSize",new hn(s,1));const a=new Vl(o,this.starMaterial);a.frustumCulled=!1,this.scene.add(a),e.points=a}createBillboard(e,n){const i=new no(1,1),r=Sl[e.spectralType]||Sl.G,s=this.billboardMaterial.clone();s.uniforms={uColor:{value:r.clone()},uIntensity:{value:Math.min(3,e.luminosity*.8+1)},uSize:{value:Math.log10(e.radius+1)*3+2}};const o=new Je(i,s);return o.position.set(n.x,n.y,n.z),o.frustumCulled=!1,this.scene.add(o),o}unloadChunk(e){if(e.points&&(this.scene.remove(e.points),e.points.geometry.dispose()),e.billboards){for(const n of e.billboards.values())this.scene.remove(n),n.geometry.dispose(),n.material.dispose();e.billboards.clear()}}updateChunkPositions(){for(const e of this.chunks.values()){if(!e.points)continue;const n=e.points.geometry.getAttribute("position"),i=n.array;for(let r=0;r<e.stars.length;r++){const s=e.stars[r],o=this.coordinateTransformer.starIndexToLocalPosition(s);i[r*3]=o.x,i[r*3+1]=o.y,i[r*3+2]=o.z}if(n.needsUpdate=!0,e.billboards)for(const r of e.stars){const s=e.billboards.get(r.id);if(s){const o=this.coordinateTransformer.starIndexToLocalPosition(r);s.position.set(o.x,o.y,o.z)}}}}updateLOD(e,n){for(const i of this.chunks.values())if(i.billboards)for(const r of i.stars){const s=this.coordinateTransformer.starIndexToLocalPosition(r),a=Math.sqrt(Math.pow(s.x-e.x,2)+Math.pow(s.y-e.y,2)+Math.pow(s.z-e.z,2))<this.renderSettings.starLODDistance,l=i.billboards.get(r.id);if(a&&!l){const c=this.createBillboard(r,s);i.billboards.set(r.id,c)}else!a&&l&&(this.scene.remove(l),l.geometry.dispose(),l.material.dispose(),i.billboards.delete(r.id))}}getStarAtScreenPosition(e,n,i,r,s){const o=e/r*2-1,a=-(n/s)*2+1,l=new py;l.setFromCamera(new Xe(o,a),i);let c=null,u=1/0;for(const f of this.chunks.values())for(const h of f.stars){const p=this.coordinateTransformer.starIndexToLocalPosition(h),_=new N(p.x,p.y,p.z),y=l.ray.distanceSqToPoint(_),m=Math.max(1,Math.log10(h.radius+1)*2);if(y<m*m&&y<u){const d=_.distanceTo(i.position);d<u&&(u=d,c=h)}}return c}dispose(){for(const e of this.chunks.values())this.unloadChunk(e);this.chunks.clear(),this.starMaterial.dispose(),this.billboardMaterial.dispose()}}class Pi{constructor(e){le(this,"state");this.state=e>>>0}nextUint(){this.state=this.state+1831565813>>>0;let e=this.state;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),(e^e>>>14)>>>0}next(){return this.nextUint()/4294967296}range(e,n){return e+this.next()*(n-e)}int(e,n){return e=Math.ceil(e),n=Math.floor(n),Math.floor(this.next()*(n-e+1))+e}pick(e){return e[this.int(0,e.length-1)]}weightedPick(e,n){const i=n.reduce((s,o)=>s+o,0);let r=this.next()*i;for(let s=0;s<e.length;s++)if(r-=n[s],r<=0)return e[s];return e[e.length-1]}boolean(e=.5){return this.next()<e}}function gy(t,e,n){let i=2166136261;return i^=t|0,i=Math.imul(i,16777619),i^=t>>>8|0,i=Math.imul(i,16777619),i^=t>>>16|0,i=Math.imul(i,16777619),i^=t>>>24|0,i=Math.imul(i,16777619),i^=e|0,i=Math.imul(i,16777619),i^=e>>>8|0,i=Math.imul(i,16777619),i^=e>>>16|0,i=Math.imul(i,16777619),i^=e>>>24|0,i=Math.imul(i,16777619),i^=n|0,i=Math.imul(i,16777619),i^=n>>>8|0,i=Math.imul(i,16777619),i^=n>>>16|0,i=Math.imul(i,16777619),i^=n>>>24|0,i=Math.imul(i,16777619),i^=i>>>16,i=Math.imul(i,2246822507),i^=i>>>13,i=Math.imul(i,3266489909),i^=i>>>16,i>>>0}function VR(t,e,n,i){let s=gy(t,e,n);return s^=i,s=Math.imul(s,16777619),s^=i>>>8|0,s=Math.imul(s,16777619),s^=i>>>16|0,s=Math.imul(s,16777619),s^=i>>>24|0,s=Math.imul(s,16777619),s^=s>>>16,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function GR(t){return gy(Math.floor(t.x),Math.floor(t.y),Math.floor(t.z))}function WR(t,e){return VR(Math.floor(t.x),Math.floor(t.y),Math.floor(t.z),e)}function Mt(t,e){let n=2166136261;return n^=t,n=Math.imul(n,16777619),n^=e,n=Math.imul(n,16777619),n^=n>>>16,n=Math.imul(n,2246822507),n^=n>>>13,n=Math.imul(n,3266489909),n^=n>>>16,n>>>0}function Ws(t){return new Pi(t)}const Zn=class Zn{constructor(e=1337){le(this,"perm");le(this,"permMod12");const n=new Uint8Array(256);for(let r=0;r<256;r++)n[r]=r;let i=e>>>0;for(let r=255;r>0;r--){i=i*1664525+1013904223>>>0;const s=i%(r+1),o=n[r];n[r]=n[s],n[s]=o}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=n[r&255],this.permMod12[r]=this.perm[r]%12}dot(e,n,i,r){return e[0]*n+e[1]*i+e[2]*r}noise3D(e,n,i){const r=Zn.F3,s=Zn.G3;let o,a,l,c;const u=(e+n+i)*r,f=Math.floor(e+u),h=Math.floor(n+u),p=Math.floor(i+u),_=(f+h+p)*s,y=f-_,m=h-_,d=p-_,g=e-y,v=n-m,x=i-d;let A,M,w,P,S,E;g>=v?v>=x?(A=1,M=0,w=0,P=1,S=1,E=0):g>=x?(A=1,M=0,w=0,P=1,S=0,E=1):(A=0,M=0,w=1,P=1,S=0,E=1):v<x?(A=0,M=0,w=1,P=0,S=1,E=1):g<x?(A=0,M=1,w=0,P=0,S=1,E=1):(A=0,M=1,w=0,P=1,S=1,E=0);const O=g-A+s,V=v-M+s,Q=x-w+s,L=g-P+2*s,k=v-S+2*s,X=x-E+2*s,K=g-1+3*s,U=v-1+3*s,B=x-1+3*s,z=f&255,Y=h&255,Z=p&255,q=this.permMod12[z+this.perm[Y+this.perm[Z]]],J=this.permMod12[z+A+this.perm[Y+M+this.perm[Z+w]]],ue=this.permMod12[z+P+this.perm[Y+S+this.perm[Z+E]]],se=this.permMod12[z+1+this.perm[Y+1+this.perm[Z+1]]];let de=.6-g*g-v*v-x*x;de<0?o=0:(de*=de,o=de*de*this.dot(Zn.GRAD3[q],g,v,x));let we=.6-O*O-V*V-Q*Q;we<0?a=0:(we*=we,a=we*we*this.dot(Zn.GRAD3[J],O,V,Q));let Ae=.6-L*L-k*k-X*X;Ae<0?l=0:(Ae*=Ae,l=Ae*Ae*this.dot(Zn.GRAD3[ue],L,k,X));let Me=.6-K*K-U*U-B*B;return Me<0?c=0:(Me*=Me,c=Me*Me*this.dot(Zn.GRAD3[se],K,U,B)),32*(o+a+l+c)}fbm3D(e,n,i,r=6,s=.5,o=2){let a=0,l=1,c=1,u=0;for(let f=0;f<r;f++)a+=this.noise3D(e*c,n*c,i*c)*l,u+=l,l*=s,c*=o;return a/u}ridged3D(e,n,i,r=6,s=.5,o=2){let a=0,l=1,c=1,u=0;for(let f=0;f<r;f++){const h=1-Math.abs(this.noise3D(e*c,n*c,i*c));a+=h*h*l,u+=l,l*=s,c*=o}return a/u*2-1}};le(Zn,"GRAD3",[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]]),le(Zn,"F3",1/3),le(Zn,"G3",1/6);let Af=Zn;function ud(t){return new Af(t)}const Xg=1347178068,jR=1297043278,XR=1096043855,qg=["Mer","Ven","Ter","Mar","Jov","Sat","Ura","Nep","Plu","Kepler","Gliese","Tau","Ceti","Erid","Aurig","Prox","Ara","Lup","Vul","Ael","Lyr","Vega"],qR=["a","b","c","d","e","f","g","h","Minor","Major","Prime","Secundus","Tertius","I","II","III","IV","V","Nova","Exo","Cryo","Pyro","Geo","Hydro"],dd=["Luna","Selene","Cynthia","Diana","Phoebe","Titania","Oberon","Ariel","Umbriel","Miranda","Triton","Nereid","Io","Europa","Ganymede","Callisto","Phobos","Deimos","Charon","Hydra","Nix","Kerberos","Styx","Himalia"];function $R(t,e,n){switch(t.int(0,3)){case 0:return`${e} ${String.fromCharCode(97+n)}`;case 1:return`${e}-${n+1}`;case 2:return`${t.pick(qg)}${t.pick(qR)}`;default:return`${t.pick(qg)} ${n+1}`}}function YR(t,e){return Math.sqrt(t*t*t/e)}function KR(t,e,n,i,r){let s;r==="gas_giant"||r==="ice_giant"?s=Math.pow(t.next(),6)*.12:s=Math.pow(t.next(),3)*.4;const o=i===0?t.range(0,.05):Math.pow(t.next(),2)*t.range(0,.3);return{semiMajorAxis:e,eccentricity:s,inclination:o,longitudeOfAscendingNode:t.range(0,Math.PI*2),argumentOfPeriapsis:t.range(0,Math.PI*2),trueAnomaly:t.range(0,Math.PI*2),orbitalPeriod:YR(e,n)}}function $g(t,e,n,i){const r=t*3828e23,s=e*1496e8,a=r/(4*Math.PI*s*s)*(1-n)/4;return Math.pow(a/567e-10,.25)*(1+i*.55)}function ZR(t,e,n){const i=t-273.15;let r;i<-100||i>150?r=0:r=Math.max(0,1-Math.abs(i-22)/100);let s=0;if(e){const a=e.pressure;a>.05&&a<60&&(s=(e.composition.Oxygen??0)/100>.15?.7:.2,s*=Math.max(0,1-Math.abs(Math.log10(Math.max(a,.001)))/1.5))}const o=n>.01?.5+n*.5:.1;return Math.max(0,Math.min(1,r*.45+s*.35+o*.2))}function JR(t,e,n,i,r){if(i>10)return e>n?t.boolean(.55)?"gas_giant":"ice_giant":"gas_giant";if(r<120)return"ice";if(r>700)return"lava";if(i>5)return t.boolean(.5)?"ice_giant":"terrestrial";if(r>220&&r<400&&e<n*.7){const s=t.next();return s<.35?"ocean":s<.75?"terrestrial":"rocky"}return r>400?"desert":t.boolean(.65)?"terrestrial":"rocky"}function QR(t,e,n,i){if(n<.05||i>1200||n<.25&&t.boolean(.5))return null;const r={};let s;switch(e){case"gas_giant":case"ice_giant":s=t.range(80,1500),r.Hydrogen=t.range(70,92),r.Helium=t.range(5,24),r.Methane=t.range(.2,4),r.Ammonia=t.range(.1,2);break;case"ocean":case"terrestrial":s=t.range(.25,3.5),r.Nitrogen=t.range(55,82),r.Oxygen=t.range(12,38),r.Argon=t.range(.3,2),r["Carbon Dioxide"]=t.range(.02,1.8),r["Water Vapor"]=t.range(.5,5);break;case"desert":s=t.range(.08,1.5),r["Carbon Dioxide"]=t.range(55,96),r.Nitrogen=t.range(2,38),r["Sulfur Dioxide"]=t.range(.1,4);break;case"ice":s=t.range(.03,.6),r.Nitrogen=t.range(45,82),r.Methane=t.range(4,18),r["Carbon Monoxide"]=t.range(2,12);break;case"lava":s=t.range(.8,40),r["Sulfur Dioxide"]=t.range(45,82),r["Carbon Dioxide"]=t.range(6,28),r.Nitrogen=t.range(4,22);break;case"carbon":s=t.range(.1,2.5),r["Carbon Dioxide"]=t.range(40,75),r.Methane=t.range(10,35),r.Nitrogen=t.range(5,20);break;default:s=t.range(0,1.4),r.Nitrogen=t.range(55,92),r.Oxygen=t.range(0,22),r["Carbon Dioxide"]=t.range(0,12)}const o=Object.values(r).reduce((l,c)=>l+c,0);if(o>0)for(const l in r)r[l]=r[l]/o*100;const a=(r["Carbon Dioxide"]??0)+(r.Methane??0)+(r["Water Vapor"]??0);return{pressure:s,composition:r,greenhouseEffect:a>.8,greenhouseFactor:Math.min(1.2,a/120)}}function eC(t,e,n){switch(e){case"ocean":return t.range(.82,.98);case"terrestrial":return t.range(.35,.78);case"ice":return t.range(.2,.65);case"desert":return t.range(0,.12);case"lava":return 0;case"gas_giant":case"ice_giant":return 1;case"carbon":return t.range(0,.25);default:return t.range(0,.35)}}function tC(t,e,n){const i=n>15?t.int(2,8):n>1?t.int(0,4):t.boolean(.35)?1:0,r=[];let s=8e-5;for(let o=0;o<i;o++){const a=Math.pow(t.next(),4)*n*t.range(8e-4,.045),l=1737*Math.pow(Math.max(a/.012,.001),1/3);s=s*t.range(1.5,3);const c=Math.pow(t.next(),5)*.08,u=Math.pow(t.next(),2)*.25,f=Mt(e,o*2654435761);r.push({id:`MOON-${f.toString(16).toUpperCase().padStart(8,"0")}-${o}`,name:dd[o%dd.length]+(o>=dd.length?` ${o+1}`:""),radius:l,mass:a,orbit:{semiMajorAxis:s,eccentricity:c,inclination:u,longitudeOfAscendingNode:t.range(0,Math.PI*2),argumentOfPeriapsis:t.range(0,Math.PI*2),trueAnomaly:t.range(0,Math.PI*2),orbitalPeriod:Math.sqrt(s*s*s/Math.max(n,1e-4))},tidallyLocked:t.boolean(.72)})}return r}function nC(t,e,n){const i=[],r=4.8*Math.sqrt(e.luminosity),s=Math.min(8,Math.max(0,Math.floor(n.range(1,9)))),o=e.mass<.5?Math.min(s,4):s;let a=e.spectralType==="M"?.01:.04;for(let l=0;l<o&&(a=a*n.range(1.3,2.1),!(a>80));l++){const c=Mt(t,l*2654435761),u=new Pi(c),f=new Pi(Mt(c,jR)),h=new Pi(Mt(c,XR)),p=new Pi(Mt(c,Xg+1)),_=new Pi(Mt(c,Xg)),y=Math.pow(u.next(),2.5),m=a<r?.05+y*(a<1.5?5:10):5+y*500,d=Math.max(.01,m),g=.15+u.next()*.5,v=$g(e.luminosity,a,g,0),x=JR(u,a,r,d,v),A=QR(h,x,d,v),M=(A==null?void 0:A.greenhouseFactor)??0,w=$g(e.luminosity,a,g,M),P=eC(u,x),S=ZR(w,A,P),E=d/Math.pow(Math.max(d,.01),2/3),O=x==="gas_giant"?.8+u.range(0,.6):x==="ice_giant"?1.2+u.range(0,.6):3+u.range(0,5),V=6371,L=d*5972e21/(O*1e3),k=Math.pow(3*L/(4*Math.PI),1/3)/1e3,X=k/V,K=KR(_,a,e.mass,l,x),U=tC(f,c,d),B=x==="gas_giant"||x==="ice_giant"?u.boolean(.8):X>3&&u.boolean(.15),z=$R(p,e.name,l);i.push({id:`PLANET-${c.toString(16).toUpperCase().padStart(8,"0")}-${l}`,name:z,type:x,order:l+1,radius:k,mass:d,density:O,gravity:E,rotationPeriod:u.range(.2,30),axialTilt:Math.pow(u.next(),2)*Math.PI*.5,orbit:K,surfaceTemperature:w,atmosphere:A,waterCoverage:P,habitabilityScore:S,moons:U,hasRings:B,ringAlbedo:B?u.range(.1,.8):0})}return i}const iC=1398030674,rC=1347375945,sC=1312902469,oC={O:3e-5,B:.13,A:.6,F:3,G:7,K:12,M:77},aC={O:{minMass:16,maxMass:150,minRadius:6.6,maxRadius:100,minTemp:3e4,maxTemp:52e3,minLuminosity:3e4,maxLuminosity:1e6,minBV:-.33,maxBV:-.3,color:"#9bb0ff"},B:{minMass:2.1,maxMass:16,minRadius:1.8,maxRadius:6.6,minTemp:1e4,maxTemp:3e4,minLuminosity:25,maxLuminosity:3e4,minBV:-.3,maxBV:-.02,color:"#aabfff"},A:{minMass:1.4,maxMass:2.1,minRadius:1.4,maxRadius:1.8,minTemp:7500,maxTemp:1e4,minLuminosity:5,maxLuminosity:25,minBV:-.02,maxBV:.3,color:"#cad7ff"},F:{minMass:1.04,maxMass:1.4,minRadius:1.15,maxRadius:1.4,minTemp:6e3,maxTemp:7500,minLuminosity:1.5,maxLuminosity:5,minBV:.3,maxBV:.58,color:"#f8f7ff"},G:{minMass:.8,maxMass:1.04,minRadius:.96,maxRadius:1.15,minTemp:5200,maxTemp:6e3,minLuminosity:.6,maxLuminosity:1.5,minBV:.58,maxBV:.81,color:"#fff4ea"},K:{minMass:.45,maxMass:.8,minRadius:.7,maxRadius:.96,minTemp:3700,maxTemp:5200,minLuminosity:.08,maxLuminosity:.6,minBV:.81,maxBV:1.4,color:"#ffcc6f"},M:{minMass:.08,maxMass:.45,minRadius:.1,maxRadius:.7,minTemp:2400,maxTemp:3700,minLuminosity:1e-4,maxLuminosity:.08,minBV:1.4,maxBV:2,color:"#ff2440"}},Yg=["O","B","A","F","G","K","M"],Kg=["Alpha","Beta","Gamma","Delta","Epsilon","Zeta","Eta","Theta","Iota","Kappa","Lambda","Mu","Nu","Xi","Omicron","Pi","Rho","Sigma","Tau","Upsilon","Phi","Chi","Psi","Omega","Nova","Sirius","Vega","Altair","Rigel","Deneb","Polaris","Antares","Arcturus","Aldebaran","Betelgeuse","Capella","Proxima","Kepler","Tau","Luyten","Barnard","Ross","Wolf","HD","Gliese","TRAPPIST","TOI","KOI","WASP","HAT"],Zg=["Major","Minor","Prime","Secundus","Tertius","Quartus","I","II","III","IV","V","VI","VII","VIII","IX","X","A","B","C","D","E","F","a","b","c","d","e"];function lC(t,e){return 10*(t/e)}function vy(t){const e=Math.sqrt(t/1.1),n=Math.sqrt(t/.53);return{inner:e,outer:n}}function _y(t,e){const n=6674e-14,i=1989e27,r=6957e5,s=t*i,o=e*r;return Math.sqrt(2*n*s/o)/1e3}function cC(t,e){return`STAR-${Mt(t,e*2654435761).toString(16).toUpperCase().padStart(8,"0")}-${e.toString().padStart(5,"0")}`}function uC(t,e){if(t.boolean(.6)){const i=t.pick(Kg),r=t.int(1,9999);return t.boolean(.3)?`${i}-${r} ${t.pick(Zg)}`:`${i}-${r}`}else{const i=t.pick(Kg),r=t.pick(Zg);return t.boolean(.2)?`${i} ${r} ${t.int(1,9)}`:`${i} ${r}`}}function dC(t){const e=Yg.map(n=>oC[n]);return t.weightedPick(Yg,e)}function fC(t,e,n,i,r,s){const o=aC[e],a=t.next(),l=o.minMass+(o.maxMass-o.minMass)*a,c=(l-o.minMass)/Math.max(o.maxMass-o.minMass,1e-4),u=Math.pow(t.range(.8,1.2),1)*c,f=o.minRadius+(o.maxRadius-o.minRadius)*Math.min(1,Math.max(0,u)),h=.3+.7*c,p=o.minTemp+(o.maxTemp-o.minTemp)*h*t.range(.95,1.05),_=e==="O"||e==="B"?t.range(3,4):e==="A"||e==="F"?t.range(3.5,4.5):t.range(2.5,4),y=Math.pow(l,_)*t.range(.9,1.1),m=Math.min(o.maxLuminosity,Math.max(o.minLuminosity,y)),d=o.minBV+(o.maxBV-o.minBV)*(1-c),g=Math.floor((1-c)*10),v=lC(l,m),x=v*t.range(.01,.9),A=v,{inner:M,outer:w}=vy(m),P=_y(l,f);return{id:i,name:r,position:n,spectralType:e,spectralSubtype:g,luminosityClass:"V",evolution:"main_sequence",mass:l,radius:f,luminosity:m,temperature:p,age:x,lifespan:A,metallicity:s,bvColorIndex:d,planets:[],habitableZoneInner:M,habitableZoneOuter:w,escapeVelocity:P}}function hC(t,e,n,i){const r=n/i;return r>.98?e==="O"||e==="B"?t.boolean(.7)?"neutron_star":"black_hole":"white_dwarf":r>.85?(e==="O"||e==="B")&&t.boolean(.5)?"supergiant":"red_giant":r<.01?"protostar":"main_sequence"}function pC(t,e){switch(t.evolution){case"protostar":t.radius*=e.range(2,4),t.luminosity*=e.range(2,5),t.temperature*=e.range(.5,.7),t.luminosityClass="I";break;case"red_giant":t.radius*=e.range(20,100),t.luminosity*=e.range(100,1e3),t.temperature*=e.range(.4,.6),t.luminosityClass="III";break;case"supergiant":t.radius*=e.range(100,500),t.luminosity*=e.range(1e3,1e4),t.temperature*=e.range(.5,.8),t.luminosityClass="Ia";break;case"white_dwarf":t.radius=e.range(.008,.02),t.mass=Math.min(1.44,t.mass*e.range(.5,.8)),t.luminosity=e.range(1e-4,.01),t.temperature=e.range(8e3,1e5),t.luminosityClass="D";break;case"neutron_star":t.radius=e.range(14e-6,18e-6),t.mass=e.range(1.1,2.01),t.luminosity=e.range(1e-6,.001),t.temperature=e.range(6e5,1e6),t.luminosityClass="Neutron";break;case"black_hole":t.radius=2.95*t.mass*696340/1e3,t.temperature=e.range(1e-9,1e-7),t.luminosity=0,t.luminosityClass="BH";break}const{inner:n,outer:i}=vy(Math.max(t.luminosity,1e-6));return t.habitableZoneInner=n,t.habitableZoneOuter=i,t.escapeVelocity=_y(t.mass,t.radius),t}function mC(t,e){return-e*t+gC(t)}function gC(t){return(Math.sin(t*1e3)+Math.cos(t*777))*.1}function vC(t,e,n,i,r,s,o=!0){const a=Mt(Mt(e,n*2654435761),WR(i,iC)),l=Ws(a);Ws(Mt(a,rC));const c=Ws(Mt(a,sC)),u=cC(e,n),f=uC(c),h=dC(l),p=mC(r,s);let _=fC(l,h,i,u,f,p);const y=hC(l,h,_.age,_.lifespan);return y!=="main_sequence"&&(_.evolution=y,_=pC(_,l)),o&&_.evolution==="main_sequence"&&l.boolean(.75)&&_.mass>.08&&(_.planets=nC(a,_,l)),_}const _C=1195461720,yC=1398035029,xC=1095912787,SC=1398035027,fd=["Andromeda","Milky","Triangulum","Whirlpool","Sombrero","Pinwheel","Cartwheel","Tadpole","Medusa","Eye of Sauron","Cigar","Fireworks","Butterfly","Needle","Comet","NGC","M","IC","UGC","ESO","VV","Arp","Haro","Markarian"],Jg=["A","B","C","D","I","II","III","IV","V","Major","Minor","Nebula","Cloud","Cluster","Stream","East","West","North","South","Prime"],MC=["spiral","spiral","spiral","spiral","barred_spiral","barred_spiral","barred_spiral","elliptical","elliptical","lenticular","irregular"],EC=[30,30,30,30,18,18,18,15,15,8,7];function wC(t){switch(t.int(0,2)){case 0:return`${t.pick(fd)} ${t.int(1,9999)}`;case 1:return`${t.pick(fd)} ${t.pick(Jg)}`;default:return`${t.pick(fd)}-${t.int(100,9999)}${t.pick(Jg)}`}}function TC(t,e){switch(t){case"spiral":return`S${e.weightedPick(["a","b","c","d"],[25,30,30,15])}`;case"barred_spiral":return`SB${e.weightedPick(["a","b","c","d"],[20,30,35,15])}`;case"elliptical":return`E${e.int(0,7)}`;case"lenticular":return e.boolean(.5)?"S0":"SB0";case"irregular":return e.weightedPick(["Irr I","Irr II","dIrr"],[45,25,30])}}function bC(t,e){if(e!=="spiral"&&e!=="barred_spiral")return[];const n=e==="barred_spiral"?t.int(2,4):t.int(2,5),i=[],r=["Norma","Scutum-Centaurus","Sagittarius","Orion","Perseus","Outer"];for(let s=0;s<n;s++){const o=Mt(xC,s*2654435761);i.push({id:`ARM-${o.toString(16).toUpperCase().padStart(8,"0")}`,name:s<r.length?r[s]:`Arm-${s+1}`,startAngle:s/n*Math.PI*2+t.range(-.2,.2),windingPitch:t.range(.2,.45),thickness:t.range(200,800),densityFactor:t.range(.8,1.2)})}return i}function AC(t,e,n,i,r,s){const o=Math.pow(t.next(),.7);let l=o*e,c=t.next()*Math.PI*2;if(i.length>0&&l>e*.05){let h=1/0,p=c;for(const _ of i){const y=_.startAngle+l/1e3*_.windingPitch,m=((c-y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,d=Math.abs(m)*(1-.3*_.densityFactor);d<h&&(h=d,p=y)}t.boolean(.65)&&(c=p+t.range(-.3,.3)*(1-.5*o))}if(r&&l<s){const h=Math.PI*.25;if(t.boolean(.8)){const p=t.range(-1,1),_=Math.abs(p)*s;c=h+(t.next()-.5)*.3,l=_+t.range(-80,80)}}l=Math.max(20,l);const u=n*(1-.6*(l/e)),f=(t.next()-.5)*2*u*Math.exp(-Math.pow(l/(e*.5),2));return{position:{x:Math.cos(c)*l,y:f,z:Math.sin(c)*l},radiusFraction:l/e}}function RC(t,e,n){const i=t.range(0,Math.PI*2),r=Math.acos(2*t.next()-1),o=Math.pow(t.next(),.6)*e,a=o*Math.sin(r)*Math.cos(i),l=o*Math.cos(r)*n,c=o*Math.sin(r)*Math.sin(i),u=Math.sqrt(a*a+l*l+c*c);return{position:{x:a,y:l,z:c},radiusFraction:u/e}}function CC(t,e,n){const i=Math.pow(t.next(),.55),r=i*e,s=t.range(0,Math.PI*2),o=Math.acos(2*t.next()-1),a=Math.sin(i*6+t.next()*2)*e*.15,l=r*Math.sin(o)*Math.cos(s)+a*Math.cos(s*2),c=r*Math.cos(o)*n/e*(1+.3*Math.sin(i*5)),u=r*Math.sin(o)*Math.sin(s)+a*Math.sin(s*2),f=Math.sqrt(l*l+c*c+u*u);return{position:{x:l,y:c,z:u},radiusFraction:Math.min(1,f/e)}}function PC(t,e=!0,n){const i=GR(t),r=Ws(Mt(i,_C)),s=Ws(Mt(i,yC));Ws(Mt(i,SC));const o=wC(r),a=s.weightedPick(MC,EC),l=TC(a,s),c=s.boolean(.35),u=s.range(8e3,45e3),f=c?s.range(500,4e3):u,h=a==="elliptical"?f*s.range(.3,1):a==="irregular"?f*s.range(.3,.7):f*s.range(.04,.12),p=Math.floor(Math.pow(f/1e3,1.5)*s.range(80,120)),_=Math.max(100,Math.min(1e3,c?Math.floor(p*.3):p)),y=Math.min(_,n),m=a==="barred_spiral",d=m?f*s.range(.15,.35):0,g=a==="elliptical"?s.range(.35,1):1,v=bC(s,a),x=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)*7e-5,A=x/7e-5,M=-15-Math.log10(y+1)*2-s.range(0,3),w=M+5*Math.log10(A*1e6/10),P=(a==="irregular"?3:a==="elliptical"?.1:1.5)*(y/1e3)*s.range(.5,2),S=s.range(.03,.08),E=Math.pow(10,s.range(6,9))*(y/500)*s.range(.5,2),O=[];if(e)for(let V=0;V<y;V++){const Q=new Pi(Mt(i,V*2654435761));let L;switch(a){case"elliptical":L=RC(Q,f,g);break;case"irregular":L=CC(Q,f,h);break;default:L=AC(Q,f,h,v,m,d)}const k=vC(t,i,V,L.position,L.radiusFraction,S,!0);O.push(k)}return{id:`GALAXY-${i.toString(16).toUpperCase().padStart(8,"0")}`,name:o,coordinate:{x:t.x,y:t.y,z:t.z},type:a,hubbleSubtype:l,radius:f,thickness:h,starCount:y,stars:O,arms:v,centralBlackHoleMass:E,redshift:x,distance:A,apparentMagnitude:w,absoluteMagnitude:M,starFormationRate:P,metallicityGradient:S}}const LC=1212500295,DC=1413827920,IC=1213549897,NC=1380275027,UC=1112100685,Rf=["ocean","desert","forest","ice","grassland","mountain","tundra","jungle","volcanic"],OC=["iron","copper","gold","diamond","uranium","water","oil","crystal","titanium","silicon","platinum","helium3"],FC=[{biome:"ocean",resources:{water:1,oil:.9,helium3:.7,crystal:.4,gold:.2}},{biome:"desert",resources:{silicon:.9,iron:.6,uranium:.7,crystal:.5,oil:.3}},{biome:"forest",resources:{water:.7,iron:.6,copper:.7,oil:.4,crystal:.2}},{biome:"ice",resources:{water:1,helium3:.8,crystal:.7,titanium:.3,platinum:.4}},{biome:"grassland",resources:{water:.5,iron:.4,copper:.3,silicon:.3,oil:.4}},{biome:"mountain",resources:{iron:1,copper:.9,gold:.7,titanium:.8,platinum:.6,diamond:.8,uranium:.6,crystal:.7}},{biome:"tundra",resources:{water:.6,oil:.5,uranium:.4,crystal:.5,platinum:.3}},{biome:"jungle",resources:{water:.9,oil:.8,crystal:.3,gold:.5,iron:.3}},{biome:"volcanic",resources:{iron:.9,titanium:1,uranium:.9,crystal:.9,platinum:.8,diamond:.9,gold:.6,silicon:.5}}];function Zc(t,e){const n=Math.floor(t/e);return{u:(t-n*e+.5)/e,v:(n+.5)/e}}function jh(t,e){const n=t*Math.PI*2,i=(e-.5)*Math.PI,r=Math.cos(i);return{x:Math.cos(n)*r,y:Math.sin(i),z:Math.sin(n)*r}}function kC(t){return Rf[Math.min(t,Rf.length-1)]}function zC(t){const e=Rf.indexOf(t);return e<0?0:e}function BC(t,e,n,i){return t<i?"ocean":e<200?"ice":t>.75?e>1e3?"volcanic":"mountain":t>.55?e<260?"tundra":e>1e3?"volcanic":"mountain":e>500||e>373&&n<.35?t<.65?"volcanic":"mountain":e<260?t<.3?"ice":"tundra":n<.25?"desert":n>.7?e>295?"jungle":"forest":n>.5&&e>285?"forest":"grassland"}function HC(t,e,n,i,r){const s=t*t,o=new Float32Array(s);let a=-1/0,l=1/0;const c=1.5+n.range(0,2),u=i==="ocean"?.6:i==="desert"?.9:i==="lava"||i==="volcanic"?1.3:i==="ice"?.7:1;for(let f=0;f<s;f++){const{u:h,v:p}=Zc(f,t),_=jh(h,p),y=_.x*c,m=_.y*c,d=_.z*c;let g=e.fbm3D(y,m,d,6,.5,2);const v=e.ridged3D(y*1.5+10,m*1.5+10,d*1.5+10,4,.55,2.1);g=g*.7+v*.3*(i==="mountain"?1.5:1),g=Math.pow(Math.max(-1,Math.min(1,g)),u)*.8,i==="ocean"?g=g*.5-.1:i==="desert"?g=Math.max(r-.05,g*.8+.05):i==="ice"?g=g*.6+.05:i==="lava"&&(g=Math.max(r-.2,g*.9)),g=Math.max(-1,Math.min(1,g)),o[f]=g,g>a&&(a=g),g<l&&(l=g)}return{height:o,maxElev:a,minElev:l}}function VC(t,e,n,i,r,s){const o=t*t,a=new Float32Array(o),l=Math.cos(s),c=n.range(8,25);for(let u=0;u<o;u++){const{u:f,v:h}=Zc(u,t),p=jh(f,h),_=(p.y*l+1)*.5,y=Math.max(0,r[u])*20,m=e.noise3D(p.x*3,p.y*3+20,p.z*3)*c,d=180+_*(i-180)*1.6+m-y;a[u]=Math.max(10,d)}return a}function GC(t,e,n,i,r){const s=t*t,o=new Float32Array(s),a=.25+r*.5;for(let l=0;l<s;l++){const{u:c,v:u}=Zc(l,t),f=jh(c,u);let h=e.fbm3D(f.x*2,f.y*2+50,f.z*2,4,.6,2);h=(h+1)*.5,h=h*.6+a*.4,i[l]>450&&(h*=.2),i[l]<220&&(h*=.5),o[l]=Math.max(0,Math.min(1,h))}return o}function WC(t,e,n,i,r,s){const o=t*t,a=new Uint8Array(o),l=new Map;for(let u=0;u<o;u++){const f=BC(e[u],n[u],i[u],r);a[u]=zC(f),l.has(f)||l.set(f,{sumElev:0,sumTemp:0,sumHum:0,count:0,centers:[]});const h=l.get(f);if(h.sumElev+=e[u],h.sumTemp+=n[u],h.sumHum+=i[u],h.count++,h.count%Math.max(1,Math.floor(o/80))===0){const{u:p,v:_}=Zc(u,t);h.centers.push({x:p,y:_})}}const c=[];return l.forEach((u,f)=>{if(u.count<4)return;const h=u.sumElev/u.count,p=u.sumTemp/u.count,_=u.sumHum/u.count,y=Math.min(8,Math.max(1,Math.ceil(u.count/Math.max(1,o/10))));for(let m=0;m<y&&m<u.centers.length;m++){const d=u.centers[m]||{x:s.next(),y:s.next()};c.push({type:f,center:{x:d.x,y:d.y},radius:s.range(.08,.5),elevation:h,temperature:p,humidity:_})}}),{biomeMap:a,biomes:c}}function jC(t,e,n,i,r,s){const o=[],a=s==="gas_giant"||s==="ice_giant"?.1:s==="terrestrial"?1:s==="ocean"?.7:s==="lava"||s==="volcanic"?1.4:s==="ice"?.6:.8,l=r.int(4,10),u=[...OC].sort(()=>r.next()-.5).slice(0,l);for(const f of u){let h=0;const p=[];for(let v=0;v<e.length;v++){const x=kC(e[v]),A=FC.find(P=>P.biome===x),M=(A==null?void 0:A.resources[f])??0,w=f==="gold"||f==="diamond"||f==="platinum"||f==="uranium"?Math.max(0,n[v]-.2):f==="water"?n[v]<0?1.5:Math.max(0,.6-n[v]):1;p.push(M*w),h+=M*w}if(h<1)continue;const _=Math.min(1,r.range(.02,.3)*a*(h/(e.length*.2))),y=f==="diamond"||f==="uranium"||f==="platinum"?r.int(7,10):f==="gold"||f==="helium3"||f==="crystal"||f==="titanium"?r.int(5,9):r.int(1,7),m=r.int(3,12),d=[],g=e.length;for(let v=0;v<m;v++){let x=r.next()*h,A=0;for(let P=0;P<g;P++)if(x-=p[P],x<=0){A=P;break}const M=Math.floor(A/t),w=A-M*t;d.push({x:(w+r.next())/t,y:(M+r.next())/t})}o.push({type:f,abundance:_,locations:d,difficulty:y})}return o}function XC(t,e=128){const i=parseInt(t.id.replace(/[^0-9a-f]/gi,"").slice(0,8)||"0",16)||1,r=ud(Mt(i,LC)),s=ud(Mt(i,DC)),o=ud(Mt(i,IC)),a=new Pi(Mt(i,NC)),l=new Pi(Mt(i,UC)),c=Math.max(16,e),u=t.type==="ocean"?a.range(.15,.35):t.type==="terrestrial"?a.range(-.05,.1):t.type==="desert"?a.range(-.4,-.15):t.type==="ice"?a.range(-.1,.15):t.type==="lava"?a.range(-.3,-.05):a.range(-.2,.1),f=HC(c,r,a,t.type,u),h=VC(c,s,a,t.surfaceTemperature,f.height,t.axialTilt),p=GC(c,o,a,h,t.waterCoverage),{biomeMap:_,biomes:y}=WC(c,f.height,h,p,u,l),m=jC(c,_,f.height,h,a,t.type);return{resolution:c,heightMap:f.height,temperatureMap:h,humidityMap:p,biomeMap:_,biomes:y,resources:m,seaLevel:u,maxElevation:f.maxElev,minElevation:f.minElev}}const qC={iron:9127187,copper:12088115,gold:16766720,diamond:12186367,uranium:3329330,water:4286945,oil:3092271,crystal:14315734,titanium:12632256,silicon:11119017,platinum:15066338,helium3:65535};class $C{constructor(e,n,i){le(this,"scene");le(this,"coordinateTransformer");le(this,"renderSettings");le(this,"planets");le(this,"currentStar");le(this,"terrainResolution");le(this,"lightDirection");le(this,"time");this.scene=e,this.coordinateTransformer=n,this.renderSettings=i,this.planets=new Map,this.currentStar=null,this.terrainResolution=128,this.lightDirection=new N(1,.5,.3).normalize(),this.time=0}setCurrentStar(e){var n;if(((n=this.currentStar)==null?void 0:n.id)!==(e==null?void 0:e.id)&&(this.clearAllPlanets(),this.currentStar=e,e))for(const i of e.planets)this.loadPlanet(i)}update(e,n,i){if(this.time+=e,!this.currentStar)return;const r=this.coordinateTransformer.starIndexToLocalPosition(this.currentStar);this.lightDirection.set(r.x-i.position.x,r.y-i.position.y,r.z-i.position.z).normalize();for(const s of this.currentStar.planets){const o=this.planets.get(s.id);if(!o)continue;const a=this.coordinateTransformer.planetOrbitPosition(s,this.currentStar.position,this.time*1e3),l={x:a.x*Ht,y:a.y*Ht,z:a.z*Ht},c=Math.sqrt(Math.pow(l.x-n.x,2)+Math.pow(l.y-n.y,2)+Math.pow(l.z-n.z,2));if(this.updatePlanetLOD(o,c,s),o.mesh){o.mesh.position.set(l.x,l.y,l.z);const u=o.mesh.material;u.uniforms&&(u.uniforms.uTime.value=this.time,u.uniforms.uLightDirection&&u.uniforms.uLightDirection.value.copy(this.lightDirection))}if(o.atmosphere){o.atmosphere.position.set(l.x,l.y,l.z);const u=o.atmosphere.material;u.uniforms&&u.uniforms.uCameraPosition.value.copy(i.position)}if(o.clouds){o.clouds.position.set(l.x,l.y,l.z),o.clouds.rotation.y+=e*.01;const u=o.clouds.material;u.uniforms&&u.uniforms.uTime&&(u.uniforms.uTime.value=this.time)}o.resourceNodes&&o.resourceNodes.position.set(l.x,l.y,l.z)}}loadPlanet(e){const n={planet:e};this.planets.set(e.id,n),e.type==="gas_giant"||e.type==="ice_giant"?this.createGasGiantMesh(e,n):this.createPlanetMesh(e,n),e.atmosphere&&e.atmosphere.pressure>0&&this.createAtmosphere(e,n),e.type==="gas_giant"||e.type==="ice_giant"?this.createGasGiantCloudLayer(e,n):(e.waterCoverage>.1||e.atmosphere&&e.atmosphere.pressure>0)&&this.createClouds(e,n)}createPlanetMesh(e,n){const i=e.radius*1e3*Ht,r=e.terrain||XC(e,this.terrainResolution),s=new no(i*2,i*2,this.terrainResolution-1,this.terrainResolution-1),o=this.createDataTexture(r.heightMap,this.terrainResolution,this.terrainResolution,1),a=this.createBiomeMap(r.biomeMap,this.terrainResolution,this.terrainResolution),l=this.createCloudTexture(64,64),c=new _n({vertexShader:PR,fragmentShader:LR,uniforms:{uHeightMap:{value:new xl(o)},uBiomeMap:{value:new xl(a)},uHeightScale:{value:i*.08},uSeaLevel:{value:r.seaLevel},uLightDirection:{value:this.lightDirection.clone()},uTime:{value:0},uCloudTexture:{value:new xl(l)}}}),u=new Je(s,c);u.rotation.x=-Math.PI/2,u.visible=!1,this.scene.add(u),n.mesh=u,this.createResourceNodes(r.resources,i,n)}getGasGiantColors(e){var c;const n=((c=e.atmosphere)==null?void 0:c.composition)||{},i=(n.Helium||10)/100,r=(n.Methane||1)/100,s=(n.Ammonia||1)/100;if(e.type==="ice_giant")return{color1:new Ce(.3,.5+r*.3,.8+r*.2),color2:new Ce(.2+s*.1,.4+r*.2,.7),color3:new Ce(.1,.3+r*.1,.6)};const o=.9-s*.3,a=.7+i*.1-s*.2,l=.4+i*.1;return{color1:new Ce(o,a,l),color2:new Ce(o*.85,a*.75,l*.6),color3:new Ce(o*.7,a*.55,l*.4)}}createGasGiantMesh(e,n){const i=e.radius*1e3*Ht,r=new Gs(i,96,64),s=this.getGasGiantColors(e),o=parseInt(e.id.replace(/[^0-9a-f]/gi,"").slice(0,8)||"12345678",16),a=_=>{const y=Math.sin(o*_*12.9898)*43758.5453;return y-Math.floor(y)};e.type==="gas_giant"&&1+Math.floor(a(1)*2);const l=a(2)*Math.PI*2,c=(a(3)-.5)*.5,u=.08+a(4)*.1,f=.6+a(5)*.4,h=new _n({vertexShader:kR,fragmentShader:zR,uniforms:{uLightDirection:{value:this.lightDirection.clone()},uTime:{value:0},uBandColor1:{value:s.color1},uBandColor2:{value:s.color2},uBandColor3:{value:s.color3},uBandFrequency:{value:8+a(6)*8},uBandSharpness:{value:.3+a(7)*.5},uStormIntensity:{value:f},uStormCenter:{value:new Xe(.5+Math.cos(l)*c,.5+c)},uStormSize:{value:u},uRotationOffset:{value:a(8)*1e3}}}),p=new Je(r,h);p.visible=!1,this.scene.add(p),n.mesh=p}createGasGiantCloudLayer(e,n){const r=e.radius*1e3*Ht*1.01,s=new Gs(r,48,32),o=new _n({vertexShader:jg,fragmentShader:BR,transparent:!0,side:Vi,depthWrite:!1,blending:xr,uniforms:{uAtmosphereColor:{value:this.getGasGiantColors(e).color2},uIntensity:{value:.4},uCameraPosition:{value:new N},uTime:{value:0}}}),a=new Je(s,o);a.visible=!1,this.scene.add(a),n.clouds=a}createDataTexture(e,n,i,r){const s=document.createElement("canvas");s.width=n,s.height=i;const o=s.getContext("2d"),a=o.createImageData(n,i);for(let l=0;l<n*i;l++){const c=Math.max(0,Math.min(1,(e[l]+1)/2)),u=Math.floor(c*255);a.data[l*4]=u,a.data[l*4+1]=r>1?u:0,a.data[l*4+2]=r>2?u:0,a.data[l*4+3]=255}return o.putImageData(a,0,0),s}createBiomeMap(e,n,i){const r=document.createElement("canvas");r.width=n,r.height=i;const s=r.getContext("2d"),o=s.createImageData(n,i);for(let a=0;a<n*i;a++){const l=e[a]??0;o.data[a*4]=l,o.data[a*4+1]=0,o.data[a*4+2]=0,o.data[a*4+3]=255}return s.putImageData(o,0,0),r}createCloudTexture(e,n){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d"),s=r.createImageData(e,n);for(let o=0;o<n;o++)for(let a=0;a<e;a++){const l=(o*e+a)*4,c=this.simpleNoise(a,o),u=Math.floor(c*255);s.data[l]=u,s.data[l+1]=u,s.data[l+2]=u,s.data[l+3]=255}return r.putImageData(s,0,0),i}simpleNoise(e,n){const i=Math.sin(e*12.9898+n*78.233)*43758.5453,r=Math.sin(e*4.123+n*9.456)*12345.678,s=Math.sin(e*25.123+n*32.456)*56789.123;return(i-Math.floor(i))*.5+(r-Math.floor(r))*.3+(s-Math.floor(s))*.2}createAtmosphere(e,n){const r=e.radius*1e3*Ht*1.08,s=new Gs(r,32,32),o=Math.min(1,e.atmosphere.pressure),a=this.getAtmosphereColor(e.atmosphere.composition,o),l=new _n({vertexShader:jg,fragmentShader:CR,transparent:!0,side:fn,depthWrite:!1,blending:xr,uniforms:{uAtmosphereColor:{value:new Ce(a)},uIntensity:{value:.8+o*.7},uCameraPosition:{value:new N}}}),c=new Je(s,l);c.visible=!1,this.scene.add(c),n.atmosphere=c}getAtmosphereColor(e,n){const i=(e.nitrogen||0)*96/100+(e.oxygen||0)*128/100,r=(e.nitrogen||0)*144/100+(e.oxygen||0)*160/100,s=208+(e.carbon_dioxide||0)*48/100;return Math.min(255,Math.floor(i))<<16|Math.min(255,Math.floor(r))<<8|Math.min(255,Math.floor(s))}createClouds(e,n){var u;const r=e.radius*1e3*Ht*1.02,s=this.createCloudTexture(128,64),o=new xl(s),a=new sr({map:o,transparent:!0,opacity:.3*Math.min(1,e.waterCoverage+(((u=e.atmosphere)==null?void 0:u.pressure)||0)*.5),depthWrite:!1}),l=new no(r*2,r*2),c=new Je(l,a);c.rotation.x=-Math.PI/2,c.visible=!1,this.scene.add(c),n.clouds=c}createResourceNodes(e,n,i){const r=new pi;r.visible=!1;for(const s of e){const o=qC[s.type]||16777215,a=.1+s.abundance*.2;for(const l of s.locations){const c=new Vh(a*n,0),u=new sr({color:o,transparent:!0,opacity:.8,depthWrite:!1}),f=new Je(c,u),h=(l.x+1)/2,p=(l.y+1)/2,_=2*Math.PI*h,y=Math.PI*p,m=n*1.01;f.position.set(m*Math.sin(y)*Math.cos(_),m*Math.cos(y),m*Math.sin(y)*Math.sin(_)),f.lookAt(0,0,0),r.add(f)}}this.scene.add(r),i.resourceNodes=r}updatePlanetLOD(e,n,i){const r=i.radius*1e3*Ht,s=this.renderSettings.planetLODDistance,o=n<s,a=n<s*2,l=n<r*50;e.mesh&&(e.mesh.visible=o),e.atmosphere&&(e.atmosphere.visible=a),e.clouds&&(e.clouds.visible=o),e.resourceNodes&&(e.resourceNodes.visible=l)}clearAllPlanets(){for(const e of this.planets.values())e.mesh&&(this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose()),e.atmosphere&&(this.scene.remove(e.atmosphere),e.atmosphere.geometry.dispose(),e.atmosphere.material.dispose()),e.clouds&&(this.scene.remove(e.clouds),e.clouds.geometry.dispose(),e.clouds.material.dispose()),e.resourceNodes&&(this.scene.remove(e.resourceNodes),e.resourceNodes.traverse(n=>{n instanceof Je&&(n.geometry.dispose(),n.material.dispose())}));this.planets.clear()}getPlanetAtScreenPosition(e,n,i,r,s){if(!this.currentStar)return null;const o=e/r*2-1,a=-(n/s)*2+1,l=new py;l.setFromCamera(new Xe(o,a),i);let c=null,u=1/0;for(const f of this.currentStar.planets){const h=this.coordinateTransformer.planetOrbitPosition(f,this.currentStar.position,this.time*1e3),p={x:h.x*Ht,y:h.y*Ht,z:h.z*Ht},_=f.radius*1e3*Ht,y=new N(p.x,p.y,p.z),m=l.ray.distanceSqToPoint(y),d=Math.max(1,_*2);if(m<d*d){const g=y.distanceTo(i.position);g<u&&(u=g,c={id:f.id,name:f.name,worldPosition:this.currentStar.position,localPosition:p,radius:f.radius,type:f.type,hasAtmosphere:!!f.atmosphere,hasTerrain:!!f.terrain,distance:g/Ht/1e3,planetData:f})}}return c}getPlanetList(){if(!this.currentStar)return[];const e=[];for(const n of this.currentStar.planets){const i=this.coordinateTransformer.planetOrbitPosition(n,this.currentStar.position,this.time*1e3),r={x:i.x*Ht,y:i.y*Ht,z:i.z*Ht};e.push({id:n.id,name:n.name,worldPosition:this.currentStar.position,localPosition:r,radius:n.radius,type:n.type,hasAtmosphere:!!n.atmosphere,hasTerrain:!!n.terrain,distance:0,planetData:n})}return e}dispose(){this.clearAllPlanets()}}class YC{constructor(e){le(this,"scene");le(this,"group");le(this,"bodyMesh");le(this,"engineFlames");le(this,"flameMaterial");le(this,"flameIntensity");le(this,"attitudeIndicator");this.scene=e,this.group=new pi,this.bodyMesh=new pi,this.engineFlames=new pi,this.attitudeIndicator=new pi,this.flameIntensity=0,this.createShipBody(),this.createEngineFlames(),this.createAttitudeIndicator(),this.group.add(this.bodyMesh),this.group.add(this.engineFlames),this.group.add(this.attitudeIndicator),this.scene.add(this.group)}createShipBody(){const e=new ld({color:4871528,metalness:.7,roughness:.3}),n=new ld({color:2963272,metalness:.8,roughness:.2}),i=new ld({color:6534125,emissive:3244750,emissiveIntensity:.5,metalness:.3,roughness:.1}),r=new Je(new Ui(1.5,1.2,4),e);r.position.z=.5,this.bodyMesh.add(r);const s=new Je(new Ko(.75,1.5,8),n);s.rotation.x=Math.PI/2,s.position.z=3,this.bodyMesh.add(s);const o=new Je(new Gs(.6,16,12,0,Math.PI*2,0,Math.PI/2),i);o.position.set(0,.4,1.5),this.bodyMesh.add(o);const a=new Je(new Ui(3,.15,1.5),e);a.position.set(0,-.1,0),this.bodyMesh.add(a);const l=new Je(new Ui(.3,.3,.5),n);l.position.set(-1.5,0,-.2),this.bodyMesh.add(l);const c=l.clone();c.position.x=1.5,this.bodyMesh.add(c);const u=new Je(new Ui(.15,1,1),e);u.position.set(0,.5,-.8),this.bodyMesh.add(u);const f=new Je(new _a(.25,.3,1,16),n);f.rotation.x=Math.PI/2,f.position.set(-1,-.15,-1.5),this.bodyMesh.add(f);const h=f.clone();h.position.x=1,this.bodyMesh.add(h);const p=f.clone();p.scale.set(1.3,1.3,1.3),p.position.set(0,0,-1.8),this.bodyMesh.add(p);const _=new Je(new _a(.08,.1,.4,8),n);_.position.set(-.6,-.55,1),this.bodyMesh.add(_);const y=_.clone();y.position.x=.6,this.bodyMesh.add(y);const m=_.clone();m.position.set(0,-.55,-1),this.bodyMesh.add(m)}createEngineFlames(){this.flameMaterial=new _n({vertexShader:OR,fragmentShader:FR,transparent:!0,depthWrite:!1,blending:xr,side:Hn,uniforms:{uTime:{value:0},uIntensity:{value:0}}});const e=[{x:-1,y:-.15,z:-2.1,size:.3},{x:1,y:-.15,z:-2.1,size:.3},{x:0,y:0,z:-2.5,size:.45}];for(const n of e){const i=this.createFlame(n.size);i.position.set(n.x,n.y,n.z),this.engineFlames.add(i)}}createFlame(e){const n=new pi,i=40,r=new Float32Array(i*3),s=new Float32Array(i);for(let h=0;h<i;h++){const p=h/i,_=Math.random()*Math.PI*2,y=e*(1-p)*.5;r[h*3]=Math.cos(_)*y,r[h*3+1]=-p*e*3,r[h*3+2]=Math.sin(_)*y,s[h]=Math.random()}const o=new wn;o.setAttribute("position",new hn(r,3)),o.setAttribute("aRandom",new hn(s,1));const a=this.flameMaterial.clone();a.uniforms={uTime:{value:0},uIntensity:{value:0}};const l=new Vl(o,a);n.add(l);const c=new Ko(e*.5,e*2,8);c.translate(0,-e,0);const u=new sr({color:16777130,transparent:!0,opacity:.8,blending:xr,depthWrite:!1}),f=new Je(c,u);return n.add(f),n}createAttitudeIndicator(){const e=new sr({color:65416,transparent:!0,opacity:.4,side:Hn,depthWrite:!1}),n=8,i=new Je(new Zo(n,.02,8,64),e);i.rotation.x=Math.PI/2,this.attitudeIndicator.add(i);const r=e.clone();r.color.set(43775);const s=new Je(new Zo(n,.02,8,64),r);this.attitudeIndicator.add(s);const o=e.clone();o.color.set(16729156);const a=new Je(new Zo(n,.02,8,64),o);a.rotation.z=Math.PI/2,this.attitudeIndicator.add(a);const l=new Je(new Ko(.15,.6,8),new sr({color:65280,transparent:!0,opacity:.6,depthWrite:!1}));l.rotation.x=Math.PI/2,l.position.set(0,0,-n),this.attitudeIndicator.add(l),this.attitudeIndicator.visible=!1}update(e,n,i,r,s=!1){this.group.position.copy(e),this.group.rotation.copy(n),this.flameIntensity=KM.lerp(this.flameIntensity,r,.1),this.engineFlames.traverse(o=>{if(o instanceof Vl){const a=o.material;a.uniforms&&(a.uniforms.uTime.value+=i*1e3,a.uniforms.uIntensity.value=this.flameIntensity)}o instanceof Je&&o.material instanceof sr&&(o.material.opacity=this.flameIntensity*.8,o.visible=this.flameIntensity>.05)}),this.attitudeIndicator.visible=s,s&&this.attitudeIndicator.position.copy(e)}getShipPosition(){return this.group.position.clone()}getShipRotation(){return this.group.rotation.clone()}getGroup(){return this.group}setVisible(e){this.group.visible=e}dispose(){this.scene.remove(this.group),this.bodyMesh.traverse(e=>{e instanceof Je&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material.dispose())}),this.engineFlames.traverse(e=>{e instanceof Vl&&(e.geometry.dispose(),e.material.dispose()),e instanceof Je&&(e.geometry.dispose(),e.material.dispose())}),this.attitudeIndicator.traverse(e=>{e instanceof Je&&(e.geometry.dispose(),e.material.dispose())}),this.flameMaterial.dispose()}}class KC{constructor(e,n,i={}){le(this,"canvas");le(this,"shipState");le(this,"controlState");le(this,"rotation");le(this,"angularVelocity");le(this,"camera");le(this,"thirdPersonCamera");le(this,"mouseDown");le(this,"lastMouse");le(this,"cameraOffset");le(this,"collisionSpheres");le(this,"callbacks");le(this,"thrustIntensity");le(this,"autoBrakeActive");this.canvas=e,this.camera=n,this.callbacks=i,this.thirdPersonCamera=!0,this.mouseDown=!1,this.lastMouse={x:0,y:0},this.autoBrakeActive=!1,this.cameraOffset=new dR(15,Math.PI/3,Math.PI),this.shipState={position:{x:0,y:0,z:0},velocity:{x:0,y:0,z:0},mass:1e4,dryMass:6e3,fuelMass:4e3,specificImpulse:300,thrust:1e5,orientation:{x:0,y:0,z:0},time:0},this.controlState={thrustForward:0,thrustBackward:0,yawLeft:0,yawRight:0,pitchUp:0,pitchDown:0,rollLeft:0,rollRight:0,autoBrake:!1},this.rotation=new ba(0,0,0,"YXZ"),this.angularVelocity=new N,this.collisionSpheres=[],this.thrustIntensity=0,this.setupEventListeners()}setupEventListeners(){window.addEventListener("keydown",this.onKeyDown.bind(this)),window.addEventListener("keyup",this.onKeyUp.bind(this)),this.canvas.addEventListener("mousedown",this.onMouseDown.bind(this)),this.canvas.addEventListener("mouseup",this.onMouseUp.bind(this)),this.canvas.addEventListener("mousemove",this.onMouseMove.bind(this)),this.canvas.addEventListener("wheel",this.onWheel.bind(this)),this.canvas.addEventListener("contextmenu",e=>e.preventDefault())}onKeyDown(e){switch(e.code){case"KeyW":this.controlState.thrustForward=1;break;case"KeyS":this.controlState.thrustBackward=1;break;case"KeyA":this.controlState.yawLeft=1;break;case"KeyD":this.controlState.yawRight=1;break;case"KeyQ":this.controlState.rollLeft=1;break;case"KeyE":this.controlState.rollRight=1;break;case"KeyR":this.controlState.pitchUp=1;break;case"KeyF":this.controlState.pitchDown=1;break;case"Space":this.controlState.autoBrake=!this.controlState.autoBrake,this.controlState.autoBrake&&(this.autoBrakeActive=!0);break;case"KeyV":this.thirdPersonCamera=!this.thirdPersonCamera;break;case"Digit1":this.controlState.thrustForward=.25;break;case"Digit2":this.controlState.thrustForward=.5;break;case"Digit3":this.controlState.thrustForward=.75;break;case"Digit4":this.controlState.thrustForward=1;break}}onKeyUp(e){switch(e.code){case"KeyW":this.controlState.thrustForward>0&&e.code==="KeyW"&&(this.controlState.thrustForward=0);break;case"KeyS":this.controlState.thrustBackward=0;break;case"KeyA":this.controlState.yawLeft=0;break;case"KeyD":this.controlState.yawRight=0;break;case"KeyQ":this.controlState.rollLeft=0;break;case"KeyE":this.controlState.rollRight=0;break;case"KeyR":this.controlState.pitchUp=0;break;case"KeyF":this.controlState.pitchDown=0;break}}onMouseDown(e){e.button===2?(this.mouseDown=!0,this.lastMouse={x:e.clientX,y:e.clientY}):e.button===0&&this.handleClick(e)}onMouseUp(e){e.button===2&&(this.mouseDown=!1)}onMouseMove(e){if(this.mouseDown){const n=e.clientX-this.lastMouse.x,i=e.clientY-this.lastMouse.y;this.cameraOffset.theta-=n*.005,this.cameraOffset.phi=Math.max(.1,Math.min(Math.PI-.1,this.cameraOffset.phi-i*.005)),this.lastMouse={x:e.clientX,y:e.clientY}}}onWheel(e){e.preventDefault();const n=e.deltaY*.01;this.cameraOffset.radius=Math.max(5,Math.min(100,this.cameraOffset.radius+n*2))}handleClick(e){const n=this.canvas.getBoundingClientRect();e.clientX-n.left,e.clientY-n.top,this.callbacks.onTargetSelect&&this.callbacks.onTargetSelect(null)}setCollisionSpheres(e){this.collisionSpheres=e}update(e){this.updateRotation(e),this.controlState.autoBrake&&this.updateAutoBrake(),this.updatePhysics(e),this.checkCollisions(),this.updateCamera();const n=Wg(this.shipState.specificImpulse,this.shipState.fuelMass,this.shipState.dryMass);return this.callbacks.onFuelUpdate&&this.callbacks.onFuelUpdate(this.shipState.fuelMass,n),this.thrustIntensity=Math.max(this.controlState.thrustForward,this.controlState.thrustBackward*.5),{position:new N(this.shipState.position.x,this.shipState.position.y,this.shipState.position.z),rotation:this.rotation.clone(),thrustIntensity:this.thrustIntensity}}updateRotation(e){const r=(this.controlState.pitchUp-this.controlState.pitchDown)*1.5,s=(this.controlState.yawRight-this.controlState.yawLeft)*1.5,o=(this.controlState.rollRight-this.controlState.rollLeft)*1.5;this.angularVelocity.x+=(r-this.angularVelocity.x*5)*e,this.angularVelocity.y+=(s-this.angularVelocity.y*5)*e,this.angularVelocity.z+=(o-this.angularVelocity.z*5)*e,this.rotation.x+=this.angularVelocity.x*e,this.rotation.y+=this.angularVelocity.y*e,this.rotation.z+=this.angularVelocity.z*e,this.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,this.rotation.x)),this.rotation.z=Math.max(-Math.PI,Math.min(Math.PI,this.rotation.z)),this.shipState.orientation={x:this.rotation.x,y:this.rotation.y,z:this.rotation.z}}updateAutoBrake(){const e=new Fi(this.shipState.velocity.x,this.shipState.velocity.y,this.shipState.velocity.z),n=e.length();if(n<.1){this.shipState.velocity={x:0,y:0,z:0},this.autoBrakeActive=!1,this.controlState.autoBrake=!1;return}this.autoBrakeActive=!0;const i=e.clone().normalize().multiplyScalar(-1),r=new Ni().setFromEuler(this.rotation),s=new N(0,0,1).applyQuaternion(r);if(i.dot(new Fi(s.x,s.y,s.z))<.95){const a=Math.atan2(i.x,i.z),l=Math.asin(-i.y),c=this.normalizeAngle(a-this.rotation.y),u=this.normalizeAngle(l-this.rotation.x);this.rotation.y+=Math.sign(c)*Math.min(Math.abs(c),.05),this.rotation.x+=Math.sign(u)*Math.min(Math.abs(u),.05)}else this.controlState.thrustForward=Math.min(1,n/100)}normalizeAngle(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}updatePhysics(e){const n=new Ni().setFromEuler(this.rotation),i=this.controlState.thrustForward-this.controlState.thrustBackward*.5;if(i!==0&&this.shipState.fuelMass>0){const r=new N(0,0,1).applyQuaternion(n),s=new Fi(r.x,r.y,r.z),o=this.shipState.thrust*Math.abs(i),a=e*Math.sign(i),l={...this.shipState,thrust:o},c=my(l,s,Math.abs(a));a<0&&(c.velocity.x=this.shipState.velocity.x-(c.velocity.x-this.shipState.velocity.x),c.velocity.y=this.shipState.velocity.y-(c.velocity.y-this.shipState.velocity.y),c.velocity.z=this.shipState.velocity.z-(c.velocity.z-this.shipState.velocity.z)),this.shipState=c}this.shipState.position.x+=this.shipState.velocity.x*e,this.shipState.position.y+=this.shipState.velocity.y*e,this.shipState.position.z+=this.shipState.velocity.z*e,this.shipState.time+=e}checkCollisions(){const e=new N(this.shipState.position.x,this.shipState.position.y,this.shipState.position.z),n=5;for(const i of this.collisionSpheres){const r=new N(i.position.x,i.position.y,i.position.z),s=e.distanceTo(r),o=n+i.radius;if(s<o){const a=e.clone().sub(r).normalize(),l=o-s;this.shipState.position.x+=a.x*l,this.shipState.position.y+=a.y*l,this.shipState.position.z+=a.z*l;const c=new N(this.shipState.velocity.x,this.shipState.velocity.y,this.shipState.velocity.z),u=c.dot(a);u<0&&(c.sub(a.multiplyScalar((1+.3)*u)),this.shipState.velocity.x=c.x,this.shipState.velocity.y=c.y,this.shipState.velocity.z=c.z)}}}updateCamera(){const e=new N(this.shipState.position.x,this.shipState.position.y,this.shipState.position.z);if(this.thirdPersonCamera){const n=new N().setFromSpherical(this.cameraOffset),i=new Ni().setFromEuler(this.rotation);n.applyQuaternion(i);const r=e.clone().add(n);this.camera.position.lerp(r,.1);const s=e.clone();s.add(new N(0,2,0)),this.camera.lookAt(s)}else{const n=new Ni().setFromEuler(this.rotation),i=new N(0,1.5,2).applyQuaternion(n),r=e.clone().add(i);this.camera.position.lerp(r,.15);const s=new N(0,0,10).applyQuaternion(n);this.camera.lookAt(e.clone().add(s))}}getShipState(){return{...this.shipState}}getVelocity(){return new N(this.shipState.velocity.x,this.shipState.velocity.y,this.shipState.velocity.z)}getSpeed(){return Math.sqrt(this.shipState.velocity.x**2+this.shipState.velocity.y**2+this.shipState.velocity.z**2)}getFuelMass(){return this.shipState.fuelMass}getDeltaVRemaining(){return Wg(this.shipState.specificImpulse,this.shipState.fuelMass,this.shipState.dryMass)}getThrustIntensity(){return this.thrustIntensity}isAutoBraking(){return this.autoBrakeActive}setShipState(e){this.shipState={...this.shipState,...e}}setPosition(e){this.shipState.position={...e}}setVelocity(e){this.shipState.velocity={...e}}setRotation(e){this.rotation.copy(e),this.shipState.orientation={x:e.x,y:e.y,z:e.z}}dispose(){window.removeEventListener("keydown",this.onKeyDown.bind(this)),window.removeEventListener("keyup",this.onKeyUp.bind(this))}}var Gt=(t=>(t.FREIGHT="FREIGHT",t.ORBIT="ORBIT",t.PLANET_SURFACE="PLANET_SURFACE",t.BIOSAMPLE_ANALYSIS="BIOSAMPLE_ANALYSIS",t))(Gt||{});class ZC{constructor(e,n,i={}){le(this,"canvas");le(this,"scene");le(this,"camera");le(this,"renderer");le(this,"clock");le(this,"isRunning");le(this,"animationFrameId");le(this,"coordinateTransformer");le(this,"starfieldRenderer");le(this,"planetRenderer");le(this,"shipRenderer");le(this,"shipController");le(this,"galaxy");le(this,"playerState");le(this,"renderSettings");le(this,"currentStar");le(this,"currentTarget");le(this,"callbacks");le(this,"deltaTime");this.canvas=e,this.galaxy=n,this.callbacks=i,this.isRunning=!1,this.animationFrameId=null,this.deltaTime=0,this.currentStar=null,this.currentTarget=null,this.renderSettings={renderDistance:500,lodLevel:2,postProcessing:!1,starLODDistance:100,planetLODDistance:300},this.playerState={position:{x:0,y:0,z:0},velocity:{x:0,y:0,z:0},orientation:{x:0,y:0,z:0},galaxyCoordinate:{x:0,y:0,z:0},currentStarIndex:0,mode:Gt.FREIGHT,currentPlanetId:null,onPlanetSurface:!1,fuelMass:4e3,deltaVRemaining:0},this.scene=new iR,this.scene.background=new Ce(5),this.camera=new zn(75,e.clientWidth/e.clientHeight,.1,1e4),this.renderer=new hy({canvas:e,antialias:!0,alpha:!1}),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=F_,this.renderer.toneMappingExposure=1.2,this.clock=new uR,this.coordinateTransformer=new RR(this.playerState.galaxyCoordinate,this.playerState.position),this.setupLighting(),this.starfieldRenderer=new HR(this.scene,this.coordinateTransformer,this.galaxy.stars,this.renderSettings),this.planetRenderer=new $C(this.scene,this.coordinateTransformer,this.renderSettings),this.shipRenderer=new YC(this.scene),this.shipController=new KC(this.canvas,this.camera,{onFuelUpdate:(r,s)=>{this.playerState.fuelMass=r,this.playerState.deltaVRemaining=s},onTargetSelect:r=>{this.setTarget(r)}}),this.setupEventListeners(),this.galaxy.stars.length>0&&this.setCurrentStar(0)}setupLighting(){const e=new cR(1118498,.15);this.scene.add(e);const n=new sR(3359846,1118498,.1);this.scene.add(n);const i=new lR(16777215,.3);i.position.set(100,100,100),this.scene.add(i)}setupEventListeners(){window.addEventListener("resize",this.onResize.bind(this)),this.canvas.addEventListener("click",this.onCanvasClick.bind(this))}onResize(){const e=this.canvas.clientWidth,n=this.canvas.clientHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n)}onCanvasClick(e){const n=this.canvas.getBoundingClientRect(),i=e.clientX-n.left,r=e.clientY-n.top,s=n.width,o=n.height,a=this.planetRenderer.getPlanetAtScreenPosition(i,r,this.camera,s,o);if(a){this.setTarget({id:a.id,name:a.name,type:"planet",distance:a.distance,eta:this.calculateETA(a.distance),deltaVRequired:this.calculateRequiredDeltaV(a.distance),position:a.localPosition}),this.playerState.currentPlanetId=a.id;return}const l=this.starfieldRenderer.getStarAtScreenPosition(i,r,this.camera,s,o);if(l){const c=this.coordinateTransformer.starIndexToLocalPosition(l),u=Math.sqrt(c.x**2+c.y**2+c.z**2);this.setTarget({id:l.id,name:l.name,type:"star",distance:u,eta:this.calculateETA(u),deltaVRequired:this.calculateRequiredDeltaV(u),position:c});const f=this.galaxy.stars.findIndex(h=>h.id===l.id);f>=0&&this.setCurrentStar(f)}}start(){this.isRunning||(this.isRunning=!0,this.clock.start(),this.animate())}stop(){this.isRunning=!1,this.animationFrameId!==null&&(cancelAnimationFrame(this.animationFrameId),this.animationFrameId=null)}animate(){if(!this.isRunning)return;this.animationFrameId=requestAnimationFrame(this.animate.bind(this)),this.deltaTime=Math.min(this.clock.getDelta(),.1);const e=this.clock.getElapsedTime();this.update(this.deltaTime,e),this.render()}update(e,n){const i=this.shipController.update(e);this.playerState.position={x:i.position.x,y:i.position.y,z:i.position.z},this.playerState.velocity={x:this.shipController.getVelocity().x,y:this.shipController.getVelocity().y,z:this.shipController.getVelocity().z},this.playerState.orientation={x:i.rotation.x,y:i.rotation.y,z:i.rotation.z},this.checkPlayerStarProximity(),this.coordinateTransformer.updatePlayerPosition(this.playerState.galaxyCoordinate,this.playerState.position),this.shipRenderer.update(i.position,i.rotation,e,i.thrustIntensity,this.playerState.mode===Gt.ORBIT),this.starfieldRenderer.update(i.position,this.camera),this.planetRenderer.update(e,i.position,this.camera),this.currentTarget&&this.updateTargetInfo(),this.callbacks.onPlayerStateChange&&this.callbacks.onPlayerStateChange({...this.playerState})}checkPlayerStarProximity(){let e=null,n=1/0,i=-1;for(let r=0;r<this.galaxy.stars.length;r++){const s=this.galaxy.stars[r],o=this.coordinateTransformer.starIndexToLocalPosition(s),a=Math.sqrt(o.x**2+o.y**2+o.z**2);a<n&&(n=a,e=s,i=r)}e&&i!==this.playerState.currentStarIndex&&n<50&&this.setCurrentStar(i),this.updateGameMode(n)}updateGameMode(e){let n;this.playerState.currentPlanetId?n=Gt.PLANET_SURFACE:e<100?n=Gt.ORBIT:n=Gt.FREIGHT,n!==this.playerState.mode&&(this.playerState.mode=n,this.callbacks.onModeChange&&this.callbacks.onModeChange(n))}setCurrentStar(e){e<0||e>=this.galaxy.stars.length||(this.playerState.currentStarIndex=e,this.currentStar=this.galaxy.stars[e],this.planetRenderer.setCurrentStar(this.currentStar))}setTarget(e){this.currentTarget=e,this.callbacks.onTargetChange&&this.callbacks.onTargetChange(e)}updateTargetInfo(){if(!this.currentTarget)return;const e=new N(this.playerState.position.x,this.playerState.position.y,this.playerState.position.z),n=new N(this.currentTarget.position.x,this.currentTarget.position.y,this.currentTarget.position.z),i=e.distanceTo(n);this.currentTarget.distance=i,this.currentTarget.eta=this.calculateETA(i),this.currentTarget.deltaVRequired=this.calculateRequiredDeltaV(i),this.callbacks.onTargetChange&&this.callbacks.onTargetChange({...this.currentTarget})}calculateETA(e){const n=this.shipController.getSpeed();return n<.1?1/0:e/n}calculateRequiredDeltaV(e){const n=this.shipController.getSpeed();return Math.max(0,n*2+e*.01)}render(){this.renderer.render(this.scene,this.camera)}setGameMode(e){this.playerState.mode=e,this.callbacks.onModeChange&&this.callbacks.onModeChange(e)}getGameMode(){return this.playerState.mode}getPlayerState(){return{...this.playerState}}getCurrentStar(){return this.currentStar}getTarget(){return this.currentTarget}getGalaxy(){return this.galaxy}getCamera(){return this.camera}getCanvas(){return this.canvas}getRenderSettings(){return{...this.renderSettings}}setRenderSettings(e){this.renderSettings={...this.renderSettings,...e}}getPlanetList(){return this.planetRenderer.getPlanetList()}setPlayerPosition(e){this.shipController.setPosition(e)}dispose(){this.stop(),window.removeEventListener("resize",this.onResize.bind(this)),this.canvas.removeEventListener("click",this.onCanvasClick.bind(this)),this.starfieldRenderer.dispose(),this.planetRenderer.dispose(),this.shipRenderer.dispose(),this.shipController.dispose(),this.renderer.dispose()}}const JC={producer:"🌱",primary_consumer:"🐰",secondary_consumer:"🦊",top_predator:"🦁",apex_predator:"🦁",decomposer:"🍄"},QC={producer:"生产者",primary_consumer:"初级消费者",secondary_consumer:"次级消费者",top_predator:"顶级掠食者",apex_predator:"顶级掠食者",decomposer:"分解者"},e2={micro:"微型",small:"小型",medium:"中型",large:"大型",giant:"巨型"},hd={common:"#a0aec0",uncommon:"#68d391",rare:"#63b3ed",endangered:"#f6ad55",extinct:"#f56565"},t2={common:"普通",uncommon:"不常见",rare:"稀有",endangered:"濒危",extinct:"已灭绝"},n2={cold_resistant:"耐寒",heat_resistant:"耐热",high_oxygen:"高氧适应",low_oxygen:"低氧适应",aquatic:"水生",aerial:"飞行",nocturnal:"夜行性",camouflage:"伪装",venomous:"有毒",fast_metabolism:"高代谢",slow_metabolism:"低代谢",radiation_resistant:"抗辐射"},Ml=({label:t,value:e,color:n="#e2e8f0"})=>b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",padding:"8px 0"},children:[b.jsx("span",{style:{color:"#718096",fontSize:11,textTransform:"uppercase",letterSpacing:.5},children:t}),b.jsx("span",{style:{color:n,fontSize:12,fontWeight:500},children:e})]}),i2=({species:t,population:e,carryingCapacity:n,onClose:i,onHunt:r,onCollectSample:s})=>{const[o,a]=Be.useState(10),l=(e==null?void 0:e.count)??0,c=n??t.carryingCapacity,u=l/Math.max(1,c),f=t.adaptations||[],h=t.scientificName||t.name,p=t.bodySize||"medium",_=t.hasMedicinalValue||!1,y=t.medicinalProperties||[],m=t.rarity||"common";return b.jsx("div",{onClick:i,style:{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(0, 0, 0, 0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,pointerEvents:"auto"},children:b.jsxs("div",{onClick:d=>d.stopPropagation(),style:{width:460,maxHeight:"85vh",backgroundColor:"rgba(11, 17, 32, 0.98)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",boxShadow:"0 8px 32px rgba(0, 0, 0, 0.6)",display:"flex",flexDirection:"column",overflow:"hidden"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",borderBottom:"1px solid rgba(74, 85, 104, 0.3)",background:"linear-gradient(135deg, rgba(66, 153, 225, 0.1) 0%, rgba(159, 122, 234, 0.1) 100%)"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[b.jsx("div",{style:{width:48,height:48,borderRadius:12,backgroundColor:"rgba(99, 179, 237, 0.15)",border:"1px solid rgba(99, 179, 237, 0.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28},children:JC[t.trophicLevel]||"🦎"}),b.jsxs("div",{children:[b.jsx("div",{style:{color:"#e2e8f0",fontSize:18,fontWeight:700},children:t.name}),b.jsx("div",{style:{color:"#718096",fontSize:12,fontStyle:"italic",marginTop:2},children:h})]})]}),b.jsx("button",{onClick:i,style:{background:"none",border:"none",color:"#a0aec0",fontSize:22,cursor:"pointer",padding:4,lineHeight:1},children:"×"})]}),b.jsxs("div",{style:{flex:1,overflowY:"auto",padding:20},children:[b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,padding:"8px 12px",backgroundColor:"rgba(26, 32, 44, 0.6)",borderRadius:8,marginBottom:16,border:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsx(Ml,{label:"营养级",value:QC[t.trophicLevel]||t.trophicLevel,color:"#63b3ed"}),b.jsx(Ml,{label:"体型",value:e2[p]||p,color:"#68d391"}),b.jsx(Ml,{label:"稀有度",value:b.jsx("span",{style:{padding:"2px 8px",backgroundColor:`${hd[m]}20`,border:`1px solid ${hd[m]}40`,borderRadius:4,color:hd[m],fontSize:11,fontWeight:600},children:t2[m]||m})}),b.jsx(Ml,{label:"状态",value:t.extinct?"已灭绝":t.isInvasive?"入侵物种":"本土物种",color:t.extinct?"#f56565":t.isInvasive?"#ed64a6":"#68d391"})]}),b.jsxs("div",{style:{marginBottom:16},children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"种群状态"}),b.jsxs("div",{style:{padding:12,backgroundColor:"rgba(26, 32, 44, 0.6)",borderRadius:8,border:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8},children:[b.jsx("span",{style:{color:"#e2e8f0",fontSize:14,fontWeight:700,fontFamily:"monospace"},children:Math.round(l).toLocaleString()}),b.jsxs("span",{style:{color:"#718096",fontSize:11},children:["/ ",c.toLocaleString()," 承载力"]})]}),b.jsx("div",{style:{width:"100%",height:8,backgroundColor:"rgba(74, 85, 104, 0.3)",borderRadius:4,overflow:"hidden"},children:b.jsx("div",{style:{width:`${Math.min(100,u*100)}%`,height:"100%",backgroundColor:u>.8?"#f56565":u>.5?"#f6ad55":"#68d391",borderRadius:4,transition:"width 0.3s ease-out"}})})]})]}),f.length>0&&b.jsxs("div",{style:{marginBottom:16},children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"适应特征"}),b.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:f.map((d,g)=>b.jsx("span",{style:{padding:"5px 10px",backgroundColor:"rgba(99, 179, 237, 0.15)",border:"1px solid rgba(99, 179, 237, 0.3)",borderRadius:6,color:"#63b3ed",fontSize:11,fontWeight:500},children:n2[d]||d},g))})]}),b.jsxs("div",{style:{marginBottom:16},children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"Lotka-Volterra 参数"}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8,padding:12,backgroundColor:"rgba(26, 32, 44, 0.6)",borderRadius:8,border:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#9f7aea",fontSize:16,fontWeight:700,fontFamily:"monospace"},children:"r"}),b.jsx("div",{style:{color:"#e2e8f0",fontSize:12,fontWeight:600},children:t.baseGrowthRate.toFixed(3)}),b.jsx("div",{style:{color:"#718096",fontSize:9,marginTop:2},children:"增长率"})]}),b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#f6ad55",fontSize:16,fontWeight:700,fontFamily:"monospace"},children:"a"}),b.jsx("div",{style:{color:"#e2e8f0",fontSize:12,fontWeight:600},children:(t.predationRate??.1).toFixed(3)}),b.jsx("div",{style:{color:"#718096",fontSize:9,marginTop:2},children:"捕食率"})]}),b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#68d391",fontSize:16,fontWeight:700,fontFamily:"monospace"},children:"b"}),b.jsx("div",{style:{color:"#e2e8f0",fontSize:12,fontWeight:600},children:(t.predatorEfficiency??.1).toFixed(3)}),b.jsx("div",{style:{color:"#718096",fontSize:9,marginTop:2},children:"转化效率"})]}),b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#f56565",fontSize:16,fontWeight:700,fontFamily:"monospace"},children:"m"}),b.jsx("div",{style:{color:"#e2e8f0",fontSize:12,fontWeight:600},children:t.baseMortalityRate.toFixed(3)}),b.jsx("div",{style:{color:"#718096",fontSize:9,marginTop:2},children:"死亡率"})]})]})]}),_&&b.jsxs("div",{children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"💊 药用价值"}),b.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:y.map((d,g)=>b.jsx("span",{style:{padding:"5px 10px",backgroundColor:"rgba(159, 122, 234, 0.15)",border:"1px solid rgba(159, 122, 234, 0.3)",borderRadius:6,color:"#b794f4",fontSize:11,fontWeight:500},children:d},g))})]})]}),b.jsxs("div",{style:{display:"flex",gap:8,padding:16,borderTop:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsx("button",{onClick:s,style:{flex:1,padding:"10px 16px",backgroundColor:"rgba(72, 187, 120, 0.15)",border:"1px solid rgba(72, 187, 120, 0.4)",borderRadius:8,color:"#68d391",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"🧬 采集样本"}),b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[b.jsx("input",{type:"number",value:o,onChange:d=>a(Math.max(1,parseInt(d.target.value)||1)),style:{width:60,padding:"8px 10px",backgroundColor:"rgba(45, 55, 72, 0.8)",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:8,color:"#e2e8f0",fontSize:12,textAlign:"center"}}),b.jsx("button",{onClick:()=>r(o),disabled:t.extinct,style:{padding:"10px 16px",backgroundColor:t.extinct?"rgba(74, 85, 104, 0.2)":"rgba(237, 100, 100, 0.15)",border:`1px solid ${t.extinct?"rgba(74, 85, 104, 0.3)":"rgba(237, 100, 100, 0.4)"}`,borderRadius:8,color:t.extinct?"#718096":"#fc8181",fontSize:12,fontWeight:600,cursor:t.extinct?"not-allowed":"pointer",transition:"all 0.2s"},children:"🎯 捕猎"})]}),b.jsx("button",{onClick:i,style:{padding:"10px 16px",backgroundColor:"rgba(74, 85, 104, 0.2)",border:"1px solid rgba(74, 85, 104, 0.4)",borderRadius:8,color:"#a0aec0",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"关闭"})]})]})})},r2={producer:"🌱",primary_consumer:"🐰",secondary_consumer:"🦊",top_predator:"🦁",apex_predator:"🦁",decomposer:"🍄"},s2={producer:"生产者",primary_consumer:"初级消费者",secondary_consumer:"次级消费者",top_predator:"顶级掠食者",apex_predator:"顶级掠食者",decomposer:"分解者"},o2={common:"#a0aec0",uncommon:"#68d391",rare:"#63b3ed",endangered:"#f6ad55",extinct:"#f56565"},El={low:"#68d391",medium:"#f6ad55",high:"#ed8936",critical:"#f56565"},a2={population_boom:"种群爆发",population_crash:"种群崩溃",extinction:"物种灭绝",species_introduction:"物种引入",invasive_outbreak:"入侵爆发",competitive_exclusion:"竞争排斥",biodiversity_shift:"生物多样性变化",ecosystem_instability:"生态系统不稳定"},Po=({label:t,value:e,icon:n,color:i="#63b3ed"})=>b.jsxs("div",{style:{flex:1,minWidth:100,padding:12,backgroundColor:"rgba(26, 32, 44, 0.6)",border:"1px solid rgba(74, 85, 104, 0.3)",borderRadius:8},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:[b.jsx("span",{style:{fontSize:16},children:n}),b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:t})]}),b.jsx("div",{style:{color:i,fontSize:16,fontWeight:700,fontFamily:"monospace"},children:e})]}),l2=({ecosystem:t,onClose:e,onHunt:n,onIntroduceSpecies:i})=>{const[r,s]=Be.useState(null),[o,a]=Be.useState(!1),[l,c]=Be.useState({}),u=d=>{const g=t.populations[d];if(!g||g.history.length<3)return"→";const v=g.history.slice(-5),x=v[0].count,M=(v[v.length-1].count-x)/Math.max(1,x);return M>.05?"↑":M<-.05?"↓":"→"},f=d=>{const g=u(d);return g==="↑"?"#68d391":g==="↓"?"#f56565":"#a0aec0"},h=t.history.length>0?t.history[t.history.length-1]:null,p=(h==null?void 0:h.biodiversityIndex)??0,_=(h==null?void 0:h.stabilityIndex)??0,y=[...t.events].reverse().slice(0,10),m=d=>{const g=l[d]||10;n(d,g)};return b.jsxs(b.Fragment,{children:[b.jsxs("div",{style:{position:"absolute",top:16,right:16,bottom:100,width:440,backgroundColor:"rgba(11, 17, 32, 0.92)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.5)",display:"flex",flexDirection:"column",pointerEvents:"auto"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",borderBottom:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[b.jsx("span",{style:{fontSize:18},children:"🌍"}),b.jsx("span",{style:{color:"#e2e8f0",fontSize:14,fontWeight:700},children:"行星生态系统"})]}),b.jsx("button",{onClick:e,style:{background:"none",border:"none",color:"#a0aec0",fontSize:18,cursor:"pointer",padding:4,lineHeight:1},children:"×"})]}),b.jsxs("div",{style:{flex:1,overflowY:"auto",padding:16},children:[b.jsxs("div",{style:{marginBottom:20},children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:10},children:"环境参数"}),b.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[b.jsx(Po,{label:"温度",value:`${t.environment.temperature.toFixed(1)} K`,icon:"🌡️",color:"#f6ad55"}),b.jsx(Po,{label:"降水",value:`${(t.environment.precipitation*100).toFixed(0)}%`,icon:"💧",color:"#63b3ed"}),b.jsx(Po,{label:"氧气",value:`${(t.environment.oxygenLevel*100).toFixed(1)}%`,icon:"💨",color:"#68d391"}),b.jsx(Po,{label:"生物多样性",value:(p*100).toFixed(0),icon:"🧬",color:"#9f7aea"}),b.jsx(Po,{label:"稳定性",value:`${(_*100).toFixed(0)}%`,icon:"⚖️",color:_>.6?"#68d391":_>.3?"#f6ad55":"#f56565"})]})]}),b.jsxs("div",{style:{marginBottom:20},children:[b.jsxs("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:10},children:["种群列表 (",t.species.filter(d=>!d.extinct).length," 种)"]}),b.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:t.species.filter(d=>!d.extinct).map(d=>{const g=t.populations[d.id],v=(g==null?void 0:g.count)??0,x=t.carryingCapacities[d.id]??d.carryingCapacity,A=v/Math.max(1,x);return b.jsxs("div",{onClick:()=>s(d),style:{display:"flex",alignItems:"center",gap:10,padding:10,backgroundColor:"rgba(26, 32, 44, 0.6)",border:"1px solid rgba(74, 85, 104, 0.3)",borderRadius:8,cursor:"pointer",transition:"all 0.2s"},onMouseEnter:M=>{M.currentTarget.style.backgroundColor="rgba(45, 55, 72, 0.8)",M.currentTarget.style.borderColor="rgba(99, 179, 237, 0.3)"},onMouseLeave:M=>{M.currentTarget.style.backgroundColor="rgba(26, 32, 44, 0.6)",M.currentTarget.style.borderColor="rgba(74, 85, 104, 0.3)"},children:[b.jsx("span",{style:{fontSize:20},children:r2[d.trophicLevel]||"🦎"}),b.jsxs("div",{style:{flex:1,minWidth:0},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[b.jsx("span",{style:{color:"#e2e8f0",fontSize:13,fontWeight:600},children:d.name}),d.isInvasive&&b.jsx("span",{style:{padding:"1px 6px",backgroundColor:"rgba(237, 100, 166, 0.2)",border:"1px solid rgba(237, 100, 166, 0.4)",borderRadius:3,color:"#ed64a6",fontSize:9,fontWeight:600},children:"入侵"})]}),b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:2},children:[b.jsx("span",{style:{color:"#718096",fontSize:10},children:s2[d.trophicLevel]||d.trophicLevel}),b.jsx("span",{style:{width:6,height:6,borderRadius:"50%",backgroundColor:o2[d.rarity]||"#a0aec0"}})]})]}),b.jsxs("div",{style:{textAlign:"right"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[b.jsx("span",{style:{color:f(d.id),fontSize:16,fontWeight:700},children:u(d.id)}),b.jsx("span",{style:{color:"#e2e8f0",fontSize:13,fontWeight:700,fontFamily:"monospace"},children:Math.round(v).toLocaleString()})]}),b.jsx("div",{style:{width:60,height:3,backgroundColor:"rgba(74, 85, 104, 0.3)",borderRadius:2,overflow:"hidden",marginTop:4,marginLeft:"auto"},children:b.jsx("div",{style:{width:`${Math.min(100,A*100)}%`,height:"100%",backgroundColor:A>.8?"#f56565":A>.5?"#f6ad55":"#68d391",borderRadius:2}})})]}),b.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[b.jsx("input",{type:"number",value:l[d.id]||10,onChange:M=>c(w=>({...w,[d.id]:Math.max(1,parseInt(M.target.value)||1)})),onClick:M=>M.stopPropagation(),style:{width:50,padding:"4px 6px",backgroundColor:"rgba(45, 55, 72, 0.8)",border:"1px solid rgba(74, 85, 104, 0.4)",borderRadius:4,color:"#e2e8f0",fontSize:11,textAlign:"center"}}),b.jsx("button",{onClick:M=>{M.stopPropagation(),m(d.id)},style:{padding:"4px 8px",backgroundColor:"rgba(237, 100, 100, 0.15)",border:"1px solid rgba(237, 100, 100, 0.4)",borderRadius:4,color:"#fc8181",fontSize:10,fontWeight:600,cursor:"pointer"},children:"捕猎"})]})]},d.id)})})]}),b.jsxs("div",{children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:10},children:"事件时间线"}),y.length===0?b.jsx("div",{style:{color:"#718096",fontSize:11,textAlign:"center",padding:20},children:"暂无生态事件"}):b.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:y.map(d=>b.jsxs("div",{style:{display:"flex",gap:10,padding:10,backgroundColor:"rgba(26, 32, 44, 0.6)",borderLeft:`3px solid ${El[d.severity]}`,borderRadius:6},children:[b.jsx("div",{style:{width:6,height:6,borderRadius:"50%",backgroundColor:El[d.severity],marginTop:5,flexShrink:0}}),b.jsxs("div",{style:{flex:1,minWidth:0},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[b.jsx("span",{style:{color:"#e2e8f0",fontSize:11,fontWeight:600},children:a2[d.type]||d.type}),b.jsx("span",{style:{padding:"1px 6px",backgroundColor:`${El[d.severity]}20`,borderRadius:3,color:El[d.severity],fontSize:9,fontWeight:600},children:d.severity})]}),b.jsx("div",{style:{color:"#a0aec0",fontSize:10,marginTop:2},children:d.description})]})]},d.id))})]})]}),b.jsxs("div",{style:{display:"flex",gap:8,padding:12,borderTop:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsx("button",{onClick:()=>{},style:{flex:1,padding:"10px 16px",backgroundColor:"rgba(237, 100, 100, 0.15)",border:"1px solid rgba(237, 100, 100, 0.4)",borderRadius:8,color:"#fc8181",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"🎯 捕猎"}),b.jsx("button",{onClick:()=>a(!0),style:{flex:1,padding:"10px 16px",backgroundColor:"rgba(159, 122, 234, 0.15)",border:"1px solid rgba(159, 122, 234, 0.4)",borderRadius:8,color:"#b794f4",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"🌱 引入物种"})]})]}),r&&b.jsx(i2,{species:r,population:t.populations[r.id],carryingCapacity:t.carryingCapacities[r.id],onClose:()=>s(null),onHunt:d=>{n(r.id,d)},onCollectSample:()=>{}}),o&&b.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(0, 0, 0, 0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,pointerEvents:"auto"},children:b.jsxs("div",{style:{width:400,backgroundColor:"rgba(11, 17, 32, 0.98)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",padding:20},children:[b.jsx("h3",{style:{color:"#e2e8f0",fontSize:16,margin:"0 0 16px 0"},children:"引入外来物种"}),b.jsx("p",{style:{color:"#a0aec0",fontSize:12,lineHeight:1.6,marginBottom:16},children:"引入外来物种可能对本地生态系统造成不可预测的影响，请谨慎操作。"}),b.jsxs("div",{style:{display:"flex",gap:8,justifyContent:"flex-end"},children:[b.jsx("button",{onClick:()=>a(!1),style:{padding:"8px 16px",backgroundColor:"rgba(74, 85, 104, 0.3)",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:6,color:"#a0aec0",fontSize:12,cursor:"pointer"},children:"取消"}),b.jsx("button",{onClick:()=>a(!1),style:{padding:"8px 16px",backgroundColor:"rgba(159, 122, 234, 0.2)",border:"1px solid rgba(159, 122, 234, 0.5)",borderRadius:6,color:"#b794f4",fontSize:12,fontWeight:600,cursor:"pointer"},children:"确认引入"})]})]})})]})},c2={pending:"#a0aec0",analyzing:"#4299e1",complete:"#48bb78",failed:"#f56565"},u2={pending:"待分析",analyzing:"分析中",complete:"已完成",failed:"分析失败"},d2={producer:"生产者",primary_consumer:"初级消费者",secondary_consumer:"次级消费者",apex_predator:"顶级掠食者",top_predator:"顶级掠食者",decomposer:"分解者"},f2={cold_resistant:"耐寒",heat_resistant:"耐热",high_oxygen:"高氧适应",low_oxygen:"低氧适应",aquatic:"水生",aerial:"飞行",nocturnal:"夜行性",camouflage:"伪装",venomous:"有毒",fast_metabolism:"高代谢",slow_metabolism:"低代谢",radiation_resistant:"抗辐射"},h2={preserve:{label:"保护",color:"#48bb78"},study:{label:"研究",color:"#4299e1"},harvest:{label:"采集",color:"#ed8936"},quarantine:{label:"隔离",color:"#f56565"}},p2=({client:t,onClose:e})=>{const[n,i]=Be.useState([]),[r,s]=Be.useState(!0),[o,a]=Be.useState(null),l=async()=>{try{s(!0);const h=await t.getMyBiosamples();i(h)}catch(h){console.error("加载生物样本失败:",h)}finally{s(!1)}};Be.useEffect(()=>{l()},[t]);const c=async h=>{try{await t.analyzeBiosample(h),l()}catch(p){console.error("启动分析失败:",p)}},u=h=>{const p=h2[h.recommendedAction]||{label:h.recommendedAction,color:"#a0aec0"};return b.jsxs("div",{style:{marginTop:12,paddingTop:12,borderTop:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsxs("div",{style:{marginBottom:10},children:[b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:"双名法"}),b.jsx("div",{style:{color:"#e2e8f0",fontSize:14,fontWeight:600,fontStyle:"italic",marginTop:2},children:h.scientificName})]}),b.jsxs("div",{style:{marginBottom:10},children:[b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:"营养级"}),b.jsx("div",{style:{color:"#63b3ed",fontSize:13,marginTop:2},children:d2[h.trophicLevel]||h.trophicLevel})]}),b.jsxs("div",{style:{marginBottom:10},children:[b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:"适应特征"}),b.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:4,marginTop:4},children:h.adaptations.map((_,y)=>b.jsx("span",{style:{padding:"2px 8px",backgroundColor:"rgba(99, 179, 237, 0.15)",border:"1px solid rgba(99, 179, 237, 0.3)",borderRadius:4,color:"#63b3ed",fontSize:10},children:f2[_]||_},y))})]}),h.hasMedicinalValue&&b.jsxs("div",{style:{marginBottom:10},children:[b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:"药用价值"}),b.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:4,marginTop:4},children:h.medicinalProperties.map((_,y)=>b.jsx("span",{style:{padding:"2px 8px",backgroundColor:"rgba(159, 122, 234, 0.15)",border:"1px solid rgba(159, 122, 234, 0.3)",borderRadius:4,color:"#9f7aea",fontSize:10},children:_},y))})]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#718096",fontSize:10,textTransform:"uppercase",letterSpacing:.5},children:"建议操作"}),b.jsx("div",{style:{marginTop:4},children:b.jsx("span",{style:{padding:"4px 10px",backgroundColor:`${p.color}20`,border:`1px solid ${p.color}50`,borderRadius:4,color:p.color,fontSize:11,fontWeight:600},children:p.label})})]})]})},f=h=>{var y,m;const p=(o==null?void 0:o.id)===h.id,_=c2[h.analysisStatus];return b.jsxs("div",{onClick:()=>a(p?null:h),style:{padding:14,backgroundColor:p?"rgba(66, 153, 225, 0.1)":"rgba(26, 32, 44, 0.6)",border:`1px solid ${p?"rgba(66, 153, 225, 0.5)":"rgba(74, 85, 104, 0.3)"}`,borderRadius:8,cursor:"pointer",marginBottom:8,transition:"all 0.2s"},children:[b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8},children:[b.jsxs("div",{children:[b.jsx("div",{style:{color:"#e2e8f0",fontSize:14,fontWeight:600},children:((y=h.analysis)==null?void 0:y.speciesName)||`样本 #${h.id.slice(-6)}`}),((m=h.analysis)==null?void 0:m.scientificName)&&b.jsx("div",{style:{color:"#718096",fontSize:11,fontStyle:"italic",marginTop:2},children:h.analysis.scientificName})]}),b.jsx("span",{style:{padding:"3px 8px",backgroundColor:`${_}20`,border:`1px solid ${_}50`,borderRadius:4,color:_,fontSize:10,fontWeight:600},children:u2[h.analysisStatus]})]}),(h.analysisStatus==="analyzing"||h.analysisStatus==="pending")&&b.jsxs("div",{style:{marginBottom:8},children:[b.jsx("div",{style:{width:"100%",height:4,backgroundColor:"rgba(74, 85, 104, 0.3)",borderRadius:2,overflow:"hidden"},children:b.jsx("div",{style:{width:`${h.analysisProgress}%`,height:"100%",backgroundColor:_,borderRadius:2,transition:"width 0.3s ease-out"}})}),b.jsxs("div",{style:{color:"#718096",fontSize:10,marginTop:4},children:["进度: ",h.analysisProgress.toFixed(0),"%"]})]}),h.analysisStatus==="pending"&&b.jsx("button",{onClick:d=>{d.stopPropagation(),c(h.id)},style:{padding:"6px 14px",backgroundColor:"rgba(66, 153, 225, 0.2)",border:"1px solid rgba(66, 153, 225, 0.5)",borderRadius:6,color:"#63b3ed",fontSize:11,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},onMouseEnter:d=>{d.currentTarget.style.backgroundColor="rgba(66, 153, 225, 0.3)"},onMouseLeave:d=>{d.currentTarget.style.backgroundColor="rgba(66, 153, 225, 0.2)"},children:"开始分析"}),p&&h.analysis&&u(h.analysis)]},h.id)};return b.jsxs("div",{style:{position:"absolute",top:16,right:16,bottom:100,width:380,backgroundColor:"rgba(11, 17, 32, 0.92)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.5)",display:"flex",flexDirection:"column",pointerEvents:"auto"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",borderBottom:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[b.jsx("span",{style:{fontSize:18},children:"🧬"}),b.jsx("span",{style:{color:"#e2e8f0",fontSize:14,fontWeight:700},children:"生物样本库"}),b.jsxs("span",{style:{padding:"2px 8px",backgroundColor:"rgba(72, 187, 120, 0.2)",borderRadius:4,color:"#68d391",fontSize:10,fontWeight:600},children:[n.length," 个样本"]})]}),b.jsx("button",{onClick:e,style:{background:"none",border:"none",color:"#a0aec0",fontSize:18,cursor:"pointer",padding:4,lineHeight:1},children:"×"})]}),b.jsx("div",{style:{flex:1,overflowY:"auto",padding:16},children:r?b.jsx("div",{style:{color:"#718096",textAlign:"center",padding:40},children:"加载样本中..."}):n.length===0?b.jsxs("div",{style:{textAlign:"center",padding:40},children:[b.jsx("div",{style:{fontSize:48,marginBottom:12},children:"🔬"}),b.jsx("div",{style:{color:"#a0aec0",fontSize:13},children:"暂无采集的生物样本"}),b.jsx("div",{style:{color:"#718096",fontSize:11,marginTop:6},children:"在行星表面探索以采集样本"})]}):n.map(f)})]})},wl=({value:t,max:e,label:n,color:i,unit:r})=>{const s=Math.min(100,Math.max(0,t/e*100)),o=t.toLocaleString(void 0,{maximumFractionDigits:1});return b.jsxs("div",{style:{marginBottom:12},children:[b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[b.jsx("span",{style:{color:"#a0aec0",fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:.5},children:n}),b.jsxs("span",{style:{color:i,fontSize:13,fontWeight:700,fontFamily:"monospace"},children:[o," ",r]})]}),b.jsx("div",{style:{width:"100%",height:8,backgroundColor:"rgba(26, 32, 44, 0.8)",borderRadius:4,overflow:"hidden",border:"1px solid rgba(74, 85, 104, 0.5)"},children:b.jsx("div",{style:{width:`${s}%`,height:"100%",backgroundColor:i,borderRadius:4,transition:"width 0.2s ease-out",boxShadow:`0 0 10px ${i}50`}})})]})},m2=({planets:t,playerPosition:e,target:n})=>{const s=Be.useMemo(()=>t.map(o=>{const a=o.localPosition.x-e.x,l=o.localPosition.z-e.z;return{id:o.id,name:o.name,x:90+a*.02,y:90+l*.02,isTarget:(n==null?void 0:n.id)===o.id}}).filter(o=>o.x>=0&&o.x<=180&&o.y>=0&&o.y<=180),[t,e,n,180,.02]);return b.jsxs("div",{style:{width:180,height:180,backgroundColor:"rgba(11, 17, 32, 0.9)",borderRadius:8,border:"1px solid rgba(74, 85, 104, 0.6)",position:"relative",overflow:"hidden"},children:[b.jsxs("svg",{width:180,height:180,style:{position:"absolute",top:0,left:0},children:[b.jsx("defs",{children:b.jsx("pattern",{id:"grid",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:b.jsx("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"rgba(74, 85, 104, 0.3)",strokeWidth:"0.5"})})}),b.jsx("rect",{width:"100%",height:"100%",fill:"url(#grid)"}),b.jsx("line",{x1:180/2,y1:0,x2:180/2,y2:180,stroke:"rgba(99, 179, 237, 0.3)",strokeWidth:"1"}),b.jsx("line",{x1:0,y1:180/2,x2:180,y2:180/2,stroke:"rgba(99, 179, 237, 0.3)",strokeWidth:"1"})]}),s.map(o=>b.jsx("div",{title:o.name,style:{position:"absolute",left:o.x-(o.isTarget?6:4),top:o.y-(o.isTarget?6:4),width:o.isTarget?12:8,height:o.isTarget?12:8,borderRadius:"50%",backgroundColor:o.isTarget?"#f56565":"#48bb78",boxShadow:o.isTarget?"0 0 12px #f56565, 0 0 4px #fff":"0 0 6px rgba(72, 187, 120, 0.6)",border:o.isTarget?"2px solid #fff":"none"}},o.id)),b.jsx("div",{style:{position:"absolute",left:180/2-6,top:180/2-6,width:12,height:12},children:b.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",children:b.jsx("polygon",{points:"6,0 10,10 6,8 2,10",fill:"#63b3ed",stroke:"#fff",strokeWidth:"1"})})})]})},pd=({mode:t,currentMode:e,label:n,onClick:i})=>{const r=t===e;return b.jsx("button",{onClick:i,style:{padding:"8px 12px",border:`1px solid ${r?"#4299e1":"rgba(74, 85, 104, 0.5)"}`,borderRadius:6,backgroundColor:r?"rgba(66, 153, 225, 0.2)":"rgba(26, 32, 44, 0.6)",color:r?"#63b3ed":"#a0aec0",fontSize:11,fontWeight:600,cursor:"pointer",transition:"all 0.2s",textTransform:"uppercase",letterSpacing:.5},children:n})},Qg=({label:t,icon:e,onClick:n,color:i="#63b3ed"})=>b.jsxs("button",{onClick:n,style:{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"10px 14px",border:`1px solid ${i}50`,borderRadius:8,backgroundColor:"rgba(26, 32, 44, 0.7)",color:"#e2e8f0",fontSize:10,fontWeight:500,cursor:"pointer",transition:"all 0.2s",minWidth:70},onMouseEnter:r=>{r.currentTarget.style.backgroundColor=`${i}20`,r.currentTarget.style.borderColor=i},onMouseLeave:r=>{r.currentTarget.style.backgroundColor="rgba(26, 32, 44, 0.7)",r.currentTarget.style.borderColor=`${i}50`},children:[b.jsx("span",{style:{fontSize:18},children:e}),b.jsx("span",{style:{textTransform:"uppercase",letterSpacing:.5},children:t})]}),g2=t=>t>1e9?`${(t/1e9).toFixed(2)} Gm`:t>1e6?`${(t/1e6).toFixed(2)} Mm`:t>1e3?`${(t/1e3).toFixed(2)} km`:`${t.toFixed(1)} m`,v2=t=>!isFinite(t)||t<0?"--":t>365*24*3600?`${(t/(365*24*3600)).toFixed(1)} 年`:t>24*3600?`${(t/(24*3600)).toFixed(1)} 天`:t>3600?`${(t/3600).toFixed(1)} 小时`:t>60?`${(t/60).toFixed(1)} 分钟`:`${t.toFixed(1)} 秒`,Tl=({active:t,label:e,icon:n,onClick:i})=>b.jsxs("button",{onClick:i,style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"8px 16px",border:`1px solid ${t?"#4299e1":"rgba(74, 85, 104, 0.5)"}`,borderRadius:8,backgroundColor:t?"rgba(66, 153, 225, 0.2)":"rgba(26, 32, 44, 0.6)",color:t?"#63b3ed":"#a0aec0",fontSize:10,fontWeight:600,cursor:"pointer",transition:"all 0.2s",textTransform:"uppercase",letterSpacing:.5,minWidth:70},children:[b.jsx("span",{style:{fontSize:16},children:n}),b.jsx("span",{children:e})]}),_2=({playerState:t,target:e,planets:n,onModeChange:i,onDiscoveryRecord:r,onBeaconPlace:s,client:o,ecosystem:a,onHunt:l,onIntroduceSpecies:c})=>{const[u,f]=Be.useState("navigation"),[h,p]=Be.useState(!1),[_,y]=Be.useState(!1);Be.useEffect(()=>{(t.mode===Gt.PLANET_SURFACE||t.onPlanetSurface)&&f("ecosystem")},[t.mode,t.onPlanetSurface]);const m=v=>{f(v),v==="ecosystem"?(p(!0),y(!1)):v==="biosample"?(y(!0),p(!1)):(p(!1),y(!1))},d=Be.useMemo(()=>Math.sqrt(t.velocity.x**2+t.velocity.y**2+t.velocity.z**2),[t.velocity]),g=Be.useMemo(()=>Math.sqrt(t.position.x**2+t.position.y**2+t.position.z**2),[t.position]);return b.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,bottom:0,pointerEvents:"none",fontFamily:"'Inter', 'Segoe UI', sans-serif"},children:[b.jsx("div",{style:{position:"absolute",top:16,left:16,pointerEvents:"auto"},children:b.jsxs("div",{style:{width:280,padding:16,backgroundColor:"rgba(11, 17, 32, 0.85)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.5)"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:16,paddingBottom:12,borderBottom:"1px solid rgba(74, 85, 104, 0.3)"},children:[b.jsx("span",{style:{fontSize:16},children:"🚀"}),b.jsx("span",{style:{color:"#e2e8f0",fontSize:14,fontWeight:700,letterSpacing:.5},children:"飞船状态"}),b.jsx("span",{style:{marginLeft:"auto",padding:"2px 8px",backgroundColor:t.mode===Gt.FREIGHT?"rgba(72, 187, 120, 0.2)":t.mode===Gt.ORBIT?"rgba(66, 153, 225, 0.2)":"rgba(237, 137, 54, 0.2)",borderRadius:4,color:t.mode===Gt.FREIGHT?"#68d391":t.mode===Gt.ORBIT?"#63b3ed":"#f6ad55",fontSize:10,fontWeight:600},children:t.mode})]}),b.jsx(wl,{label:"速度",value:d,max:1e4,color:"#48bb78",unit:"m/s"}),b.jsx(wl,{label:"高度",value:g,max:1e5,color:"#4299e1",unit:"m"}),b.jsx(wl,{label:"燃料",value:t.fuelMass,max:4e3,color:"#ed8936",unit:"kg"}),b.jsx(wl,{label:"Δv 剩余",value:t.deltaVRemaining,max:1e4,color:"#9f7aea",unit:"m/s"})]})}),b.jsx("div",{style:{position:"absolute",top:16,right:16,pointerEvents:"auto"},children:b.jsxs("div",{style:{padding:16,backgroundColor:"rgba(11, 17, 32, 0.85)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(74, 85, 104, 0.4)",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.5)"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[b.jsx("span",{style:{fontSize:16},children:"🗺️"}),b.jsx("span",{style:{color:"#e2e8f0",fontSize:13,fontWeight:700},children:"星系图"})]}),b.jsx(m2,{planets:n,playerPosition:t.position,target:e}),b.jsxs("div",{style:{marginTop:12,paddingTop:12,borderTop:"1px solid rgba(74, 85, 104, 0.3)",display:"flex",justifyContent:"space-between",fontSize:10,color:"#718096"},children:[b.jsxs("div",{children:[b.jsx("span",{style:{display:"inline-block",width:8,height:8,borderRadius:"50%",backgroundColor:"#48bb78",marginRight:4,verticalAlign:"middle"}}),"行星"]}),b.jsxs("div",{children:[b.jsx("span",{style:{display:"inline-block",width:8,height:8,borderRadius:"50%",backgroundColor:"#f56565",marginRight:4,verticalAlign:"middle"}}),"目标"]})]})]})}),e&&b.jsx("div",{style:{position:"absolute",top:16,left:"50%",transform:"translateX(-50%)",pointerEvents:"auto"},children:b.jsx("div",{style:{padding:"14px 24px",backgroundColor:"rgba(11, 17, 32, 0.9)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(66, 153, 225, 0.5)",boxShadow:"0 0 30px rgba(66, 153, 225, 0.2)"},children:b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:24},children:[b.jsxs("div",{children:[b.jsx("div",{style:{color:"#a0aec0",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:4},children:"当前目标"}),b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[b.jsx("span",{style:{fontSize:18},children:e.type==="star"?"⭐":e.type==="planet"?"🪐":e.type==="station"?"🛰️":"📍"}),b.jsx("span",{style:{color:"#fff",fontSize:18,fontWeight:700},children:e.name})]})]}),b.jsxs("div",{style:{display:"flex",gap:24},children:[b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#718096",fontSize:9,textTransform:"uppercase",marginBottom:4},children:"距离"}),b.jsx("div",{style:{color:"#63b3ed",fontSize:15,fontWeight:700,fontFamily:"monospace"},children:g2(e.distance)})]}),b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#718096",fontSize:9,textTransform:"uppercase",marginBottom:4},children:"到达时间"}),b.jsx("div",{style:{color:"#48bb78",fontSize:15,fontWeight:700,fontFamily:"monospace"},children:v2(e.eta)})]}),b.jsxs("div",{style:{textAlign:"center"},children:[b.jsx("div",{style:{color:"#718096",fontSize:9,textTransform:"uppercase",marginBottom:4},children:"所需 Δv"}),b.jsxs("div",{style:{color:"#f6ad55",fontSize:15,fontWeight:700,fontFamily:"monospace"},children:[e.deltaVRequired.toFixed(0)," m/s"]})]})]})]})})}),h&&a&&b.jsx(l2,{ecosystem:a,onClose:()=>{p(!1),f("navigation")},onHunt:l||(()=>{}),onIntroduceSpecies:c||(()=>{})}),_&&o&&b.jsx(p2,{client:o,onClose:()=>{y(!1),f("navigation")}}),b.jsx("div",{style:{position:"absolute",bottom:16,left:"50%",transform:"translateX(-50%)",pointerEvents:"auto"},children:b.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:12},children:[b.jsxs("div",{style:{display:"flex",gap:8,padding:"8px 12px",backgroundColor:"rgba(11, 17, 32, 0.85)",backdropFilter:"blur(10px)",borderRadius:10,border:"1px solid rgba(74, 85, 104, 0.4)"},children:[b.jsx(pd,{mode:Gt.FREIGHT,currentMode:t.mode,label:"星系",onClick:()=>i(Gt.FREIGHT)}),b.jsx(pd,{mode:Gt.ORBIT,currentMode:t.mode,label:"轨道",onClick:()=>i(Gt.ORBIT)}),b.jsx(pd,{mode:Gt.PLANET_SURFACE,currentMode:t.mode,label:"行星",onClick:()=>i(Gt.PLANET_SURFACE)})]}),b.jsxs("div",{style:{display:"flex",gap:8,padding:"8px 12px",backgroundColor:"rgba(11, 17, 32, 0.85)",backdropFilter:"blur(10px)",borderRadius:10,border:"1px solid rgba(74, 85, 104, 0.4)"},children:[b.jsx(Tl,{tab:"navigation",active:u==="navigation",label:"导航",icon:"🧭",onClick:()=>m("navigation")}),b.jsx(Tl,{tab:"ecosystem",active:u==="ecosystem",label:"生态",icon:"🌍",onClick:()=>m("ecosystem")}),b.jsx(Tl,{tab:"biosample",active:u==="biosample",label:"样本",icon:"🧬",onClick:()=>m("biosample")}),b.jsx(Tl,{tab:"map",active:u==="map",label:"地图",icon:"🗺️",onClick:()=>m("map")})]}),u==="navigation"&&b.jsxs("div",{style:{display:"flex",gap:10,padding:"8px 12px",backgroundColor:"rgba(11, 17, 32, 0.85)",backdropFilter:"blur(10px)",borderRadius:10,border:"1px solid rgba(74, 85, 104, 0.4)"},children:[b.jsx(Qg,{label:"发现记录",icon:"🔭",onClick:r,color:"#9f7aea"}),b.jsx(Qg,{label:"放置信标",icon:"📍",onClick:s,color:"#ed64a6"})]})]})}),b.jsx("div",{style:{position:"absolute",bottom:16,left:16,pointerEvents:"auto"},children:b.jsxs("div",{style:{padding:12,backgroundColor:"rgba(11, 17, 32, 0.8)",borderRadius:8,border:"1px solid rgba(74, 85, 104, 0.3)",fontSize:10,color:"#718096",lineHeight:1.8,maxWidth:240},children:[b.jsx("div",{style:{color:"#a0aec0",fontWeight:600,marginBottom:6},children:"⌨️ 控制"}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"W/S"})," - 主推进/反推"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"A/D"})," - 偏航"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"Q/E"})," - 滚转"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"R/F"})," - 俯仰"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"Space"})," - 自动减速"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"V"})," - 切换视角"]}),b.jsxs("div",{style:{marginTop:6,paddingTop:6,borderTop:"1px solid rgba(74, 85, 104, 0.2)"},children:[b.jsx("span",{style:{color:"#63b3ed"},children:"右键拖动"})," - 视角旋转"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"滚轮"})," - 缩放"]}),b.jsxs("div",{children:[b.jsx("span",{style:{color:"#63b3ed"},children:"左键点击"})," - 选择目标"]})]})})]})};function yy(t,e){return function(){return t.apply(e,arguments)}}const{toString:y2}=Object.prototype,{getPrototypeOf:ro}=Object,{iterator:Aa,toStringTag:xy}=Symbol,Rc=(({hasOwnProperty:t})=>(e,n)=>t.call(e,n))(Object.prototype),ya=(t,e)=>{let n=t;const i=[];for(;n!=null&&n!==Object.prototype;){if(i.indexOf(n)!==-1)return!1;if(i.push(n),Rc(n,e))return!0;n=ro(n)}return!1},x2=(t,e)=>t!=null&&ya(t,e)?t[e]:void 0,Xh=(t=>e=>{const n=y2.call(e);return t[n]||(t[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),li=t=>(t=t.toLowerCase(),e=>Xh(e)===t),Jc=t=>e=>typeof e===t,{isArray:Jr}=Array,so=Jc("undefined");function po(t){return t!==null&&!so(t)&&t.constructor!==null&&!so(t.constructor)&&En(t.constructor.isBuffer)&&t.constructor.isBuffer(t)}const Sy=li("ArrayBuffer");function S2(t){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(t):e=t&&t.buffer&&Sy(t.buffer),e}const M2=Jc("string"),En=Jc("function"),My=Jc("number"),mo=t=>t!==null&&typeof t=="object",E2=t=>t===!0||t===!1,Wl=t=>{if(!mo(t))return!1;const e=ro(t);return(e===null||e===Object.prototype||ro(e)===null)&&!ya(t,xy)&&!ya(t,Aa)},w2=t=>{if(!mo(t)||po(t))return!1;try{return Object.keys(t).length===0&&Object.getPrototypeOf(t)===Object.prototype}catch{return!1}},T2=li("Date"),b2=li("File"),A2=t=>!!(t&&typeof t.uri<"u"),R2=t=>t&&typeof t.getParts<"u",C2=li("Blob"),P2=li("FileList"),L2=t=>mo(t)&&En(t.pipe);function D2(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const e0=D2(),t0=typeof e0.FormData<"u"?e0.FormData:void 0,I2=t=>{if(!t)return!1;if(t0&&t instanceof t0)return!0;const e=ro(t);if(!e||e===Object.prototype||!En(t.append))return!1;const n=Xh(t);return n==="formdata"||n==="object"&&En(t.toString)&&t.toString()==="[object FormData]"},N2=li("URLSearchParams"),[U2,O2,F2,k2]=["ReadableStream","Request","Response","Headers"].map(li),z2=t=>t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Ra(t,e,{allOwnKeys:n=!1}={}){if(t===null||typeof t>"u")return;let i,r;if(typeof t!="object"&&(t=[t]),Jr(t))for(i=0,r=t.length;i<r;i++)e.call(null,t[i],i,t);else{if(po(t))return;const s=n?Object.getOwnPropertyNames(t):Object.keys(t),o=s.length;let a;for(i=0;i<o;i++)a=s[i],e.call(null,t[a],a,t)}}function Ey(t,e){if(po(t))return null;e=e.toLowerCase();const n=Object.keys(t);let i=n.length,r;for(;i-- >0;)if(r=n[i],e===r.toLowerCase())return r;return null}const zr=(()=>typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global)(),wy=t=>!so(t)&&t!==zr;function Cf(...t){const{caseless:e,skipUndefined:n}=wy(this)&&this||{},i={},r=(s,o)=>{if(o==="__proto__"||o==="constructor"||o==="prototype")return;const a=e&&typeof o=="string"&&Ey(i,o)||o,l=Rc(i,a)?i[a]:void 0;Wl(l)&&Wl(s)?i[a]=Cf(l,s):Wl(s)?i[a]=Cf({},s):Jr(s)?i[a]=s.slice():(!n||!so(s))&&(i[a]=s)};for(let s=0,o=t.length;s<o;s++){const a=t[s];if(!a||po(a)||(Ra(a,r),typeof a!="object"||Jr(a)))continue;const l=Object.getOwnPropertySymbols(a);for(let c=0;c<l.length;c++){const u=l[c];Z2.call(a,u)&&r(a[u],u)}}return i}const B2=(t,e,n,{allOwnKeys:i}={})=>(Ra(e,(r,s)=>{n&&En(r)?Object.defineProperty(t,s,{__proto__:null,value:yy(r,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(t,s,{__proto__:null,value:r,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),t),H2=t=>(t.charCodeAt(0)===65279&&(t=t.slice(1)),t),V2=(t,e,n,i)=>{t.prototype=Object.create(e.prototype,i),Object.defineProperty(t.prototype,"constructor",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(t,"super",{__proto__:null,value:e.prototype}),n&&Object.assign(t.prototype,n)},G2=(t,e,n,i)=>{let r,s,o;const a={};if(e=e||{},t==null)return e;do{for(r=Object.getOwnPropertyNames(t),s=r.length;s-- >0;)o=r[s],(!i||i(o,t,e))&&!a[o]&&(e[o]=t[o],a[o]=!0);t=n!==!1&&ro(t)}while(t&&(!n||n(t,e))&&t!==Object.prototype);return e},W2=(t,e,n)=>{t=String(t),(n===void 0||n>t.length)&&(n=t.length),n-=e.length;const i=t.indexOf(e,n);return i!==-1&&i===n},j2=t=>{if(!t)return null;if(Jr(t))return t;let e=t.length;if(!My(e))return null;const n=new Array(e);for(;e-- >0;)n[e]=t[e];return n},X2=(t=>e=>t&&e instanceof t)(typeof Uint8Array<"u"&&ro(Uint8Array)),q2=(t,e)=>{const i=(t&&t[Aa]).call(t);let r;for(;(r=i.next())&&!r.done;){const s=r.value;e.call(t,s[0],s[1])}},$2=(t,e)=>{let n;const i=[];for(;(n=t.exec(e))!==null;)i.push(n);return i},Y2=li("HTMLFormElement"),K2=t=>t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,i,r){return i.toUpperCase()+r}),{propertyIsEnumerable:Z2}=Object.prototype,J2=li("RegExp"),Ty=(t,e)=>{const n=Object.getOwnPropertyDescriptors(t),i={};Ra(n,(r,s)=>{let o;(o=e(r,s,t))!==!1&&(i[s]=o||r)}),Object.defineProperties(t,i)},Q2=t=>{Ty(t,(e,n)=>{if(En(t)&&["arguments","caller","callee"].includes(n))return!1;const i=t[n];if(En(i)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},eP=(t,e)=>{const n={},i=r=>{r.forEach(s=>{n[s]=!0})};return Jr(t)?i(t):i(String(t).split(e)),n},tP=()=>{},nP=(t,e)=>t!=null&&Number.isFinite(t=+t)?t:e;function iP(t){return!!(t&&En(t.append)&&t[xy]==="FormData"&&t[Aa])}const rP=t=>{const e=new WeakSet,n=i=>{if(mo(i)){if(e.has(i))return;if(po(i))return i;if(!("toJSON"in i)){e.add(i);const r=Jr(i)?[]:{};return Ra(i,(s,o)=>{const a=n(s);!so(a)&&(r[o]=a)}),e.delete(i),r}}return i};return n(t)},sP=li("AsyncFunction"),oP=t=>t&&(mo(t)||En(t))&&En(t.then)&&En(t.catch),by=((t,e)=>t?setImmediate:e?((n,i)=>(zr.addEventListener("message",({source:r,data:s})=>{r===zr&&s===n&&i.length&&i.shift()()},!1),r=>{i.push(r),zr.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",En(zr.postMessage)),aP=typeof queueMicrotask<"u"?queueMicrotask.bind(zr):typeof process<"u"&&process.nextTick||by,Ay=t=>t!=null&&En(t[Aa]),lP=t=>t!=null&&ya(t,Aa)&&Ay(t),I={isArray:Jr,isArrayBuffer:Sy,isBuffer:po,isFormData:I2,isArrayBufferView:S2,isString:M2,isNumber:My,isBoolean:E2,isObject:mo,isPlainObject:Wl,isEmptyObject:w2,isReadableStream:U2,isRequest:O2,isResponse:F2,isHeaders:k2,isUndefined:so,isDate:T2,isFile:b2,isReactNativeBlob:A2,isReactNative:R2,isBlob:C2,isRegExp:J2,isFunction:En,isStream:L2,isURLSearchParams:N2,isTypedArray:X2,isFileList:P2,forEach:Ra,merge:Cf,extend:B2,trim:z2,stripBOM:H2,inherits:V2,toFlatObject:G2,kindOf:Xh,kindOfTest:li,endsWith:W2,toArray:j2,forEachEntry:q2,matchAll:$2,isHTMLForm:Y2,hasOwnProperty:Rc,hasOwnProp:Rc,hasOwnInPrototypeChain:ya,getSafeProp:x2,reduceDescriptors:Ty,freezeMethods:Q2,toObjectSet:eP,toCamelCase:K2,noop:tP,toFiniteNumber:nP,findKey:Ey,global:zr,isContextDefined:wy,isSpecCompliantForm:iP,toJSONObject:rP,isAsyncFn:sP,isThenable:oP,setImmediate:by,asap:aP,isIterable:Ay,isSafeIterable:lP},cP=I.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),uP=t=>{const e={};let n,i,r;return t&&t.split(`
`).forEach(function(o){r=o.indexOf(":"),n=o.substring(0,r).trim().toLowerCase(),i=o.substring(r+1).trim(),!(!n||e[n]&&cP[n])&&(n==="set-cookie"?e[n]?e[n].push(i):e[n]=[i]:e[n]=e[n]?e[n]+", "+i:i)}),e};function dP(t){let e=0,n=t.length;for(;e<n;){const i=t.charCodeAt(e);if(i!==9&&i!==32)break;e+=1}for(;n>e;){const i=t.charCodeAt(n-1);if(i!==9&&i!==32)break;n-=1}return e===0&&n===t.length?t:t.slice(e,n)}const fP=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),hP=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function qh(t,e){return I.isArray(t)?t.map(n=>qh(n,e)):dP(String(t).replace(e,""))}const pP=t=>qh(t,fP),mP=t=>qh(t,hP);function Ry(t){const e=Object.create(null);return I.forEach(t.toJSON(),(n,i)=>{e[i]=mP(n)}),e}const n0=Symbol("internals");function Lo(t){return t&&String(t).trim().toLowerCase()}function jl(t){return t===!1||t==null?t:I.isArray(t)?t.map(jl):pP(String(t))}function gP(t){const e=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=n.exec(t);)e[i[1]]=i[2];return e}const vP=t=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());function md(t,e,n,i,r){if(I.isFunction(i))return i.call(this,e,n);if(r&&(e=n),!!I.isString(e)){if(I.isString(i))return e.indexOf(i)!==-1;if(I.isRegExp(i))return i.test(e)}}function _P(t){return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,n,i)=>n.toUpperCase()+i)}function yP(t,e){const n=I.toCamelCase(" "+e);["get","set","has"].forEach(i=>{Object.defineProperty(t,i+n,{__proto__:null,value:function(r,s,o){return this[i].call(this,e,r,s,o)},configurable:!0})})}let nn=class{constructor(e){e&&this.set(e)}set(e,n,i){const r=this;function s(a,l,c){const u=Lo(l);if(!u)return;const f=I.findKey(r,u);(!f||r[f]===void 0||c===!0||c===void 0&&r[f]!==!1)&&(r[f||l]=jl(a))}const o=(a,l)=>I.forEach(a,(c,u)=>s(c,u,l));if(I.isPlainObject(e)||e instanceof this.constructor)o(e,n);else if(I.isString(e)&&(e=e.trim())&&!vP(e))o(uP(e),n);else if(I.isObject(e)&&I.isSafeIterable(e)){let a=Object.create(null),l,c;for(const u of e){if(!I.isArray(u))throw new TypeError("Object iterator must return a key-value pair");c=u[0],I.hasOwnProp(a,c)?(l=a[c],a[c]=I.isArray(l)?[...l,u[1]]:[l,u[1]]):a[c]=u[1]}o(a,n)}else e!=null&&s(n,e,i);return this}get(e,n){if(e=Lo(e),e){const i=I.findKey(this,e);if(i){const r=this[i];if(!n)return r;if(n===!0)return gP(r);if(I.isFunction(n))return n.call(this,r,i);if(I.isRegExp(n))return n.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,n){if(e=Lo(e),e){const i=I.findKey(this,e);return!!(i&&this[i]!==void 0&&(!n||md(this,this[i],i,n)))}return!1}delete(e,n){const i=this;let r=!1;function s(o){if(o=Lo(o),o){const a=I.findKey(i,o);a&&(!n||md(i,i[a],a,n))&&(delete i[a],r=!0)}}return I.isArray(e)?e.forEach(s):s(e),r}clear(e){const n=Object.keys(this);let i=n.length,r=!1;for(;i--;){const s=n[i];(!e||md(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const n=this,i={};return I.forEach(this,(r,s)=>{const o=I.findKey(i,s);if(o){n[o]=jl(r),delete n[s];return}const a=e?_P(s):String(s).trim();a!==s&&delete n[s],n[a]=jl(r),i[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const n=Object.create(null);return I.forEach(this,(i,r)=>{i!=null&&i!==!1&&(n[r]=e&&I.isArray(i)?i.join(", "):i)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,n])=>e+": "+n).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...n){const i=new this(e);return n.forEach(r=>i.set(r)),i}static accessor(e){const i=(this[n0]=this[n0]={accessors:{}}).accessors,r=this.prototype;function s(o){const a=Lo(o);i[a]||(yP(r,o),i[a]=!0)}return I.isArray(e)?e.forEach(s):s(e),this}};nn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);I.reduceDescriptors(nn.prototype,({value:t},e)=>{let n=e[0].toUpperCase()+e.slice(1);return{get:()=>t,set(i){this[n]=i}}});I.freezeMethods(nn);const xP="[REDACTED ****]";function SP(t){if(I.hasOwnProp(t,"toJSON"))return!0;let e=Object.getPrototypeOf(t);for(;e&&e!==Object.prototype;){if(I.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function MP(t,e){const n=new Set(e.map(s=>String(s).toLowerCase())),i=[],r=s=>{if(s===null||typeof s!="object"||I.isBuffer(s))return s;if(i.indexOf(s)!==-1)return;s instanceof nn&&(s=s.toJSON()),i.push(s);let o;if(I.isArray(s))o=[],s.forEach((a,l)=>{const c=r(a);I.isUndefined(c)||(o[l]=c)});else{if(!I.isPlainObject(s)&&SP(s))return i.pop(),s;o=Object.create(null);for(const[a,l]of Object.entries(s)){const c=n.has(a.toLowerCase())?xP:r(l);I.isUndefined(c)||(o[a]=c)}}return i.pop(),o};return r(t)}let me=class Cy extends Error{static from(e,n,i,r,s,o){const a=new Cy(e.message,n||e.code,i,r,s);return a.cause=e,a.name=e.name,e.status!=null&&a.status==null&&(a.status=e.status),o&&Object.assign(a,o),a}constructor(e,n,i,r,s){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,n&&(this.code=n),i&&(this.config=i),r&&(this.request=r),s&&(this.response=s,this.status=s.status)}toJSON(){const e=this.config,n=e&&I.hasOwnProp(e,"redact")?e.redact:void 0,i=I.isArray(n)&&n.length>0?MP(e,n):I.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:i,code:this.code,status:this.status}}};me.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";me.ERR_BAD_OPTION="ERR_BAD_OPTION";me.ECONNABORTED="ECONNABORTED";me.ETIMEDOUT="ETIMEDOUT";me.ECONNREFUSED="ECONNREFUSED";me.ERR_NETWORK="ERR_NETWORK";me.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";me.ERR_DEPRECATED="ERR_DEPRECATED";me.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";me.ERR_BAD_REQUEST="ERR_BAD_REQUEST";me.ERR_CANCELED="ERR_CANCELED";me.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";me.ERR_INVALID_URL="ERR_INVALID_URL";me.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const EP=null,Py=100;function Pf(t){return I.isPlainObject(t)||I.isArray(t)}function Ly(t){return I.endsWith(t,"[]")?t.slice(0,-2):t}function gd(t,e,n){return t?t.concat(e).map(function(r,s){return r=Ly(r),!n&&s?"["+r+"]":r}).join(n?".":""):e}function wP(t){return I.isArray(t)&&!t.some(Pf)}const TP=I.toFlatObject(I,{},null,function(e){return/^is[A-Z]/.test(e)});function Qc(t,e,n){if(!I.isObject(t))throw new TypeError("target must be an object");e=e||new FormData,n=I.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(g,v){return!I.isUndefined(v[g])});const i=n.metaTokens,r=n.visitor||_,s=n.dots,o=n.indexes,a=n.Blob||typeof Blob<"u"&&Blob,l=n.maxDepth===void 0?Py:n.maxDepth,c=a&&I.isSpecCompliantForm(e),u=[];if(!I.isFunction(r))throw new TypeError("visitor must be a function");function f(d){if(d===null)return"";if(I.isDate(d))return d.toISOString();if(I.isBoolean(d))return d.toString();if(!c&&I.isBlob(d))throw new me("Blob is not supported. Use a Buffer instead.");return I.isArrayBuffer(d)||I.isTypedArray(d)?c&&typeof Blob=="function"?new Blob([d]):Buffer.from(d):d}function h(d){if(d>l)throw new me("Object is too deeply nested ("+d+" levels). Max depth: "+l,me.ERR_FORM_DATA_DEPTH_EXCEEDED)}function p(d,g){if(l===1/0)return JSON.stringify(d);const v=[];return JSON.stringify(d,function(A,M){if(!I.isObject(M))return M;for(;v.length&&v[v.length-1]!==this;)v.pop();return v.push(M),h(g+v.length-1),M})}function _(d,g,v){let x=d;if(I.isReactNative(e)&&I.isReactNativeBlob(d))return e.append(gd(v,g,s),f(d)),!1;if(d&&!v&&typeof d=="object"){if(I.endsWith(g,"{}"))g=i?g:g.slice(0,-2),d=p(d,1);else if(I.isArray(d)&&wP(d)||(I.isFileList(d)||I.endsWith(g,"[]"))&&(x=I.toArray(d)))return g=Ly(g),x.forEach(function(M,w){!(I.isUndefined(M)||M===null)&&e.append(o===!0?gd([g],w,s):o===null?g:g+"[]",f(M))}),!1}return Pf(d)?!0:(e.append(gd(v,g,s),f(d)),!1)}const y=Object.assign(TP,{defaultVisitor:_,convertValue:f,isVisitable:Pf});function m(d,g,v=0){if(!I.isUndefined(d)){if(h(v),u.indexOf(d)!==-1)throw new Error("Circular reference detected in "+g.join("."));u.push(d),I.forEach(d,function(A,M){(!(I.isUndefined(A)||A===null)&&r.call(e,A,I.isString(M)?M.trim():M,g,y))===!0&&m(A,g?g.concat(M):[M],v+1)}),u.pop()}}if(!I.isObject(t))throw new TypeError("data must be an object");return m(t),e}function i0(t){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(t).replace(/[!'()~]|%20/g,function(i){return e[i]})}function $h(t,e){this._pairs=[],t&&Qc(t,this,e)}const Dy=$h.prototype;Dy.append=function(e,n){this._pairs.push([e,n])};Dy.toString=function(e){const n=e?function(i){return e.call(this,i,i0)}:i0;return this._pairs.map(function(r){return n(r[0])+"="+n(r[1])},"").join("&")};function bP(t){return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Iy(t,e,n){if(!e)return t;const i=I.isFunction(n)?{serialize:n}:n,r=I.getSafeProp(i,"encode")||bP,s=I.getSafeProp(i,"serialize");let o;if(s?o=s(e,i):o=I.isURLSearchParams(e)?e.toString():new $h(e,i).toString(r),o){const a=t.indexOf("#");a!==-1&&(t=t.slice(0,a)),t+=(t.indexOf("?")===-1?"?":"&")+o}return t}class r0{constructor(){this.handlers=[]}use(e,n,i){return this.handlers.push({fulfilled:e,rejected:n,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){I.forEach(this.handlers,function(i){i!==null&&e(i)})}}const Yh={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},AP=typeof URLSearchParams<"u"?URLSearchParams:$h,RP=typeof FormData<"u"?FormData:null,CP=typeof Blob<"u"?Blob:null,PP={isBrowser:!0,classes:{URLSearchParams:AP,FormData:RP,Blob:CP},protocols:["http","https","file","blob","url","data"]},Kh=typeof window<"u"&&typeof document<"u",Lf=typeof navigator=="object"&&navigator||void 0,LP=Kh&&(!Lf||["ReactNative","NativeScript","NS"].indexOf(Lf.product)<0),DP=(()=>typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function")(),IP=Kh&&window.location.href||"http://localhost",NP=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Kh,hasStandardBrowserEnv:LP,hasStandardBrowserWebWorkerEnv:DP,navigator:Lf,origin:IP},Symbol.toStringTag,{value:"Module"})),jt={...NP,...PP};function UP(t,e){return Qc(t,new jt.classes.URLSearchParams,{visitor:function(n,i,r,s){return jt.isNode&&I.isBuffer(n)?(this.append(i,n.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)},...e})}const s0=Py;function Ny(t){if(t>s0)throw new me("FormData field is too deeply nested ("+t+" levels). Max depth: "+s0,me.ERR_FORM_DATA_DEPTH_EXCEEDED)}function OP(t){const e=[],n=/\w+|\[(\w*)]/g;let i;for(;(i=n.exec(t))!==null;)Ny(e.length),e.push(i[0]==="[]"?"":i[1]||i[0]);return e}function FP(t){const e={},n=Object.keys(t);let i;const r=n.length;let s;for(i=0;i<r;i++)s=n[i],e[s]=t[s];return e}function Uy(t){function e(n,i,r,s){Ny(s);let o=n[s++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=s>=n.length;return o=!o&&I.isArray(r)?r.length:o,l?(I.hasOwnProp(r,o)?r[o]=I.isArray(r[o])?r[o].concat(i):[r[o],i]:r[o]=i,!a):((!I.hasOwnProp(r,o)||!I.isObject(r[o]))&&(r[o]=[]),e(n,i,r[o],s)&&I.isArray(r[o])&&(r[o]=FP(r[o])),!a)}if(I.isFormData(t)&&I.isFunction(t.entries)){const n={};return I.forEachEntry(t,(i,r)=>{e(OP(i),r,n,0)}),n}return null}const ys=(t,e)=>t!=null&&I.hasOwnProp(t,e)?t[e]:void 0;function kP(t,e,n){if(I.isString(t))try{return(e||JSON.parse)(t),I.trim(t)}catch(i){if(i.name!=="SyntaxError")throw i}return(n||JSON.stringify)(t)}const Ca={transitional:Yh,adapter:["xhr","http","fetch"],transformRequest:[function(e,n){const i=n.getContentType()||"",r=i.indexOf("application/json")>-1,s=I.isObject(e);if(s&&I.isHTMLForm(e)&&(e=new FormData(e)),I.isFormData(e))return r?JSON.stringify(Uy(e)):e;if(I.isArrayBuffer(e)||I.isBuffer(e)||I.isStream(e)||I.isFile(e)||I.isBlob(e)||I.isReadableStream(e))return e;if(I.isArrayBufferView(e))return e.buffer;if(I.isURLSearchParams(e))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(s){const l=ys(this,"formSerializer");if(i.indexOf("application/x-www-form-urlencoded")>-1)return UP(e,l).toString();if((a=I.isFileList(e))||i.indexOf("multipart/form-data")>-1){const c=ys(this,"env"),u=c&&c.FormData;return Qc(a?{"files[]":e}:e,u&&new u,l)}}return s||r?(n.setContentType("application/json",!1),kP(e)):e}],transformResponse:[function(e){const n=ys(this,"transitional")||Ca.transitional,i=n&&n.forcedJSONParsing,r=ys(this,"responseType"),s=r==="json";if(I.isResponse(e)||I.isReadableStream(e))return e;if(e&&I.isString(e)&&(i&&!r||s)){const a=!(n&&n.silentJSONParsing)&&s;try{return JSON.parse(e,ys(this,"parseReviver"))}catch(l){if(a)throw l.name==="SyntaxError"?me.from(l,me.ERR_BAD_RESPONSE,this,null,ys(this,"response")):l}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:jt.classes.FormData,Blob:jt.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};I.forEach(["delete","get","head","post","put","patch","query"],t=>{Ca.headers[t]={}});function vd(t,e){const n=this||Ca,i=e||n,r=nn.from(i.headers);let s=i.data;return I.forEach(t,function(a){s=a.call(n,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function Oy(t){return!!(t&&t.__CANCEL__)}let Pa=class extends me{constructor(e,n,i){super(e??"canceled",me.ERR_CANCELED,n,i),this.name="CanceledError",this.__CANCEL__=!0}};function Fy(t,e,n){const i=n.config.validateStatus;!n.status||!i||i(n.status)?t(n):e(new me("Request failed with status code "+n.status,n.status>=400&&n.status<500?me.ERR_BAD_REQUEST:me.ERR_BAD_RESPONSE,n.config,n.request,n))}function zP(t){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(t);return e&&e[1]||""}function BP(t,e){t=t||10;const n=new Array(t),i=new Array(t);let r=0,s=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=i[s];o||(o=c),n[r]=l,i[r]=c;let f=s,h=0;for(;f!==r;)h+=n[f++],f=f%t;if(r=(r+1)%t,r===s&&(s=(s+1)%t),c-o<e)return;const p=u&&c-u;return p?Math.round(h*1e3/p):void 0}}function HP(t,e){let n=0,i=1e3/e,r,s;const o=(c,u=Date.now())=>{n=u,r=null,s&&(clearTimeout(s),s=null),t(...c)};return[(...c)=>{const u=Date.now(),f=u-n;f>=i?o(c,u):(r=c,s||(s=setTimeout(()=>{s=null,o(r)},i-f)))},()=>r&&o(r)]}const Cc=(t,e,n=3)=>{let i=0;const r=BP(50,250);return HP(s=>{if(!s||typeof s.loaded!="number")return;const o=s.loaded,a=s.lengthComputable?s.total:void 0,l=a!=null?Math.min(o,a):o,c=Math.max(0,l-i),u=r(c);i=Math.max(i,l);const f={loaded:l,total:a,progress:a?l/a:void 0,bytes:c,rate:u||void 0,estimated:u&&a?(a-l)/u:void 0,event:s,lengthComputable:a!=null,[e?"download":"upload"]:!0};t(f)},n)},o0=(t,e)=>{const n=t!=null;return[i=>e[0]({lengthComputable:n,total:t,loaded:i}),e[1]]},a0=t=>(...e)=>I.asap(()=>t(...e)),VP=jt.hasStandardBrowserEnv?((t,e)=>n=>(n=new URL(n,jt.origin),t.protocol===n.protocol&&t.host===n.host&&(e||t.port===n.port)))(new URL(jt.origin),jt.navigator&&/(msie|trident)/i.test(jt.navigator.userAgent)):()=>!0,GP=jt.hasStandardBrowserEnv?{write(t,e,n,i,r,s,o){if(typeof document>"u")return;const a=[`${t}=${encodeURIComponent(e)}`];I.isNumber(n)&&a.push(`expires=${new Date(n).toUTCString()}`),I.isString(i)&&a.push(`path=${i}`),I.isString(r)&&a.push(`domain=${r}`),s===!0&&a.push("secure"),I.isString(o)&&a.push(`SameSite=${o}`),document.cookie=a.join("; ")},read(t){if(typeof document>"u")return null;const e=document.cookie.split(";");for(let n=0;n<e.length;n++){const i=e[n].replace(/^\s+/,""),r=i.indexOf("=");if(r!==-1&&i.slice(0,r)===t)return decodeURIComponent(i.slice(r+1))}return null},remove(t){this.write(t,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function WP(t){return typeof t!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)}function jP(t,e){return e?t.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):t}const XP=/^https?:(?!\/\/)/i,qP=/[\t\n\r]/g;function $P(t){let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return t.slice(e)}function YP(t){return $P(t).replace(qP,"")}function l0(t,e){if(typeof t=="string"&&XP.test(YP(t)))throw new me('Invalid URL: missing "//" after protocol',me.ERR_INVALID_URL,e)}function ky(t,e,n,i){l0(e,i);let r=!WP(e);return t&&(r||n===!1)?(l0(t,i),jP(t,e)):e}const c0=t=>t instanceof nn?{...t}:t;function Qr(t,e){e=e||{};const n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function i(u,f,h,p){return I.isPlainObject(u)&&I.isPlainObject(f)?I.merge.call({caseless:p},u,f):I.isPlainObject(f)?I.merge({},f):I.isArray(f)?f.slice():f}function r(u,f,h,p){if(I.isUndefined(f)){if(!I.isUndefined(u))return i(void 0,u,h,p)}else return i(u,f,h,p)}function s(u,f){if(!I.isUndefined(f))return i(void 0,f)}function o(u,f){if(I.isUndefined(f)){if(!I.isUndefined(u))return i(void 0,u)}else return i(void 0,f)}function a(u){const f=I.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!I.isUndefined(f))if(I.isPlainObject(f)){if(I.hasOwnProp(f,u))return f[u]}else return;const h=I.hasOwnProp(t,"transitional")?t.transitional:void 0;if(I.isPlainObject(h)&&I.hasOwnProp(h,u))return h[u]}function l(u,f,h){if(I.hasOwnProp(e,h))return i(u,f);if(I.hasOwnProp(t,h))return i(void 0,u)}const c={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:l,headers:(u,f,h)=>r(c0(u),c0(f),h,!0)};return I.forEach(Object.keys({...t,...e}),function(f){if(f==="__proto__"||f==="constructor"||f==="prototype")return;const h=I.hasOwnProp(c,f)?c[f]:r,p=I.hasOwnProp(t,f)?t[f]:void 0,_=I.hasOwnProp(e,f)?e[f]:void 0,y=h(p,_,f);I.isUndefined(y)&&h!==l||(n[f]=y)}),I.hasOwnProp(e,"validateStatus")&&I.isUndefined(e.validateStatus)&&a("validateStatusUndefinedResolves")===!1&&(I.hasOwnProp(t,"validateStatus")?n.validateStatus=i(void 0,t.validateStatus):delete n.validateStatus),n}const KP=["content-type","content-length"];function ZP(t,e,n){if(n!=="content-only"){t.set(e);return}Object.entries(e).forEach(([i,r])=>{KP.includes(i.toLowerCase())&&t.set(i,r)})}const JP=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16)));function zy(t){const e=Qr({},t),n=h=>I.hasOwnProp(e,h)?e[h]:void 0,i=n("data");let r=n("withXSRFToken");const s=n("xsrfHeaderName"),o=n("xsrfCookieName");let a=n("headers");const l=n("auth"),c=n("baseURL"),u=n("allowAbsoluteUrls"),f=n("url");if(e.headers=a=nn.from(a),e.url=Iy(ky(c,f,u,e),n("params"),n("paramsSerializer")),l){const h=I.getSafeProp(l,"username")||"",p=I.getSafeProp(l,"password")||"";a.set("Authorization","Basic "+btoa(h+":"+(p?JP(p):"")))}if(I.isFormData(i)&&(jt.hasStandardBrowserEnv||jt.hasStandardBrowserWebWorkerEnv||I.isReactNative(i)?a.setContentType(void 0):I.isFunction(i.getHeaders)&&ZP(a,i.getHeaders(),n("formDataHeaderPolicy"))),jt.hasStandardBrowserEnv&&(I.isFunction(r)&&(r=r(e)),r===!0||r==null&&VP(e.url))){const p=s&&o&&GP.read(o);p&&a.set(s,p)}return e}const QP=typeof XMLHttpRequest<"u",e3=QP&&function(t){return new Promise(function(n,i){const r=zy(t);let s=r.data;const o=nn.from(r.headers).normalize();let{responseType:a,onUploadProgress:l,onDownloadProgress:c}=r,u,f,h,p,_;function y(){p&&p(),_&&_(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let m=new XMLHttpRequest;m.open(r.method.toUpperCase(),r.url,!0),m.timeout=r.timeout;function d(){if(!m)return;const v=nn.from("getAllResponseHeaders"in m&&m.getAllResponseHeaders()),A={data:!a||a==="text"||a==="json"?m.responseText:m.response,status:m.status,statusText:m.statusText,headers:v,config:t,request:m};Fy(function(w){n(w),y()},function(w){i(w),y()},A),m=null}"onloadend"in m?m.onloadend=d:m.onreadystatechange=function(){!m||m.readyState!==4||m.status===0&&!(m.responseURL&&m.responseURL.startsWith("file:"))||setTimeout(d)},m.onabort=function(){m&&(i(new me("Request aborted",me.ECONNABORTED,t,m)),y(),m=null)},m.onerror=function(x){const A=x&&x.message?x.message:"Network Error",M=new me(A,me.ERR_NETWORK,t,m);M.event=x||null,i(M),y(),m=null},m.ontimeout=function(){let x=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const A=r.transitional||Yh;r.timeoutErrorMessage&&(x=r.timeoutErrorMessage),i(new me(x,A.clarifyTimeoutError?me.ETIMEDOUT:me.ECONNABORTED,t,m)),y(),m=null},s===void 0&&o.setContentType(null),"setRequestHeader"in m&&I.forEach(Ry(o),function(x,A){m.setRequestHeader(A,x)}),I.isUndefined(r.withCredentials)||(m.withCredentials=!!r.withCredentials),a&&a!=="json"&&(m.responseType=r.responseType),c&&([h,_]=Cc(c,!0),m.addEventListener("progress",h)),l&&m.upload&&([f,p]=Cc(l),m.upload.addEventListener("progress",f),m.upload.addEventListener("loadend",p)),(r.cancelToken||r.signal)&&(u=v=>{m&&(i(!v||v.type?new Pa(null,t,m):v),m.abort(),y(),m=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const g=zP(r.url);if(g&&!jt.protocols.includes(g)){i(new me("Unsupported protocol "+g+":",me.ERR_BAD_REQUEST,t));return}m.send(s||null)})},t3=(t,e)=>{if(t=t?t.filter(Boolean):[],!e&&!t.length)return;const n=new AbortController;let i=!1;const r=function(l){if(!i){i=!0,o();const c=l instanceof Error?l:this.reason;n.abort(c instanceof me?c:new Pa(c instanceof Error?c.message:c))}};let s=e&&setTimeout(()=>{s=null,r(new me(`timeout of ${e}ms exceeded`,me.ETIMEDOUT))},e);const o=()=>{t&&(s&&clearTimeout(s),s=null,t.forEach(l=>{l.unsubscribe?l.unsubscribe(r):l.removeEventListener("abort",r)}),t=null)};t.forEach(l=>l.addEventListener("abort",r));const{signal:a}=n;return a.unsubscribe=()=>I.asap(o),a},n3=function*(t,e){let n=t.byteLength;if(n<e){yield t;return}let i=0,r;for(;i<n;)r=i+e,yield t.slice(i,r),i=r},i3=async function*(t,e){for await(const n of r3(t))yield*n3(n,e)},r3=async function*(t){if(t[Symbol.asyncIterator]){yield*t;return}const e=t.getReader();try{for(;;){const{done:n,value:i}=await e.read();if(n)break;yield i}}finally{await e.cancel()}},u0=(t,e,n,i)=>{const r=i3(t,e);let s=0,o,a=l=>{o||(o=!0,i&&i(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){a(),l.close();return}let f=u.byteLength;if(n){let h=s+=f;n(h)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),r.return()}},{highWaterMark:2})},Pc=t=>t>=48&&t<=57||t>=65&&t<=70||t>=97&&t<=102,s3=(t,e,n)=>e+2<n&&Pc(t.charCodeAt(e+1))&&Pc(t.charCodeAt(e+2));function o3(t){if(!t||typeof t!="string"||!t.startsWith("data:"))return 0;const e=t.indexOf(",");if(e<0)return 0;const n=t.slice(5,e),i=t.slice(e+1);if(/;base64/i.test(n)){let o=i.length;const a=i.length;for(let p=0;p<a;p++)if(i.charCodeAt(p)===37&&p+2<a){const _=i.charCodeAt(p+1),y=i.charCodeAt(p+2);Pc(_)&&Pc(y)&&(o-=2,p+=2)}let l=0,c=a-1;const u=p=>p>=2&&i.charCodeAt(p-2)===37&&i.charCodeAt(p-1)===51&&(i.charCodeAt(p)===68||i.charCodeAt(p)===100);c>=0&&(i.charCodeAt(c)===61?(l++,c--):u(c)&&(l++,c-=3)),l===1&&c>=0&&(i.charCodeAt(c)===61||u(c))&&l++;const h=Math.floor(o/4)*3-(l||0);return h>0?h:0}let s=0;for(let o=0,a=i.length;o<a;o++){const l=i.charCodeAt(o);if(l===37&&s3(i,o,a))s+=1,o+=2;else if(l<128)s+=1;else if(l<2048)s+=2;else if(l>=55296&&l<=56319&&o+1<a){const c=i.charCodeAt(o+1);c>=56320&&c<=57343?(s+=4,o++):s+=3}else s+=3}return s}const Zh="1.18.0",d0=64*1024,{isFunction:bl}=I,a3=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16))),f0=t=>{if(!I.isString(t))return t;try{return decodeURIComponent(t)}catch{return t}},h0=(t,...e)=>{try{return!!t(...e)}catch{return!1}},l3=t=>{const e=t.indexOf("://");let n=t;return e!==-1&&(n=n.slice(e+3)),n.includes("@")||n.includes(":")},c3=t=>{const e=I.global!==void 0&&I.global!==null?I.global:globalThis,{ReadableStream:n,TextEncoder:i}=e;t=I.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response},t);const{fetch:r,Request:s,Response:o}=t,a=r?bl(r):typeof fetch=="function",l=bl(s),c=bl(o);if(!a)return!1;const u=a&&bl(n),f=a&&(typeof i=="function"?(d=>g=>d.encode(g))(new i):async d=>new Uint8Array(await new s(d).arrayBuffer())),h=l&&u&&h0(()=>{let d=!1;const g=new s(jt.origin,{body:new n,method:"POST",get duplex(){return d=!0,"half"}}),v=g.headers.has("Content-Type");return g.body!=null&&g.body.cancel(),d&&!v}),p=c&&u&&h0(()=>I.isReadableStream(new o("").body)),_={stream:p&&(d=>d.body)};a&&["text","arrayBuffer","blob","formData","stream"].forEach(d=>{!_[d]&&(_[d]=(g,v)=>{let x=g&&g[d];if(x)return x.call(g);throw new me(`Response type '${d}' is not supported`,me.ERR_NOT_SUPPORT,v)})});const y=async d=>{if(d==null)return 0;if(I.isBlob(d))return d.size;if(I.isSpecCompliantForm(d))return(await new s(jt.origin,{method:"POST",body:d}).arrayBuffer()).byteLength;if(I.isArrayBufferView(d)||I.isArrayBuffer(d))return d.byteLength;if(I.isURLSearchParams(d)&&(d=d+""),I.isString(d))return(await f(d)).byteLength},m=async(d,g)=>{const v=I.toFiniteNumber(d.getContentLength());return v??y(g)};return async d=>{let{url:g,method:v,data:x,signal:A,cancelToken:M,timeout:w,onDownloadProgress:P,onUploadProgress:S,responseType:E,headers:O,withCredentials:V="same-origin",fetchOptions:Q,maxContentLength:L,maxBodyLength:k}=zy(d);const X=I.isNumber(L)&&L>-1,K=I.isNumber(k)&&k>-1,U=se=>I.hasOwnProp(d,se)?d[se]:void 0;let B=r||fetch;E=E?(E+"").toLowerCase():"text";let z=t3([A,M&&M.toAbortSignal()],w),Y=null;const Z=z&&z.unsubscribe&&(()=>{z.unsubscribe()});let q,J=null;const ue=()=>new me("Request body larger than maxBodyLength limit",me.ERR_BAD_REQUEST,d,Y);try{let se;const de=U("auth");if(de){const ee=I.getSafeProp(de,"username")||"",qe=I.getSafeProp(de,"password")||"";se={username:ee,password:qe}}if(l3(g)){const ee=new URL(g,jt.origin);if(!se&&(ee.username||ee.password)){const qe=f0(ee.username),Pe=f0(ee.password);se={username:qe,password:Pe}}(ee.username||ee.password)&&(ee.username="",ee.password="",g=ee.href)}if(se&&(O.delete("authorization"),O.set("Authorization","Basic "+btoa(a3((se.username||"")+":"+(se.password||""))))),X&&typeof g=="string"&&g.startsWith("data:")&&o3(g)>L)throw new me("maxContentLength size of "+L+" exceeded",me.ERR_BAD_RESPONSE,d,Y);if(K&&v!=="get"&&v!=="head"){const ee=await y(x);if(typeof ee=="number"&&isFinite(ee)&&(q=ee,ee>k))throw ue()}const we=K&&(I.isReadableStream(x)||I.isStream(x)),Ae=(ee,qe,Pe)=>u0(ee,d0,C=>{if(K&&C>k)throw J=ue();qe&&qe(C)},Pe);if(h&&v!=="get"&&v!=="head"&&(S||we)){if(q=q??await m(O,x),q!==0||we){let ee=new s(g,{method:"POST",body:x,duplex:"half"}),qe;if(I.isFormData(x)&&(qe=ee.headers.get("content-type"))&&O.setContentType(qe),ee.body){const[Pe,C]=S&&o0(q,Cc(a0(S)))||[];x=Ae(ee.body,Pe,C)}}}else if(we&&!l&&u&&v!=="get"&&v!=="head")x=Ae(x);else if(we&&l&&!h&&v!=="get"&&v!=="head")throw new me("Stream request bodies are not supported by the current fetch implementation",me.ERR_NOT_SUPPORT,d,Y);I.isString(V)||(V=V?"include":"omit");const Me=l&&"credentials"in s.prototype;if(I.isFormData(x)){const ee=O.getContentType();ee&&/^multipart\/form-data/i.test(ee)&&!/boundary=/i.test(ee)&&O.delete("content-type")}O.set("User-Agent","axios/"+Zh,!1);const Ye={...Q,signal:z,method:v.toUpperCase(),headers:Ry(O.normalize()),body:x,duplex:"half",credentials:Me?V:void 0};Y=l&&new s(g,Ye);let H=await(l?B(Y,Q):B(g,Ye));const It=nn.from(H.headers);if(X){const ee=I.toFiniteNumber(It.getContentLength());if(ee!=null&&ee>L)throw new me("maxContentLength size of "+L+" exceeded",me.ERR_BAD_RESPONSE,d,Y)}const Ee=p&&(E==="stream"||E==="response");if(p&&H.body&&(P||X||Ee&&Z)){const ee={};["status","statusText","headers"].forEach(te=>{ee[te]=H[te]});const qe=I.toFiniteNumber(It.getContentLength()),[Pe,C]=P&&o0(qe,Cc(a0(P),!0))||[];let T=0;const G=te=>{if(X&&(T=te,T>L))throw new me("maxContentLength size of "+L+" exceeded",me.ERR_BAD_RESPONSE,d,Y);Pe&&Pe(te)};H=new o(u0(H.body,d0,G,()=>{C&&C(),Z&&Z()}),ee)}E=E||"text";let Te=await _[I.findKey(_,E)||"text"](H,d);if(X&&!p&&!Ee){let ee;if(Te!=null&&(typeof Te.byteLength=="number"?ee=Te.byteLength:typeof Te.size=="number"?ee=Te.size:typeof Te=="string"&&(ee=typeof i=="function"?new i().encode(Te).byteLength:Te.length)),typeof ee=="number"&&ee>L)throw new me("maxContentLength size of "+L+" exceeded",me.ERR_BAD_RESPONSE,d,Y)}return!Ee&&Z&&Z(),await new Promise((ee,qe)=>{Fy(ee,qe,{data:Te,headers:nn.from(H.headers),status:H.status,statusText:H.statusText,config:d,request:Y})})}catch(se){if(Z&&Z(),z&&z.aborted&&z.reason instanceof me){const de=z.reason;throw de.config=d,Y&&(de.request=Y),se!==de&&(de.cause=se),de}throw J?(Y&&!J.request&&(J.request=Y),J):se instanceof me?(Y&&!se.request&&(se.request=Y),se):se&&se.name==="TypeError"&&/Load failed|fetch/i.test(se.message)?Object.assign(new me("Network Error",me.ERR_NETWORK,d,Y,se&&se.response),{cause:se.cause||se}):me.from(se,se&&se.code,d,Y,se&&se.response)}}},u3=new Map,By=t=>{let e=t&&t.env||{};const{fetch:n,Request:i,Response:r}=e,s=[i,r,n];let o=s.length,a=o,l,c,u=u3;for(;a--;)l=s[a],c=u.get(l),c===void 0&&u.set(l,c=a?new Map:c3(e)),u=c;return c};By();const Jh={http:EP,xhr:e3,fetch:{get:By}};I.forEach(Jh,(t,e)=>{if(t){try{Object.defineProperty(t,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(t,"adapterName",{__proto__:null,value:e})}});const p0=t=>`- ${t}`,d3=t=>I.isFunction(t)||t===null||t===!1;function f3(t,e){t=I.isArray(t)?t:[t];const{length:n}=t;let i,r;const s={};for(let o=0;o<n;o++){i=t[o];let a;if(r=i,!d3(i)&&(r=Jh[(a=String(i)).toLowerCase()],r===void 0))throw new me(`Unknown adapter '${a}'`);if(r&&(I.isFunction(r)||(r=r.get(e))))break;s[a||"#"+o]=r}if(!r){const o=Object.entries(s).map(([l,c])=>`adapter ${l} `+(c===!1?"is not supported by the environment":"is not available in the build"));let a=n?o.length>1?`since :
`+o.map(p0).join(`
`):" "+p0(o[0]):"as no adapter specified";throw new me("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return r}const Hy={getAdapter:f3,adapters:Jh};function _d(t){if(t.cancelToken&&t.cancelToken.throwIfRequested(),t.signal&&t.signal.aborted)throw new Pa(null,t)}function m0(t){return _d(t),t.headers=nn.from(t.headers),t.data=vd.call(t,t.transformRequest),["post","put","patch"].indexOf(t.method)!==-1&&t.headers.setContentType("application/x-www-form-urlencoded",!1),Hy.getAdapter(t.adapter||Ca.adapter,t)(t).then(function(i){_d(t),t.response=i;try{i.data=vd.call(t,t.transformResponse,i)}finally{delete t.response}return i.headers=nn.from(i.headers),i},function(i){if(!Oy(i)&&(_d(t),i&&i.response)){t.response=i.response;try{i.response.data=vd.call(t,t.transformResponse,i.response)}finally{delete t.response}i.response.headers=nn.from(i.response.headers)}return Promise.reject(i)})}const eu={};["object","boolean","number","function","string","symbol"].forEach((t,e)=>{eu[t]=function(i){return typeof i===t||"a"+(e<1?"n ":" ")+t}});const g0={};eu.transitional=function(e,n,i){function r(s,o){return"[Axios v"+Zh+"] Transitional option '"+s+"'"+o+(i?". "+i:"")}return(s,o,a)=>{if(e===!1)throw new me(r(o," has been removed"+(n?" in "+n:"")),me.ERR_DEPRECATED);return n&&!g0[o]&&(g0[o]=!0,console.warn(r(o," has been deprecated since v"+n+" and will be removed in the near future"))),e?e(s,o,a):!0}};eu.spelling=function(e){return(n,i)=>(console.warn(`${i} is likely a misspelling of ${e}`),!0)};function h3(t,e,n){if(typeof t!="object")throw new me("options must be an object",me.ERR_BAD_OPTION_VALUE);const i=Object.keys(t);let r=i.length;for(;r-- >0;){const s=i[r],o=Object.prototype.hasOwnProperty.call(e,s)?e[s]:void 0;if(o){const a=t[s],l=a===void 0||o(a,s,t);if(l!==!0)throw new me("option "+s+" must be "+l,me.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new me("Unknown option "+s,me.ERR_BAD_OPTION)}}const Xl={assertOptions:h3,validators:eu},Qt=Xl.validators;let jr=class{constructor(e){this.defaults=e||{},this.interceptors={request:new r0,response:new r0}}async request(e,n){try{return await this._request(e,n)}catch(i){if(i instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=(()=>{if(!r.stack)return"";const o=r.stack.indexOf(`
`);return o===-1?"":r.stack.slice(o+1)})();try{if(!i.stack)i.stack=s;else if(s){const o=s.indexOf(`
`),a=o===-1?-1:s.indexOf(`
`,o+1),l=a===-1?"":s.slice(a+1);String(i.stack).endsWith(l)||(i.stack+=`
`+s)}}catch{}}throw i}}_request(e,n){typeof e=="string"?(n=n||{},n.url=e):n=e||{},n=Qr(this.defaults,n);const{transitional:i,paramsSerializer:r,headers:s}=n;i!==void 0&&Xl.assertOptions(i,{silentJSONParsing:Qt.transitional(Qt.boolean),forcedJSONParsing:Qt.transitional(Qt.boolean),clarifyTimeoutError:Qt.transitional(Qt.boolean),legacyInterceptorReqResOrdering:Qt.transitional(Qt.boolean),advertiseZstdAcceptEncoding:Qt.transitional(Qt.boolean),validateStatusUndefinedResolves:Qt.transitional(Qt.boolean)},!1),r!=null&&(I.isFunction(r)?n.paramsSerializer={serialize:r}:Xl.assertOptions(r,{encode:Qt.function,serialize:Qt.function},!0)),n.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),Xl.assertOptions(n,{baseUrl:Qt.spelling("baseURL"),withXsrfToken:Qt.spelling("withXSRFToken")},!0),n.method=(n.method||this.defaults.method||"get").toLowerCase();let o=s&&I.merge(s.common,s[n.method]);s&&I.forEach(["delete","get","head","post","put","patch","query","common"],_=>{delete s[_]}),n.headers=nn.concat(o,s);const a=[];let l=!0;this.interceptors.request.forEach(function(y){if(typeof y.runWhen=="function"&&y.runWhen(n)===!1)return;l=l&&y.synchronous;const m=n.transitional||Yh;m&&m.legacyInterceptorReqResOrdering?a.unshift(y.fulfilled,y.rejected):a.push(y.fulfilled,y.rejected)});const c=[];this.interceptors.response.forEach(function(y){c.push(y.fulfilled,y.rejected)});let u,f=0,h;if(!l){const _=[m0.bind(this),void 0];for(_.unshift(...a),_.push(...c),h=_.length,u=Promise.resolve(n);f<h;)u=u.then(_[f++],_[f++]);return u}h=a.length;let p=n;for(;f<h;){const _=a[f++],y=a[f++];try{p=_(p)}catch(m){y.call(this,m);break}}try{u=m0.call(this,p)}catch(_){return Promise.reject(_)}for(f=0,h=c.length;f<h;)u=u.then(c[f++],c[f++]);return u}getUri(e){e=Qr(this.defaults,e);const n=ky(e.baseURL,e.url,e.allowAbsoluteUrls,e);return Iy(n,e.params,e.paramsSerializer)}};I.forEach(["delete","get","head","options"],function(e){jr.prototype[e]=function(n,i){return this.request(Qr(i||{},{method:e,url:n,data:i&&I.hasOwnProp(i,"data")?i.data:void 0}))}});I.forEach(["post","put","patch","query"],function(e){function n(i){return function(s,o,a){return this.request(Qr(a||{},{method:e,headers:i?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}jr.prototype[e]=n(),e!=="query"&&(jr.prototype[e+"Form"]=n(!0))});let p3=class Vy{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(s){n=s});const i=this;this.promise.then(r=>{if(!i._listeners)return;let s=i._listeners.length;for(;s-- >0;)i._listeners[s](r);i._listeners=null}),this.promise.then=r=>{let s;const o=new Promise(a=>{i.subscribe(a),s=a}).then(r);return o.cancel=function(){i.unsubscribe(s)},o},e(function(s,o,a){i.reason||(i.reason=new Pa(s,o,a),n(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const n=this._listeners.indexOf(e);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const e=new AbortController,n=i=>{e.abort(i)};return this.subscribe(n),e.signal.unsubscribe=()=>this.unsubscribe(n),e.signal}static source(){let e;return{token:new Vy(function(r){e=r}),cancel:e}}};function m3(t){return function(n){return t.apply(null,n)}}function g3(t){return I.isObject(t)&&t.isAxiosError===!0}const Df={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Df).forEach(([t,e])=>{Df[e]=t});function Gy(t){const e=new jr(t),n=yy(jr.prototype.request,e);return I.extend(n,jr.prototype,e,{allOwnKeys:!0}),I.extend(n,e,null,{allOwnKeys:!0}),n.create=function(r){return Gy(Qr(t,r))},n}const Et=Gy(Ca);Et.Axios=jr;Et.CanceledError=Pa;Et.CancelToken=p3;Et.isCancel=Oy;Et.VERSION=Zh;Et.toFormData=Qc;Et.AxiosError=me;Et.Cancel=Et.CanceledError;Et.all=function(e){return Promise.all(e)};Et.spread=m3;Et.isAxiosError=g3;Et.mergeConfig=Qr;Et.AxiosHeaders=nn;Et.formToJSON=t=>Uy(I.isHTMLForm(t)?new FormData(t):t);Et.getAdapter=Hy.getAdapter;Et.HttpStatusCode=Df;Et.default=Et;const{Axios:vL,AxiosError:_L,CanceledError:yL,isCancel:xL,CancelToken:SL,VERSION:ML,all:EL,Cancel:wL,isAxiosError:TL,spread:bL,toFormData:AL,AxiosHeaders:RL,HttpStatusCode:CL,formToJSON:PL,getAdapter:LL,mergeConfig:DL,create:IL}=Et,_i=Object.create(null);_i.open="0";_i.close="1";_i.ping="2";_i.pong="3";_i.message="4";_i.upgrade="5";_i.noop="6";const ql=Object.create(null);Object.keys(_i).forEach(t=>{ql[_i[t]]=t});const If={type:"error",data:"parser error"},Wy=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",jy=typeof ArrayBuffer=="function",Xy=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Qh=({type:t,data:e},n,i)=>Wy&&e instanceof Blob?n?i(e):v0(e,i):jy&&(e instanceof ArrayBuffer||Xy(e))?n?i(e):v0(new Blob([e]),i):i(_i[t]+(e||"")),v0=(t,e)=>{const n=new FileReader;return n.onload=function(){const i=n.result.split(",")[1];e("b"+(i||""))},n.readAsDataURL(t)};function _0(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let yd;function v3(t,e){if(Wy&&t.data instanceof Blob)return t.data.arrayBuffer().then(_0).then(e);if(jy&&(t.data instanceof ArrayBuffer||Xy(t.data)))return e(_0(t.data));Qh(t,!1,n=>{yd||(yd=new TextEncoder),e(yd.encode(n))})}const y0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Fo=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<y0.length;t++)Fo[y0.charCodeAt(t)]=t;const _3=t=>{let e=t.length*.75,n=t.length,i,r=0,s,o,a,l;t[t.length-1]==="="&&(e--,t[t.length-2]==="="&&e--);const c=new ArrayBuffer(e),u=new Uint8Array(c);for(i=0;i<n;i+=4)s=Fo[t.charCodeAt(i)],o=Fo[t.charCodeAt(i+1)],a=Fo[t.charCodeAt(i+2)],l=Fo[t.charCodeAt(i+3)],u[r++]=s<<2|o>>4,u[r++]=(o&15)<<4|a>>2,u[r++]=(a&3)<<6|l&63;return c},y3=typeof ArrayBuffer=="function",ep=(t,e)=>{if(typeof t!="string")return{type:"message",data:qy(t,e)};const n=t.charAt(0);return n==="b"?{type:"message",data:x3(t.substring(1),e)}:ql[n]?t.length>1?{type:ql[n],data:t.substring(1)}:{type:ql[n]}:If},x3=(t,e)=>{if(y3){const n=_3(t);return qy(n,e)}else return{base64:!0,data:t}},qy=(t,e)=>{switch(e){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},$y=String.fromCharCode(30),S3=(t,e)=>{const n=t.length,i=new Array(n);let r=0;t.forEach((s,o)=>{Qh(s,!1,a=>{i[o]=a,++r===n&&e(i.join($y))})})},M3=(t,e)=>{const n=t.split($y),i=[];for(let r=0;r<n.length;r++){const s=ep(n[r],e);if(i.push(s),s.type==="error")break}return i};function E3(){return new TransformStream({transform(t,e){v3(t,n=>{const i=n.length;let r;if(i<126)r=new Uint8Array(1),new DataView(r.buffer).setUint8(0,i);else if(i<65536){r=new Uint8Array(3);const s=new DataView(r.buffer);s.setUint8(0,126),s.setUint16(1,i)}else{r=new Uint8Array(9);const s=new DataView(r.buffer);s.setUint8(0,127),s.setBigUint64(1,BigInt(i))}t.data&&typeof t.data!="string"&&(r[0]|=128),e.enqueue(r),e.enqueue(n)})}})}let xd;function Al(t){return t.reduce((e,n)=>e+n.length,0)}function Rl(t,e){if(t[0].length===e)return t.shift();const n=new Uint8Array(e);let i=0;for(let r=0;r<e;r++)n[r]=t[0][i++],i===t[0].length&&(t.shift(),i=0);return t.length&&i<t[0].length&&(t[0]=t[0].slice(i)),n}function w3(t,e){xd||(xd=new TextDecoder);const n=[];let i=0,r=-1,s=!1;return new TransformStream({transform(o,a){for(n.push(o);;){if(i===0){if(Al(n)<1)break;const l=Rl(n,1);s=(l[0]&128)===128,r=l[0]&127,r<126?i=3:r===126?i=1:i=2}else if(i===1){if(Al(n)<2)break;const l=Rl(n,2);r=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),i=3}else if(i===2){if(Al(n)<8)break;const l=Rl(n,8),c=new DataView(l.buffer,l.byteOffset,l.length),u=c.getUint32(0);if(u>Math.pow(2,53-32)-1){a.enqueue(If);break}r=u*Math.pow(2,32)+c.getUint32(4),i=3}else{if(Al(n)<r)break;const l=Rl(n,r);a.enqueue(ep(s?l:xd.decode(l),e)),i=0}if(r===0||r>t){a.enqueue(If);break}}}})}const Yy=4;function bt(t){if(t)return T3(t)}function T3(t){for(var e in bt.prototype)t[e]=bt.prototype[e];return t}bt.prototype.on=bt.prototype.addEventListener=function(t,e){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(e),this};bt.prototype.once=function(t,e){function n(){this.off(t,n),e.apply(this,arguments)}return n.fn=e,this.on(t,n),this};bt.prototype.off=bt.prototype.removeListener=bt.prototype.removeAllListeners=bt.prototype.removeEventListener=function(t,e){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var n=this._callbacks["$"+t];if(!n)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var i,r=0;r<n.length;r++)if(i=n[r],i===e||i.fn===e){n.splice(r,1);break}return n.length===0&&delete this._callbacks["$"+t],this};bt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var e=new Array(arguments.length-1),n=this._callbacks["$"+t],i=1;i<arguments.length;i++)e[i-1]=arguments[i];if(n){n=n.slice(0);for(var i=0,r=n.length;i<r;++i)n[i].apply(this,e)}return this};bt.prototype.emitReserved=bt.prototype.emit;bt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};bt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const tu=(()=>typeof Promise=="function"&&typeof Promise.resolve=="function"?e=>Promise.resolve().then(e):(e,n)=>n(e,0))(),Bn=(()=>typeof self<"u"?self:typeof window<"u"?window:Function("return this")())(),b3="arraybuffer";function Ky(t,...e){return e.reduce((n,i)=>(t.hasOwnProperty(i)&&(n[i]=t[i]),n),{})}const A3=Bn.setTimeout,R3=Bn.clearTimeout;function nu(t,e){e.useNativeTimers?(t.setTimeoutFn=A3.bind(Bn),t.clearTimeoutFn=R3.bind(Bn)):(t.setTimeoutFn=Bn.setTimeout.bind(Bn),t.clearTimeoutFn=Bn.clearTimeout.bind(Bn))}const C3=1.33;function P3(t){return typeof t=="string"?L3(t):Math.ceil((t.byteLength||t.size)*C3)}function L3(t){let e=0,n=0;for(let i=0,r=t.length;i<r;i++)e=t.charCodeAt(i),e<128?n+=1:e<2048?n+=2:e<55296||e>=57344?n+=3:(i++,n+=4);return n}function Zy(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function D3(t){let e="";for(let n in t)t.hasOwnProperty(n)&&(e.length&&(e+="&"),e+=encodeURIComponent(n)+"="+encodeURIComponent(t[n]));return e}function I3(t){let e={},n=t.split("&");for(let i=0,r=n.length;i<r;i++){let s=n[i].split("=");e[decodeURIComponent(s[0])]=decodeURIComponent(s[1])}return e}class N3 extends Error{constructor(e,n,i){super(e),this.description=n,this.context=i,this.type="TransportError"}}class tp extends bt{constructor(e){super(),this.writable=!1,nu(this,e),this.opts=e,this.query=e.query,this.socket=e.socket,this.supportsBinary=!e.forceBase64}onError(e,n,i){return super.emitReserved("error",new N3(e,n,i)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(e){this.readyState==="open"&&this.write(e)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(e){const n=ep(e,this.socket.binaryType);this.onPacket(n)}onPacket(e){super.emitReserved("packet",e)}onClose(e){this.readyState="closed",super.emitReserved("close",e)}pause(e){}createUri(e,n={}){return e+"://"+this._hostname()+this._port()+this.opts.path+this._query(n)}_hostname(){const e=this.opts.hostname;return e.indexOf(":")===-1?e:"["+e+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(e){const n=D3(e);return n.length?"?"+n:""}}class U3 extends tp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(e){this.readyState="pausing";const n=()=>{this.readyState="paused",e()};if(this._polling||!this.writable){let i=0;this._polling&&(i++,this.once("pollComplete",function(){--i||n()})),this.writable||(i++,this.once("drain",function(){--i||n()}))}else n()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(e){const n=i=>{if(this.readyState==="opening"&&i.type==="open"&&this.onOpen(),i.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(i)};M3(e,this.socket.binaryType).forEach(n),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const e=()=>{this.write([{type:"close"}])};this.readyState==="open"?e():this.once("open",e)}write(e){this.writable=!1,S3(e,n=>{this.doWrite(n,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const e=this.opts.secure?"https":"http",n=this.query||{};return this.opts.timestampRequests!==!1&&(n[this.opts.timestampParam]=Zy()),!this.supportsBinary&&!n.sid&&(n.b64=1),this.createUri(e,n)}}let Jy=!1;try{Jy=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const O3=Jy;function F3(){}class k3 extends U3{constructor(e){if(super(e),typeof location<"u"){const n=location.protocol==="https:";let i=location.port;i||(i=n?"443":"80"),this.xd=typeof location<"u"&&e.hostname!==location.hostname||i!==e.port}}doWrite(e,n){const i=this.request({method:"POST",data:e});i.on("success",n),i.on("error",(r,s)=>{this.onError("xhr post error",r,s)})}doPoll(){const e=this.request();e.on("data",this.onData.bind(this)),e.on("error",(n,i)=>{this.onError("xhr poll error",n,i)}),this.pollXhr=e}}class vi extends bt{constructor(e,n,i){super(),this.createRequest=e,nu(this,i),this._opts=i,this._method=i.method||"GET",this._uri=n,this._data=i.data!==void 0?i.data:null,this._create()}_create(){var e;const n=Ky(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");n.xdomain=!!this._opts.xd;const i=this._xhr=this.createRequest(n);try{i.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){i.setDisableHeaderCheck&&i.setDisableHeaderCheck(!0);for(let r in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(r)&&i.setRequestHeader(r,this._opts.extraHeaders[r])}}catch{}if(this._method==="POST")try{i.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{i.setRequestHeader("Accept","*/*")}catch{}(e=this._opts.cookieJar)===null||e===void 0||e.addCookies(i),"withCredentials"in i&&(i.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(i.timeout=this._opts.requestTimeout),i.onreadystatechange=()=>{var r;i.readyState===3&&((r=this._opts.cookieJar)===null||r===void 0||r.parseCookies(i.getResponseHeader("set-cookie"))),i.readyState===4&&(i.status===200||i.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof i.status=="number"?i.status:0)},0))},i.send(this._data)}catch(r){this.setTimeoutFn(()=>{this._onError(r)},0);return}typeof document<"u"&&(this._index=vi.requestsCount++,vi.requests[this._index]=this)}_onError(e){this.emitReserved("error",e,this._xhr),this._cleanup(!0)}_cleanup(e){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=F3,e)try{this._xhr.abort()}catch{}typeof document<"u"&&delete vi.requests[this._index],this._xhr=null}}_onLoad(){const e=this._xhr.responseText;e!==null&&(this.emitReserved("data",e),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}vi.requestsCount=0;vi.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",x0);else if(typeof addEventListener=="function"){const t="onpagehide"in Bn?"pagehide":"unload";addEventListener(t,x0,!1)}}function x0(){for(let t in vi.requests)vi.requests.hasOwnProperty(t)&&vi.requests[t].abort()}const z3=function(){const t=Qy({xdomain:!1});return t&&t.responseType!==null}();class B3 extends k3{constructor(e){super(e);const n=e&&e.forceBase64;this.supportsBinary=z3&&!n}request(e={}){return Object.assign(e,{xd:this.xd},this.opts),new vi(Qy,this.uri(),e)}}function Qy(t){const e=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!e||O3))return new XMLHttpRequest}catch{}if(!e)try{return new Bn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const ex=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class H3 extends tp{get name(){return"websocket"}doOpen(){const e=this.uri(),n=this.opts.protocols,i=ex?{}:Ky(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(i.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(e,n,i)}catch(r){return this.emitReserved("error",r)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=e=>this.onClose({description:"websocket connection closed",context:e}),this.ws.onmessage=e=>this.onData(e.data),this.ws.onerror=e=>this.onError("websocket error",e)}write(e){this.writable=!1;for(let n=0;n<e.length;n++){const i=e[n],r=n===e.length-1;Qh(i,this.supportsBinary,s=>{try{this.doWrite(i,s)}catch{}r&&tu(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const e=this.opts.secure?"wss":"ws",n=this.query||{};return this.opts.timestampRequests&&(n[this.opts.timestampParam]=Zy()),this.supportsBinary||(n.b64=1),this.createUri(e,n)}}const Sd=Bn.WebSocket||Bn.MozWebSocket;class V3 extends H3{createSocket(e,n,i){return ex?new Sd(e,n,i):n?new Sd(e,n):new Sd(e)}doWrite(e,n){this.ws.send(n)}}class G3 extends tp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(e){return this.emitReserved("error",e)}this._transport.closed.then(()=>{this.onClose()}).catch(e=>{this.onError("webtransport error",e)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(e=>{const n=w3(Number.MAX_SAFE_INTEGER,this.socket.binaryType),i=e.readable.pipeThrough(n).getReader(),r=E3();r.readable.pipeTo(e.writable),this._writer=r.writable.getWriter();const s=()=>{i.read().then(({done:a,value:l})=>{a||(this.onPacket(l),s())}).catch(a=>{})};s();const o={type:"open"};this.query.sid&&(o.data=`{"sid":"${this.query.sid}"}`),this._writer.write(o).then(()=>this.onOpen())})})}write(e){this.writable=!1;for(let n=0;n<e.length;n++){const i=e[n],r=n===e.length-1;this._writer.write(i).then(()=>{r&&tu(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var e;(e=this._transport)===null||e===void 0||e.close()}}const W3={websocket:V3,webtransport:G3,polling:B3},j3=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,X3=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Nf(t){if(t.length>8e3)throw"URI too long";const e=t,n=t.indexOf("["),i=t.indexOf("]");n!=-1&&i!=-1&&(t=t.substring(0,n)+t.substring(n,i).replace(/:/g,";")+t.substring(i,t.length));let r=j3.exec(t||""),s={},o=14;for(;o--;)s[X3[o]]=r[o]||"";return n!=-1&&i!=-1&&(s.source=e,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=q3(s,s.path),s.queryKey=$3(s,s.query),s}function q3(t,e){const n=/\/{2,9}/g,i=e.replace(n,"/").split("/");return(e.slice(0,1)=="/"||e.length===0)&&i.splice(0,1),e.slice(-1)=="/"&&i.splice(i.length-1,1),i}function $3(t,e){const n={};return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(i,r,s){r&&(n[r]=s)}),n}const Uf=typeof addEventListener=="function"&&typeof removeEventListener=="function",$l=[];Uf&&addEventListener("offline",()=>{$l.forEach(t=>t())},!1);class vr extends bt{constructor(e,n){if(super(),this.binaryType=b3,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,e&&typeof e=="object"&&(n=e,e=null),e){const i=Nf(e);n.hostname=i.host,n.secure=i.protocol==="https"||i.protocol==="wss",n.port=i.port,i.query&&(n.query=i.query)}else n.host&&(n.hostname=Nf(n.host).host);nu(this,n),this.secure=n.secure!=null?n.secure:typeof location<"u"&&location.protocol==="https:",n.hostname&&!n.port&&(n.port=this.secure?"443":"80"),this.hostname=n.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=n.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},n.transports.forEach(i=>{const r=i.prototype.name;this.transports.push(r),this._transportsByName[r]=i}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},n),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=I3(this.opts.query)),Uf&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},$l.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(e){const n=Object.assign({},this.opts.query);n.EIO=Yy,n.transport=e,this.id&&(n.sid=this.id);const i=Object.assign({},this.opts,{query:n,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[e]);return new this._transportsByName[e](i)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const e=this.opts.rememberUpgrade&&vr.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const n=this.createTransport(e);n.open(),this.setTransport(n)}setTransport(e){this.transport&&this.transport.removeAllListeners(),this.transport=e,e.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",n=>this._onClose("transport close",n))}onOpen(){this.readyState="open",vr.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",e),this.emitReserved("heartbeat"),e.type){case"open":this.onHandshake(JSON.parse(e.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const n=new Error("server error");n.code=e.data,this._onError(n);break;case"message":this.emitReserved("data",e.data),this.emitReserved("message",e.data);break}}onHandshake(e){this.emitReserved("handshake",e),this.id=e.sid,this.transport.query.sid=e.sid,this._pingInterval=e.pingInterval,this._pingTimeout=e.pingTimeout,this._maxPayload=e.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const e=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+e,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},e),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const e=this._getWritablePackets();this.transport.send(e),this._prevBufferLen=e.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let n=1;for(let i=0;i<this.writeBuffer.length;i++){const r=this.writeBuffer[i].data;if(r&&(n+=P3(r)),i>0&&n>this._maxPayload)return this.writeBuffer.slice(0,i);n+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const e=Date.now()>this._pingTimeoutTime;return e&&(this._pingTimeoutTime=0,tu(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),e}write(e,n,i){return this._sendPacket("message",e,n,i),this}send(e,n,i){return this._sendPacket("message",e,n,i),this}_sendPacket(e,n,i,r){if(typeof n=="function"&&(r=n,n=void 0),typeof i=="function"&&(r=i,i=null),this.readyState==="closing"||this.readyState==="closed")return;i=i||{},i.compress=i.compress!==!1;const s={type:e,data:n,options:i};this.emitReserved("packetCreate",s),this.writeBuffer.push(s),r&&this.once("flush",r),this.flush()}close(){const e=()=>{this._onClose("forced close"),this.transport.close()},n=()=>{this.off("upgrade",n),this.off("upgradeError",n),e()},i=()=>{this.once("upgrade",n),this.once("upgradeError",n)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?i():e()}):this.upgrading?i():e()),this}_onError(e){if(vr.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",e),this._onClose("transport error",e)}_onClose(e,n){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Uf&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const i=$l.indexOf(this._offlineEventListener);i!==-1&&$l.splice(i,1)}this.readyState="closed",this.id=null,this.emitReserved("close",e,n),this.writeBuffer=[],this._prevBufferLen=0}}}vr.protocol=Yy;class Y3 extends vr{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade)for(let e=0;e<this._upgrades.length;e++)this._probe(this._upgrades[e])}_probe(e){let n=this.createTransport(e),i=!1;vr.priorWebsocketSuccess=!1;const r=()=>{i||(n.send([{type:"ping",data:"probe"}]),n.once("packet",f=>{if(!i)if(f.type==="pong"&&f.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",n),!n)return;vr.priorWebsocketSuccess=n.name==="websocket",this.transport.pause(()=>{i||this.readyState!=="closed"&&(u(),this.setTransport(n),n.send([{type:"upgrade"}]),this.emitReserved("upgrade",n),n=null,this.upgrading=!1,this.flush())})}else{const h=new Error("probe error");h.transport=n.name,this.emitReserved("upgradeError",h)}}))};function s(){i||(i=!0,u(),n.close(),n=null)}const o=f=>{const h=new Error("probe error: "+f);h.transport=n.name,s(),this.emitReserved("upgradeError",h)};function a(){o("transport closed")}function l(){o("socket closed")}function c(f){n&&f.name!==n.name&&s()}const u=()=>{n.removeListener("open",r),n.removeListener("error",o),n.removeListener("close",a),this.off("close",l),this.off("upgrading",c)};n.once("open",r),n.once("error",o),n.once("close",a),this.once("close",l),this.once("upgrading",c),this._upgrades.indexOf("webtransport")!==-1&&e!=="webtransport"?this.setTimeoutFn(()=>{i||n.open()},200):n.open()}onHandshake(e){this._upgrades=this._filterUpgrades(e.upgrades),super.onHandshake(e)}_filterUpgrades(e){const n=[];for(let i=0;i<e.length;i++)~this.transports.indexOf(e[i])&&n.push(e[i]);return n}}let K3=class extends Y3{constructor(e,n={}){const i=typeof e=="object",r=i?{...e}:{...n};(!r.transports||r.transports&&typeof r.transports[0]=="string")&&(r.transports=(r.transports||["polling","websocket","webtransport"]).map(s=>W3[s]).filter(s=>!!s)),super(i?r:e,r)}};function Z3(t,e="",n){let i=t;n=n||typeof location<"u"&&location,t==null&&(t=n.protocol+"//"+n.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=n.protocol+t:t=n.host+t),/^(https?|wss?):\/\//.test(t)||(typeof n<"u"?t=n.protocol+"//"+t:t="https://"+t),i=Nf(t)),i.port||(/^(http|ws)$/.test(i.protocol)?i.port="80":/^(http|ws)s$/.test(i.protocol)&&(i.port="443")),i.path=i.path||"/";const s=i.host.indexOf(":")!==-1?"["+i.host+"]":i.host;return i.id=i.protocol+"://"+s+":"+i.port+e,i.href=i.protocol+"://"+s+(n&&n.port===i.port?"":":"+i.port),i}const J3=typeof ArrayBuffer=="function",Q3=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,tx=Object.prototype.toString,eL=typeof Blob=="function"||typeof Blob<"u"&&tx.call(Blob)==="[object BlobConstructor]",tL=typeof File=="function"||typeof File<"u"&&tx.call(File)==="[object FileConstructor]";function np(t){return J3&&(t instanceof ArrayBuffer||Q3(t))||eL&&t instanceof Blob||tL&&t instanceof File}function Yl(t,e){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let n=0,i=t.length;n<i;n++)if(Yl(t[n]))return!0;return!1}if(np(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return Yl(t.toJSON(),!0);for(const n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&Yl(t[n]))return!0;return!1}function nL(t){const e=[],n=t.data,i=t;return i.data=Of(n,e),i.attachments=e.length,{packet:i,buffers:e}}function Of(t,e){if(!t)return t;if(np(t)){const n={_placeholder:!0,num:e.length};return e.push(t),n}else if(Array.isArray(t)){const n=new Array(t.length);for(let i=0;i<t.length;i++)n[i]=Of(t[i],e);return n}else if(typeof t=="object"&&!(t instanceof Date)){const n={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(n[i]=Of(t[i],e));return n}return t}function iL(t,e){return t.data=Ff(t.data,e),delete t.attachments,t}function Ff(t,e){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<e.length)return e[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let n=0;n<t.length;n++)t[n]=Ff(t[n],e);else if(typeof t=="object")for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&(t[n]=Ff(t[n],e));return t}const rL=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ze;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(Ze||(Ze={}));class sL{constructor(e){this.replacer=e}encode(e){return(e.type===Ze.EVENT||e.type===Ze.ACK)&&Yl(e)?this.encodeAsBinary({type:e.type===Ze.EVENT?Ze.BINARY_EVENT:Ze.BINARY_ACK,nsp:e.nsp,data:e.data,id:e.id}):[this.encodeAsString(e)]}encodeAsString(e){let n=""+e.type;return(e.type===Ze.BINARY_EVENT||e.type===Ze.BINARY_ACK)&&(n+=e.attachments+"-"),e.nsp&&e.nsp!=="/"&&(n+=e.nsp+","),e.id!=null&&(n+=e.id),e.data!=null&&(n+=JSON.stringify(e.data,this.replacer)),n}encodeAsBinary(e){const n=nL(e),i=this.encodeAsString(n.packet),r=n.buffers;return r.unshift(i),r}}class ip extends bt{constructor(e){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof e=="function"?{reviver:e}:e)}add(e){let n;if(typeof e=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");n=this.decodeString(e);const i=n.type===Ze.BINARY_EVENT;i||n.type===Ze.BINARY_ACK?(n.type=i?Ze.EVENT:Ze.ACK,this.reconstructor=new oL(n),n.attachments===0&&super.emitReserved("decoded",n)):super.emitReserved("decoded",n)}else if(np(e)||e.base64)if(this.reconstructor)n=this.reconstructor.takeBinaryData(e),n&&(this.reconstructor=null,super.emitReserved("decoded",n));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+e)}decodeString(e){let n=0;const i={type:Number(e.charAt(0))};if(Ze[i.type]===void 0)throw new Error("unknown packet type "+i.type);if(i.type===Ze.BINARY_EVENT||i.type===Ze.BINARY_ACK){const s=n+1;for(;e.charAt(++n)!=="-"&&n!=e.length;);const o=e.substring(s,n);if(o!=Number(o)||e.charAt(n)!=="-")throw new Error("Illegal attachments");const a=Number(o);if(!aL(a)||a<0)throw new Error("Illegal attachments");if(a>this.opts.maxAttachments)throw new Error("too many attachments");i.attachments=a}if(e.charAt(n+1)==="/"){const s=n+1;for(;++n&&!(e.charAt(n)===","||n===e.length););i.nsp=e.substring(s,n)}else i.nsp="/";const r=e.charAt(n+1);if(r!==""&&Number(r)==r){const s=n+1;for(;++n;){const o=e.charAt(n);if(o==null||Number(o)!=o){--n;break}if(n===e.length)break}i.id=Number(e.substring(s,n+1))}if(e.charAt(++n)){const s=this.tryParse(e.substr(n));if(ip.isPayloadValid(i.type,s))i.data=s;else throw new Error("invalid payload")}return i}tryParse(e){try{return JSON.parse(e,this.opts.reviver)}catch{return!1}}static isPayloadValid(e,n){switch(e){case Ze.CONNECT:return S0(n);case Ze.DISCONNECT:return n===void 0;case Ze.CONNECT_ERROR:return typeof n=="string"||S0(n);case Ze.EVENT:case Ze.BINARY_EVENT:return Array.isArray(n)&&(typeof n[0]=="number"||typeof n[0]=="string"&&rL.indexOf(n[0])===-1);case Ze.ACK:case Ze.BINARY_ACK:return Array.isArray(n)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class oL{constructor(e){this.packet=e,this.buffers=[],this.reconPack=e}takeBinaryData(e){if(this.buffers.push(e),this.buffers.length===this.reconPack.attachments){const n=iL(this.reconPack,this.buffers);return this.finishedReconstruction(),n}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const aL=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function S0(t){return Object.prototype.toString.call(t)==="[object Object]"}const lL=Object.freeze(Object.defineProperty({__proto__:null,Decoder:ip,Encoder:sL,get PacketType(){return Ze}},Symbol.toStringTag,{value:"Module"}));function ei(t,e,n){return t.on(e,n),function(){t.off(e,n)}}const cL=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class nx extends bt{constructor(e,n,i){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=e,this.nsp=n,i&&i.auth&&(this.auth=i.auth),this._opts=Object.assign({},i),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const e=this.io;this.subs=[ei(e,"open",this.onopen.bind(this)),ei(e,"packet",this.onpacket.bind(this)),ei(e,"error",this.onerror.bind(this)),ei(e,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...e){return e.unshift("message"),this.emit.apply(this,e),this}emit(e,...n){var i,r,s;if(cL.hasOwnProperty(e))throw new Error('"'+e.toString()+'" is a reserved event name');if(n.unshift(e),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(n),this;const o={type:Ze.EVENT,data:n};if(o.options={},o.options.compress=this.flags.compress!==!1,typeof n[n.length-1]=="function"){const u=this.ids++,f=n.pop();this._registerAckCallback(u,f),o.id=u}const a=(r=(i=this.io.engine)===null||i===void 0?void 0:i.transport)===null||r===void 0?void 0:r.writable,l=this.connected&&!(!((s=this.io.engine)===null||s===void 0)&&s._hasPingExpired());return this.flags.volatile&&!a||(l?(this.notifyOutgoingListeners(o),this.packet(o)):this.sendBuffer.push(o)),this.flags={},this}_registerAckCallback(e,n){var i;const r=(i=this.flags.timeout)!==null&&i!==void 0?i:this._opts.ackTimeout;if(r===void 0){this.acks[e]=n;return}const s=this.io.setTimeoutFn(()=>{delete this.acks[e];for(let a=0;a<this.sendBuffer.length;a++)this.sendBuffer[a].id===e&&this.sendBuffer.splice(a,1);n.call(this,new Error("operation has timed out"))},r),o=(...a)=>{this.io.clearTimeoutFn(s),n.apply(this,a)};o.withError=!0,this.acks[e]=o}emitWithAck(e,...n){return new Promise((i,r)=>{const s=(o,a)=>o?r(o):i(a);s.withError=!0,n.push(s),this.emit(e,...n)})}_addToQueue(e){let n;typeof e[e.length-1]=="function"&&(n=e.pop());const i={id:this._queueSeq++,tryCount:0,pending:!1,args:e,flags:Object.assign({fromQueue:!0},this.flags)};e.push((r,...s)=>(this._queue[0],r!==null?i.tryCount>this._opts.retries&&(this._queue.shift(),n&&n(r)):(this._queue.shift(),n&&n(null,...s)),i.pending=!1,this._drainQueue())),this._queue.push(i),this._drainQueue()}_drainQueue(e=!1){if(!this.connected||this._queue.length===0)return;const n=this._queue[0];n.pending&&!e||(n.pending=!0,n.tryCount++,this.flags=n.flags,this.emit.apply(this,n.args))}packet(e){e.nsp=this.nsp,this.io._packet(e)}onopen(){typeof this.auth=="function"?this.auth(e=>{this._sendConnectPacket(e)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(e){this.packet({type:Ze.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},e):e})}onerror(e){this.connected||this.emitReserved("connect_error",e)}onclose(e,n){this.connected=!1,delete this.id,this.emitReserved("disconnect",e,n),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(e=>{if(!this.sendBuffer.some(i=>String(i.id)===e)){const i=this.acks[e];delete this.acks[e],i.withError&&i.call(this,new Error("socket has been disconnected"))}})}onpacket(e){if(e.nsp===this.nsp)switch(e.type){case Ze.CONNECT:e.data&&e.data.sid?this.onconnect(e.data.sid,e.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ze.EVENT:case Ze.BINARY_EVENT:this.onevent(e);break;case Ze.ACK:case Ze.BINARY_ACK:this.onack(e);break;case Ze.DISCONNECT:this.ondisconnect();break;case Ze.CONNECT_ERROR:this.destroy();const i=new Error(e.data.message);i.data=e.data.data,this.emitReserved("connect_error",i);break}}onevent(e){const n=e.data||[];e.id!=null&&n.push(this.ack(e.id)),this.connected?this.emitEvent(n):this.receiveBuffer.push(Object.freeze(n))}emitEvent(e){if(this._anyListeners&&this._anyListeners.length){const n=this._anyListeners.slice();for(const i of n)i.apply(this,e)}super.emit.apply(this,e),this._pid&&e.length&&typeof e[e.length-1]=="string"&&(this._lastOffset=e[e.length-1])}ack(e){const n=this;let i=!1;return function(...r){i||(i=!0,n.packet({type:Ze.ACK,id:e,data:r}))}}onack(e){const n=this.acks[e.id];typeof n=="function"&&(delete this.acks[e.id],n.withError&&e.data.unshift(null),n.apply(this,e.data))}onconnect(e,n){this.id=e,this.recovered=n&&this._pid===n,this._pid=n,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(e=>this.emitEvent(e)),this.receiveBuffer=[],this.sendBuffer.forEach(e=>{this.notifyOutgoingListeners(e),this.packet(e)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(e=>e()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ze.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(e){return this.flags.compress=e,this}get volatile(){return this.flags.volatile=!0,this}timeout(e){return this.flags.timeout=e,this}onAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(e),this}prependAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(e),this}offAny(e){if(!this._anyListeners)return this;if(e){const n=this._anyListeners;for(let i=0;i<n.length;i++)if(e===n[i])return n.splice(i,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(e),this}prependAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(e),this}offAnyOutgoing(e){if(!this._anyOutgoingListeners)return this;if(e){const n=this._anyOutgoingListeners;for(let i=0;i<n.length;i++)if(e===n[i])return n.splice(i,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(e){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const n=this._anyOutgoingListeners.slice();for(const i of n)i.apply(this,e.data)}}}function go(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}go.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var e=Math.random(),n=Math.floor(e*this.jitter*t);t=Math.floor(e*10)&1?t+n:t-n}return Math.min(t,this.max)|0};go.prototype.reset=function(){this.attempts=0};go.prototype.setMin=function(t){this.ms=t};go.prototype.setMax=function(t){this.max=t};go.prototype.setJitter=function(t){this.jitter=t};class kf extends bt{constructor(e,n){var i;super(),this.nsps={},this.subs=[],e&&typeof e=="object"&&(n=e,e=void 0),n=n||{},n.path=n.path||"/socket.io",this.opts=n,nu(this,n),this.reconnection(n.reconnection!==!1),this.reconnectionAttempts(n.reconnectionAttempts||1/0),this.reconnectionDelay(n.reconnectionDelay||1e3),this.reconnectionDelayMax(n.reconnectionDelayMax||5e3),this.randomizationFactor((i=n.randomizationFactor)!==null&&i!==void 0?i:.5),this.backoff=new go({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(n.timeout==null?2e4:n.timeout),this._readyState="closed",this.uri=e;const r=n.parser||lL;this.encoder=new r.Encoder,this.decoder=new r.Decoder,this._autoConnect=n.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(e){return arguments.length?(this._reconnection=!!e,e||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(e){return e===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=e,this)}reconnectionDelay(e){var n;return e===void 0?this._reconnectionDelay:(this._reconnectionDelay=e,(n=this.backoff)===null||n===void 0||n.setMin(e),this)}randomizationFactor(e){var n;return e===void 0?this._randomizationFactor:(this._randomizationFactor=e,(n=this.backoff)===null||n===void 0||n.setJitter(e),this)}reconnectionDelayMax(e){var n;return e===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=e,(n=this.backoff)===null||n===void 0||n.setMax(e),this)}timeout(e){return arguments.length?(this._timeout=e,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(e){if(~this._readyState.indexOf("open"))return this;this.engine=new K3(this.uri,this.opts);const n=this.engine,i=this;this._readyState="opening",this.skipReconnect=!1;const r=ei(n,"open",function(){i.onopen(),e&&e()}),s=a=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",a),e?e(a):this.maybeReconnectOnOpen()},o=ei(n,"error",s);if(this._timeout!==!1){const a=this._timeout,l=this.setTimeoutFn(()=>{r(),s(new Error("timeout")),n.close()},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(r),this.subs.push(o),this}connect(e){return this.open(e)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const e=this.engine;this.subs.push(ei(e,"ping",this.onping.bind(this)),ei(e,"data",this.ondata.bind(this)),ei(e,"error",this.onerror.bind(this)),ei(e,"close",this.onclose.bind(this)),ei(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(e){try{this.decoder.add(e)}catch(n){this.onclose("parse error",n)}}ondecoded(e){tu(()=>{this.emitReserved("packet",e)},this.setTimeoutFn)}onerror(e){this.emitReserved("error",e)}socket(e,n){let i=this.nsps[e];return i?this._autoConnect&&!i.active&&i.connect():(i=new nx(this,e,n),this.nsps[e]=i),i}_destroy(e){const n=Object.keys(this.nsps);for(const i of n)if(this.nsps[i].active)return;this._close()}_packet(e){const n=this.encoder.encode(e);for(let i=0;i<n.length;i++)this.engine.write(n[i],e.options)}cleanup(){this.subs.forEach(e=>e()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(e,n){var i;this.cleanup(),(i=this.engine)===null||i===void 0||i.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",e,n),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const e=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const n=this.backoff.duration();this._reconnecting=!0;const i=this.setTimeoutFn(()=>{e.skipReconnect||(this.emitReserved("reconnect_attempt",e.backoff.attempts),!e.skipReconnect&&e.open(r=>{r?(e._reconnecting=!1,e.reconnect(),this.emitReserved("reconnect_error",r)):e.onreconnect()}))},n);this.opts.autoUnref&&i.unref(),this.subs.push(()=>{this.clearTimeoutFn(i)})}}onreconnect(){const e=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",e)}}const Do={};function Kl(t,e){typeof t=="object"&&(e=t,t=void 0),e=e||{};const n=Z3(t,e.path||"/socket.io"),i=n.source,r=n.id,s=n.path,o=Do[r]&&s in Do[r].nsps,a=e.forceNew||e["force new connection"]||e.multiplex===!1||o;let l;return a?l=new kf(i,e):(Do[r]||(Do[r]=new kf(i,e)),l=Do[r]),n.query&&!e.query&&(e.query=n.queryKey),l.socket(n.path,e)}Object.assign(Kl,{Manager:kf,Socket:nx,io:Kl,connect:Kl});class uL{constructor(e="http://localhost:3000"){le(this,"http");le(this,"socket");le(this,"token");le(this,"currentUser");le(this,"eventHandlers");le(this,"baseUrl");this.baseUrl=e,this.token=null,this.currentUser=null,this.socket=null,this.eventHandlers=new Map,this.http=Et.create({baseURL:`${e}/api`,timeout:3e4,headers:{"Content-Type":"application/json"}}),this.http.interceptors.request.use(n=>(this.token&&(n.headers.Authorization=`Bearer ${this.token}`),n)),this.http.interceptors.response.use(n=>n,n=>(console.error("[DiscoveryClient] 请求错误:",n.message),Promise.reject(n)))}setToken(e){this.token=e,e&&!this.socket?this.connectSocket():!e&&this.socket&&this.disconnectSocket()}getCurrentUser(){return this.currentUser}isAuthenticated(){return!!this.token&&!!this.currentUser}async register(e,n,i){const s=(await this.http.post("/auth/register",{username:e,email:n,password:i})).data;return s.success&&s.token&&(this.token=s.token,this.currentUser=s.user,this.connectSocket()),s}async login(e,n){const r=(await this.http.post("/auth/login",{email:e,password:n})).data;return r.success&&r.token&&(this.token=r.token,this.currentUser=r.user,this.connectSocket()),r}logout(){this.token=null,this.currentUser=null,this.disconnectSocket()}connectSocket(){this.socket&&this.disconnectSocket(),this.socket=Kl(this.baseUrl,{auth:{token:this.token},transports:["websocket","polling"],reconnection:!0,reconnectionAttempts:5,reconnectionDelay:1e3}),this.socket.on("connect",()=>{console.log("[DiscoveryClient] Socket.IO 已连接")}),this.socket.on("disconnect",()=>{console.log("[DiscoveryClient] Socket.IO 已断开")}),this.socket.on("connect_error",e=>{console.error("[DiscoveryClient] Socket.IO 连接错误:",e.message)});for(const[e,n]of this.eventHandlers)for(const i of n)this.socket.on(e,i)}disconnectSocket(){this.socket&&(this.socket.removeAllListeners(),this.socket.disconnect(),this.socket=null)}on(e,n){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new Set),this.eventHandlers.get(e).add(n),this.socket&&this.socket.on(e,n),()=>{var i;(i=this.eventHandlers.get(e))==null||i.delete(n),this.socket&&this.socket.off(e,n)}}emit(e,n){this.socket&&this.socket.emit(e,n)}async queryRegion(e){return(await this.http.post("/world/query",e)).data}async createBeacon(e){return(await this.http.post("/beacons",e)).data}async getBeacons(e){return(await this.http.get("/beacons",{params:e})).data}async deleteBeacon(e){return(await this.http.delete(`/beacons/${e}`)).data}async submitDiscovery(e){return(await this.http.post("/discoveries",e)).data}async getDiscoveries(e){return(await this.http.get("/discoveries",{params:e})).data}async getDiscovery(e){return(await this.http.get(`/discoveries/${e}`)).data}async likeDiscovery(e){return(await this.http.post(`/discoveries/${e}/like`)).data}async createStation(e){return(await this.http.post("/stations",e)).data}async getStations(e){return(await this.http.get("/stations",{params:e})).data}async getStation(e){return(await this.http.get(`/stations/${e}`)).data}async deleteStation(e){return(await this.http.delete(`/stations/${e}`)).data}async createBase(e){return(await this.http.post("/bases",e)).data}async getBases(e){return(await this.http.get("/bases",{params:e})).data}async getNearbyPlayers(e,n){return(await this.http.get("/world/nearby-players",{params:{...e,radius:n}})).data}async sendChatMessage(e,n){return this.socket?(this.socket.emit("chat:message",{channel:e,content:n}),{success:!0}):(await this.http.post("/chat/send",{channel:e,content:n})).data}async getEcosystem(e,n,i,r,s){return(await this.http.get("/ecosystem",{params:{gx:e,gy:n,gz:i,starIdx:r,planetIdx:s}})).data}async syncEcosystem(e,n,i,r,s,o){return(await this.http.put("/ecosystem",{gx:e,gy:n,gz:i,starIdx:r,planetIdx:s,ecosystem:o})).data}async huntSpecies(e,n,i,r,s,o,a){return(await this.http.post("/ecosystem/hunt",{gx:e,gy:n,gz:i,starIdx:r,planetIdx:s,speciesId:o,amount:a})).data}async introduceSpecies(e,n,i,r,s,o){return(await this.http.post("/ecosystem/introduce",{gx:e,gy:n,gz:i,starIdx:r,planetIdx:s,species:o})).data}async submitBiosample(e){return(await this.http.post("/biosamples",e)).data}async getMyBiosamples(){return(await this.http.get("/biosamples/mine")).data}async getBiosample(e){return(await this.http.get(`/biosamples/${e}`)).data}async analyzeBiosample(e){return(await this.http.post(`/biosamples/${e}/analyze`)).data}async getEcosystemEvents(e,n,i,r,s){return(await this.http.get("/ecosystem/events",{params:{gx:e,gy:n,gz:i,starIdx:r,planetIdx:s}})).data}dispose(){this.disconnectSocket(),this.eventHandlers.clear()}}const dL=({onLogin:t,onRegister:e,error:n})=>{const[i,r]=Be.useState("login"),[s,o]=Be.useState(""),[a,l]=Be.useState(""),[c,u]=Be.useState(""),[f,h]=Be.useState(!1),p=async _=>{_.preventDefault(),h(!0);try{i==="login"?await t(a,c):await e(s,a,c)}catch{}finally{h(!1)}};return b.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,bottom:0,display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"rgba(0, 0, 0, 0.85)",backdropFilter:"blur(8px)",zIndex:1e3,fontFamily:"'Inter', 'Segoe UI', sans-serif"},children:b.jsxs("div",{style:{width:420,padding:40,backgroundColor:"rgba(17, 24, 39, 0.98)",borderRadius:20,border:"1px solid rgba(66, 153, 225, 0.3)",boxShadow:"0 20px 60px rgba(0, 0, 0, 0.5), 0 0 60px rgba(66, 153, 225, 0.1)"},children:[b.jsxs("div",{style:{textAlign:"center",marginBottom:32},children:[b.jsx("div",{style:{fontSize:48,marginBottom:12},children:"🌌"}),b.jsx("h1",{style:{color:"#f7fafc",fontSize:28,fontWeight:800,margin:0,letterSpacing:1},children:"Space Sandbox"}),b.jsx("p",{style:{color:"#718096",fontSize:14,marginTop:8},children:"探索无垠宇宙，建造你的星际帝国"})]}),b.jsxs("div",{style:{display:"flex",gap:8,padding:4,backgroundColor:"rgba(26, 32, 44, 0.8)",borderRadius:10,marginBottom:24},children:[b.jsx("button",{onClick:()=>r("login"),style:{flex:1,padding:"10px 16px",border:"none",borderRadius:8,backgroundColor:i==="login"?"rgba(66, 153, 225, 0.25)":"transparent",color:i==="login"?"#63b3ed":"#a0aec0",fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"登录"}),b.jsx("button",{onClick:()=>r("register"),style:{flex:1,padding:"10px 16px",border:"none",borderRadius:8,backgroundColor:i==="register"?"rgba(66, 153, 225, 0.25)":"transparent",color:i==="register"?"#63b3ed":"#a0aec0",fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.2s"},children:"注册"})]}),b.jsxs("form",{onSubmit:p,children:[i==="register"&&b.jsxs("div",{style:{marginBottom:16},children:[b.jsx("label",{style:{display:"block",color:"#a0aec0",fontSize:12,fontWeight:600,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"用户名"}),b.jsx("input",{type:"text",value:s,onChange:_=>o(_.target.value),required:!0,placeholder:"输入你的飞行员代号",style:{width:"100%",padding:"12px 14px",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:8,backgroundColor:"rgba(11, 17, 32, 0.8)",color:"#e2e8f0",fontSize:14,outline:"none",transition:"border-color 0.2s",boxSizing:"border-box"}})]}),b.jsxs("div",{style:{marginBottom:16},children:[b.jsx("label",{style:{display:"block",color:"#a0aec0",fontSize:12,fontWeight:600,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"邮箱"}),b.jsx("input",{type:"email",value:a,onChange:_=>l(_.target.value),required:!0,placeholder:"pilot@space.example",style:{width:"100%",padding:"12px 14px",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:8,backgroundColor:"rgba(11, 17, 32, 0.8)",color:"#e2e8f0",fontSize:14,outline:"none",transition:"border-color 0.2s",boxSizing:"border-box"}})]}),b.jsxs("div",{style:{marginBottom:20},children:[b.jsx("label",{style:{display:"block",color:"#a0aec0",fontSize:12,fontWeight:600,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"密码"}),b.jsx("input",{type:"password",value:c,onChange:_=>u(_.target.value),required:!0,minLength:6,placeholder:"至少 6 位字符",style:{width:"100%",padding:"12px 14px",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:8,backgroundColor:"rgba(11, 17, 32, 0.8)",color:"#e2e8f0",fontSize:14,outline:"none",transition:"border-color 0.2s",boxSizing:"border-box"}})]}),n&&b.jsxs("div",{style:{padding:"10px 12px",marginBottom:16,backgroundColor:"rgba(245, 101, 101, 0.15)",border:"1px solid rgba(245, 101, 101, 0.4)",borderRadius:8,color:"#fc8181",fontSize:13},children:["⚠️ ",n]}),b.jsx("button",{type:"submit",disabled:f,style:{width:"100%",padding:"14px 24px",border:"none",borderRadius:10,backgroundColor:f?"rgba(66, 153, 225, 0.5)":"linear-gradient(135deg, #4299e1 0%, #3182ce 100%)",color:"#fff",fontSize:15,fontWeight:700,cursor:f?"not-allowed":"pointer",boxShadow:f?"none":"0 4px 20px rgba(66, 153, 225, 0.4)",transition:"all 0.2s",letterSpacing:.5},children:f?"处理中...":i==="login"?"🚀 进入宇宙":"✨ 创建账号"})]}),b.jsx("div",{style:{marginTop:24,paddingTop:20,borderTop:"1px solid rgba(74, 85, 104, 0.3)",textAlign:"center"},children:b.jsx("button",{onClick:()=>t("guest@space.local","guest1234"),disabled:f,style:{background:"none",border:"none",color:"#718096",fontSize:12,cursor:f?"not-allowed":"pointer",textDecoration:"underline",padding:0},children:"或以访客身份体验"})})]})})},fL=()=>{var M;const t=Be.useRef(null),e=Be.useRef(null),n=Be.useRef(new uL),[i,r]=Be.useState(null),[s,o]=Be.useState(null),[a,l]=Be.useState(null),[c,u]=Be.useState([]),[f,h]=Be.useState(!0),[p,_]=Be.useState(null),[y,m]=Be.useState(!1);Be.useEffect(()=>{const w=PC({x:0,y:0,z:0},!0,500);r(w)},[]),Be.useEffect(()=>{if(!t.current||!i)return;const w=new ZC(t.current,i,{onPlayerStateChange:S=>{o(S)},onTargetChange:S=>{l(S)}});e.current=w,w.start();const P=setInterval(()=>{e.current&&u(e.current.getPlanetList())},1e3);return()=>{clearInterval(P),w.dispose(),e.current=null}},[i]);const d=Be.useCallback(async(w,P)=>{_(null);try{const S=await n.current.login(w,P);S.success?(m(!0),h(!1)):_(S.message||"登录失败")}catch{m(!0),h(!1)}},[]),g=Be.useCallback(async(w,P,S)=>{_(null);try{const E=await n.current.register(w,P,S);E.success?(m(!0),h(!1)):_(E.message||"注册失败")}catch{m(!0),h(!1)}},[]),v=Be.useCallback(w=>{var P;(P=e.current)==null||P.setGameMode(w)},[]),x=Be.useCallback(async()=>{if(!e.current||!y){h(!0);return}const w=e.current.getPlayerState(),P=e.current.getTarget();try{await n.current.submitDiscovery({title:P?`${P.type==="planet"?"行星":"恒星"}发现：${P.name}`:"宇宙发现",description:`在坐标 (${w.galaxyCoordinate.x}, ${w.galaxyCoordinate.y}, ${w.galaxyCoordinate.z}) 附近发现`,discoveryType:(P==null?void 0:P.type)==="planet"?"planet":(P==null?void 0:P.type)==="star"?"star":"anomaly",galaxyCoordinate:w.galaxyCoordinate,targetId:(P==null?void 0:P.id)||null,screenshots:[]}),alert("🔭 发现物已提交记录！")}catch{alert("⚠️ 提交发现物失败，请检查网络连接")}},[y]),A=Be.useCallback(async()=>{if(!e.current||!y){h(!0);return}const w=e.current.getPlayerState(),P=prompt("请输入信标名称：",`导航信标-${Date.now().toString(36).toUpperCase()}`);if(P)try{await n.current.createBeacon({name:P,galaxyCoordinate:w.galaxyCoordinate,worldPosition:w.position,description:"玩家放置的导航信标",type:"navigation"}),alert("📍 信标已成功放置！")}catch{alert("⚠️ 放置信标失败，请检查网络连接")}},[y]);return b.jsxs("div",{style:{width:"100%",height:"100%",position:"relative",overflow:"hidden"},children:[b.jsx("canvas",{ref:t,style:{width:"100%",height:"100%",display:"block"}}),s&&b.jsx(_2,{playerState:s,target:a,planets:c,onModeChange:v,onDiscoveryRecord:x,onBeaconPlace:A}),f&&b.jsx(dL,{onLogin:d,onRegister:g,error:p}),y&&!f&&b.jsx("div",{style:{position:"absolute",top:16,left:"50%",transform:"translateX(-50%)",zIndex:100},children:b.jsxs("button",{onClick:()=>h(!0),style:{padding:"6px 14px",backgroundColor:"rgba(11, 17, 32, 0.8)",border:"1px solid rgba(74, 85, 104, 0.5)",borderRadius:6,color:"#a0aec0",fontSize:11,cursor:"pointer",backdropFilter:"blur(4px)"},children:["👤 ",((M=n.current.getCurrentUser())==null?void 0:M.username)||"飞行员"]})})]})},ix=document.getElementById("root");if(!ix)throw new Error("未找到挂载点 #root");Md.createRoot(ix).render(b.jsx(Ax.StrictMode,{children:b.jsx(fL,{})}));
