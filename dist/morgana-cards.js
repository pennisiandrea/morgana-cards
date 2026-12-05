/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$3=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$3&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$5=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$3)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$3?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$4,defineProperty:e$2,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$4(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$2(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$3=t=>t,s$1=t$1.trustedTypes,e$1=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$1?e$1.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$3(t).nextSibling;i$3(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;let i$2 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$2._$litElement$=true,i$2["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i$2});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i$2});(s.litElementVersions??=[]).push("4.2.2");

const DEFAULTS$2 = {
  verticalPadding: '2px',
  elementGap: '8px',
};


const cardStyle = i$5`

  :host {
    display: flex;
    align-items: center;
    min-width: 0;
    height: 100%;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }


  ha-card {
    box-sizing: border-box;

    width: 100%;
    height: 90%;

    padding-block:
      var(
        --mo-control-vertical-padding,
        ${r$2(DEFAULTS$2.verticalPadding)}
      );

    background: transparent;
    border: none;
    box-shadow: none;
  }


  /* NO TEXT */

  ha-card.no-text {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }

  .no-text .control-container {
    height: 100%;
  }


  /* TEXT ROW */

  ha-card.text-row {
    display: grid;

    grid-template-columns:
      minmax(0, 1fr)
      auto;

    align-items: center;

    column-gap:
      var(
        --mo-control-element-gap,
        ${r$2(DEFAULTS$2.elementGap)}
      );
  }

  .text-row .text-container {
    justify-self: start;
  }

  .text-row .control-container {
    height: 100%;
    justify-self: end;
  }


  /* TEXT COLUMN */

  ha-card.text-column {
    display: grid;

    grid-template-rows:
      auto
      minmax(0, 1fr);

    justify-items: center;
    align-items: center;

    row-gap:
      var(
        --mo-control-element-gap,
        ${r$2(DEFAULTS$2.elementGap)}
      );
  }

  .text-column .text-container {
    justify-self: center;
  }

  .text-column .control-container {
    height: 100%;
    justify-self: center;
  }


  /* TEXT */

  .text-container {
    display: flex;
    align-items: center;

    min-width: 0;

    gap:
      var(
        --mo-control-element-gap,
        ${r$2(DEFAULTS$2.elementGap)}
      );
  }

  .text {
    min-width: 0;

    color: var(--primary-text-color);

    font-family: var(--ha-font-family-body);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }


  .text-icon {
    flex: 0 0 auto;

    width: var(--mo-control-text-icon-size, 25px);
    height: var(--mo-control-text-icon-size, 25px);

    color: var(--primary-text-color);
    --mdc-icon-size: var(--mo-control-text-icon-size, 25px);
  }


  /* CONTROL */

  .control-container {
    display: flex;
    align-items: center;
    justify-content: center;

    min-width: 0;
  }

  .control-container.disabled {
    pointer-events: none;
  }

  .control-visual {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
  }

  .dynamic-size .control-visual {
    height: 100%;
  }

  .control-container.disabled .control-visual > :not(.disabled-indicator) {
    opacity: var(--mo-control-disabled-opacity, 0.4);
  }

  .disabled-indicator {
    position: absolute;
    z-index: 1;
    top: 0;
    right: 0;

    color: var(--mo-control-disabled-icon-color, #000000);
    --mdc-icon-size: var(--mo-control-disabled-icon-size, 18px);
  }

`;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t={ATTRIBUTE:1},e=t=>(...e)=>({_$litDirective$:t,values:e});let i$1 = class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};

/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const n="important",i=" !"+n,o=e(class extends i$1{constructor(t$1){if(super(t$1),t$1.type!==t.ATTRIBUTE||"style"!==t$1.name||t$1.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const s=t[r];return null==s?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[r]){const{style:s}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(r)),this.render(r);for(const t of this.ft)null==r[t]&&(this.ft.delete(t),t.includes("-")?s.removeProperty(t):s[t]=null);for(const t in r){const e=r[t];if(null!=e){this.ft.add(t);const r="string"==typeof e&&e.endsWith(i);t.includes("-")||r?s.setProperty(t,r?e.slice(0,-11):e,r?n:""):s[t]=e;}}return E}});

function devLog(source, ...args) {
  {
    return;
  }
}

function getIsOn(card) {

  if (card.preview) {

    if (card._previewState !== undefined) {
      return card._previewState;
    }

    if (!card.config?.entity) {
      return false;
    }
  }

  return getEntityIsOn(card);
}

function getEntityIsOn(card) {
  const state =
    card.hass?.states?.[card.config?.entity];

  return state?.state === 'on';
}

function toggle(card) {

  if (card.preview) {
    card._previewState = !getIsOn(card);
    return;
  }

  if (!card.hass || !card.config?.entity) {
    return;
  }

  devLog(
    'mo-switch',
    'Toggle',
    card.config.entity
  );

  card.hass.callService(
    'homeassistant',
    'toggle',
    {
      entity_id: card.config.entity,
    }
  );
}

function renderSwitch(card) {

  const entity = card.config?.entity;

  const state = entity
    ? card.hass.states[entity]
    : undefined;

  const isOn =
    getIsOn(card);

  const name =
    state?.attributes?.friendly_name ??
    entity ??
    'Morgana Switch';

  const disabled =
    card.isDisabled ||
    (!card.preview && !entity);

  return b`
    <button
      type="button"
      class="switch ${isOn ? 'on' : 'off'}"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${name}
      aria-pressed=${isOn}
    >

      <div class="thumb">
        <div class="symbol"></div>
      </div>

    </button>
  `;
}

const DEFAULTS$1 = {
  aspectRatio: '1.8',

  width: '84px',
  height: '46px',
  
  borderRadius: '8px',
  transitionTime: '150ms',

  symbolWidth: '2px',

  bkgColor: '#65656540',
  thumbOffColor: '#9e9e9e',
  thumbOnColor: '#ffffff',
  symbolOffColor: '#ffffff',
  symbolOnColor: '#000000',
};


const switchStyle = i$5`

  .switch {
    position: relative;
    display: block;

    width:
      var(
        --mo-switch-width,
        ${r$2(DEFAULTS$1.width)}
      );

    height:
      var(
        --mo-switch-height,
        ${r$2(DEFAULTS$1.height)}
      );

    aspect-ratio:
      ${r$2(DEFAULTS$1.aspectRatio)};

    max-width: 100%;

    padding: 0;
    margin: 0;

    box-sizing: border-box;
    overflow: hidden;

    cursor: pointer;

    appearance: none;
    font: inherit;

    background:
      var(
        --mo-switch-bkg-color,
        ${r$2(DEFAULTS$1.bkgColor)}
      );

    border: none;

    border-radius:
      var(
        --mo-switch-border-radius,
        ${r$2(DEFAULTS$1.borderRadius)}
      );
  }


  .dynamic-size .switch {
    width: auto;
    height: 100%;
  }


  .thumb {
    position: absolute;

    top: 0;
    left: 0;

    height: 100%;
    aspect-ratio: 1.3 / 1;

    display: flex;
    align-items: center;
    justify-content: center;

    background:
      var(
        --mo-switch-thumb-off-color,
        ${r$2(DEFAULTS$1.thumbOffColor)}
      );

    color:
      var(
        --mo-switch-symbol-off-color,
        ${r$2(DEFAULTS$1.symbolOffColor)}
      );

    border-radius:
      var(
        --mo-switch-border-radius,
        ${r$2(DEFAULTS$1.borderRadius)}
      );

    transform: translateX(0);

    transition:
      left
      var(
        --mo-switch-transition-time,
        ${r$2(DEFAULTS$1.transitionTime)}
      ),

      transform
      var(
        --mo-switch-transition-time,
        ${r$2(DEFAULTS$1.transitionTime)}
      )
      ease,

      background-color
      var(
        --mo-switch-transition-time,
        ${r$2(DEFAULTS$1.transitionTime)}
      )
      ease,

      color
      var(
        --mo-switch-transition-time,
        ${r$2(DEFAULTS$1.transitionTime)}
      );
  }


  .switch.on .thumb {
    left: 100%;
    transform: translateX(-100%);

    background:
      var(
        --mo-control-active-color,
        var(
          --mo-switch-thumb-on-color,
          ${r$2(DEFAULTS$1.thumbOnColor)}
        )
      );

    color:
      var(
        --mo-switch-symbol-on-color,
        ${r$2(DEFAULTS$1.symbolOnColor)}
      );
  }


  .switch.off .symbol {
    height: 25%;
    aspect-ratio: 1 / 1;

    border: 2px solid currentColor;
    border-radius: 50%;

    box-sizing: border-box;
  }


  .switch.on .symbol {
    width:
      var(
        --mo-switch-symbol-width,
        ${r$2(DEFAULTS$1.symbolWidth)}
      );

    height: 25%;

    background: currentColor;

    border-radius: 2px;
  }


  .switch:disabled {
    opacity: 1;
    cursor: default;
  }

`;

function renderPushbutton(card) {

  const name =
    card.config?.text ||
    'Morgana Push Button';

  const icon =
    card.config?.button_icon;

  const disabled =
    card.isDisabled ||
    (!card.preview && !card.config?.tap_action);

  return b`
    <button
      type="button"
      class="pushbutton"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${name}
    >

      ${icon
        ? b`
            <ha-icon
              class="pushbutton-icon"
              .icon=${icon}
            ></ha-icon>
          `
        : A
      }

    </button>
  `;
}

const FEEDBACK_DURATION = 1500;

const feedbackTimers =
  new WeakMap();

function startFeedback(button) {

  if (!button) {
    return;
  }

  button.classList.add('feedback');

  const oldTimer =
    feedbackTimers.get(button);

  if (oldTimer) {
    clearTimeout(oldTimer);
  }

  const timer = setTimeout(() => {

    button.classList.remove('feedback');

    feedbackTimers.delete(button);

  }, FEEDBACK_DURATION);

  feedbackTimers.set(
    button,
    timer
  );
}


function press(card, event) {

  const button =
    event?.currentTarget;

  startFeedback(button);


  // In preview mostriamo il feedback
  // ma non eseguiamo azioni reali.
  if (card.preview) {

    return;
  }


  const tapAction =
    card.config?.tap_action;

  if (!tapAction) {
    return;
  }


  const actionEvent =
    new Event(
      'hass-action',
      {
        bubbles: true,
        composed: true,
      }
    );


  actionEvent.detail = {
    config: {
      entity:
        card.config?.entity,

      tap_action:
        tapAction,
    },

    action: 'tap',
  };


  card.dispatchEvent(
    actionEvent
  );
}

const DEFAULTS = {

  aspectRatio: '1.8',

  width: '84px',

  height: '46px',

  borderRadius: '8px',

  transitionTime: '150ms',

  bkgColor: '#ffffff',

  feedbackBkgColor: '#FFC107',

  iconColor: '#000000',

  iconSize: '24px',
};


const pushbuttonStyle = i$5`

  .pushbutton {
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    width:
      var(
        --mo-pushbutton-width,
        ${r$2(DEFAULTS.width)}
      );

    height:
      var(
        --mo-pushbutton-height,
        ${r$2(DEFAULTS.height)}
      );

    aspect-ratio:
      ${r$2(DEFAULTS.aspectRatio)};

    max-width: 100%;

    padding: 0;
    margin: 0;

    box-sizing: border-box;

    appearance: none;
    font: inherit;

    cursor: pointer;

    background:
      var(
        --mo-pushbutton-bkg-color,
        ${r$2(DEFAULTS.bkgColor)}
      );

    border: none;

    border-radius:
      var(
        --mo-pushbutton-border-radius,
        ${r$2(DEFAULTS.borderRadius)}
      );

    transition:
      background-color
      var(
        --mo-pushbutton-transition-time,
        ${r$2(DEFAULTS.transitionTime)}
      )
      ease,

      transform
      var(
        --mo-pushbutton-transition-time,
        ${r$2(DEFAULTS.transitionTime)}
      )
      ease;
  }


  .dynamic-size .pushbutton {
    width: auto;
    height: 100%;
  }


  .pushbutton-icon {

    color:
      var(
        --mo-pushbutton-icon-color,
        ${r$2(DEFAULTS.iconColor)}
      );

    --mdc-icon-size:
      var(
        --mo-pushbutton-icon-size,
        ${r$2(DEFAULTS.iconSize)}
      );
  }


  .pushbutton.feedback {

    background:
      var(
        --mo-pushbutton-feedback-bkg-color,
        var(
          --mo-control-active-color,
          ${r$2(DEFAULTS.feedbackBkgColor)}
        )
      );
  }


  .pushbutton:active:not(:disabled) {
    transform: scale(0.94);
  }


  .pushbutton:disabled {
    opacity: 1;
    cursor: default;
  }

`;

const TEMPERATURE_STEP = 0.1;

function validateClimateConfig(config) {

  if (config.mode !== 'climate') return;

  if (config.step != null) {

    const step = Number(config.step);
    if (!Number.isFinite(step) || step <= 0) {
      throw new Error('mo-control step must be a positive number.');
    }
  }
}

function getTemperatureStep(card) {

  const step = Number(card.config?.step);
  return Number.isFinite(step) && step > 0 ? step : TEMPERATURE_STEP;
}

function stepPrecision(step) {

  let precision = 0;
  let scaled = step;
  while (precision < 10 && !Number.isInteger(scaled)) {
    scaled *= 10;
    precision += 1;
  }
  return precision;
}

function getClimateState(card) {
  return card.hass?.states?.[card.config?.entity];
}

function getTargetTemperature(card) {
  if (card.preview && typeof card._previewState === 'number') {
    return card._previewState;
  }

  const rawValue = getClimateState(card)?.attributes?.temperature;
  if (rawValue == null) return card.preview ? 20 : undefined;
  const value = Number(rawValue);
  return Number.isFinite(value) ? value : undefined;
}

function adjustTemperature(card, event) {
  const direction = Number(event?.currentTarget?.dataset?.direction);
  const currentTarget = getTargetTemperature(card);

  if (!Number.isFinite(direction) || !Number.isFinite(currentTarget)) return;

  const attributes = getClimateState(card)?.attributes ?? {};
  const minimum = attributes.min_temp == null ? undefined : Number(attributes.min_temp);
  const maximum = attributes.max_temp == null ? undefined : Number(attributes.max_temp);
  const step = getTemperatureStep(card);
  const factor = 10 ** stepPrecision(step);
  let temperature = Math.round((currentTarget + direction * step) * factor) / factor;

  if (Number.isFinite(minimum)) temperature = Math.max(minimum, temperature);
  if (Number.isFinite(maximum)) temperature = Math.min(maximum, temperature);

  if (card.preview) {
    card._previewState = temperature;
    return;
  }

  const entity = card.config?.entity;
  if (!card.hass || !entity) return;
  card.hass.callService('climate', 'set_temperature', {
    entity_id: entity,
    temperature,
  });
}

function formatTemperature(value, unit) {
  if (value == null) return `-- ${unit}`;
  const temperature = Number(value);
  return Number.isFinite(temperature) ? `${temperature.toFixed(1)} ${unit}` : `-- ${unit}`;
}

const STATE_ICONS = {
  off: 'mdi:radiator-off',
  unavailable: 'mdi:alert',
  unknown: 'mdi:alert',
  idle: 'mdi:pause',
  heating: 'mdi:fire',
  cooling: 'mdi:snowflake',
  drying: 'mdi:water-percent',
  fan: 'mdi:fan',
  preheating: 'mdi:fire',
  defrosting: 'mdi:snowflake-melt',
  heat: 'mdi:fire',
  cool: 'mdi:snowflake',
  dry: 'mdi:water-percent',
  fan_only: 'mdi:fan',
  auto: 'mdi:thermostat-auto',
  heat_cool: 'mdi:sun-snowflake-variant',
};

function getControlState(state) {
  if (!state || state.state === 'unavailable' || state.state === 'unknown') {
    return state?.state ?? 'unavailable';
  }
  if (state.state === 'off') return 'off';

  if (state.state === 'heat' || state.state === 'cool') {
    const hvacAction = state.attributes?.hvac_action;
    return ['heating', 'cooling', 'idle'].includes(hvacAction)
      ? hvacAction
      : 'unknown';
  }

  return state.attributes?.hvac_action ?? state.state ?? 'idle';
}

function renderClimate(card) {
  const state = getClimateState(card);
  const unit = state?.attributes?.temperature_unit ??
    card.hass?.config?.unit_system?.temperature ?? '°C';
  const currentTemperature = state?.attributes?.current_temperature;
  const targetTemperature = getTargetTemperature(card);
  const controlState = getControlState(state);
  const stateIcon = STATE_ICONS[controlState] ?? 'mdi:alert';
  const setpointHidden = controlState === 'off';
  const step = getTemperatureStep(card);
  const disabled = card.isDisabled || !Number.isFinite(targetTemperature) ||
    setpointHidden || (!card.preview && (!state || state.state === 'unavailable'));

  return b`
    <div class="climate-control" aria-label="Climate temperature control">
      <div
        class="climate-target ${setpointHidden ? 'hidden' : ''}"
        aria-hidden=${String(setpointHidden)}
      >
        <div class="climate-setpoint-control">
          <button
            type="button"
            class="climate-adjust"
            data-direction="-1"
            ?disabled=${disabled}
            @click=${card._activate}
            aria-label=${`Decrease target temperature by ${step} degrees`}
          >−</button>
          <output class="climate-target-value" aria-live="polite">
            ${formatTemperature(targetTemperature, unit)}
          </output>
          <button
            type="button"
            class="climate-adjust"
            data-direction="1"
            ?disabled=${disabled}
            @click=${card._activate}
            aria-label=${`Increase target temperature by ${step} degrees`}
          >+</button>
        </div>
      </div>

      <ha-icon
        class="climate-state-icon state-${controlState}"
        .icon=${stateIcon}
        title=${controlState}
        aria-label=${`Climate state: ${controlState}`}
      ></ha-icon>

      <div class="climate-current">
        <output class="climate-current-value">
          ${formatTemperature(currentTemperature, unit)}
        </output>
      </div>
    </div>
  `;
}

const climateStyle = i$5`
  .climate-control {
    display: grid;
    grid-template-columns: minmax(0, auto) auto minmax(0, auto);
    align-items: center;
    box-sizing: border-box;
    width: var(--mo-climate-width, 280px);
    max-width: 100%;
    gap: var(--mo-climate-gap, 18px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
  }

  .climate-current,
  .climate-target {
    min-width: 0;
  }

  .climate-target.hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .climate-state-icon {
    width: var(--mo-climate-state-icon-size, 24px);
    height: var(--mo-climate-state-icon-size, 24px);
    color: var(--mo-climate-state-icon-color, var(--state-climate-active-color, var(--primary-color)));
    --mdc-icon-size: var(--mo-climate-state-icon-size, 24px);
  }

  .climate-state-icon.state-off,
  .climate-state-icon.state-idle,
  .climate-state-icon.state-unavailable {
    color: var(--mo-climate-state-icon-idle-color, var(--secondary-text-color));
  }

  .climate-current-value {
    color: var(--secondary-text-color);
    font-size: var(--mo-climate-current-size, 18px);
    font-weight: 400;
    white-space: nowrap;
  }

  .climate-target-value {
    min-width: 3.6em;
    color: var(--mo-climate-target-color, var(--primary-text-color));
    font-size: var(--mo-climate-target-size, 20px);
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
  }

  .climate-setpoint-control {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .climate-adjust {
    display: inline-grid;
    flex: 0 0 auto;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-climate-button-size, 34px);
    height: var(--mo-climate-button-size, 34px);
    padding: 0;
    color: var(--mo-climate-button-color, var(--primary-text-color));
    background: var(--mo-climate-button-background, rgba(127, 127, 127, 0.16));
    border: var(--mo-climate-button-border, none);
    border-radius: var(--mo-climate-button-radius, 8px);
    font: inherit;
    font-size: var(--mo-climate-button-font-size, 22px);
    line-height: 1;
    cursor: pointer;
  }

  .climate-adjust:active:not(:disabled) { transform: scale(0.94); }
  .climate-adjust:disabled { cursor: default; }
`;

function getSelectState(card) {
  return card.hass?.states?.[card.config?.entity];
}

function getSelectedOption(card) {
  if (card.preview && typeof card._previewState === 'string') return card._previewState;
  return getSelectState(card)?.state ?? '';
}

function selectOption(card, event) {
  const option = event?.currentTarget?.value;
  if (typeof option !== 'string') return;

  if (card.preview) {
    card._previewState = option;
    return;
  }

  const entity = card.config?.entity;
  if (!card.hass || !entity) return;

  const domain = entity.split('.')[0];
  if (!['input_select', 'select'].includes(domain)) return;
  card.hass.callService(domain, 'select_option', { entity_id: entity, option });
}

function renderSelect(card) {
  const state = getSelectState(card);
  const options = Array.isArray(state?.attributes?.options) ? state.attributes.options : [];
  const selected = getSelectedOption(card);
  const unit = state?.attributes?.unit_of_measurement;
  const disabled = card.isDisabled || options.length === 0 ||
    (!card.preview && (!state || ['unavailable', 'unknown'].includes(state.state)));
  const name = state?.attributes?.friendly_name ?? card.config?.text ?? 'Select option';

  return b`
    <select
      class="select-control"
      .value=${selected}
      ?disabled=${disabled}
      @change=${card._activate}
      aria-label=${name}
    >
      ${options.map((option) => b`
        <option value=${option} ?selected=${option === selected}>${unit ? `${option} ${unit}` : option}</option>
      `)}
    </select>
  `;
}

const selectStyle = i$5`
  .select-control {
    display: block;
    box-sizing: border-box;
    width: var(--mo-select-width, 84px);
    max-width: 100%;
    height: var(--mo-select-height, 46px);
    padding: 0;
    color: var(--primary-text-color);
    background: var(--mo-select-bkg-color, #65656540);
    border: none;
    border-radius: var(--mo-select-border-radius, 8px);
    outline: none;
    box-shadow: none;
    font-family: var(--ha-font-family-body);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);
    text-align: right;
    cursor: pointer;
  }

  .dynamic-size .select-control { height: 100%; }
  .select-control:disabled { opacity: 1; cursor: default; }

  .select-control:focus,
  .select-control:focus-visible,
  .select-control:active {
    border: none;
    outline: none;
    box-shadow: none;
  }

  .select-control option {
    color: var(--primary-text-color);
    background: var(--mo-select-option-bkg-color, #656565);
  }
`;

function renderIcon(card) {
  const icon = card.config?.icon;
  const disabled = card.isDisabled || !card.config?.tap_action;

  return b`
    <button
      type="button"
      class="icon-button"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${card.config?.text || 'Icon action'}
    >
      ${icon
        ? b`<ha-icon class="icon-mode-icon" .icon=${icon}></ha-icon>`
        : A}
    </button>
  `;
}

function pressIcon(card) {
  if (card.preview || !card.config?.tap_action) return;

  devLog('mo-icon', 'Press', card.config.tap_action);

  const actionEvent = new Event('hass-action', {
    bubbles: true,
    composed: true,
  });
  actionEvent.detail = {
    config: {
      entity: card.config?.entity,
      tap_action: card.config.tap_action,
    },
    action: 'tap',
  };
  card.dispatchEvent(actionEvent);
}

const iconStyle = i$5`
  .icon-button {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-icon-size, 40px);
    height: var(--mo-icon-size, 40px);
    padding: 0;
    margin: 0;
    color: var(--mo-icon-color, #9e9e9e);
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
    appearance: none;
    cursor: pointer;
  }

  .icon-button:disabled {
    opacity: 1;
    cursor: default;
  }

  .icon-button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  .icon-mode-icon {
    display: grid;
    place-items: center;
    width: var(--mo-icon-size, 40px);
    height: var(--mo-icon-size, 40px);
    --mdc-icon-size: var(--mo-icon-size, 40px);
  }
`;

const durationRange = (startMinutes, endMinutes, stepMinutes) => {
  const values = [];
  for (let minutes = startMinutes; minutes <= endMinutes; minutes += stepMinutes) {
    values.push(minutes * 60);
  }
  return values;
};

const DEFAULT_TIMER_DURATIONS = [
  60,
  ...durationRange(2, 16, 2),
  ...durationRange(20, 60, 10),
  ...durationRange(90, 300, 30),
];

const clocks = new WeakMap();

function parseTimerDuration(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? Math.round(value) : undefined;
  }

  const text = String(value ?? '').trim();
  if (/^\d+$/.test(text)) return Number(text);

  const match = text.match(/^(?:(\d+)\s+days?,\s*)?(\d+):(\d{2}):(\d{2})$/i);
  if (!match) return undefined;
  const days = Number(match[1] ?? 0);
  const hours = Number(match[2]);
  const minutes = Number(match[3]);
  const seconds = Number(match[4]);
  if (minutes > 59 || seconds > 59) return undefined;
  return (days * 86400) + (hours * 3600) + (minutes * 60) + seconds;
}

function formatTimerDuration(value) {
  const total = Math.max(0, Math.round(value));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatRemainingTime(value) {
  const total = Math.max(0, Math.ceil(value));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function validateTimerConfig(config) {
  if (config.mode !== 'timer') return;
  if (config.entity != null && (
    typeof config.entity !== 'string' || !config.entity.startsWith('timer.')
  )) {
    throw new Error('mo-control timer mode entity must belong to the timer domain.');
  }
  if (config.switch_entity != null && (
    typeof config.switch_entity !== 'string'
    || !['automation', 'input_boolean', 'switch'].includes(config.switch_entity.split('.')[0])
  )) {
    throw new Error('mo-control timer mode switch_entity must be an automation, input_boolean, or switch entity.');
  }
  if (config.timer_durations != null) {
    if (!Array.isArray(config.timer_durations) || config.timer_durations.length === 0) {
      throw new Error('mo-control timer_durations must be a non-empty array.');
    }
    if (config.timer_durations.some((duration) => (parseTimerDuration(duration) ?? 0) <= 0)) {
      throw new Error('mo-control timer_durations values must be positive seconds or HH:MM:SS durations.');
    }
  }
}

function getTimerState(card) {
  return card.hass?.states?.[card.config?.entity];
}

function getTimerDurations(card) {
  const configured = card.config?.timer_durations ?? DEFAULT_TIMER_DURATIONS;
  const seconds = configured
    .map(parseTimerDuration)
    .filter((value) => Number.isFinite(value) && value > 0);
  const current = parseTimerDuration(getTimerState(card)?.attributes?.duration);
  if (current > 0) seconds.push(current);
  return [...new Set(seconds)]
    .sort((first, second) => first - second)
    .map((value) => ({ seconds: value }));
}

function getSelectedDuration(card, durations = getTimerDurations(card)) {
  const previewDuration = card.preview && typeof card._previewState?.duration === 'number'
    ? card._previewState.duration
    : undefined;
  const stateDuration = parseTimerDuration(getTimerState(card)?.attributes?.duration);
  const selected = previewDuration ?? stateDuration;
  return durations.some((duration) => duration.seconds === selected)
    ? selected
    : durations[0]?.seconds ?? 0;
}

function getTimerSnapshot(card) {
  const state = getTimerState(card);
  const durations = getTimerDurations(card);
  const selectedDuration = getSelectedDuration(card, durations);
  const unavailable = !state || ['unknown', 'unavailable'].includes(state.state);
  if (unavailable && !card.preview) {
    return { state, durations, selectedDuration, remaining: 0, total: 0, progress: 0 };
  }

  let total = parseTimerDuration(state?.attributes?.duration) ?? selectedDuration;
  let remaining;
  if (card.preview && typeof card._previewState?.duration === 'number') {
    total = card._previewState.duration;
    remaining = total;
  } else if (state?.state === 'active') {
    const finishesAt = Date.parse(state.attributes?.finishes_at ?? '');
    remaining = Number.isFinite(finishesAt)
      ? Math.max(0, (finishesAt - Date.now()) / 1000)
      : parseTimerDuration(state.attributes?.remaining);
  } else if (state?.state === 'paused') {
    remaining = parseTimerDuration(state.attributes?.remaining);
  } else {
    remaining = total;
  }

  remaining = Math.max(0, remaining ?? 0);
  const progress = total > 0 ? Math.min(100, (remaining / total) * 100) : 0;
  return { state, durations, selectedDuration, remaining, total, progress };
}

function getTimerSwitchIsOn(card) {
  if (card.preview && typeof card._previewState?.switchOn === 'boolean') {
    return card._previewState.switchOn;
  }
  return card.hass?.states?.[card.config?.switch_entity]?.state === 'on';
}

function updatePreviewState(card, patch) {
  const current = card._previewState && typeof card._previewState === 'object'
    ? card._previewState
    : {};
  card._previewState = { ...current, ...patch };
}

async function activateTimer(card, event) {
  const action = event?.currentTarget?.dataset?.timerAction;
  if (action === 'duration') {
    const duration = Number(event.currentTarget.value);
    if (!Number.isFinite(duration) || duration <= 0) return;
    if (card.preview) {
      updatePreviewState(card, { duration });
      return;
    }
    if (!card.hass || !card.config?.entity) return;
    const entity = card.config.entity;
    const previousState = getTimerState(card)?.state;
    await card.hass.callService('timer', 'start', {
      entity_id: entity,
      duration: formatTimerDuration(duration),
    });

    if (previousState === 'idle') {
      await card.hass.callService('timer', 'cancel', { entity_id: entity });
    } else if (previousState === 'paused') {
      await card.hass.callService('timer', 'pause', { entity_id: entity });
    }
    return;
  }

  if (action !== 'switch') return;
  if (card.preview) {
    updatePreviewState(card, { switchOn: !getTimerSwitchIsOn(card) });
    return;
  }
  if (!card.hass || !card.config?.switch_entity) return;
  devLog('mo-timer', 'Toggle', card.config.switch_entity);
  card.hass.callService('homeassistant', 'toggle', {
    entity_id: card.config.switch_entity,
  });
}

function shouldTimerUpdate(card, oldHass) {
  const timerEntity = card.config?.entity;
  const switchEntity = card.config?.switch_entity;
  return Boolean(
    (timerEntity && oldHass.states[timerEntity] !== card.hass.states[timerEntity])
    || (switchEntity && oldHass.states[switchEntity] !== card.hass.states[switchEntity])
  );
}

function handleTimerStateChange(card, oldHass) {
  if (card.preview || !oldHass || !card.hass) return;

  const switchEntity = card.config?.switch_entity;
  const timerEntity = card.config?.entity;
  if (!switchEntity || !timerEntity) return;

  const previousSwitchState = oldHass.states[switchEntity]?.state;
  const currentSwitchState = card.hass.states[switchEntity]?.state;
  if (previousSwitchState !== 'on' || currentSwitchState !== 'off') return;
  if (card.hass.states[timerEntity]?.state !== 'active') return;
  card.hass.callService('timer', 'cancel', { entity_id: timerEntity });
}

function ensureTimerClock(card) {
  if (clocks.has(card)) return;
  const interval = window.setInterval(() => {
    if (!card.isConnected || card.config?.mode !== 'timer') {
      window.clearInterval(interval);
      clocks.delete(card);
      return;
    }
    if (getTimerState(card)?.state === 'active') card.requestUpdate();
  }, 1000);
  clocks.set(card, interval);
}

function renderTimer(card) {
  ensureTimerClock(card);
  const snapshot = getTimerSnapshot(card);
  const timerAvailable = card.preview || Boolean(
    snapshot.state && !['unknown', 'unavailable'].includes(snapshot.state.state)
  );
  const switchState = card.hass?.states?.[card.config?.switch_entity];
  const switchOn = getTimerSwitchIsOn(card);
  const switchDisabled = card.isDisabled || (
    !card.preview && (!switchState || ['unknown', 'unavailable'].includes(switchState.state))
  );
  const selectDisabled = card.isDisabled || !timerAvailable || snapshot.durations.length === 0;
  const name = card.config?.text
    ?? snapshot.state?.attributes?.friendly_name
    ?? card.config?.entity
    ?? 'Timer';
  const switchName = switchState?.attributes?.friendly_name
    ?? card.config?.switch_entity
    ?? 'Timer switch';
  const remainingLabel = timerAvailable
    ? formatRemainingTime(snapshot.remaining)
    : '--:--';

  return b`
    <div class="timer-control">
      <div class="timer-status">
        <div class="timer-heading">
          ${card.config?.icon ? b`
            <ha-icon class="timer-icon" .icon=${card.config.icon}></ha-icon>
          ` : ''}
          <span class="timer-name">${name}</span>
          <span class="timer-remaining" aria-live="off">${remainingLabel}</span>
        </div>
        <div
          class="timer-progress ${switchOn ? 'switch-on' : 'switch-off'}"
          role="progressbar"
          aria-label=${`${name} remaining`}
          aria-valuemin="0"
          aria-valuemax=${String(Math.round(snapshot.total))}
          aria-valuenow=${String(Math.round(snapshot.remaining))}
        >
          <span class="timer-progress-value" style=${o({ width: `${snapshot.progress}%` })}></span>
        </div>
      </div>

      <select
        class="select-control timer-duration-select"
        data-timer-action="duration"
        .value=${String(snapshot.selectedDuration)}
        ?disabled=${selectDisabled}
        @change=${card._activate}
        aria-label="Timer duration"
      >
        ${snapshot.durations.map((duration) => b`
          <option
            value=${String(duration.seconds)}
            ?selected=${duration.seconds === snapshot.selectedDuration}
          >${formatRemainingTime(duration.seconds)}</option>
        `)}
      </select>

      <button
        type="button"
        class="switch timer-switch ${switchOn ? 'on' : 'off'}"
        data-timer-action="switch"
        ?disabled=${switchDisabled}
        @click=${card._activate}
        aria-label=${switchName}
        aria-pressed=${String(switchOn)}
      >
        <div class="thumb"><div class="symbol"></div></div>
      </button>
    </div>
  `;
}

const timerStyle = i$5`
  ha-card.mode-timer {
    display: block;
  }

  .mode-timer .control-container,
  .mode-timer .control-visual {
    width: 100%;
    height: 100%;
  }

  .timer-control {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    gap: var(--mo-timer-control-gap, var(--mo-control-element-gap, 8px));
  }

  .timer-status {
    display: grid;
    align-content: center;
    box-sizing: border-box;
    min-width: 0;
    gap: var(--mo-timer-status-gap, 4px);
  }

  .timer-heading {
    display: flex;
    align-items: center;
    min-width: 0;
    gap: var(--mo-timer-heading-gap, 8px);
  }

  .timer-icon {
    flex: 0 0 auto;
    width: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
    height: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
    color: var(--mo-timer-text-color, var(--primary-text-color));
    --mdc-icon-size: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
  }

  .timer-name,
  .timer-remaining {
    min-width: 0;
    color: var(--mo-timer-text-color, var(--primary-text-color));
    font-family: var(--ha-font-family-body);
    font-size: var(--mo-timer-font-size, var(--ha-font-size-xl));
    line-height: var(--ha-line-height-condensed);
    white-space: nowrap;
  }

  .timer-name {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .timer-remaining {
    flex: 0 0 auto;
    margin-left: auto;
    color: var(--mo-timer-remaining-color, var(--secondary-text-color));
  }

  .timer-progress {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: var(--mo-timer-progress-height, 8px);
    overflow: hidden;
    background: var(--mo-timer-progress-background, #65656540);
    border-radius: var(--mo-timer-progress-radius, 999px);
  }

  .timer-progress-value {
    position: absolute;
    inset: 0 auto 0 0;
    display: block;
    max-width: 100%;
    background: var(--mo-timer-progress-color, var(--mo-timer-text-color, var(--primary-text-color)));
    border-radius: inherit;
    transition: width var(--mo-timer-progress-transition-time, 250ms) linear;
  }

  .timer-progress.switch-off .timer-progress-value {
    background: var(--mo-timer-progress-off-color, var(--mo-switch-thumb-off-color, #9e9e9e));
  }

  .mode-timer .control-container.disabled .control-visual > .timer-control {
    opacity: 1;
  }

  .mode-timer .control-container.disabled .timer-duration-select,
  .mode-timer .control-container.disabled .timer-switch {
    opacity: var(--mo-control-disabled-opacity, 0.4);
  }
`;

const modeStyles = [
  switchStyle,
  pushbuttonStyle,
  climateStyle,
  selectStyle,
  iconStyle,
  timerStyle,
];

function validateModeConfig(config) {
  validateClimateConfig(config);
  validateTimerConfig(config);
}


function renderControl(card) {

  switch (card.config.mode) {

    case 'timer':
      return renderTimer(card);

    case 'icon':
      return renderIcon(card);

    case 'select':
      return renderSelect(card);

    case 'climate':
      return renderClimate(card);

    case 'pushbutton':
      return renderPushbutton(card);

    case 'switch':
    default:
      return renderSwitch(card);
  }
}


function activateControl(card,event) {

  switch (card.config.mode) {

    case 'timer':
      activateTimer(card, event);
      break;

    case 'icon':
      pressIcon(card);
      break;

    case 'select':
      selectOption(card,event);
      break;

    case 'climate':
      adjustTemperature(card,event);
      break;

    case 'pushbutton':
      press(card,event);
      break;

    case 'switch':
    default:
      toggle(card);
      break;
  }
}

function handleModeStateChange(card, oldHass) {
  if (card.config?.mode === 'timer') {
    handleTimerStateChange(card, oldHass);
  }
}


function shouldModeUpdate(card, oldHass) {

  switch (card.config.mode) {

    case 'timer':
      return shouldTimerUpdate(card, oldHass);

    case 'icon':
      return false;

    case 'select': {
      const entity = card.config.entity;
      if (!entity) return false;
      return oldHass.states[entity] !== card.hass.states[entity];
    }

    case 'climate': {
      const entity = card.config.entity;
      if (!entity) return false;
      return oldHass.states[entity] !== card.hass.states[entity];
    }

    case 'pushbutton':
      return false;

    case 'switch':
    default: {

      const entity =
        card.config.entity;

      if (!entity) {
        return false;
      }

      return (
        oldHass.states[entity] !==
        card.hass.states[entity]
      );
    }
  }
}

/** @param {import('./card.js').MoControlCard} card */
const renderTemplate = (card) => {

  const layout =
    card.config.layout ?? 'no-text';

  const showText =
    !['icon', 'timer'].includes(card.config.mode) && layout !== 'no-text';

  const text =
    card.config.text ?? '';

  const icon =
    card.config.icon;

  const activeColor =
    card.config.active_color;

  const activeColorValue = Array.isArray(activeColor)
    ? `rgb(${activeColor.join(', ')})`
    : activeColor;

  const cardStyles = activeColorValue
    ? { '--mo-control-active-color': activeColorValue }
    : {};

  const sizeClass = card.config.dynamic_size
    ? 'dynamic-size'
    : 'fixed-size';

  return b`

    <ha-card
      class="${layout} mode-${card.config.mode} ${sizeClass}"
      style=${o(cardStyles)}
    >

      ${showText
        ? b`
            <div class="text-container">

              ${icon
                ? b`
                    <ha-icon
                      class="text-icon"
                      .icon=${icon}
                    ></ha-icon>
                  `
                : A
              }

              <span class="text">
                ${text}
              </span>

            </div>
          `
        : A
      }

      <div class="control-container ${card.isDisabled ? 'disabled' : ''}">
        <div class="control-visual">
          ${renderControl(card)}

          ${card.isDisabled && card.config.disable.showicon
            ? b`
                <ha-icon
                  class="disabled-indicator"
                  .icon=${'mdi:lock'}
                  aria-label="Disabled"
                ></ha-icon>
              `
            : A}
        </div>
      </div>

    </ha-card>

  `;
};

const LOGIC_KEYS = ['all', 'any', 'not'];

function validateCondition(expression, path = 'condition') {
  if (typeof expression === 'boolean') return;
  if (!expression || typeof expression !== 'object' || Array.isArray(expression)) {
    throw new Error(`${path} must be a boolean or a condition object.`);
  }
  const logicKeys = LOGIC_KEYS.filter((key) => key in expression);
  if ('entity' in expression) {
    if (logicKeys.length > 0 || typeof expression.entity !== 'string' || !('state' in expression)) {
      throw new Error(`${path} must contain only a valid entity and state condition.`);
    }
    return;
  }
  if (logicKeys.length !== 1) {
    throw new Error(`${path} must contain exactly one of: all, any, or not.`);
  }
  const [operator] = logicKeys;
  const value = expression[operator];
  if (operator === 'not') {
    validateCondition(value, `${path}.not`);
    return;
  }
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${path}.${operator} must be a non-empty list.`);
  }
  value.forEach((condition, index) => validateCondition(condition, `${path}.${operator}[${index}]`));
}

function evaluateCondition(expression, hass) {
  if (typeof expression === 'boolean') return expression;
  if (!expression) return false;
  if ('entity' in expression) {
    const actualState = hass?.states?.[expression.entity]?.state;
    const expectedStates = Array.isArray(expression.state)
      ? expression.state.map(String)
      : [String(expression.state)];
    return actualState != null && expectedStates.includes(actualState);
  }
  if ('all' in expression) return expression.all.every((condition) => evaluateCondition(condition, hass));
  if ('any' in expression) return expression.any.some((condition) => evaluateCondition(condition, hass));
  return !evaluateCondition(expression.not, hass);
}

function getConditionEntities(expression, entities = new Set()) {
  if (!expression || typeof expression !== 'object') return entities;
  if ('entity' in expression) {
    entities.add(expression.entity);
    return entities;
  }
  for (const operator of LOGIC_KEYS) {
    if (!(operator in expression)) continue;
    const conditions = Array.isArray(expression[operator])
      ? expression[operator]
      : [expression[operator]];
    for (const condition of conditions) getConditionEntities(condition, entities);
  }
  return entities;
}

function shouldConditionUpdate(expression, hass, oldHass) {
  return [...getConditionEntities(expression)].some(
    (entity) => oldHass.states[entity] !== hass.states[entity]
  );
}

function validateDisable(disable) {
  if (disable == null) return;
  if (!disable || typeof disable !== 'object' || Array.isArray(disable)) {
    throw new Error('disable must be an object.');
  }
  if (!('condition' in disable)) {
    throw new Error('disable.condition is required.');
  }
  if ('showicon' in disable && typeof disable.showicon !== 'boolean') {
    throw new Error('disable.showicon must be a boolean.');
  }
  validateCondition(disable.condition, 'disable.condition');
}

function evaluateDisable(disable, hass) {
  return evaluateCondition(disable?.condition, hass);
}

function shouldDisableUpdate(disable, hass, oldHass) {
  return shouldConditionUpdate(disable?.condition, hass, oldHass);
}

function validateInvisibility(invisibility) {
  if (invisibility == null) return;
  if (!invisibility || typeof invisibility !== 'object' || Array.isArray(invisibility)) {
    throw new Error('invisibility must be an object.');
  }
  if (!('condition' in invisibility)) {
    throw new Error('invisibility.condition is required.');
  }
  if ('freespace' in invisibility && typeof invisibility.freespace !== 'boolean') {
    throw new Error('invisibility.freespace must be a boolean.');
  }
  validateCondition(invisibility.condition, 'invisibility.condition');
}

function evaluateInvisibility(invisibility, hass) {
  return evaluateCondition(invisibility?.condition, hass);
}

function shouldInvisibilityUpdate(invisibility, hass, oldHass) {
  return shouldConditionUpdate(invisibility?.condition, hass, oldHass);
}

class MoControlCard extends i$2 {

  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    preview: { type: Boolean, attribute: false },

    _previewState: { state: true },
  };

  setConfig(config) {

    validateDisable(config.disable);
    validateInvisibility(config.invisibility);
    validateModeConfig(config);

    const newConfig = {
      ...config,
      mode: config.mode ?? 'switch',
      layout: config.layout ?? 'no-text',
      dynamic_size: config.dynamic_size ?? false,
      disable: config.disable
        ? {
            ...config.disable,
            showicon: config.disable.showicon ?? true,
          }
        : undefined,
      invisibility: config.invisibility
        ? {
            ...config.invisibility,
            freespace: config.invisibility.freespace ?? true,
          }
        : undefined,
    };

    const entityChanged =
      this.config?.entity !== newConfig.entity;

    const modeChanged =
      this.config?.mode !== newConfig.mode;

    const switchEntityChanged =
      this.config?.switch_entity !== newConfig.switch_entity;

    this.config = newConfig;

    if (entityChanged || switchEntityChanged || modeChanged) {
      this._previewState = undefined;
    }
  }

  render() { 
    if (!this.hass || !this.config) {
      return;
    }

    return renderTemplate(this);
  }

  willUpdate() {
    const invisible = this.isInvisible;
    const freespace = this.config?.invisibility?.freespace ?? true;

    this.toggleAttribute('invisible', invisible);
    this.toggleAttribute('invisible-freespace', invisible && freespace);
  }

  updated(changedProperties) {
    if (!changedProperties.has('hass')) return;
    const oldHass = changedProperties.get('hass');
    if (oldHass) handleModeStateChange(this, oldHass);
  }

  static styles = [
    cardStyle,
    ...modeStyles,
  ];

    getCardSize() {
    return 1;
  }

  getGridOptions() {

    const layout =
      this.config?.layout ?? 'no-text';

    if (this.config?.mode === 'climate') {
      return layout === 'text-column'
        ? { columns: 5, rows: 2, min_columns: 4, min_rows: 2 }
        : { columns: 6, rows: 1, min_columns: 4, min_rows: 1 };
    }

    if (this.config?.mode === 'icon') {
      return { columns: 1, rows: 1, min_columns: 1, min_rows: 1 };
    }

    if (this.config?.mode === 'timer') {
      return { columns: 12, rows: 1, min_columns: 6, min_rows: 1 };
    }

    switch (layout) {

      case 'text-row':
        return {
          columns: 6,
          rows: 1,
          min_columns: 3,
          min_rows: 1,
        };

      case 'text-column':
        return {
          columns: 3,
          rows: 2,
          min_columns: 3,
          min_rows: 2,
        };

      case 'no-text':
      default:
        return {
          columns: 3,
          rows: 1,
          min_columns: 3,
          min_rows: 1,
        };
    }
  }

  _activate(event) {
    if (this.isDisabled) {
      return;
    }

    activateControl(this,event);
  }

  get isDisabled() {
    return evaluateDisable(this.config?.disable, this.hass);
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  shouldUpdate(changedProperties) {

    if (
      changedProperties.has('config') ||
      changedProperties.has('preview') ||
      changedProperties.has('_previewState')
    ) {
      return true;
    }

    if (changedProperties.has('hass')) {

      const oldHass =
        changedProperties.get('hass');

      if (!oldHass) {
        return true;
      }

      if (shouldDisableUpdate(this.config?.disable, this.hass, oldHass)) {
        return true;
      }

      if (shouldInvisibilityUpdate(this.config?.invisibility, this.hass, oldHass)) {
        return true;
      }

      return shouldModeUpdate(
        this,
        oldHass
      );
    }

    return true;
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'mode',
          required: true,
          default: 'switch',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                {
                  label: 'Switch',
                  value: 'switch',
                },
                {
                  label: 'Push button',
                  value: 'pushbutton',
                },
                {
                  label: 'Climate',
                  value: 'climate',
                },
                {
                  label: 'Select',
                  value: 'select',
                },
                {
                  label: 'Icon',
                  value: 'icon',
                },
                {
                  label: 'Timer',
                  value: 'timer',
                },
              ],
            },
          },
        },

        {
          name: 'entity',
          selector: {
            entity: {},
          },
        },

        {
          name: 'layout',
          default: 'no-text',
          selector: {
            select: {
              mode: 'list',
              options: [
                {
                  label: 'No text',
                  value: 'no-text',
                },
                {
                  label: 'Text row',
                  value: 'text-row',
                },
                {
                  label: 'Text column',
                  value: 'text-column',
                },
              ],
            },
          },
        },

        {
          name: 'active_color',
          selector: {
            text: {},
          },
        },

        {
          name: 'dynamic_size',
          default: false,
          selector: {
            boolean: {},
          },
        },

        {
          name: 'text',
          selector: {
            text: {},
          },
        },

        {
          name: 'icon',
          selector: {
            icon: {},
          },
        },

        {
          name: 'tap_action',
          selector: {
            ui_action: {},
          },
        },

        {
          name: 'button_icon',
          selector: {
            icon: {},
          },
        },

        {
          name: 'switch_entity',
          selector: {
            entity: {
              domain: ['automation', 'input_boolean', 'switch'],
            },
          },
        },

        {
          name: 'timer_durations',
          selector: {
            object: {},
          },
        },

        {
          name: 'step',
          default: 0.1,
          selector: {
            number: {
              min: 0.1,
              max: 10,
              step: 0.1,
              mode: 'box',
            },
          },
        },

        {
          name: 'disable',
          selector: {
            object: {},
          },
        },

        {
          name: 'invisibility',
          selector: {
            object: {},
          },
        },
      ],
      computeLabel: (schema) => {
        switch (schema.name) {
          case 'mode':
            return 'Mode';

          case 'entity':
            return 'Entity';

          case 'layout':
            return 'Layout';

          case 'active_color':
            return 'Active color';

          case 'dynamic_size':
            return 'Dynamic size';

          case 'text':
            return 'Text';

          case 'icon':
            return 'Icon';

          case 'tap_action':
            return 'Tap action';
          
          case 'button_icon':
            return 'Button icon';

          case 'switch_entity':
            return 'Timer switch entity';

          case 'timer_durations':
            return 'Timer durations';

          case 'step':
            return 'Step';

          case 'disable':
            return 'Disable';

          case 'invisibility':
            return 'Invisibility';

          default:
            return undefined;
        }
      },

      computeHelper: (schema) => {
        if (schema.name === 'text') {
          return 'Used with text layouts, as the Timer label, and to label Icon mode for accessibility.';
        }

        if (schema.name === 'icon') {
          return 'Descriptive icon for text layouts and Timer mode, or the displayed icon in Icon mode.';
        }

        if (schema.name === 'entity') {
          return 'Timer mode requires a timer entity; other entity-based modes use their corresponding domain.';
        }

        if (schema.name === 'switch_entity') {
          return 'Automation, input boolean, or switch controlled by the right-hand switch in Timer mode.';
        }

        if (schema.name === 'timer_durations') {
          return 'Timer mode options as a list of positive seconds or HH:MM:SS values.';
        }

        if (schema.name === 'step') {
          return 'Climate mode temperature change applied by each −/+ click.';
        }

        if (schema.name === 'active_color') {
          return 'Hexadecimal color, for example #FFC107.';
        }

        if (schema.name === 'dynamic_size') {
          return 'Adapt the control size to the available space.';
        }

        if (schema.name === 'disable') {
          return 'Object containing condition and optional showicon.';
        }

        if (schema.name === 'invisibility') {
          return 'Object containing condition and optional freespace.';
        }

        return undefined;
      },
    };
  }

  static getStubConfig() {
    return {
      mode: 'switch',
      layout: 'no-text',
      dynamic_size: false,
    };
  }
}

if (!customElements.get('mo-control-card')) {
  customElements.define('mo-control-card', MoControlCard);
}

const gridStyle = i$5`
  :host {
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  ha-card {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: var(--mo-grid-overflow, visible);
    padding: var(--mo-grid-padding, 0px);
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  .grid {
    display: grid;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    gap: var(--mo-grid-gap, 0px);
    align-content: start;
  }

  .grid-item {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    justify-self: stretch;
    align-self: stretch;
  }

  .grid-item-aligner {
    display: grid;
    box-sizing: border-box;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .grid-item-aligner.fills-container {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .grid-item-aligner > * {
    display: block;
    box-sizing: border-box;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .grid-item-aligner.fills-container > * {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
  }

  .error {
    box-sizing: border-box;
    padding: 12px;
    color: var(--error-color, #db4437);
  }
`;

const BUILT_IN_TYPES$2 = [
  'button', 'entities', 'entity', 'gauge', 'glance', 'history-graph',
  'markdown', 'picture-entity', 'sensor', 'thermostat', 'tile', 'weather-forecast',
];
const BUILT_IN_STUBS$2 = {
  button: { entity: 'sun.sun' },
  entities: { entities: [] },
  entity: { entity: 'sun.sun' },
  gauge: { entity: 'sensor.example' },
  glance: { entities: [] },
  'history-graph': { entities: [] },
  markdown: { content: 'New card' },
  'picture-entity': { entity: 'sun.sun' },
  sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' },
  tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig$4 = (config) => ({
  ...config,
  cards: (config.cards ?? []).map((card) => ({ ...card })),
});

const areasToText$1 = (areas) => Array.isArray(areas)
  ? areas.map((row) => Array.isArray(row) ? row.join(' ') : row).join('\n')
  : '';

function textToAreas(value) {
  const rows = value.split('\n').map((row) => row.trim()).filter(Boolean);
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const cells = row.split(/\s+/);
    return cells.length === 1 ? cells[0] : cells;
  });
}

class MoNestedCardEditor extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _editor: { state: true },
    _form: { state: true },
    _error: { state: true },
  };

  createRenderRoot() {
    return this;
  }

  updated(changed) {
    if (changed.has('config')) {
      const oldConfig = changed.get('config');
      const typeChanged = oldConfig?.type !== this.config?.type;
      const editorMissing = !this._editor && !this._form && !this._error;

      if (typeChanged || editorMissing) {
        this._loadEditor();
      } else if (this._editor && !this._skipNextConfigSync) {
        this._editor.setConfig(this.config);
      }

      this._skipNextConfigSync = false;
    }
    if (changed.has('hass') && this._editor) this._editor.hass = this.hass;
  }

  async _loadEditor() {
    const version = (this._version ?? 0) + 1;
    this._version = version;
    this._editor = undefined;
    this._form = undefined;
    this._error = undefined;

    try {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement(this.config);
      const constructor = card.constructor;

      if (typeof constructor.getConfigElement === 'function') {
        const editor = await constructor.getConfigElement();
        if (version !== this._version) return;
        editor.hass = this.hass;
        editor.setConfig(this.config);
        editor.addEventListener('config-changed', (event) => {
          event.stopPropagation();
          this._emit(event.detail.config);
        });
        this._editor = editor;
        return;
      }

      if (typeof constructor.getConfigForm === 'function') {
        const form = await constructor.getConfigForm();
        if (version !== this._version) return;
        this._form = form;
        return;
      }

      throw new Error(`The card ${this.config.type} does not expose a visual editor.`);
    } catch (error) {
      if (version === this._version) {
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  _emit(config) {
    this._skipNextConfigSync = true;
    this.dispatchEvent(new CustomEvent('child-config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  _formChanged(event) {
    event.stopPropagation();
    this._emit(event.detail.value);
  }

  render() {
    if (this._editor) return b`${this._editor}`;
    if (this._form) {
      return b`
        <ha-form
          .hass=${this.hass}
          .data=${this.config}
          .schema=${this._form.schema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._formChanged}
        ></ha-form>
      `;
    }
    if (this._error) return b`<div class="child-error">${this._error}</div>`;
    return b`<div class="child-loading">Loading editor…</div>`;
  }
}

if (!customElements.get('mo-nested-card-editor')) {
  customElements.define('mo-nested-card-editor', MoNestedCardEditor);
}

class MoGridContainerEditor extends i$2 {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _newCardType: { state: true },
    _collapsedCards: { state: true },
  };

  static styles = i$5`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0 0 12px; font: var(--ha-font-body-medium); color: var(--primary-text-color); }
    .help, .empty, .child-loading { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    .child-error { margin: 10px 0; color: var(--error-color); }
    textarea, input, select {
      box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color);
      background: var(--card-background-color); border: 1px solid var(--divider-color);
      border-radius: 4px; font: inherit;
    }
    textarea { min-height: 72px; resize: vertical; font-family: monospace; }
    .card-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .card-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .card-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .actions, .add-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .add-row select { flex: 1 1 220px; width: auto; }
    button {
      padding: 7px 10px; cursor: pointer; color: var(--primary-color);
      background: transparent; border: 1px solid var(--divider-color); border-radius: 4px;
    }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    .properties { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    .checkbox-property { display: flex; grid-column: 1 / -1; align-items: center; gap: 8px; }
    .checkbox-property input { width: auto; padding: 0; }
    mo-nested-card-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .properties { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { cards: [] };
    this._newCardType = 'markdown';
    this._collapsedCards = new Set();
  }

  setConfig(config) {
    this._config = cloneConfig$4(config);

    if (!this._collapseInitialized) {
      this._collapsedCards = new Set(
        this._config.cards.map((_, index) => index)
      );
      this._collapseInitialized = true;
    }
  }

  get _cardTypes() {
    const custom = (window.customCards ?? []).map((card) => `custom:${card.type}`);
    return [...new Set([...BUILT_IN_TYPES$2, ...custom])].sort();
  }

  _emit(config) {
    this._config = cloneConfig$4(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  _formChanged(event) {
    this._emit({ ...this._config, ...event.detail.value });
  }

  _areasChanged(event) {
    const areas = textToAreas(event.target.value);
    const config = { ...this._config };
    if (areas) config.areas = areas;
    else delete config.areas;
    this._emit(config);
  }

  _replaceCard(index, childConfig) {
    const placement = Object.fromEntries(
      ['mo-area', 'mo-horizontal_alignment', 'mo-vertical_alignment', 'mo-fill_container']
        .filter((key) => key in this._config.cards[index])
        .map((key) => [key, this._config.cards[index][key]])
    );
    const cards = [...this._config.cards];
    cards[index] = { ...childConfig, ...placement };
    this._emit({ ...this._config, cards });
  }

  _setCardProperty(index, property, value) {
    const card = { ...this._config.cards[index] };
    if (value.trim()) card[property] = value.trim();
    else delete card[property];
    const cards = [...this._config.cards];
    cards[index] = card;
    this._emit({ ...this._config, cards });
  }

  _setCardBoolean(index, property, value) {
    const card = { ...this._config.cards[index] };
    if (value) card[property] = true;
    else delete card[property];
    const cards = [...this._config.cards];
    cards[index] = card;
    this._emit({ ...this._config, cards });
  }

  _moveCard(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.cards.length) return;
    const cards = [...this._config.cards];
    [cards[index], cards[destination]] = [cards[destination], cards[index]];
    const collapsed = new Set(this._collapsedCards);
    const sourceCollapsed = collapsed.has(index);
    const destinationCollapsed = collapsed.has(destination);
    collapsed.delete(index);
    collapsed.delete(destination);
    if (sourceCollapsed) collapsed.add(destination);
    if (destinationCollapsed) collapsed.add(index);
    this._collapsedCards = collapsed;
    this._emit({ ...this._config, cards });
  }

  _duplicateCard(index) {
    const cards = [...this._config.cards];
    cards.splice(index + 1, 0, { ...cards[index] });
    const collapsed = new Set(
      [...this._collapsedCards].map((cardIndex) => cardIndex > index ? cardIndex + 1 : cardIndex)
    );
    if (this._collapsedCards.has(index)) collapsed.add(index + 1);
    this._collapsedCards = collapsed;
    this._emit({ ...this._config, cards });
  }

  _removeCard(index) {
    this._collapsedCards = new Set(
      [...this._collapsedCards]
        .filter((cardIndex) => cardIndex !== index)
        .map((cardIndex) => cardIndex > index ? cardIndex - 1 : cardIndex)
    );
    this._emit({ ...this._config, cards: this._config.cards.filter((_, i) => i !== index) });
  }

  _toggleCard(index) {
    const collapsed = new Set(this._collapsedCards);
    if (collapsed.has(index)) collapsed.delete(index);
    else collapsed.add(index);
    this._collapsedCards = collapsed;
  }

  async _addCard() {
    const type = this._newCardType;
    let stub = { ...(BUILT_IN_STUBS$2[type] ?? {}) };
    try {
      const tag = type.startsWith('custom:') ? type.slice(7) : undefined;
      const constructor = tag ? customElements.get(tag) : undefined;
      if (typeof constructor?.getStubConfig === 'function') {
        stub = await constructor.getStubConfig(this.hass);
      }
    } catch (_error) {
      // A minimal type-only config lets the child editor request required data.
    }
    this._emit({ ...this._config, cards: [...this._config.cards, { type, ...stub }] });
  }

  _renderCard(card, index) {
    return b`
      <div class="card-entry">
        <div class="card-header">
          <span class="card-title">${index + 1}. ${card.type ?? 'Card without type'}</span>
          <div class="actions">
            <button
              aria-expanded=${String(!this._collapsedCards.has(index))}
              @click=${() => this._toggleCard(index)}
            >${this._collapsedCards.has(index) ? 'Expand' : 'Collapse'}</button>
            <button ?disabled=${index === 0} @click=${() => this._moveCard(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.cards.length - 1} @click=${() => this._moveCard(index, 1)}>Down</button>
            <button @click=${() => this._duplicateCard(index)}>Duplicate</button>
            <button class="danger" @click=${() => this._removeCard(index)}>Delete</button>
          </div>
        </div>
        <div class="properties">
          <label>Area
            <input .value=${card['mo-area'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-area', event.target.value)}>
          </label>
          <label>Horizontal alignment
            <select .value=${card['mo-horizontal_alignment'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-horizontal_alignment', event.target.value)}>
              <option value="">Grid default</option>
              ${['start', 'center', 'end', 'stretch'].map((value) => b`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label>Vertical alignment
            <select .value=${card['mo-vertical_alignment'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-vertical_alignment', event.target.value)}>
              <option value="">Grid default</option>
              ${['start', 'center', 'end', 'stretch'].map((value) => b`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label class="checkbox-property">
            <input type="checkbox" .checked=${card['mo-fill_container'] ?? false}
              @change=${(event) => this._setCardBoolean(index, 'mo-fill_container', event.target.checked)}>
            <span>Fill complete grid area</span>
          </label>
        </div>
        ${this._collapsedCards.has(index)
          ? A
          : b`
              <mo-nested-card-editor
                .hass=${this.hass}
                .config=${card}
                @child-config-changed=${(event) => this._replaceCard(index, event.detail.config)}
              ></mo-nested-card-editor>
            `}
      </div>
    `;
  }

  render() {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'icon', selector: { icon: {} } },
      { name: 'entity_description', selector: { text: {} } },
      { name: 'entity', selector: { entity: {} } },
      { name: 'columns', selector: { text: {} } },
      { name: 'rows', selector: { text: {} } },
    ];
    return b`
      <ha-form
        .hass=${this.hass} .data=${this._config} .schema=${schema}
        .computeLabel=${(item) => ({
          title: 'Title', icon: 'Icon', entity_description: 'Entity description',
          entity: 'Entity', columns: 'Grid columns', rows: 'Grid rows',
        })[item.name]}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="section">
        <h3>Grid areas</h3>
        <textarea .value=${areasToText$1(this._config.areas)} @change=${this._areasChanged}></textarea>
        <div class="help">One row per line; separate area names with spaces. Use . for an empty cell.</div>
      </div>
      <div class="section">
        <h3>Cards</h3>
        ${this._config.cards.length
          ? this._config.cards.map((card, index) => this._renderCard(card, index))
          : b`<div class="empty">No cards configured.</div>`}
        <div class="add-row">
          <select .value=${this._newCardType} @change=${(event) => { this._newCardType = event.target.value; }}>
            ${this._cardTypes.map((type) => b`<option value=${type}>${type}</option>`)}
          </select>
          <button @click=${this._addCard}>Add card</button>
        </div>
      </div>
    `;
  }
}

const areasToText = (areas) => Array.isArray(areas)
  ? areas.map((row) => Array.isArray(row) ? row.join(' ') : row).join('\n')
  : '';

class MoGridEditor extends MoGridContainerEditor {
  setConfig(config) {
    const placementProperties = new Set([
      'mo-area',
      'mo-horizontal_alignment',
      'mo-vertical_alignment',
      'mo-fill_container',
    ]);
    const cards = (config.cards ?? []).map((card) => Object.fromEntries(
      Object.entries(card).filter(([key]) => placementProperties.has(key) || !key.startsWith('mo-'))
    ));

    super.setConfig({
      type: config.type,
      ...(config.columns != null ? { columns: config.columns } : {}),
      ...(config.rows != null ? { rows: config.rows } : {}),
      ...(config.areas != null ? { areas: config.areas } : {}),
      ...(config.padding != null ? { padding: config.padding } : {}),
      horizontal_alignment: config.horizontal_alignment ?? 'start',
      vertical_alignment: config.vertical_alignment ?? 'start',
      cards,
    });
  }

  render() {
    const schema = [
      { name: 'columns', selector: { text: {} } },
      { name: 'rows', selector: { text: {} } },
      { name: 'padding', selector: { text: {} } },
      {
        name: 'horizontal_alignment',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['start', 'center', 'end', 'stretch']
              .map((value) => ({ label: value, value })),
          },
        },
      },
      {
        name: 'vertical_alignment',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['start', 'center', 'end', 'stretch']
              .map((value) => ({ label: value, value })),
          },
        },
      },
    ];

    return b`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(item) => ({
          columns: 'Grid columns',
          rows: 'Grid rows',
          padding: 'Padding',
          horizontal_alignment: 'Horizontal alignment',
          vertical_alignment: 'Vertical alignment',
        })[item.name]}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="section">
        <h3>Grid areas</h3>
        <textarea .value=${areasToText(this._config.areas)} @change=${this._areasChanged}></textarea>
        <div class="help">One row per line; separate area names with spaces. Use . for an empty cell.</div>
      </div>
      <div class="section">
        <h3>Cards</h3>
        ${this._config.cards.length
          ? this._config.cards.map((card, index) => this._renderCard(card, index))
          : b`<div class="empty">No cards configured.</div>`}
        <div class="add-row">
          <select .value=${this._newCardType} @change=${(event) => { this._newCardType = event.target.value; }}>
            ${this._cardTypes.map((type) => b`<option value=${type}>${type}</option>`)}
          </select>
          <button @click=${this._addCard}>Add card</button>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('mo-grid-editor')) customElements.define('mo-grid-editor', MoGridEditor);

const ALIGNMENTS$3 = new Set(['start', 'center', 'end', 'stretch']);

const GRID_PROPERTIES = {
  columns: 'grid-template-columns',
  rows: 'grid-template-rows',
};

function normalizeAlignment$1(value, property) {
  const alignment = value ?? 'start';
  if (!ALIGNMENTS$3.has(alignment)) {
    throw new Error(`mo-grid ${property} must be start, center, end, or stretch.`);
  }
  return alignment;
}

function normalizeAreaAlignment(value, property) {
  if (value == null) return undefined;
  if (!ALIGNMENTS$3.has(value)) {
    throw new Error(`mo-grid ${property} must be start, center, end, or stretch.`);
  }
  return value;
}

function normalizePadding(value) {
  if (value == null || value === '') return undefined;
  if (typeof value === 'number') {
    if (Number.isFinite(value) && value >= 0) return `${value}px`;
    throw new Error('mo-grid padding must be a non-negative number or CSS padding value.');
  }
  const padding = String(value).trim();
  if (!padding) return undefined;
  return padding;
}

function normalizeAreas(areas) {
  if (!Array.isArray(areas) || areas.length === 0) {
    throw new Error('mo-grid areas must be a non-empty list.');
  }

  const explicitRows = areas.filter(Array.isArray);
  const columnCount = explicitRows[0]?.length ?? 1;

  if (columnCount === 0) {
    throw new Error('mo-grid area rows cannot be empty.');
  }

  for (const row of explicitRows) {
    if (row.length !== columnCount) {
      throw new Error('All explicit mo-grid area rows must have the same number of cells.');
    }
  }

  return areas.map((row, rowIndex) => {
    const cells = Array.isArray(row) ? row : Array(columnCount).fill(row);
    if (cells.some((cell) => typeof cell !== 'string' || cell.trim() === '')) {
      throw new Error(`mo-grid areas row ${rowIndex + 1} contains an invalid cell.`);
    }
    return `"${cells.map((cell) => cell.trim()).join(' ')}"`;
  }).join('\n');
}

class MoGrid extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _cards: { state: true },
    _error: { state: true },
  };

  static styles = gridStyle;

  static async getConfigElement() {
    return document.createElement('mo-grid-editor');
  }

  constructor() {
    super();
    this._cards = [];
    this._error = undefined;
    this._configVersion = 0;
  }

  setConfig(config) {
    if (!config || !Array.isArray(config.cards)) {
      throw new Error('mo-grid requires a cards array.');
    }
    if ('layout' in config) {
      throw new Error('mo-grid does not support layout. Use columns, rows, and areas at the top level.');
    }
    if (config.cards.some((card) => card['mo-area']) && config.areas == null) {
      throw new Error('mo-grid requires areas when a child uses mo-area.');
    }
    config.cards.forEach((card, index) => {
      normalizeAreaAlignment(card['mo-horizontal_alignment'], `cards[${index}].mo-horizontal_alignment`);
      normalizeAreaAlignment(card['mo-vertical_alignment'], `cards[${index}].mo-vertical_alignment`);
      if ('mo-fill_container' in card && typeof card['mo-fill_container'] !== 'boolean') {
        throw new Error(`mo-grid cards[${index}].mo-fill_container must be true or false.`);
      }
    });
    const padding = normalizePadding(config.padding);
    this.config = {
      type: config.type,
      ...(config.columns != null ? { columns: config.columns } : {}),
      ...(config.rows != null ? { rows: config.rows } : {}),
      ...(config.areas != null ? { areas: config.areas } : {}),
      ...(padding != null ? { padding } : {}),
      horizontal_alignment: normalizeAlignment$1(config.horizontal_alignment, 'horizontal_alignment'),
      vertical_alignment: normalizeAlignment$1(config.vertical_alignment, 'vertical_alignment'),
      normalizedAreas: config.areas == null ? undefined : normalizeAreas(config.areas),
      cards: [...config.cards],
    };
    this._createCards(this.config.cards, ++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    for (const entry of this._cards ?? []) entry.element.hass = value;
    this.requestUpdate('hass', oldValue);
  }

  get hass() {
    return this._hass;
  }

  async _createCards(cardConfigs, version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const cards = cardConfigs.map((cardConfig) => {
        const area = cardConfig['mo-area'];
        const horizontalAlignment = cardConfig['mo-horizontal_alignment'];
        const verticalAlignment = cardConfig['mo-vertical_alignment'];
        const fillsContainer = cardConfig['mo-fill_container'] ?? false;
        const childConfig = Object.fromEntries(
          Object.entries(cardConfig).filter(([key]) => !key.startsWith('mo-'))
        );
        const element = helpers.createCardElement(childConfig);
        element.hass = this.hass;
        return { element, area, horizontalAlignment, verticalAlignment, fillsContainer };
      });
      if (version === this._configVersion) this._cards = cards;
    } catch (error) {
      if (version === this._configVersion) {
        this._cards = [];
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  get _gridStyles() {
    const styles = Object.fromEntries(
      Object.entries(GRID_PROPERTIES)
        .filter(([property]) => this.config?.[property] != null)
        .map(([property, cssProperty]) => [cssProperty, String(this.config[property])])
    );
    if (this.config?.normalizedAreas != null) styles['grid-template-areas'] = this.config.normalizedAreas;
    return styles;
  }

  render() {
    if (!this.config) return A;
    return b`
      <ha-card style=${o(this.config.padding == null
        ? {}
        : { '--mo-grid-padding': this.config.padding })}>
        <div class="grid" style=${o(this._gridStyles)}>
          ${this._cards.map((entry) => b`
            <div class="grid-item" style=${o({
              ...(entry.area ? { 'grid-area': entry.area } : {}),
            })}>
              <div class="grid-item-aligner ${entry.fillsContainer ? 'fills-container' : ''}" style=${o({
                'justify-self': entry.fillsContainer
                  ? 'stretch'
                  : entry.horizontalAlignment ?? this.config.horizontal_alignment,
                'align-self': entry.fillsContainer
                  ? 'stretch'
                  : entry.verticalAlignment ?? this.config.vertical_alignment,
              })}>${entry.element}</div>
            </div>
          `)}
          ${this._error ? b`<div class="error" role="alert">${this._error}</div>` : A}
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 1;
  }

  static getStubConfig() {
    return {
      columns: '1fr',
      rows: 'auto',
      horizontal_alignment: 'start',
      vertical_alignment: 'start',
      areas: ['main'],
      cards: [{ type: 'markdown', content: 'Morgana Grid', 'mo-area': 'main' }],
    };
  }
}

if (!customElements.get('mo-grid')) customElements.define('mo-grid', MoGrid);

const textStyle = i$5`
  :host {
    display: block;
    height: 100%;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }

  ha-card {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-text-overflow, hidden);
    padding: var(--mo-text-padding, 0px);
    gap: var(--mo-text-gap, 8px);
    background: var(--mo-text-background, transparent);
    border: var(--mo-text-border, none);
    border-radius: var(--mo-text-border-radius, 0px);
    box-shadow: var(--mo-text-box-shadow, none);
    color: var(--mo-text-color, var(--primary-text-color));
    font-family: var(--mo-text-font-family, var(--ha-font-family-body));
    font-size: var(--mo-text-font-size, var(--mo-text-size, 20px));
  }

  .element {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-width: 0;
  }

  .single-element .element {
    flex: 0 0 auto;
    align-self: auto;
  }

  .icon-container {
    flex: 0 0 auto;
    align-items: center;
    justify-content: var(--mo-text-icon-horizontal-alignment, start);
    align-self: var(--mo-text-icon-vertical-alignment, center);
  }

  .icon {
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: var(--mo-text-icon-size, var(--mo-text-size, 20px));
    height: var(--mo-text-icon-size, var(--mo-text-size, 20px));
    line-height: 1;
    vertical-align: middle;
    color: var(--mo-text-icon-color, currentColor);
    --mdc-icon-size: var(--mo-text-icon-size, var(--mo-text-size, 20px));
  }

  .fixed-text {
    flex: 1 1 auto;
    justify-content: var(--mo-text-text-horizontal-alignment, start);
    align-self: var(--mo-text-text-vertical-alignment, center);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .entity-value {
    flex: 1 1 auto;
    justify-content: var(--mo-text-entity-horizontal-alignment, end);
    align-self: var(--mo-text-entity-vertical-alignment, center);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const ALIGNMENTS$2 = ['start', 'center', 'end', 'stretch'];
const ELEMENTS = ['icon', 'text', 'entity'];
const ENTITY_FORMATS = ['state', 'relative'];
const INVALID_ENTITY_STATES = new Set(['unknown', 'unavailable']);

function hasValidEntityState(state) {
  return Boolean(state && !INVALID_ENTITY_STATES.has(state.state));
}

function validateAlignment(config, property) {
  if (property in config && !ALIGNMENTS$2.includes(config[property])) {
    throw new Error(`${property} must be one of: ${ALIGNMENTS$2.join(', ')}.`);
  }
}

function alignmentField(name, defaultValue) {
  return {
    name,
    default: defaultValue,
    selector: {
      select: {
        mode: 'dropdown',
        options: ALIGNMENTS$2.map((value) => ({ label: value, value })),
      },
    },
  };
}

class MoText extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
  };

  static styles = textStyle;

  setConfig(config) {
    if (!config || !ELEMENTS.some((property) => config[property] != null && config[property] !== '')) {
      throw new Error('mo-text requires at least one of: icon, text, or entity.');
    }

    validateInvisibility(config.invisibility);

    for (const element of ELEMENTS) {
      validateAlignment(config, `${element}_horizontal_alignment`);
      validateAlignment(config, `${element}_vertical_alignment`);
    }

    if ('entity_format' in config && !ENTITY_FORMATS.includes(config.entity_format)) {
      throw new Error(`entity_format must be one of: ${ENTITY_FORMATS.join(', ')}.`);
    }

    if (config.entity_format === 'relative' && !config.entity) {
      throw new Error('entity_format: relative requires entity.');
    }

    if (config.entity_format === 'relative' && !config.reference_time_entity) {
      throw new Error('entity_format: relative requires reference_time_entity.');
    }

    this.config = {
      ...config,
      size: config.size ?? 20,
      entity_format: config.entity_format ?? 'state',
      icon_horizontal_alignment: config.icon_horizontal_alignment ?? 'start',
      icon_vertical_alignment: config.icon_vertical_alignment ?? 'center',
      text_horizontal_alignment: config.text_horizontal_alignment ?? 'start',
      text_vertical_alignment: config.text_vertical_alignment ?? 'center',
      entity_horizontal_alignment: config.entity_horizontal_alignment ?? 'end',
      entity_vertical_alignment: config.entity_vertical_alignment ?? 'center',
      invisibility: config.invisibility
        ? { ...config.invisibility, freespace: config.invisibility.freespace ?? true }
        : undefined,
    };

    this._referenceState = undefined;
    this._browserToReferenceOffset = undefined;
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  get entityValue() {
    const state = this.hass?.states?.[this.config.entity];
    if (!hasValidEntityState(state)) return '-';

    if (this.config.entity_format === 'relative') {
      return this.relativeEntityValue(state);
    }

    const value = this.hass?.formatEntityState?.(state) ?? state.state;
    return value == null || value === '' ? '-' : value;
  }

  relativeEntityValue(state) {
    const referenceState = this.hass?.states?.[this.config.reference_time_entity];
    if (!hasValidEntityState(referenceState)) return '-';

    const targetTime = Date.parse(state.state);
    const referenceTime = Date.parse(referenceState.state);
    if (!Number.isFinite(targetTime) || !Number.isFinite(referenceTime)) {
      return '-';
    }

    if (this._referenceState !== referenceState) {
      this._referenceState = referenceState;
      this._browserToReferenceOffset = Date.now() - referenceTime;
    }

    // ha-relative-time compares with Date.now(). Shift the target by the
    // browser/reference offset so its result is anchored to Home Assistant's
    // reference entity instead of the browser wall clock.
    const adjustedTarget = new Date(targetTime + this._browserToReferenceOffset);

    return b`
      <ha-relative-time
        .hass=${this.hass}
        .datetime=${adjustedTarget}
        .capitalize=${true}
      ></ha-relative-time>
    `;
  }

  willUpdate() {
    const invisible = this.isInvisible;
    const freespace = this.config?.invisibility?.freespace ?? true;
    this.toggleAttribute('invisible', invisible);
    this.toggleAttribute('invisible-freespace', invisible && freespace);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config')) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    if (!oldHass) return true;
    if (shouldInvisibilityUpdate(this.config?.invisibility, this.hass, oldHass)) return true;

    const entity = this.config?.entity;
    if (entity && oldHass.states[entity] !== this.hass.states[entity]) return true;

    const referenceEntity = this.config?.entity_format === 'relative'
      ? this.config.reference_time_entity
      : undefined;
    return Boolean(
      referenceEntity
      && oldHass.states[referenceEntity] !== this.hass.states[referenceEntity]
    );
  }

  render() {
    if (!this.config || !this.hass) return A;

    const visibleElements = ELEMENTS.filter(
      (element) => this.config[element] != null && this.config[element] !== ''
    );
    const singleElement = visibleElements.length === 1
      ? visibleElements[0]
      : undefined;
    const size = typeof this.config.size === 'number'
      ? `${this.config.size}px`
      : this.config.size;
    const styles = {
      '--mo-text-size': size,
      ...(this.config.color ? { '--mo-text-color': this.config.color } : {}),
      ...(singleElement
        ? {
            'justify-content': this.config[`${singleElement}_horizontal_alignment`],
            'align-items': this.config[`${singleElement}_vertical_alignment`],
          }
        : {}),
      ...Object.fromEntries(ELEMENTS.flatMap((element) => [
        [`--mo-text-${element}-horizontal-alignment`, this.config[`${element}_horizontal_alignment`]],
        [`--mo-text-${element}-vertical-alignment`, this.config[`${element}_vertical_alignment`]],
      ])),
    };

    return b`
      <ha-card
        class=${singleElement ? 'single-element' : ''}
        style=${o(styles)}
      >
        ${this.config.icon
          ? b`
              <span class="element icon-container">
                <ha-icon class="icon" .icon=${this.config.icon}></ha-icon>
              </span>
            `
          : A}
        ${this.config.text != null && this.config.text !== ''
          ? b`<span class="element fixed-text">${this.config.text}</span>`
          : A}
        ${this.config.entity
          ? b`<span class="element entity-value">${this.entityValue}</span>`
          : A}
      </ha-card>
    `;
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 6, rows: 1, min_columns: 1, min_rows: 1 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'icon', selector: { icon: {} } },
        { name: 'text', selector: { text: {} } },
        { name: 'entity', selector: { entity: {} } },
        {
          name: 'entity_format',
          default: 'state',
          selector: {
            select: {
              mode: 'dropdown',
              options: ENTITY_FORMATS.map((value) => ({ label: value, value })),
            },
          },
        },
        { name: 'reference_time_entity', selector: { entity: {} } },
        { name: 'color', selector: { text: {} } },
        {
          name: 'size',
          default: 20,
          selector: { number: { min: 1, max: 200, mode: 'box', unit_of_measurement: 'px' } },
        },
        alignmentField('icon_horizontal_alignment', 'start'),
        alignmentField('icon_vertical_alignment', 'center'),
        alignmentField('text_horizontal_alignment', 'start'),
        alignmentField('text_vertical_alignment', 'center'),
        alignmentField('entity_horizontal_alignment', 'end'),
        alignmentField('entity_vertical_alignment', 'center'),
      ],
      computeLabel: (schema) => ({
        icon: 'Icon',
        text: 'Text',
        entity: 'Entity',
        entity_format: 'Entity format',
        reference_time_entity: 'Reference time entity',
        color: 'Color',
        size: 'Size',
        icon_horizontal_alignment: 'Icon horizontal alignment',
        icon_vertical_alignment: 'Icon vertical alignment',
        text_horizontal_alignment: 'Text horizontal alignment',
        text_vertical_alignment: 'Text vertical alignment',
        entity_horizontal_alignment: 'Entity horizontal alignment',
        entity_vertical_alignment: 'Entity vertical alignment',
      })[schema.name],
      computeHelper: (schema) => ({
        color: 'Hexadecimal color, for example #FFC107.',
        reference_time_entity: 'Current Home Assistant time as an ISO 8601 timestamp.',
      })[schema.name],
    };
  }

  static getStubConfig() {
    return { text: 'Morgana text', size: 20 };
  }
}

if (!customElements.get('mo-text')) {
  customElements.define('mo-text', MoText);
}

const tabsStyle = i$5`
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-tabs-overflow, hidden);
    padding: var(--mo-tabs-padding, 0px);
    background: var(--mo-tabs-background, transparent);
    border: var(--mo-tabs-border, none);
    border-radius: var(--mo-tabs-border-radius, 0px);
    box-shadow: var(--mo-tabs-box-shadow, none);
    color: var(--mo-tabs-color, var(--primary-text-color));
    font-family: var(--mo-tabs-font-family, var(--ha-font-family-body));
  }

  .tab-list {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    gap: var(--mo-tabs-tab-gap, 2px);
    padding: var(--mo-tabs-header-padding, 0px);
    margin: 0 0 var(--mo-tabs-content-gap, 0px);
    overflow-x: auto;
    scrollbar-width: thin;
  }

  .tab {
    position: relative;
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    gap: var(--mo-tabs-label-gap, 6px);
    padding: var(--mo-tabs-tab-padding, 10px);
    margin: 0;
    color: var(--mo-tabs-tab-color, var(--secondary-text-color));
    background: var(--mo-tabs-tab-background, transparent);
    border: var(--mo-tabs-tab-border, none);
    border-radius: var(--mo-tabs-tab-border-radius, 8px 8px 0 0);
    box-shadow: none;
    font: inherit;
    font-size: var(--mo-tabs-font-size, 20px);
    line-height: var(--mo-tabs-line-height, 1.25);
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--mo-tabs-transition-time, 180ms) ease,
      background-color var(--mo-tabs-transition-time, 180ms) ease;
  }

  .tab:hover {
    background: var(--mo-tabs-tab-hover-background, rgba(127, 127, 127, 0.10));
  }

  .tab.active {
    color: var(--mo-tabs-active-color, var(--primary-text-color));
    background: var(--mo-tabs-active-background, rgba(127, 127, 127, 0.2));
  }

  .tab.active::after {
    content: '';
    position: absolute;
    right: var(--mo-tabs-indicator-inset, 8px);
    bottom: 0;
    left: var(--mo-tabs-indicator-inset, 8px);
    height: var(--mo-tabs-indicator-height, 2px);
    border-radius: var(--mo-tabs-indicator-radius, 999px);
    background: var(--mo-tabs-indicator-color, #FFC107);
  }

  .tab-icon {
    flex: 0 0 auto;
    width: var(--mo-tabs-icon-size, 25px);
    height: var(--mo-tabs-icon-size, 25px);
    color: var(--mo-tabs-icon-color, currentColor);
    --mdc-icon-size: var(--mo-tabs-icon-size, 25px);
  }

  .tab-label { overflow: hidden; text-overflow: ellipsis; }

  .pages {
    position: relative;
    display: block;
    flex: 1 1 auto;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 0;
    padding: var(--mo-tabs-content-padding, 0px);
    overflow: var(--mo-tabs-page-overflow, hidden);
    background: var(
      --mo-tabs-page-background,
      linear-gradient(to bottom, rgba(127, 127, 127, 0.2), rgba(127, 127, 127, 0))
    );
    border-radius: var(--mo-tabs-page-border-radius, 8px);
  }

  .pages.first-active {
    border-top-left-radius: var(--mo-tabs-first-page-top-left-radius, 0px);
  }

  .page {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
  }

  .page[hidden] { display: none !important; }

  .card-item {
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0 0 var(--mo-tabs-card-gap, 0px);
  }

  .card-item:last-child { margin-bottom: 0; }
  .card-item > * { display: block; width: 100%; }

  .card-item.fills-container:only-child {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .card-item.fills-container:only-child > * {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    width: auto;
    height: auto;
    min-width: 0;
    min-height: 0;
  }

  .error { padding: 8px; color: var(--error-color, #db4437); }
`;

const BUILT_IN_TYPES$1 = [
  'button', 'entities', 'entity', 'gauge', 'glance', 'history-graph',
  'markdown', 'picture-entity', 'sensor', 'thermostat', 'tile', 'weather-forecast',
];
const BUILT_IN_STUBS$1 = {
  button: { entity: 'sun.sun' }, entities: { entities: [] }, entity: { entity: 'sun.sun' },
  gauge: { entity: 'sensor.example' }, glance: { entities: [] },
  'history-graph': { entities: [] }, markdown: { content: 'New card' },
  'picture-entity': { entity: 'sun.sun' }, sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' }, tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig$3 = (config) => ({
  ...config,
  tabs: (config.tabs ?? []).map((tab) => ({
    ...tab,
    cards: (tab.cards ?? []).map((card) => ({ ...card })),
  })),
});

class MoTabsChildEditor extends i$2 {
  static properties = {
    hass: { attribute: false }, config: { attribute: false },
    _editor: { state: true }, _form: { state: true }, _error: { state: true },
  };

  createRenderRoot() { return this; }

  updated(changed) {
    if (changed.has('config')) {
      const old = changed.get('config');
      if (old?.type !== this.config?.type || (!this._editor && !this._form && !this._error)) {
        this._loadEditor();
      } else if (this._editor && !this._skipSync) {
        this._editor.setConfig(this.config);
      }
      this._skipSync = false;
    }
    if (changed.has('hass') && this._editor) this._editor.hass = this.hass;
  }

  async _loadEditor() {
    const version = (this._version ?? 0) + 1;
    this._version = version;
    this._editor = undefined; this._form = undefined; this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement(this.config);
      const constructor = card.constructor;
      if (typeof constructor.getConfigElement === 'function') {
        const editor = await constructor.getConfigElement();
        if (version !== this._version) return;
        editor.hass = this.hass;
        editor.setConfig(this.config);
        editor.addEventListener('config-changed', (event) => {
          event.stopPropagation(); this._emit(event.detail.config);
        });
        this._editor = editor;
      } else if (typeof constructor.getConfigForm === 'function') {
        this._form = await constructor.getConfigForm();
      } else {
        throw new Error(`The card ${this.config.type} does not expose a visual editor.`);
      }
    } catch (error) {
      if (version === this._version) this._error = error instanceof Error ? error.message : String(error);
    }
  }

  _emit(config) {
    this._skipSync = true;
    this.dispatchEvent(new CustomEvent('child-config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  render() {
    if (this._editor) return b`${this._editor}`;
    if (this._form) return b`
      <ha-form .hass=${this.hass} .data=${this.config} .schema=${this._form.schema}
        .computeLabel=${this._form.computeLabel} .computeHelper=${this._form.computeHelper}
        @value-changed=${(event) => { event.stopPropagation(); this._emit(event.detail.value); }}
      ></ha-form>`;
    if (this._error) return b`<div class="child-error">${this._error}</div>`;
    return b`<div class="help">Loading editor…</div>`;
  }
}

if (!customElements.get('mo-tabs-child-editor')) {
  customElements.define('mo-tabs-child-editor', MoTabsChildEditor);
}

class MoTabsEditor extends i$2 {
  static properties = {
    hass: { attribute: false }, _config: { state: true },
    _newCardTypes: { state: true }, _collapsedTabs: { state: true },
    _collapsedCards: { state: true },
  };

  static styles = i$5`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .help, .empty { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    .child-error { margin: 10px 0; color: var(--error-color); }
    .tab-entry, .card-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .card-entry { margin-left: 12px; }
    .header, .actions, .add-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .header { margin-bottom: 12px; }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    input, select { box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 4px; font: inherit; }
    .checkbox-field { display: flex; grid-column: 1 / -1; align-items: center; gap: 8px; }
    .checkbox-field input { width: auto; padding: 0; }
    .add-row select { flex: 1 1 220px; width: auto; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    mo-tabs-child-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } .card-entry { margin-left: 0; } }
  `;

  constructor() {
    super();
    this._config = { preload: true, tabs: [] };
    this._newCardTypes = {};
    this._collapsedTabs = new Set();
    this._collapsedCards = new Set();
  }

  setConfig(config) {
    this._config = cloneConfig$3(config);

    if (!this._collapseInitialized) {
      this._collapsedTabs = new Set(
        this._config.tabs.map((_, index) => index)
      );
      this._collapsedCards = new Set(
        this._config.tabs.flatMap((tab, tabIndex) =>
          tab.cards.map((_, cardIndex) => `${tabIndex}:${cardIndex}`)
        )
      );
      this._collapseInitialized = true;
    }
  }
  get _cardTypes() {
    const custom = (window.customCards ?? []).map((card) => `custom:${card.type}`);
    return [...new Set([...BUILT_IN_TYPES$1, ...custom])].sort();
  }

  _emit(config) {
    this._config = cloneConfig$3(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  _setPreload(event) { this._emit({ ...this._config, preload: event.target.checked }); }
  _updateTab(index, property, value) {
    const tabs = [...this._config.tabs];
    const tab = { ...tabs[index] };
    if (value.trim()) tab[property] = value.trim(); else delete tab[property];
    tabs[index] = tab; this._emit({ ...this._config, tabs });
  }
  _setTabBoolean(index, property, value) {
    const tabs = [...this._config.tabs]; const tab = { ...tabs[index] };
    if (value) tab[property] = true; else delete tab[property];
    tabs[index] = tab; this._emit({ ...this._config, tabs });
  }
  _moveTab(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.tabs.length) return;
    const tabs = [...this._config.tabs];
    [tabs[index], tabs[destination]] = [tabs[destination], tabs[index]];
    this._emit({ ...this._config, tabs });
  }
  _removeTab(index) { this._emit({ ...this._config, tabs: this._config.tabs.filter((_, i) => i !== index) }); }
  _addTab() {
    const number = this._config.tabs.length + 1;
    this._emit({ ...this._config, tabs: [...this._config.tabs, { name: `Tab ${number}`, cards: [] }] });
  }
  _toggleTab(index) {
    const next = new Set(this._collapsedTabs); next.has(index) ? next.delete(index) : next.add(index); this._collapsedTabs = next;
  }
  _toggleCard(tabIndex, cardIndex) {
    const key = `${tabIndex}:${cardIndex}`;
    const next = new Set(this._collapsedCards); next.has(key) ? next.delete(key) : next.add(key); this._collapsedCards = next;
  }
  _replaceCard(tabIndex, cardIndex, childConfig) {
    const tabs = [...this._config.tabs]; const cards = [...tabs[tabIndex].cards];
    cards[cardIndex] = childConfig; tabs[tabIndex] = { ...tabs[tabIndex], cards };
    this._emit({ ...this._config, tabs });
  }
  _moveCard(tabIndex, cardIndex, offset) {
    const destination = cardIndex + offset; const tab = this._config.tabs[tabIndex];
    if (destination < 0 || destination >= tab.cards.length) return;
    const cards = [...tab.cards]; [cards[cardIndex], cards[destination]] = [cards[destination], cards[cardIndex]];
    const tabs = [...this._config.tabs]; tabs[tabIndex] = { ...tab, cards }; this._emit({ ...this._config, tabs });
  }
  _removeCard(tabIndex, cardIndex) {
    const tabs = [...this._config.tabs]; const tab = tabs[tabIndex];
    tabs[tabIndex] = { ...tab, cards: tab.cards.filter((_, index) => index !== cardIndex) };
    this._emit({ ...this._config, tabs });
  }
  async _addCard(tabIndex) {
    const type = this._newCardTypes[tabIndex] ?? 'markdown'; let stub = { ...(BUILT_IN_STUBS$1[type] ?? {}) };
    try {
      const constructor = type.startsWith('custom:') ? customElements.get(type.slice(7)) : undefined;
      if (typeof constructor?.getStubConfig === 'function') stub = await constructor.getStubConfig(this.hass);
    } catch (_error) { /* The child editor can request missing required data. */ }
    const tabs = [...this._config.tabs]; const tab = tabs[tabIndex];
    tabs[tabIndex] = { ...tab, cards: [...tab.cards, { type, ...stub }] };
    this._emit({ ...this._config, tabs });
  }

  _renderCard(card, tabIndex, cardIndex) {
    const key = `${tabIndex}:${cardIndex}`; const collapsed = this._collapsedCards.has(key);
    return b`<div class="card-entry">
      <div class="header"><span class="title">${cardIndex + 1}. ${card.type ?? 'Card without type'}</span><div class="actions">
        <button @click=${() => this._toggleCard(tabIndex, cardIndex)}>${collapsed ? 'Expand' : 'Collapse'}</button>
        <button ?disabled=${cardIndex === 0} @click=${() => this._moveCard(tabIndex, cardIndex, -1)}>Up</button>
        <button ?disabled=${cardIndex === this._config.tabs[tabIndex].cards.length - 1} @click=${() => this._moveCard(tabIndex, cardIndex, 1)}>Down</button>
        <button class="danger" @click=${() => this._removeCard(tabIndex, cardIndex)}>Delete</button>
      </div></div>
      ${collapsed ? A : b`<mo-tabs-child-editor .hass=${this.hass} .config=${card}
        @child-config-changed=${(event) => this._replaceCard(tabIndex, cardIndex, event.detail.config)}></mo-tabs-child-editor>`}
    </div>`;
  }

  _renderTab(tab, index) {
    const collapsed = this._collapsedTabs.has(index);
    return b`<div class="tab-entry">
      <div class="header"><span class="title">${index + 1}. ${tab.name || tab.icon || 'Tab'}</span><div class="actions">
        <button @click=${() => this._toggleTab(index)}>${collapsed ? 'Expand' : 'Collapse'}</button>
        <button ?disabled=${index === 0} @click=${() => this._moveTab(index, -1)}>Up</button>
        <button ?disabled=${index === this._config.tabs.length - 1} @click=${() => this._moveTab(index, 1)}>Down</button>
        <button class="danger" @click=${() => this._removeTab(index)}>Delete</button>
      </div></div>
      ${collapsed ? A : b`
        <div class="fields"><label>Name<input .value=${tab.name ?? ''} @change=${(event) => this._updateTab(index, 'name', event.target.value)}></label>
        <label>Icon<input .value=${tab.icon ?? ''} placeholder="mdi:home" @change=${(event) => this._updateTab(index, 'icon', event.target.value)}></label>
        <label class="checkbox-field"><input type="checkbox" .checked=${tab.fill_container ?? false}
          @change=${(event) => this._setTabBoolean(index, 'fill_container', event.target.checked)}>
          <span>Fill available page height (single card only)</span></label></div>
        ${tab.cards.length ? tab.cards.map((card, cardIndex) => this._renderCard(card, index, cardIndex)) : b`<div class="empty">No cards in this tab.</div>`}
        <div class="add-row"><select .value=${this._newCardTypes[index] ?? 'markdown'} @change=${(event) => { this._newCardTypes = { ...this._newCardTypes, [index]: event.target.value }; }}>
          ${this._cardTypes.map((type) => b`<option value=${type}>${type}</option>`)}</select>
          <button @click=${() => this._addCard(index)}>Add card</button></div>`}
    </div>`;
  }

  render() {
    return b`
      <label><span>Preload inactive tabs</span><input type="checkbox" .checked=${this._config.preload ?? true} @change=${this._setPreload}></label>
      <div class="help">Keeps every tab mounted for instant navigation. Disable to reduce resource usage.</div>
      <div class="section"><div class="header"><h3>Tabs</h3><span class="title"></span><button @click=${this._addTab}>Add tab</button></div>
        ${this._config.tabs.length ? this._config.tabs.map((tab, index) => this._renderTab(tab, index)) : b`<div class="empty">Add at least one tab.</div>`}
      </div>`;
  }
}

if (!customElements.get('mo-tabs-editor')) customElements.define('mo-tabs-editor', MoTabsEditor);

class MoTabs extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _activeTab: { state: true },
    _pages: { state: true },
    _error: { state: true },
  };

  static styles = tabsStyle;

  constructor() {
    super();
    this._activeTab = 0;
    this._pages = [];
    this._error = undefined;
    this._configVersion = 0;
  }

  static async getConfigElement() {
    return document.createElement('mo-tabs-editor');
  }

  setConfig(config) {
    if (!config || !Array.isArray(config.tabs) || config.tabs.length === 0) {
      throw new Error('mo-tabs requires a non-empty tabs array.');
    }
    config.tabs.forEach((tab, index) => {
      if (!tab || (!tab.name && !tab.icon)) {
        throw new Error(`mo-tabs tab ${index + 1} requires name, icon, or both.`);
      }
      if (!Array.isArray(tab.cards)) {
        throw new Error(`mo-tabs tab ${index + 1} requires a cards array.`);
      }
      if ('fill_container' in tab && typeof tab.fill_container !== 'boolean') {
        throw new Error(`mo-tabs tab ${index + 1} fill_container must be true or false.`);
      }
    });

    this.config = {
      ...config,
      preload: config.preload ?? true,
      tabs: config.tabs.map((tab) => ({
        ...tab,
        fill_container: tab.fill_container ?? false,
        cards: [...tab.cards],
      })),
    };
    this._activeTab = Math.min(this._activeTab, this.config.tabs.length - 1);
    this._createPages(++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    for (const page of this._pages ?? []) {
      for (const element of page.cards) element.hass = value;
    }
    this.requestUpdate('hass', oldValue);
  }

  get hass() { return this._hass; }

  async _createPages(version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const indexes = this.config.preload
        ? this.config.tabs.map((_, index) => index)
        : [this._activeTab];
      const pages = indexes.map((index) => ({
        index,
        cards: this.config.tabs[index].cards.map((cardConfig) => {
          const element = helpers.createCardElement(cardConfig);
          element.hass = this.hass;
          return element;
        }),
      }));
      if (version === this._configVersion) this._pages = pages;
    } catch (error) {
      if (version === this._configVersion) {
        this._pages = [];
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  _selectTab(index) {
    if (index === this._activeTab) return;
    this._activeTab = index;
    if (!this.config.preload) this._createPages(++this._configVersion);
  }

  _onKeydown(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = this.config.tabs.length - 1;
    const destination = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowLeft' ? (index - 1 + this.config.tabs.length) % this.config.tabs.length
      : (index + 1) % this.config.tabs.length;
    this._selectTab(destination);
    this.updateComplete.then(() => this.renderRoot.querySelector(`#mo-tab-${destination}`)?.focus());
  }

  render() {
    if (!this.config) return A;
    return b`
      <ha-card>
        <div class="tab-list" role="tablist" aria-label=${this.config.aria_label ?? 'Tabs'}>
          ${this.config.tabs.map((tab, index) => b`
            <button
              id="mo-tab-${index}"
              class="tab ${index === this._activeTab ? 'active' : ''}"
              type="button"
              role="tab"
              aria-selected=${String(index === this._activeTab)}
              aria-controls="mo-panel-${index}"
              tabindex=${index === this._activeTab ? '0' : '-1'}
              @click=${() => this._selectTab(index)}
              @keydown=${(event) => this._onKeydown(event, index)}
            >
              ${tab.icon ? b`<ha-icon class="tab-icon" .icon=${tab.icon}></ha-icon>` : A}
              ${tab.name ? b`<span class="tab-label">${tab.name}</span>` : A}
            </button>
          `)}
        </div>
        <div class="pages ${this._activeTab === 0 ? 'first-active' : ''}">
          ${this._pages.map((page) => b`
            <div
              id="mo-panel-${page.index}"
              class="page"
              role="tabpanel"
              aria-labelledby="mo-tab-${page.index}"
              ?hidden=${page.index !== this._activeTab}
            >
              ${page.cards.map((card) => b`
                <div class="card-item ${this.config.tabs[page.index].fill_container && page.cards.length === 1
                  ? 'fills-container'
                  : ''}">${card}</div>
              `)}
            </div>
          `)}
          ${this._error ? b`<div class="error" role="alert">${this._error}</div>` : A}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 1; }
  getGridOptions() { return { columns: 12, rows: 3, min_columns: 1, min_rows: 1 }; }

  static getStubConfig() {
    return {
      preload: true,
      tabs: [
        { name: 'First', icon: 'mdi:numeric-1-circle', cards: [{ type: 'markdown', content: 'First tab' }] },
        { name: 'Second', icon: 'mdi:numeric-2-circle', cards: [{ type: 'markdown', content: 'Second tab' }] },
      ],
    };
  }
}

if (!customElements.get('mo-tabs')) customElements.define('mo-tabs', MoTabs);

const windowStyle = i$5`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-window-overflow, visible);
    padding: var(--mo-window-padding, 0px);
    background: var(--mo-window-background, transparent);
    border: var(--mo-window-border, none);
    border-radius: var(--mo-window-border-radius, var(--ha-card-border-radius, 12px));
    box-shadow: var(--mo-window-box-shadow, none);
  }

  .window-header {
    display: flex;
    grid-row: 1;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    column-gap: var(--mo-window-header-column-gap, 16px);
    row-gap: var(--mo-window-header-row-gap, 8px);
    margin-bottom: var(--mo-window-header-gap, 0px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
  }

  .window-header.stacked {
    flex-direction: column;
    align-items: flex-start;
  }

  .header-group {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-window-header-element-gap, 8px);
    white-space: nowrap;
  }

  .header-right { margin-left: auto; }
  .stacked .header-right { margin-left: 0; }

  .header-icon {
    flex: 0 0 auto;
    width: var(--mo-window-icon-size, 40px);
    height: var(--mo-window-icon-size, 40px);
    --mdc-icon-size: var(--mo-window-icon-size, 40px);
  }

  .header-title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--mo-window-title-size, 40px);
  }

  .entity-description { 
    font-size: var(--mo-window-entity-description-size, 20px);
    color: var(--secondary-text-color);
  }
  .entity-value { 
    font-size: var(--mo-window-entity-value-size, 20px);
    color: var(--secondary-text-color);
  }

  .window-content {
    display: grid;
    grid-row: 2;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .window-item {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .window-item > * { display: block; max-width: 100%; }
  .stretch-horizontal > * { width: 100%; }
  .stretch-vertical > * { height: 100%; }

  .window-item.fills-container {
    position: relative;
    display: block;
    overflow: hidden;
  }

  .window-item.fills-container > * {
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: auto;
    height: auto;
    max-width: none;
    min-width: 0;
    min-height: 0;
  }

  .error {
    box-sizing: border-box;
    padding: 12px;
    color: var(--error-color, #db4437);
  }
`;

const ALIGNMENTS$1 = ['start', 'center', 'end', 'stretch'];
const BUILT_IN_TYPES = [
  'button', 'entities', 'entity', 'gauge', 'glance', 'history-graph',
  'markdown', 'picture-entity', 'sensor', 'thermostat', 'tile', 'weather-forecast',
];
const BUILT_IN_STUBS = {
  button: { entity: 'sun.sun' },
  entities: { entities: [] },
  entity: { entity: 'sun.sun' },
  gauge: { entity: 'sensor.example' },
  glance: { entities: [] },
  'history-graph': { entities: [] },
  markdown: { content: 'Window content' },
  'picture-entity': { entity: 'sun.sun' },
  sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' },
  tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig$2 = (config) => ({ ...config, card: config.card ? { ...config.card } : undefined });

class MoWindowEditor extends i$2 {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = i$5`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0 0 12px; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    select {
      box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color);
      background: var(--card-background-color); border: 1px solid var(--divider-color);
      border-radius: 4px; font: inherit;
    }
    .card-editor { padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    mo-nested-card-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { horizontal_alignment: 'start', vertical_alignment: 'start' };
  }

  setConfig(config) { this._config = cloneConfig$2(config); }

  get _cardTypes() {
    const custom = (window.customCards ?? []).map((card) => `custom:${card.type}`);
    return [...new Set([...BUILT_IN_TYPES, ...custom])].sort();
  }

  _emit(config) {
    this._config = cloneConfig$2(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  _formChanged(event) { this._emit({ ...this._config, ...event.detail.value }); }

  _setAlignment(property, value) { this._emit({ ...this._config, [property]: value }); }

  _replaceCard(event) { this._emit({ ...this._config, card: event.detail.config }); }

  async _changeCardType(event) {
    const type = event.target.value;
    let stub = { ...(BUILT_IN_STUBS[type] ?? {}) };
    try {
      const constructor = type.startsWith('custom:') ? customElements.get(type.slice(7)) : undefined;
      if (typeof constructor?.getStubConfig === 'function') stub = await constructor.getStubConfig(this.hass);
    } catch (_error) {
      // A minimal type-only config lets the nested editor request required data.
    }
    this._emit({ ...this._config, card: { type, ...stub } });
  }

  render() {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'icon', selector: { icon: {} } },
      { name: 'entity_description', selector: { text: {} } },
      { name: 'entity', selector: { entity: {} } },
      { name: 'fill_container', default: false, selector: { boolean: {} } },
    ];
    const card = this._config.card ?? { type: 'markdown', content: 'Window content' };
    return b`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(item) => ({
          title: 'Title', icon: 'Icon', entity_description: 'Entity description', entity: 'Entity',
          fill_container: 'Fill available content area',
        })[item.name]}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="section">
        <h3>Content alignment</h3>
        <div class="fields">
          <label>Horizontal alignment
            <select .value=${this._config.horizontal_alignment ?? 'start'}
              @change=${(event) => this._setAlignment('horizontal_alignment', event.target.value)}>
              ${ALIGNMENTS$1.map((value) => b`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label>Vertical alignment
            <select .value=${this._config.vertical_alignment ?? 'start'}
              @change=${(event) => this._setAlignment('vertical_alignment', event.target.value)}>
              ${ALIGNMENTS$1.map((value) => b`<option value=${value}>${value}</option>`)}
            </select>
          </label>
        </div>
      </div>
      <div class="section">
        <h3>Card</h3>
        <div class="card-editor">
          <label>Card type
            <select .value=${card.type ?? 'markdown'} @change=${this._changeCardType}>
              ${this._cardTypes.map((type) => b`<option value=${type}>${type}</option>`)}
            </select>
          </label>
          <mo-nested-card-editor
            .hass=${this.hass}
            .config=${card}
            @child-config-changed=${this._replaceCard}
          ></mo-nested-card-editor>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('mo-window-editor')) customElements.define('mo-window-editor', MoWindowEditor);

const ALIGNMENTS = new Set(['start', 'center', 'end', 'stretch']);

function normalizeAlignment(value, property) {
  const alignment = value ?? 'start';
  if (!ALIGNMENTS.has(alignment)) {
    throw new Error(`mo-window ${property} must be start, center, end, or stretch.`);
  }
  return alignment;
}

class MoWindow extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _card: { state: true },
    _error: { state: true },
    _headerStacked: { state: true },
  };

  static styles = windowStyle;

  static async getConfigElement() {
    return document.createElement('mo-window-editor');
  }

  constructor() {
    super();
    this._card = undefined;
    this._error = undefined;
    this._headerStacked = false;
    this._configVersion = 0;
    this._headerResizeObserver = new ResizeObserver(() => this._updateHeaderLayout());
  }

  setConfig(config) {
    if (!config || !config.card || typeof config.card !== 'object' || Array.isArray(config.card)) {
      throw new Error('mo-window requires a card object.');
    }
    if ('fill_container' in config && typeof config.fill_container !== 'boolean') {
      throw new Error('mo-window fill_container must be true or false.');
    }

    this.config = {
      ...config,
      fill_container: config.fill_container ?? false,
      horizontal_alignment: normalizeAlignment(config.horizontal_alignment, 'horizontal_alignment'),
      vertical_alignment: normalizeAlignment(config.vertical_alignment, 'vertical_alignment'),
      card: { ...config.card },
    };
    this._createCard(this.config.card, ++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    if (this._card) this._card.hass = value;
    this.requestUpdate('hass', oldValue);
  }

  get hass() { return this._hass; }

  async _createCard(cardConfig, version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement(cardConfig);
      card.hass = this.hass;
      if (version === this._configVersion) this._card = card;
    } catch (error) {
      if (version === this._configVersion) {
        this._card = undefined;
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  get _showHeader() {
    return Boolean(this.config?.icon || this.config?.title ||
      this.config?.entity_description || this.config?.entity);
  }

  get _entityValue() {
    const entityId = this.config?.entity;
    if (!entityId) return undefined;
    const state = this.hass?.states?.[entityId];
    if (!state) return 'unavailable';
    return this.hass?.formatEntityState?.(state) ?? state.state;
  }

  updated() { this._observeHeader(); }

  disconnectedCallback() {
    this._headerResizeObserver.disconnect();
    super.disconnectedCallback();
  }

  _observeHeader() {
    this._headerResizeObserver.disconnect();
    const header = this.renderRoot.querySelector('.window-header');
    if (!header) return;
    this._headerResizeObserver.observe(header);
    for (const group of header.querySelectorAll('.header-group')) {
      this._headerResizeObserver.observe(group);
    }
    this._updateHeaderLayout();
  }

  _updateHeaderLayout() {
    const header = this.renderRoot.querySelector('.window-header');
    const left = header?.querySelector('.header-left');
    const right = header?.querySelector('.header-right');
    if (!header || !left || !right) {
      if (this._headerStacked) this._headerStacked = false;
      return;
    }
    const gap = Number.parseFloat(getComputedStyle(header).columnGap) || 0;
    const shouldStack = left.scrollWidth + right.scrollWidth + gap > header.clientWidth;
    if (shouldStack !== this._headerStacked) this._headerStacked = shouldStack;
  }

  render() {
    if (!this.config) return A;
    const horizontal = this.config.horizontal_alignment;
    const vertical = this.config.vertical_alignment;
    const childFillsContainer = this.config.fill_container;
    const childHorizontal = childFillsContainer ? 'stretch' : horizontal;
    const childVertical = childFillsContainer ? 'stretch' : vertical;
    return b`
      <ha-card>
        ${this._showHeader ? b`
          <div class="window-header ${this._headerStacked ? 'stacked' : ''}">
            ${this.config.icon || this.config.title ? b`
              <div class="header-group header-left">
                ${this.config.icon ? b`<ha-icon class="header-icon" .icon=${this.config.icon}></ha-icon>` : A}
                ${this.config.title ? b`<span class="header-title">${this.config.title}</span>` : A}
              </div>` : A}
            ${this.config.entity_description || this.config.entity ? b`
              <div class="header-group header-right">
                ${this.config.entity_description ? b`<span class="entity-description">${this.config.entity_description}</span>` : A}
                ${this.config.entity ? b`<span class="entity-value">${this._entityValue}</span>` : A}
              </div>` : A}
          </div>` : A}
        <div class="window-content">
          ${this._card ? b`
            <div
              class="window-item ${childFillsContainer ? 'fills-container' : ''} ${!childFillsContainer && childHorizontal === 'stretch' ? 'stretch-horizontal' : ''} ${!childFillsContainer && childVertical === 'stretch' ? 'stretch-vertical' : ''}"
              style=${o({
                'justify-items': childHorizontal,
                'align-items': childVertical,
              })}
            >
              ${this._card}
            </div>` : A}
          ${this._error ? b`<div class="error" role="alert">${this._error}</div>` : A}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 1; }

  static getStubConfig() {
    return {
      title: 'Morgana Window',
      horizontal_alignment: 'start',
      vertical_alignment: 'start',
      card: { type: 'markdown', content: 'Window content' },
    };
  }
}

if (!customElements.get('mo-window')) customElements.define('mo-window', MoWindow);

const cameraStyle = i$5`
  :host {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  ha-card {
    position: relative;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: #000;
    border: var(--mo-camera-border, none);
    border-radius: var(--mo-camera-border-radius, var(--ha-card-border-radius, 12px));
    box-shadow: var(--mo-camera-box-shadow, var(--ha-card-box-shadow, none));
  }

  ha-card:fullscreen,
  ha-card:-webkit-full-screen {
    width: 100vw !important;
    height: 100vh !important;
    border: none;
    border-radius: 0;
  }

  ha-camera-stream {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: contain;
    --video-max-height: 100%;
  }

  .fullscreen-button {
    position: absolute;
    z-index: 1;
    top: var(--mo-camera-fullscreen-button-offset, 8px);
    right: var(--mo-camera-fullscreen-button-offset, 8px);
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-camera-fullscreen-button-size, 40px);
    height: var(--mo-camera-fullscreen-button-size, 40px);
    padding: 0;
    color: var(--mo-camera-fullscreen-icon-color, #fff);
    background: var(--mo-camera-fullscreen-button-background, #00000080);
    border: var(--mo-camera-fullscreen-button-border, none);
    border-radius: var(--mo-camera-fullscreen-button-border-radius, 50%);
    cursor: pointer;
  }

  .fullscreen-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .fullscreen-icon {
    width: var(--mo-camera-fullscreen-icon-size, 24px);
    height: var(--mo-camera-fullscreen-icon-size, 24px);
    --mdc-icon-size: var(--mo-camera-fullscreen-icon-size, 24px);
  }
`;

const WATCHDOG_CHECK_INTERVAL = 10_000;
const WATCHDOG_STALL_TIMEOUT = 30_000;
const WATCHDOG_HEALTHY_RESET = 5 * 60_000;
const WATCHDOG_RESTART_DELAYS = [500, 5_000, 15_000, 60_000];
const MEDIA_TIME_EPSILON = 0.05;

class MoCamera extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _fullscreen: { state: true },
    _aspectRatio: { state: true },
    _fittedSize: { state: true },
    _streamEnabled: { state: true },
  };

  static styles = cameraStyle;

  constructor() {
    super();
    this._fullscreen = false;
    this._fittedSize = undefined;
    this._streamEnabled = true;
    this._handleFullscreenChange = this._handleFullscreenChange.bind(this);
    this._handleDocumentVisibilityChange = this._handleDocumentVisibilityChange.bind(this);
    this._resizeObserver = new ResizeObserver(() => this._updateFittedSize());
    this._watchdogTimer = undefined;
    this._watchdogRestartTimer = undefined;
    this._watchdogVideo = undefined;
    this._watchdogFrameRequest = undefined;
    this._watchdogLastMediaTime = undefined;
    this._watchdogLastFrameAt = 0;
    this._watchdogObservedFrameAt = 0;
    this._watchdogLastProgressAt = performance.now();
    this._watchdogHealthySince = undefined;
    this._watchdogRestartAttempts = 0;
    this._watchdogRestartPending = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._streamEnabled = true;
    this._watchdogRestartAttempts = 0;
    document.addEventListener('fullscreenchange', this._handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', this._handleFullscreenChange);
    document.addEventListener('visibilitychange', this._handleDocumentVisibilityChange);
    this._resizeObserver.observe(this);
    this._startWatchdog();
  }

  disconnectedCallback() {
    document.removeEventListener('fullscreenchange', this._handleFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', this._handleFullscreenChange);
    document.removeEventListener('visibilitychange', this._handleDocumentVisibilityChange);
    this._resizeObserver.disconnect();
    this._stopWatchdog();
    super.disconnectedCallback();
  }

  setConfig(config) {
    if (!config?.entity) throw new Error('mo-camera requires a camera entity.');
    if (!config.entity.startsWith('camera.')) {
      throw new Error('mo-camera entity must belong to the camera domain.');
    }
    if (config.watchdog != null && typeof config.watchdog !== 'boolean') {
      throw new Error('mo-camera watchdog must be true or false.');
    }
    this._aspectRatio = this._normalizeAspectRatio(config.aspect_ratio);
    this.config = { ...config, watchdog: config.watchdog ?? true };
    this._cancelPendingWatchdogRestart();
    this._watchdogRestartAttempts = 0;
    this._streamEnabled = true;
    this._resetWatchdogProgress();
    this.updateComplete.then(() => this._updateFittedSize());
  }

  _startWatchdog() {
    if (this._watchdogTimer) return;
    this._resetWatchdogProgress();
    this._watchdogTimer = window.setInterval(
      () => this._checkStreamHealth(),
      WATCHDOG_CHECK_INTERVAL,
    );
  }

  _stopWatchdog() {
    if (this._watchdogTimer) window.clearInterval(this._watchdogTimer);
    this._watchdogTimer = undefined;
    this._cancelPendingWatchdogRestart();
    this._setWatchdogVideo(undefined);
  }

  _handleDocumentVisibilityChange() {
    if (!document.hidden) this._resetWatchdogProgress();
  }

  _resetWatchdogProgress() {
    this._watchdogLastMediaTime = undefined;
    this._watchdogLastFrameAt = 0;
    this._watchdogObservedFrameAt = 0;
    this._watchdogLastProgressAt = performance.now();
    this._watchdogHealthySince = undefined;
  }

  _cancelPendingWatchdogRestart() {
    if (this._watchdogRestartTimer) window.clearTimeout(this._watchdogRestartTimer);
    this._watchdogRestartTimer = undefined;
    this._watchdogRestartPending = false;
  }

  _findVideoElement(node) {
    if (!node) return undefined;
    if (node instanceof HTMLVideoElement) return node;

    const roots = [];
    if (node.shadowRoot) roots.push(node.shadowRoot);
    if (node instanceof ShadowRoot || node instanceof DocumentFragment) roots.push(node);

    for (const root of roots) {
      for (const child of root.querySelectorAll('*')) {
        if (child instanceof HTMLVideoElement) return child;
        if (child.shadowRoot) {
          const video = this._findVideoElement(child);
          if (video) return video;
        }
      }
    }
    return undefined;
  }

  _setWatchdogVideo(video) {
    if (video === this._watchdogVideo) return;
    const oldVideo = this._watchdogVideo;
    if (oldVideo && this._watchdogFrameRequest != null && oldVideo.cancelVideoFrameCallback) {
      oldVideo.cancelVideoFrameCallback(this._watchdogFrameRequest);
    }

    this._watchdogVideo = video;
    this._watchdogFrameRequest = undefined;
    this._resetWatchdogProgress();
    if (!video?.requestVideoFrameCallback) return;

    const observeFrame = () => {
      if (this._watchdogVideo !== video) return;
      this._watchdogLastFrameAt = performance.now();
      this._watchdogFrameRequest = video.requestVideoFrameCallback(observeFrame);
    };
    this._watchdogFrameRequest = video.requestVideoFrameCallback(observeFrame);
  }

  _recordWatchdogProgress(now) {
    this._watchdogLastProgressAt = now;
    this._watchdogHealthySince ??= now;
    if (now - this._watchdogHealthySince >= WATCHDOG_HEALTHY_RESET) {
      this._watchdogRestartAttempts = 0;
    }
  }

  _checkStreamHealth() {
    if (
      !this.isConnected
      || this.config?.watchdog === false
      || !this._streamEnabled
      || this._watchdogRestartPending
      || document.hidden
    ) return;

    const stateObj = this.hass?.states?.[this.config?.entity];
    if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') {
      this._resetWatchdogProgress();
      return;
    }

    const stream = this.renderRoot.querySelector('ha-camera-stream');
    const video = this._findVideoElement(stream);
    this._setWatchdogVideo(video);

    const now = performance.now();
    let progressed = false;
    if (video) {
      const mediaTime = video.currentTime;
      if (
        Number.isFinite(mediaTime)
        && this._watchdogLastMediaTime != null
        && Math.abs(mediaTime - this._watchdogLastMediaTime) >= MEDIA_TIME_EPSILON
      ) progressed = true;
      if (Number.isFinite(mediaTime)) this._watchdogLastMediaTime = mediaTime;

      if (this._watchdogLastFrameAt > this._watchdogObservedFrameAt) progressed = true;
      this._watchdogObservedFrameAt = this._watchdogLastFrameAt;
    }

    if (progressed) {
      this._recordWatchdogProgress(now);
      return;
    }

    this._watchdogHealthySince = undefined;
    if (now - this._watchdogLastProgressAt < WATCHDOG_STALL_TIMEOUT) return;
    this._restartStalledStream();
  }

  async _restartStalledStream() {
    if (this._watchdogRestartPending) return;
    this._watchdogRestartPending = true;
    const attempt = this._watchdogRestartAttempts;
    const delay = WATCHDOG_RESTART_DELAYS[Math.min(attempt, WATCHDOG_RESTART_DELAYS.length - 1)];
    this._watchdogRestartAttempts += 1;
    console.warn(
      `[mo-camera] No video progress detected for ${this.config.entity}; restarting the stream.`,
    );

    this._setWatchdogVideo(undefined);
    this._streamEnabled = false;
    await this.updateComplete;
    if (!this.isConnected || this.config?.watchdog === false) {
      this._watchdogRestartPending = false;
      return;
    }

    this._watchdogRestartTimer = window.setTimeout(() => {
      this._watchdogRestartTimer = undefined;
      this._watchdogRestartPending = false;
      this._resetWatchdogProgress();
      this._streamEnabled = true;
    }, delay);
  }

  _normalizeAspectRatio(value) {
    if (value == null || value === '') return undefined;
    if (typeof value === 'number') {
      if (Number.isFinite(value) && value > 0) return value;
      throw new Error('mo-camera aspect_ratio must be a positive number or ratio.');
    }

    const text = String(value).trim();
    const ratioMatch = text.match(/^([0-9]*\.?[0-9]+)\s*(?:\/|:)\s*([0-9]*\.?[0-9]+)$/);
    const ratio = ratioMatch
      ? Number(ratioMatch[1]) / Number(ratioMatch[2])
      : Number(text);
    if (!Number.isFinite(ratio) || ratio <= 0) {
      throw new Error('mo-camera aspect_ratio must be a positive number or ratio.');
    }
    return ratio;
  }

  _updateFittedSize() {
    const ratio = this._aspectRatio;
    if (!ratio) {
      if (this._fittedSize) this._fittedSize = undefined;
      return;
    }

    const availableWidth = this.clientWidth;
    const availableHeight = this.clientHeight;
    if (availableWidth <= 0 || availableHeight <= 0) return;

    const widthLimited = availableWidth / availableHeight <= ratio;
    const width = widthLimited ? availableWidth : availableHeight * ratio;
    const height = widthLimited ? availableWidth / ratio : availableHeight;
    if (this._fittedSize?.width === width && this._fittedSize?.height === height) return;
    this._fittedSize = { width, height };
  }

  _handleFullscreenChange() {
    this._fullscreen = Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
  }

  async _toggleFullscreen() {
    const card = this.renderRoot.querySelector('ha-card');
    if (!card) return;

    const fullscreenElement = document.fullscreenElement ?? document.webkitFullscreenElement;
    if (fullscreenElement) {
      const exitFullscreen = document.exitFullscreen ?? document.webkitExitFullscreen;
      if (exitFullscreen) await exitFullscreen.call(document);
      this._fullscreen = false;
      return;
    }

    const requestFullscreen = card.requestFullscreen ?? card.webkitRequestFullscreen;
    if (requestFullscreen) await requestFullscreen.call(card);
    this._fullscreen = Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config') || changedProperties.has('_fullscreen')) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    const entity = this.config?.entity;
    return !oldHass || !entity || oldHass.states[entity] !== this.hass?.states?.[entity];
  }

  render() {
    if (!this.config || !this.hass) return A;
    const stateObj = this.hass.states[this.config.entity];

    return b`
      <ha-card style=${o(this._fullscreen || !this._fittedSize ? {} : {
        width: `${this._fittedSize.width}px`,
        height: `${this._fittedSize.height}px`,
      })}>
        ${stateObj && this._streamEnabled ? b`
          <ha-camera-stream
            .hass=${this.hass}
            .stateObj=${stateObj}
            .controls=${false}
            .muted=${true}
            .fitMode=${'contain'}
          ></ha-camera-stream>
        ` : A}
        <button
          class="fullscreen-button"
          type="button"
          aria-label=${this._fullscreen ? 'Close fullscreen' : 'Open fullscreen'}
          title=${this._fullscreen ? 'Close fullscreen' : 'Open fullscreen'}
          @click=${this._toggleFullscreen}
        >
          <ha-icon
            class="fullscreen-icon"
            .icon=${this._fullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'}
          ></ha-icon>
        </button>
      </ha-card>
    `;
  }

  getCardSize() { return 4; }

  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 2, min_rows: 2 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: { domain: 'camera' } } },
        { name: 'aspect_ratio', selector: { text: {} } },
        { name: 'watchdog', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => ({
        entity: 'Camera entity',
        aspect_ratio: 'Aspect ratio',
        watchdog: 'Automatic stream recovery',
      })[schema.name],
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) => entityId.startsWith('camera.'));
    return entity ? { entity } : {};
  }
}

if (!customElements.get('mo-camera')) customElements.define('mo-camera', MoCamera);

const pictureStyle = i$5`
  :host {
    position: relative;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }

  ha-card {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    box-sizing: border-box;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  .picture-area {
    position: relative;
    grid-row: 2;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .picture-area img {
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: contain;
    object-position: center;
  }

  .picture-text {
    display: block;
    grid-row: 1;
    justify-self: start;
    align-self: start;
    box-sizing: border-box;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
    line-height: 1.25;
    text-align: left;
  }
`;

class MoPicture extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
  };

  static styles = pictureStyle;

  setConfig(config) {
    if (!config?.entity || typeof config.entity !== 'string') {
      throw new Error('mo-picture requires an image entity.');
    }
    if (!config.entity.startsWith('image.')) {
      throw new Error('mo-picture entity must belong to the image domain.');
    }

    validateInvisibility(config.invisibility);

    this.config = {
      ...config,
      size: config.size ?? 20,
      invisibility: config.invisibility
        ? { ...config.invisibility, freespace: config.invisibility.freespace ?? true }
        : undefined,
    };
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  get _stateObj() {
    return this.hass?.states?.[this.config?.entity];
  }

  get _imageUrl() {
    const entityPicture = this._stateObj?.attributes?.entity_picture;
    if (!entityPicture) return undefined;
    return this.hass?.hassUrl?.(entityPicture) ?? entityPicture;
  }

  willUpdate() {
    const invisible = this.isInvisible;
    const freespace = this.config?.invisibility?.freespace ?? true;
    this.toggleAttribute('invisible', invisible);
    this.toggleAttribute('invisible-freespace', invisible && freespace);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config')) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    if (!oldHass) return true;
    if (shouldInvisibilityUpdate(this.config?.invisibility, this.hass, oldHass)) return true;

    const entity = this.config?.entity;
    return Boolean(entity && oldHass.states[entity] !== this.hass?.states?.[entity]);
  }

  render() {
    if (!this.config || !this.hass) return A;

    const imageUrl = this._imageUrl;
    const alt = this._stateObj?.attributes?.friendly_name ?? this.config.entity;
    const textSize = typeof this.config.size === 'number'
      ? `${this.config.size}px`
      : this.config.size;

    return b`
      <ha-card>
        ${this.config.text != null && this.config.text !== ''
          ? b`<span class="picture-text" style=${o({ 'font-size': textSize })}>${this.config.text}</span>`
          : A}
        <div class="picture-area">
          ${imageUrl ? b`<img src=${imageUrl} alt=${alt}>` : A}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 4; }

  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 1, min_rows: 1 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: { domain: 'image' } } },
        { name: 'text', selector: { text: {} } },
        {
          name: 'size',
          default: 20,
          selector: { number: { min: 1, max: 200, mode: 'box', unit_of_measurement: 'px' } },
        },
        { name: 'invisibility', selector: { object: {} } },
      ],
      computeLabel: (schema) => ({
        entity: 'Image entity',
        text: 'Text',
        size: 'Text size',
        invisibility: 'Invisibility',
      })[schema.name],
      computeHelper: (schema) => schema.name === 'invisibility'
        ? 'Object containing condition and optional freespace.'
        : undefined,
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) => entityId.startsWith('image.'));
    return entity ? { entity } : {};
  }
}

if (!customElements.get('mo-picture')) customElements.define('mo-picture', MoPicture);

const navbarStyle = i$5`
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  ha-card {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-navbar-overflow, visible);
    padding: var(--mo-navbar-padding, 0px);
    color: var(--mo-navbar-color, #9e9e9e);
    background: var(--mo-navbar-background, transparent);
    border: var(--mo-navbar-border, none);
    border-radius: var(--mo-navbar-border-radius, 0px);
    box-shadow: var(--mo-navbar-box-shadow, none);
    font-family: var(--mo-navbar-font-family, var(--ha-font-family-body));
  }

  .navbar {
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
  }

  .navbar-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-navbar-row-gap, 20px);
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .navbar-row {
    display: block;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
  }

  .navbar-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-navbar-item-gap, 10px);
    padding: var(--mo-navbar-item-padding, 4px 8px);
    margin: 0;
    color: inherit;
    background: transparent;
    border: none;
    border-radius: var(--mo-navbar-item-border-radius, 6px);
    box-shadow: none;
    font: inherit;
    font-size: var(--mo-navbar-font-size, 30px);
    line-height: var(--mo-navbar-line-height, 1.2);
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
    transform: translateX(0) scale(1);
    transform-origin: left center;
    transition:
      color var(--mo-navbar-transition-time, 180ms) ease,
      background-color var(--mo-navbar-transition-time, 180ms) ease,
      transform var(--mo-navbar-transition-time, 180ms) ease;
  }

  .navbar-item:hover {
    background: var(--mo-navbar-hover-background, rgba(127, 127, 127, 0.10));
  }

  .navbar-item:focus-visible {
    outline: 2px solid var(--mo-navbar-focus-color, var(--primary-color));
    outline-offset: 2px;
  }

  .navbar-item:disabled {
    cursor: default;
    opacity: var(--mo-navbar-disabled-opacity, 0.45);
  }

  .navbar-item.active {
    color: var(--mo-navbar-active-color, var(--primary-text-color));
    transform:
      translateX(var(--mo-navbar-active-offset, 20px))
      scale(var(--mo-navbar-active-scale, 1.2));
  }

  .navbar-icon {
    display: flex;
    align-self: center;
    flex: 0 0 auto;
    width: 1em;
    height: 1em;
    color: var(--mo-navbar-icon-color, currentColor);
    --mdc-icon-size: 1em;
  }

  .navbar-label {
    position: relative;
    display: block;
    align-self: center;
    min-width: 0;
    max-width: 100%;
  }

  .navbar-label-text {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .navbar-label::after {
    content: '';
    position: absolute;
    right: var(--mo-navbar-indicator-inset, 2px);
    bottom: calc(-1 * var(--mo-navbar-indicator-gap, 4px));
    left: var(--mo-navbar-indicator-inset, 2px);
    height: var(--mo-navbar-indicator-height, 2px);
    border-radius: var(--mo-navbar-indicator-radius, 999px);
    background: var(--mo-navbar-indicator-color, #FFC107);
    opacity: 0;
    transform: scaleX(0);
    transform-origin: center;
    transition:
      opacity var(--mo-navbar-transition-time, 180ms) ease,
      transform var(--mo-navbar-transition-time, 180ms) ease;
  }

  .navbar-item.active .navbar-label::after {
    opacity: 1;
    transform: scaleX(1);
  }
`;

const cloneConfig$1 = (config) => ({
  ...config,
  items: (config?.items ?? []).map((item) => ({ ...item })),
});

const BASE_SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { domain: ['input_number', 'number', 'counter'] } },
  },
  { name: 'aria_label', selector: { text: {} } },
];

class MoNavbarEditor extends i$2 {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = i$5`
    :host { display: block; }
    .section { margin-top: 20px; }
    .header, .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .header { margin-bottom: 12px; }
    h3 { margin: 0; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .item-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .fields { display: grid; grid-template-columns: 1fr 1fr 120px; gap: 8px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    input { box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 4px; font: inherit; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    .empty { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { items: [] };
  }

  setConfig(config) {
    this._config = cloneConfig$1(config);
  }

  _emit(config) {
    this._config = cloneConfig$1(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    }));
  }

  _updateBase(event) {
    event.stopPropagation();
    this._emit({ ...this._config, ...event.detail.value, items: this._config.items });
  }

  _updateItem(index, property, rawValue) {
    const items = [...this._config.items];
    const item = { ...items[index] };
    if (property === 'value') {
      if (rawValue === '') delete item.value;
      else item.value = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) item[property] = value;
      else delete item[property];
    }
    items[index] = item;
    this._emit({ ...this._config, items });
  }

  _moveItem(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.items.length) return;
    const items = [...this._config.items];
    [items[index], items[destination]] = [items[destination], items[index]];
    this._emit({ ...this._config, items });
  }

  _removeItem(index) {
    this._emit({
      ...this._config,
      items: this._config.items.filter((_, itemIndex) => itemIndex !== index),
    });
  }

  _addItem() {
    const usedValues = this._config.items
      .map((item) => Number(item.value))
      .filter(Number.isFinite);
    const value = usedValues.length ? Math.max(...usedValues) + 1 : 1;
    const number = this._config.items.length + 1;
    this._emit({
      ...this._config,
      items: [
        ...this._config.items,
        { text: `Section ${number}`, icon: `mdi:numeric-${Math.min(number, 9)}-circle-outline`, value },
      ],
    });
  }

  _renderItem(item, index) {
    return b`
      <div class="item-entry">
        <div class="header">
          <span class="title">${index + 1}. ${item.text || item.icon || 'Item'}</span>
          <div class="actions">
            <button ?disabled=${index === 0} @click=${() => this._moveItem(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.items.length - 1} @click=${() => this._moveItem(index, 1)}>Down</button>
            <button class="danger" @click=${() => this._removeItem(index)}>Delete</button>
          </div>
        </div>
        <div class="fields">
          <label>Text<input .value=${item.text ?? ''} @change=${(event) => this._updateItem(index, 'text', event.target.value)}></label>
          <label>Icon<input .value=${item.icon ?? ''} placeholder="mdi:home" @change=${(event) => this._updateItem(index, 'icon', event.target.value)}></label>
          <label>Numeric value<input type="number" step="any" .value=${item.value == null ? '' : String(item.value)} @change=${(event) => this._updateItem(index, 'value', event.target.value)}></label>
        </div>
      </div>
    `;
  }

  render() {
    return b`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${BASE_SCHEMA}
        .computeLabel=${(schema) => ({
          entity: 'Numeric entity',
          aria_label: 'Accessible navigation label',
        })[schema.name]}
        @value-changed=${this._updateBase}
      ></ha-form>
      <div class="section">
        <div class="header">
          <h3>Navigation items</h3>
          <span class="title"></span>
          <button @click=${this._addItem}>Add item</button>
        </div>
        ${this._config.items.length
          ? this._config.items.map((item, index) => this._renderItem(item, index))
          : b`<div class="empty">Add at least one navigation item.</div>`}
      </div>
    `;
  }
}

if (!customElements.get('mo-navbar-editor')) {
  customElements.define('mo-navbar-editor', MoNavbarEditor);
}

const WRITABLE_NUMERIC_DOMAINS = ['input_number', 'number', 'counter'];

function entityDomain(entityId) {
  return typeof entityId === 'string' ? entityId.split('.', 1)[0] : '';
}

class MoNavbar extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    preview: { type: Boolean, attribute: false },
    _previewValue: { state: true },
  };

  static styles = navbarStyle;

  static async getConfigElement() {
    return document.createElement('mo-navbar-editor');
  }

  setConfig(config) {
    if (!config?.entity) throw new Error('mo-navbar requires a numeric entity.');
    const domain = entityDomain(config.entity);
    if (!WRITABLE_NUMERIC_DOMAINS.includes(domain)) {
      throw new Error(`mo-navbar entity must belong to: ${WRITABLE_NUMERIC_DOMAINS.join(', ')}.`);
    }
    if (!Array.isArray(config.items) || config.items.length === 0) {
      throw new Error('mo-navbar requires a non-empty items array.');
    }

    const values = new Set();
    const items = config.items.map((item, index) => {
      const text = typeof item?.text === 'string' ? item.text.trim() : '';
      const icon = typeof item?.icon === 'string' ? item.icon.trim() : '';
      const rawValue = item?.value;
      const value = Number(rawValue);
      if (!text || !icon) {
        throw new Error(`mo-navbar item ${index + 1} requires text and icon.`);
      }
      if (
        rawValue == null
        || (typeof rawValue === 'string' && rawValue.trim() === '')
        || !Number.isFinite(value)
      ) {
        throw new Error(`mo-navbar item ${index + 1} requires a finite numeric value.`);
      }
      if (domain === 'counter' && !Number.isInteger(value)) {
        throw new Error(`mo-navbar item ${index + 1} requires an integer value for a counter entity.`);
      }
      if (values.has(value)) {
        throw new Error(`mo-navbar item values must be unique; duplicate value ${value}.`);
      }
      values.add(value);
      return { ...item, text, icon, value };
    });

    const entityChanged = this.config?.entity !== config.entity;
    this.config = {
      ...config,
      aria_label: typeof config.aria_label === 'string' && config.aria_label.trim()
        ? config.aria_label.trim()
        : 'Section navigation',
      items,
    };
    if (entityChanged || !items.some((item) => item.value === this._previewValue)) {
      this._previewValue = undefined;
    }
  }

  get _entityState() {
    return this.hass?.states?.[this.config?.entity];
  }

  get _selectedValue() {
    if (this.preview && Number.isFinite(this._previewValue)) return this._previewValue;
    const value = Number(this._entityState?.state);
    return Number.isFinite(value) ? value : undefined;
  }

  get _canSelect() {
    if (this.preview) return true;
    const state = this._entityState?.state;
    return Boolean(this.hass && state && state !== 'unavailable' && state !== 'unknown');
  }

  _selectItem(value) {
    if (!Number.isFinite(value) || value === this._selectedValue) return;
    if (this.preview) {
      this._previewValue = value;
      return;
    }
    if (!this._canSelect) return;

    const entity = this.config.entity;
    const domain = entityDomain(entity);
    this.hass.callService(domain, 'set_value', { entity_id: entity, value });
  }

  _onKeydown(event, index) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = this.config.items.length - 1;
    const destination = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowUp' ? (index - 1 + this.config.items.length) % this.config.items.length
      : (index + 1) % this.config.items.length;
    this.renderRoot.querySelector(`#mo-navbar-item-${destination}`)?.focus();
  }

  shouldUpdate(changedProperties) {
    if (
      changedProperties.has('config')
      || changedProperties.has('preview')
      || changedProperties.has('_previewValue')
    ) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    const entity = this.config?.entity;
    return !oldHass || !entity || oldHass.states[entity] !== this.hass?.states?.[entity];
  }

  render() {
    if (!this.config || !this.hass) return A;
    const selectedValue = this._selectedValue;
    const canSelect = this._canSelect;

    return b`
      <ha-card>
        <nav class="navbar" aria-label=${this.config.aria_label}>
          <ul class="navbar-list">
            ${this.config.items.map((item, index) => {
              const active = item.value === selectedValue;
              return b`
                <li class="navbar-row">
                  <button
                    id="mo-navbar-item-${index}"
                    class="navbar-item ${active ? 'active' : ''}"
                    type="button"
                    aria-pressed=${String(active)}
                    aria-current=${active ? 'page' : A}
                    ?disabled=${!canSelect}
                    @click=${() => this._selectItem(item.value)}
                    @keydown=${(event) => this._onKeydown(event, index)}
                  >
                    <ha-icon class="navbar-icon" .icon=${item.icon}></ha-icon>
                    <span class="navbar-label">
                      <span class="navbar-label-text">${item.text}</span>
                    </span>
                  </button>
                </li>
              `;
            })}
          </ul>
        </nav>
      </ha-card>
    `;
  }

  getCardSize() {
    return Math.max(1, this.config?.items?.length ?? 1);
  }

  getGridOptions() {
    return {
      columns: 4,
      rows: Math.max(1, this.config?.items?.length ?? 4),
      min_columns: 2,
      min_rows: 1,
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) =>
      WRITABLE_NUMERIC_DOMAINS.includes(entityDomain(entityId))
    );
    return {
      ...(entity ? { entity } : {}),
      items: [
        { text: 'Section 1', icon: 'mdi:numeric-1-circle-outline', value: 1 },
        { text: 'Section 2', icon: 'mdi:numeric-2-circle-outline', value: 2 },
      ],
    };
  }
}

if (!customElements.get('mo-navbar')) customElements.define('mo-navbar', MoNavbar);

const GRAPH_COLORS = [
  '#FFC107',
  '#03A9F4',
  '#4CAF50',
  '#E91E63',
  '#9C27B0',
  '#FF5722',
  '#00BCD4',
  '#8BC34A',
];

const MIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_WINDOW_MS = 365 * 24 * 60 * 60 * 1000;
const DEFAULT_WINDOW = '24h';

const WINDOW_UNITS = {
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
  w: 7 * 24 * 60 * 60 * 1000,
};

function parseTimeWindow(value) {
  const normalized = value == null ? DEFAULT_WINDOW : String(value).trim().toLowerCase();
  const match = normalized.match(/^(\d+(?:\.\d+)?)\s*([mhdw])$/);
  if (!match) {
    throw new Error('mo-graph time_window must use a value such as 30m, 24h, 7d, or 2w.');
  }
  const milliseconds = Number(match[1]) * WINDOW_UNITS[match[2]];
  if (!Number.isFinite(milliseconds) || milliseconds < MIN_WINDOW_MS || milliseconds > MAX_WINDOW_MS) {
    throw new Error('mo-graph time_window must be between 15m and 365d.');
  }
  return { value: normalized.replace(/\s+/g, ''), milliseconds };
}

function normalizeAxis(axis, property, requireName = true) {
  if (!axis || typeof axis !== 'object') {
    throw new Error(`mo-graph requires ${property} with ${requireName ? 'name, ' : ''}min, and max.`);
  }
  const name = typeof axis.name === 'string' ? axis.name.trim() : '';
  const unit = typeof axis.unit === 'string' ? axis.unit.trim() : '';
  const min = Number(axis.min);
  const max = Number(axis.max);
  if (requireName && !name) throw new Error(`mo-graph ${property}.name is required.`);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    throw new Error(`mo-graph ${property} requires finite min and max values, with max greater than min.`);
  }
  return { ...(name ? { name } : {}), ...(unit ? { unit } : {}), min, max };
}

function defaultEntityName(entityId) {
  return entityId
    .split('.')[1]
    ?.replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase()) || entityId;
}

function normalizeGraphConfig(config) {
  if (!config || !Array.isArray(config.entities) || config.entities.length === 0) {
    throw new Error('mo-graph requires a non-empty entities array.');
  }
  if ('optimize_data' in config && typeof config.optimize_data !== 'boolean') {
    throw new Error('mo-graph optimize_data must be true or false.');
  }

  const leftAxis = normalizeAxis(config.left_axis, 'left_axis');
  const rightAxis = config.right_axis == null ? undefined : normalizeAxis(config.right_axis, 'right_axis');
  const hiddenAxis = config.hidden_axis == null
    ? { min: 0, max: 1 }
    : normalizeAxis(config.hidden_axis, 'hidden_axis', false);
  const timeWindow = parseTimeWindow(config.time_window);
  const seen = new Set();
  const entities = config.entities.map((entry, index) => {
    const entity = typeof entry?.entity === 'string' ? entry.entity.trim() : '';
    const axis = entry?.axis ?? 'left';
    const name = typeof entry?.name === 'string' && entry.name.trim()
      ? entry.name.trim()
      : defaultEntityName(entity);
    const color = typeof entry?.color === 'string' && entry.color.trim()
      ? entry.color.trim()
      : GRAPH_COLORS[index % GRAPH_COLORS.length];
    const lineWidth = entry?.line_width == null ? 2 : Number(entry.line_width);
    const lineStyle = entry?.line_style ?? 'solid';
    const fill = entry?.fill ?? false;

    if (!entity || !entity.includes('.')) {
      throw new Error(`mo-graph entity ${index + 1} requires a valid entity ID.`);
    }
    if (seen.has(entity)) throw new Error(`mo-graph entity ${entity} is configured more than once.`);
    if (!['left', 'right', 'hidden'].includes(axis)) {
      throw new Error(`mo-graph entity ${entity} axis must be left, right, or hidden.`);
    }
    if (axis === 'right' && !rightAxis) {
      throw new Error(`mo-graph entity ${entity} uses the right axis, but right_axis is not configured.`);
    }
    if (!Number.isFinite(lineWidth) || lineWidth <= 0) {
      throw new Error(`mo-graph entity ${entity} line_width must be greater than zero.`);
    }
    if (!['solid', 'dashed'].includes(lineStyle)) {
      throw new Error(`mo-graph entity ${entity} line_style must be solid or dashed.`);
    }
    if (typeof fill !== 'boolean') {
      throw new Error(`mo-graph entity ${entity} fill must be true or false.`);
    }
    seen.add(entity);
    return {
      entity,
      name,
      axis,
      color,
      line_width: lineWidth,
      line_style: lineStyle,
      fill,
    };
  });

  return {
    ...config,
    time_window: timeWindow.value,
    timeWindowMs: timeWindow.milliseconds,
    optimize_data: config.optimize_data ?? false,
    left_axis: leftAxis,
    ...(rightAxis ? { right_axis: rightAxis } : {}),
    hidden_axis: hiddenAxis,
    entities,
  };
}

function formatWindow(milliseconds) {
  const units = [
    ['w', WINDOW_UNITS.w],
    ['d', WINDOW_UNITS.d],
    ['h', WINDOW_UNITS.h],
    ['m', WINDOW_UNITS.m],
  ];
  const [suffix, divisor] = units.find(([, unit]) => milliseconds >= unit) ?? units.at(-1);
  const value = milliseconds / divisor;
  return `${Number.isInteger(value) ? value : value.toFixed(1)}${suffix}`;
}

function numericValue(state) {
  if (state == null || state === '' || state === 'unknown' || state === 'unavailable') return null;
  const normalized = typeof state === 'string' ? state.trim().toLowerCase() : state;
  if (normalized === true || normalized === 'true' || normalized === 'on') return 1;
  if (normalized === false || normalized === 'false' || normalized === 'off') return 0;
  const value = Number(state);
  return Number.isFinite(value) ? value : null;
}

function isBooleanState$1(state) {
  const normalized = typeof state === 'string' ? state.trim().toLowerCase() : state;
  return normalized === true || normalized === false
    || normalized === 'on' || normalized === 'off'
    || normalized === 'true' || normalized === 'false';
}

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

const STATISTICS_PERIODS = [
  { period: '5minute', milliseconds: 5 * MINUTE_MS },
  { period: 'hour', milliseconds: HOUR_MS },
  { period: 'day', milliseconds: DAY_MS },
  { period: 'week', milliseconds: 7 * DAY_MS },
  { period: 'month', milliseconds: 30 * DAY_MS },
  { period: 'year', milliseconds: 365 * DAY_MS },
];

function chooseStatisticsPeriod(targetResolutionMs) {
  if (!Number.isFinite(targetResolutionMs) || targetResolutionMs < STATISTICS_PERIODS[0].milliseconds) {
    return undefined;
  }
  return STATISTICS_PERIODS.reduce((best, candidate) => (
    Math.abs(Math.log(candidate.milliseconds / targetResolutionMs))
      < Math.abs(Math.log(best.milliseconds / targetResolutionMs))
      ? candidate
      : best
  ));
}

function decimateMinMax(points, resolutionMs) {
  const numericPoints = points.filter((point) => Number.isFinite(point.time) && Number.isFinite(point.value));
  if (!Number.isFinite(resolutionMs) || resolutionMs <= 0 || numericPoints.length < 3) return numericPoints;

  const decimated = [];
  let bucketKey;
  let bucket = [];
  const flush = () => {
    if (!bucket.length) return;
    let minimumIndex = 0;
    let maximumIndex = 0;
    for (let index = 1; index < bucket.length; index += 1) {
      if (bucket[index].value < bucket[minimumIndex].value) minimumIndex = index;
      if (bucket[index].value > bucket[maximumIndex].value) maximumIndex = index;
    }
    [...new Set([0, minimumIndex, maximumIndex, bucket.length - 1])]
      .sort((left, right) => left - right)
      .forEach((index) => decimated.push(bucket[index]));
  };

  for (const point of numericPoints) {
    const key = Math.floor(point.time / resolutionMs);
    if (bucket.length && key !== bucketKey) {
      flush();
      bucket = [];
    }
    bucketKey = key;
    bucket.push(point);
  }
  flush();
  return decimated;
}

function decimateRanges(ranges, resolutionMs) {
  if (!Number.isFinite(resolutionMs) || resolutionMs <= 0 || ranges.length < 2) return ranges;
  const decimated = [];
  let current;
  for (const range of ranges) {
    if (!Number.isFinite(range.time) || !Number.isFinite(range.min) || !Number.isFinite(range.max)) continue;
    const key = Math.floor(range.time / resolutionMs);
    if (!current || current.key !== key) {
      if (current) decimated.push({ time: current.time, min: current.min, max: current.max });
      current = { key, time: range.time, min: range.min, max: range.max };
      continue;
    }
    current.time = range.time;
    current.min = Math.min(current.min, range.min);
    current.max = Math.max(current.max, range.max);
  }
  if (current) decimated.push({ time: current.time, min: current.min, max: current.max });
  return decimated;
}

function statePoint(state) {
  const time = Date.parse(state?.last_updated ?? state?.last_changed ?? '');
  return Number.isFinite(time)
    ? { time, value: numericValue(state?.state), isBoolean: isBooleanState$1(state?.state) }
    : undefined;
}

function normalizeCompactHistory(history, entityIds) {
  return Object.fromEntries(entityIds.map((entityId) => {
    const states = Array.isArray(history?.[entityId]) ? history[entityId] : [];
    return [entityId, states.map((state) => ({
      time: Number(state.lu ?? state.lc) * 1000,
      value: numericValue(state.s),
      isBoolean: isBooleanState$1(state.s),
    })).filter((point) => Number.isFinite(point.time))];
  }));
}

async function fetchGraphHistory(hass, entityIds, startTime, endTime) {
  const history = await hass.callWS({
    type: 'history/history_during_period',
    start_time: new Date(startTime).toISOString(),
    end_time: new Date(endTime).toISOString(),
    entity_ids: entityIds,
    include_start_time_state: true,
    significant_changes_only: false,
    minimal_response: true,
    no_attributes: true,
  });
  return normalizeCompactHistory(history, entityIds);
}

async function fetchStatisticsMetadata(hass, entityIds) {
  const metadata = await hass.callWS({
    type: 'recorder/get_statistics_metadata',
    statistic_ids: entityIds,
  });
  return Array.isArray(metadata) ? metadata : [];
}

async function fetchGraphStatistics(hass, entityIds, startTime, endTime, period) {
  const statistics = await hass.callWS({
    type: 'recorder/statistics_during_period',
    start_time: new Date(startTime).toISOString(),
    end_time: new Date(endTime).toISOString(),
    statistic_ids: entityIds,
    period,
    types: ['mean', 'min', 'max', 'state'],
  });
  const history = {};
  const ranges = {};
  for (const entityId of entityIds) {
    const rows = Array.isArray(statistics?.[entityId]) ? statistics[entityId] : [];
    history[entityId] = rows.map((row) => {
      const value = numericValue(row.mean ?? row.state);
      const time = Number(row.end ?? row.start);
      return Number.isFinite(time) && value != null ? { time, value } : undefined;
    }).filter(Boolean);
    ranges[entityId] = rows.map((row) => {
      const time = Number(row.end ?? row.start);
      const minimum = numericValue(row.min);
      const maximum = numericValue(row.max);
      return Number.isFinite(time) && minimum != null && maximum != null
        ? { time, min: minimum, max: maximum }
        : undefined;
    }).filter(Boolean);
  }
  return { history, ranges };
}

function supportsGraphStatistics(metadata) {
  const meanType = Number(metadata?.mean_type ?? (metadata?.has_mean ? 1 : 0));
  return meanType !== 0 || metadata?.has_sum === true;
}

async function fetchOptimizedGraphHistory(hass, entityIds, startTime, endTime, statisticsPeriod, rawEntityIds = []) {
  if (!statisticsPeriod) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  let metadata;
  try {
    metadata = await fetchStatisticsMetadata(hass, entityIds);
  } catch (_error) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  const metadataById = new Map(metadata.map((entry) => [entry.statistic_id, entry]));
  const rawEntityIdSet = new Set(rawEntityIds);
  const statisticIds = entityIds.filter((entityId) => (
    !rawEntityIdSet.has(entityId) && supportsGraphStatistics(metadataById.get(entityId))
  ));
  const rawIds = entityIds.filter((entityId) => !statisticIds.includes(entityId));
  let statistics = { history: {}, ranges: {} };
  let rawHistory = {};

  try {
    [statistics, rawHistory] = await Promise.all([
      statisticIds.length
        ? fetchGraphStatistics(hass, statisticIds, startTime, endTime, statisticsPeriod)
        : statistics,
      rawIds.length ? fetchGraphHistory(hass, rawIds, startTime, endTime) : rawHistory,
    ]);
  } catch (_error) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  const missingStatisticIds = statisticIds.filter((entityId) => !statistics.history[entityId]?.length);
  if (missingStatisticIds.length) {
    const fallback = await fetchGraphHistory(hass, missingStatisticIds, startTime, endTime);
    rawHistory = { ...rawHistory, ...fallback };
  }

  return {
    history: Object.fromEntries(entityIds.map((entityId) => [
      entityId,
      statistics.history[entityId]?.length ? statistics.history[entityId] : rawHistory[entityId] ?? [],
    ])),
    ranges: statistics.ranges,
    statisticsIds: statisticIds.filter((entityId) => statistics.history[entityId]?.length),
  };
}

function mergeCurrentState(points, state, startTime, endTime) {
  const current = statePoint(state);
  if (!current || current.time < startTime || current.time > endTime) {
    return points;
  }

  const merged = [...points];
  const existing = merged.findIndex((point) => point.time === current.time);
  if (existing >= 0) merged[existing] = current;
  else merged.push(current);
  merged.sort((left, right) => left.time - right.time);
  return merged;
}

const graphStyle = i$5`
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    padding: var(--mo-graph-padding, 0px);
    color: var(--mo-graph-color, #9e9e9e);
    background: var(--mo-graph-background, transparent);
    border: var(--mo-graph-border, none);
    border-radius: var(--mo-graph-border-radius, 0px);
    box-shadow: var(--mo-graph-box-shadow, none);
    font-family: var(--mo-graph-font-family, var(--ha-font-family-body));
    font-size: var(--mo-graph-font-size, 20px);
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 8px 16px;
    padding: var(--mo-graph-topbar-padding, 4px 6px);
  }

  .legend, .toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  .legend { gap: var(--mo-graph-legend-gap, 8px 18px); }
  .toolbar { gap: var(--mo-graph-toolbar-gap, 4px); }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    white-space: nowrap;
  }

  .legend-line { width: 32px; height: 10px; flex: 0 0 auto; overflow: visible; }

  .control {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--mo-graph-control-size, 42px);
    height: var(--mo-graph-control-size, 42px);
    padding: 0;
    color: inherit;
    background: transparent;
    border: 1px solid var(--mo-graph-control-border-color, currentColor);
    border-radius: var(--mo-graph-control-border-radius, 6px);
    cursor: pointer;
  }

  .control:hover, .control:focus-visible { color: var(--primary-color); }
  .control.active {
    color: var(--primary-color);
    background: var(--mo-graph-control-active-background, rgba(127, 127, 127, .16));
    border-color: currentColor;
  }
  .control:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
  .control:disabled { opacity: .35; cursor: default; }
  .control ha-icon { --mdc-icon-size: var(--mo-graph-control-icon-size, 25px); }

  .window-label {
    min-width: 38px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .graph-stage {
    position: relative;
    flex: 1 1 var(--mo-graph-height, 280px);
    width: 100%;
    min-width: 0;
    min-height: 0;
    touch-action: none;
    user-select: none;
  }

  svg { display: block; width: 100%; height: 100%; overflow: hidden; }

  .grid-line {
    stroke: var(--mo-graph-grid-color, #9e9e9e);
    stroke-width: var(--mo-graph-grid-line-width, 1px);
    opacity: var(--mo-graph-grid-opacity, .35);
    vector-effect: non-scaling-stroke;
  }

  .axis-label, .axis-title, .time-label, .empty-label {
    fill: var(--mo-graph-color, #9e9e9e);
    font-family: inherit;
    font-size: var(--mo-graph-font-size, 20px);
  }

  .axis-title { font-size: var(--mo-graph-axis-title-font-size, 30px); }
  .plot-hit-area { fill: transparent; cursor: crosshair; }
  .series-line { fill: none; vector-effect: non-scaling-stroke; }
  .series-area, .legend-fill { opacity: var(--mo-graph-fill-opacity, .5); }
  .statistics-range {
    opacity: var(--mo-graph-statistics-range-opacity, .18);
    pointer-events: none;
  }

  .cursor-line {
    stroke: var(--mo-graph-cursor-color, var(--primary-text-color));
    stroke-width: var(--mo-graph-cursor-width, 1px);
    vector-effect: non-scaling-stroke;
  }

  .value-label {
    font-family: inherit;
    font-size: var(--mo-graph-value-font-size, 20px);
    font-weight: 600;
    paint-order: stroke;
    stroke: var(--mo-graph-label-halo-color, var(--card-background-color, #fff));
    stroke-width: var(--mo-graph-label-halo-width, 3px);
    stroke-linejoin: round;
  }

  .status {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    color: var(--mo-graph-color, #9e9e9e);
    background: var(--mo-graph-status-background, rgba(0, 0, 0, .08));
    text-align: center;
    pointer-events: none;
  }

  .status.error { color: var(--error-color); pointer-events: auto; }
  .retry { margin-left: 8px; }
`;

function cloneConfig(config) {
  const cloned = {
    ...config,
    left_axis: { ...(config?.left_axis ?? {}) },
    entities: (config?.entities ?? []).map((entry) => ({ ...entry })),
  };
  if (config?.right_axis) cloned.right_axis = { ...config.right_axis };
  if (config?.hidden_axis) cloned.hidden_axis = { ...config.hidden_axis };
  delete cloned.timeWindowMs;
  return cloned;
}

function colorInputValue(value) {
  return /^#[0-9a-f]{6}$/i.test(value ?? '') ? value : '#FFC107';
}

function isBooleanState(state) {
  return ['on', 'off', 'true', 'false'].includes(String(state).trim().toLowerCase());
}

class MoGraphEditor extends i$2 {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = i$5`
    :host { display: block; color: var(--primary-text-color); }
    .section { margin-top: 22px; }
    .header, .actions, .color-field { display: flex; align-items: center; gap: 7px; }
    .header { flex-wrap: wrap; margin-bottom: 10px; }
    h3 { flex: 1; min-width: 120px; margin: 0; font: var(--ha-font-body-medium); font-weight: 600; }
    .axis-fields, .entity-fields { display: grid; gap: 10px; }
    .axis-fields { grid-template-columns: minmax(140px, 1fr) 100px 110px 110px; }
    .hidden-axis-fields { display: grid; grid-template-columns: 110px 110px; gap: 10px; }
    .entity-fields { grid-template-columns: minmax(180px, 2fr) minmax(130px, 1fr) 90px; }
    .entity-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .entity-entry .header { margin-bottom: 12px; }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
    label { display: grid; gap: 5px; min-width: 0; color: var(--secondary-text-color); font-size: 12px; }
    input, select {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      height: 38px;
      padding: 7px 9px;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      font: inherit;
    }
    input[type='color'] { flex: 0 0 42px; width: 42px; padding: 3px; }
    input[type='checkbox'] { width: auto; height: auto; margin: 0; }
    label.checkbox { display: flex; align-items: center; align-self: end; height: 38px; gap: 8px; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .4; cursor: default; }
    .hint, .empty { color: var(--secondary-text-color); font-size: 12px; }
    .hint { margin-top: 5px; }
    .line-fields { display: grid; grid-template-columns: minmax(140px, 1fr) 110px 110px 100px; gap: 10px; margin-top: 10px; }
    @media (max-width: 700px) {
      .axis-fields, .hidden-axis-fields, .entity-fields, .line-fields { grid-template-columns: 1fr; }
    }
  `;

  constructor() {
    super();
    this._config = {
      time_window: '24h',
      optimize_data: false,
      left_axis: { name: 'Value', min: 0, max: 100 },
      entities: [],
    };
  }

  setConfig(config) {
    this._config = cloneConfig(config);
  }

  _emit(config) {
    this._config = cloneConfig(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    }));
  }

  _updateTop(property, rawValue) {
    const value = rawValue.trim();
    const config = { ...this._config };
    if (value) config[property] = value;
    else delete config[property];
    this._emit(config);
  }

  _updateBoolean(property, value) {
    this._emit({ ...this._config, [property]: value });
  }

  _updateAxis(side, property, rawValue) {
    const key = `${side}_axis`;
    const axis = { ...(this._config[key] ?? {}) };
    if (property === 'min' || property === 'max') {
      if (rawValue === '') delete axis[property];
      else axis[property] = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) axis[property] = value;
      else delete axis[property];
    }
    this._emit({ ...this._config, [key]: axis });
  }

  _enableRightAxis() {
    this._emit({
      ...this._config,
      right_axis: { name: 'Secondary value', min: 0, max: 100 },
    });
  }

  _removeRightAxis() {
    const config = cloneConfig(this._config);
    delete config.right_axis;
    config.entities = config.entities.map((entry) => entry.axis === 'right'
      ? { ...entry, axis: 'left' }
      : entry);
    this._emit(config);
  }

  _updateEntity(index, property, rawValue) {
    const entities = [...this._config.entities];
    const entry = { ...entities[index] };
    if (property === 'fill') {
      if (rawValue) entry.fill = true;
      else delete entry.fill;
    } else if (property === 'line_width') {
      if (rawValue === '') delete entry[property];
      else entry[property] = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) entry[property] = value;
      else delete entry[property];
    }
    entities[index] = entry;
    this._emit({ ...this._config, entities });
  }

  _moveEntity(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.entities.length) return;
    const entities = [...this._config.entities];
    [entities[index], entities[destination]] = [entities[destination], entities[index]];
    this._emit({ ...this._config, entities });
  }

  _removeEntity(index) {
    this._emit({
      ...this._config,
      entities: this._config.entities.filter((_, entityIndex) => entityIndex !== index),
    });
  }

  _addEntity() {
    const used = new Set(this._config.entities.map(({ entity }) => entity));
    const candidate = Object.entries(this.hass?.states ?? {})
      .find(([entityId, state]) =>
        !used.has(entityId)
        && (Number.isFinite(Number(state.state)) || isBooleanState(state.state))
      );
    const entity = candidate?.[0] ?? 'sensor.example';
    const booleanEntity = isBooleanState(candidate?.[1]?.state);
    const index = this._config.entities.length;
    this._emit({
      ...this._config,
      entities: [
        ...this._config.entities,
        {
          entity,
          name: entity.split('.')[1]?.replace(/_/g, ' ') ?? entity,
          axis: booleanEntity ? 'hidden' : 'left',
          color: GRAPH_COLORS[index % GRAPH_COLORS.length],
          line_width: 2,
          line_style: 'solid',
        },
      ],
    });
  }

  _renderAxis(side, axis) {
    return b`
      <div class="axis-fields">
        <label>Axis name<input .value=${axis?.name ?? ''} @change=${(event) => this._updateAxis(side, 'name', event.target.value)}></label>
        <label>Unit<input .value=${axis?.unit ?? ''} placeholder="°C" @change=${(event) => this._updateAxis(side, 'unit', event.target.value)}></label>
        <label>Minimum<input type="number" step="any" .value=${axis?.min == null ? '' : String(axis.min)} @change=${(event) => this._updateAxis(side, 'min', event.target.value)}></label>
        <label>Maximum<input type="number" step="any" .value=${axis?.max == null ? '' : String(axis.max)} @change=${(event) => this._updateAxis(side, 'max', event.target.value)}></label>
      </div>
    `;
  }

  _renderEntity(entry, index) {
    return b`
      <div class="entity-entry">
        <div class="header">
          <span class="title">${index + 1}. ${entry.name || entry.entity || 'Entity'}</span>
          <div class="actions">
            <button ?disabled=${index === 0} @click=${() => this._moveEntity(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.entities.length - 1} @click=${() => this._moveEntity(index, 1)}>Down</button>
            <button class="danger" @click=${() => this._removeEntity(index)}>Delete</button>
          </div>
        </div>
        <div class="entity-fields">
          <label>Entity ID<input .value=${entry.entity ?? ''} placeholder="sensor.temperature" @change=${(event) => this._updateEntity(index, 'entity', event.target.value)}></label>
          <label>Legend name<input .value=${entry.name ?? ''} @change=${(event) => this._updateEntity(index, 'name', event.target.value)}></label>
          <label>Axis
            <select .value=${entry.axis ?? 'left'} @change=${(event) => this._updateEntity(index, 'axis', event.target.value)}>
              <option value="left">Left</option>
              ${this._config.right_axis ? b`<option value="right">Right</option>` : A}
              <option value="hidden">Hidden</option>
            </select>
          </label>
        </div>
        <div class="line-fields">
          <label>Color
            <span class="color-field">
              <input type="color" .value=${colorInputValue(entry.color)} @change=${(event) => this._updateEntity(index, 'color', event.target.value)}>
              <input .value=${entry.color ?? ''} placeholder="#FFC107" @change=${(event) => this._updateEntity(index, 'color', event.target.value)}>
            </span>
          </label>
          <label>Line width<input type="number" min="0.1" step="0.5" .value=${entry.line_width == null ? '2' : String(entry.line_width)} @change=${(event) => this._updateEntity(index, 'line_width', event.target.value)}></label>
          <label>Line style
            <select .value=${entry.line_style ?? 'solid'} @change=${(event) => this._updateEntity(index, 'line_style', event.target.value)}>
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
            </select>
          </label>
          <label class="checkbox"><input type="checkbox" .checked=${entry.fill === true} @change=${(event) => this._updateEntity(index, 'fill', event.target.checked)}>Fill area</label>
        </div>
      </div>
    `;
  }

  render() {
    return b`
      <div class="section">
        <div class="header"><h3>Time window</h3></div>
        <label>Default visible period<input .value=${this._config.time_window ?? '24h'} placeholder="72h" @change=${(event) => this._updateTop('time_window', event.target.value)}></label>
        <div class="hint">Use m, h, d, or w; accepted range: 15m–365d.</div>
        <label class="checkbox"><input type="checkbox" .checked=${this._config.optimize_data === true} @change=${(event) => this._updateBoolean('optimize_data', event.target.checked)}>Optimize data for the visible resolution</label>
        <div class="hint">Uses pixel-aware min/max reduction and Recorder statistics when enabled.</div>
      </div>

      <div class="section">
        <div class="header"><h3>Left axis</h3></div>
        ${this._renderAxis('left', this._config.left_axis)}
      </div>

      <div class="section">
        <div class="header">
          <h3>Right axis</h3>
          ${this._config.right_axis
            ? b`<button class="danger" @click=${this._removeRightAxis}>Remove axis</button>`
            : b`<button @click=${this._enableRightAxis}>Add axis</button>`}
        </div>
        ${this._config.right_axis ? this._renderAxis('right', this._config.right_axis) : b`<div class="empty">Optional secondary vertical axis.</div>`}
      </div>

      <div class="section">
        <div class="header"><h3>Hidden axis</h3></div>
        <div class="hidden-axis-fields">
          <label>Minimum<input type="number" step="any" .value=${String(this._config.hidden_axis?.min ?? 0)} @change=${(event) => this._updateAxis('hidden', 'min', event.target.value)}></label>
          <label>Maximum<input type="number" step="any" .value=${String(this._config.hidden_axis?.max ?? 1)} @change=${(event) => this._updateAxis('hidden', 'max', event.target.value)}></label>
        </div>
        <div class="hint">This scale is available to traces but is never drawn on the graph.</div>
      </div>

      <div class="section">
        <div class="header">
          <h3>Entities</h3>
          <button @click=${this._addEntity}>Add entity</button>
        </div>
        ${this._config.entities.length
          ? this._config.entities.map((entry, index) => this._renderEntity(entry, index))
          : b`<div class="empty">Add at least one numeric or boolean entity.</div>`}
      </div>
    `;
  }
}

if (!customElements.get('mo-graph-editor')) customElements.define('mo-graph-editor', MoGraphEditor);

const Y_TICK_COUNT = 5;
const PREFETCH_WINDOWS = 1;
const PREFETCH_THRESHOLD = 0.5;
const FUTURE_PADDING_FRACTION = 0.1;
const AXIS_EDGE_PADDING = 4;
const AXIS_TITLE_LABEL_GAP = 8;
const AXIS_TICK_GAP = 8;
const DEFAULT_CURSOR_VALUE_GAP = 30;
const CURSOR_VALUE_EXTRA_GAP = 10;
let graphId = 0;

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function isBooleanEntity(entityId, state) {
  if (isBooleanState$1(state?.state)) return true;
  return ['binary_sensor', 'input_boolean', 'switch'].includes(entityId.split('.')[0]);
}

function distributeLabels(entries, top, bottom, gap = 14) {
  if (!entries.length) return entries;
  const sorted = entries.map((entry) => ({ ...entry, labelY: clamp(entry.y, top, bottom) }))
    .sort((left, right) => left.labelY - right.labelY);
  for (let index = 1; index < sorted.length; index += 1) {
    sorted[index].labelY = Math.max(sorted[index].labelY, sorted[index - 1].labelY + gap);
  }
  if (sorted.at(-1).labelY > bottom) {
    sorted.at(-1).labelY = bottom;
    for (let index = sorted.length - 2; index >= 0; index -= 1) {
      sorted[index].labelY = Math.min(sorted[index].labelY, sorted[index + 1].labelY - gap);
    }
  }
  if (sorted[0].labelY < top) {
    const shift = top - sorted[0].labelY;
    sorted.forEach((entry) => { entry.labelY += shift; });
  }
  return sorted;
}

class MoGraph extends i$2 {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _history: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _size: { state: true },
    _durationMs: { state: true },
    _viewEnd: { state: true },
    _followNow: { state: true },
    _cursorTime: { state: true },
    _axisMetrics: { state: true },
    _statisticsRanges: { state: true },
    _cursorValueGap: { state: true },
  };

  static styles = graphStyle;

  static async getConfigElement() {
    return document.createElement('mo-graph-editor');
  }

  constructor() {
    super();
    this._history = {};
    this._statisticsRanges = {};
    this._statisticsEntities = new Set();
    this._cursorValueGap = DEFAULT_CURSOR_VALUE_GAP;
    this._loading = false;
    this._error = undefined;
    this._size = { width: 600, height: 280 };
    this._durationMs = 24 * 60 * 60 * 1000;
    this._viewEnd = Date.now();
    this._followNow = true;
    this._cursorTime = undefined;
    this._cursorRatio = undefined;
    this._axisMetrics = {
      leftGutter: 0,
      leftTitleX: 20,
      rightGutter: 0,
      rightTitleInset: 20,
    };
    this._requestVersion = 0;
    this._historyStarted = false;
    this._loadedStart = undefined;
    this._loadedEnd = undefined;
    this._loadedResolutionMs = undefined;
    this._clipId = `mo-graph-clip-${++graphId}`;
  }

  setConfig(config) {
    const normalized = normalizeGraphConfig(config);
    this._requestVersion += 1;
    const resetWindow = !this.config || normalized.timeWindowMs !== this.config.timeWindowMs;
    this.config = normalized;
    if (resetWindow) {
      this._durationMs = normalized.timeWindowMs;
      this._viewEnd = Date.now();
      this._followNow = true;
      this._cursorTime = undefined;
      this._cursorRatio = undefined;
    }
    this._loadedStart = undefined;
    this._loadedEnd = undefined;
    this._loadedResolutionMs = undefined;
    this._statisticsRanges = {};
    this._statisticsEntities = new Set();
    this._historyStarted = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._clockTimer = window.setInterval(() => this._advanceLiveWindow(), 30000);
    if (this.hasUpdated) queueMicrotask(() => this._observeStage());
  }

  firstUpdated() {
    this._observeStage();
    this._observeAxes();
  }

  _observeStage() {
    const stage = this.renderRoot.querySelector('.graph-stage');
    if (!stage) return;
    const updateSize = (width, height) => {
      const roundedWidth = Math.round(width);
      const roundedHeight = Math.round(height);
      if (
        roundedWidth > 0
        && roundedHeight > 0
        && (roundedWidth !== this._size.width || roundedHeight !== this._size.height)
      ) {
        this._size = { width: roundedWidth, height: roundedHeight };
      }
    };
    const bounds = stage.getBoundingClientRect();
    updateSize(bounds.width, bounds.height);
    this._resizeObserver?.disconnect();
    this._resizeObserver = new ResizeObserver(([entry]) => {
      updateSize(entry.contentRect.width, entry.contentRect.height);
    });
    this._resizeObserver.observe(stage);
  }

  disconnectedCallback() {
    this._resizeObserver?.disconnect();
    this._axisResizeObserver?.disconnect();
    window.clearInterval(this._clockTimer);
    super.disconnectedCallback();
  }

  updated(changedProperties) {
    const oldHass = changedProperties.get('hass');
    if (changedProperties.has('hass') && oldHass && this._historyStarted && this._followNow) {
      this._ingestLiveStates(oldHass);
    }
    if (
      (changedProperties.has('hass') || changedProperties.has('config'))
      && this.hass
      && this.config
      && !this._historyStarted
    ) {
      this._historyStarted = true;
      this._ensureHistory(true);
    }
    this._measureAxes();
    this._measureCursorValueGap();
    if (changedProperties.has('config')) this._observeAxes();
    if (
      (changedProperties.has('_size') || changedProperties.has('_axisMetrics'))
      && this._historyStarted
      && !this._loading
      && !this._hasLoadedRange()
    ) {
      this._ensureHistory();
    }
  }

  shouldUpdate(changedProperties) {
    if (!changedProperties.has('hass') || changedProperties.size > 1) return true;
    const oldHass = changedProperties.get('hass');
    if (!oldHass || !this.config) return true;
    return this.config.entities.some(({ entity }) => oldHass.states?.[entity] !== this.hass?.states?.[entity]);
  }

  get _viewStart() {
    return this._viewEnd - this._durationMs;
  }

  get _futurePaddingMs() {
    return this._followNow ? this._durationMs * FUTURE_PADDING_FRACTION : 0;
  }

  get _axisDurationMs() {
    return this._durationMs + this._futurePaddingMs;
  }

  get _isAtPresent() {
    return this._followNow;
  }

  get _plotWidth() {
    const layout = this._layout;
    return Math.max(1, layout.right - layout.left);
  }

  get _targetResolutionMs() {
    return this._durationMs / this._plotWidth;
  }

  get _statisticsPeriod() {
    return this.config?.optimize_data
      ? chooseStatisticsPeriod(this._targetResolutionMs)
      : undefined;
  }

  get _desiredResolutionMs() {
    if (!this.config?.optimize_data) return 0;
    return this._statisticsPeriod?.milliseconds ?? this._targetResolutionMs;
  }

  get _layout() {
    const width = Math.max(240, this._size.width);
    const height = Math.max(120, this._size.height);
    const compact = width < 500;
    const left = Math.max(compact ? 76 : 88, this._axisMetrics.leftGutter);
    const rightMargin = this.config?.right_axis
      ? Math.max(compact ? 76 : 88, this._axisMetrics.rightGutter)
      : 16;
    const right = width - rightMargin;
    const top = 12;
    const bottom = Math.max(top + 40, height - 40);
    return {
      width,
      height,
      left,
      right: Math.max(left + 40, right),
      top,
      bottom,
      leftTitleX: this._axisMetrics.leftTitleX,
      rightTitleX: width - this._axisMetrics.rightTitleInset,
    };
  }

  _measureAxes() {
    const textWidth = (selector) => Math.max(0, ...[...this.renderRoot.querySelectorAll(selector)]
      .map((element) => element.getComputedTextLength?.() ?? 0)
      .filter(Number.isFinite));
    const titleThickness = (selector) => {
      const title = this.renderRoot.querySelector(selector);
      const height = title?.getBBox?.().height ?? 0;
      return Number.isFinite(height) ? height : 0;
    };
    const leftTitleThickness = titleThickness('.left-axis-title');
    if (!leftTitleThickness) return;
    const leftTitleX = AXIS_EDGE_PADDING + (leftTitleThickness / 2);
    const leftGutter = leftTitleX
      + (leftTitleThickness / 2)
      + AXIS_TITLE_LABEL_GAP
      + textWidth('.left-axis-label')
      + AXIS_TICK_GAP;
    const rightTitleThickness = titleThickness('.right-axis-title');
    const rightTitleInset = rightTitleThickness
      ? AXIS_EDGE_PADDING + (rightTitleThickness / 2)
      : 20;
    const rightGutter = rightTitleThickness
      ? rightTitleInset
        + (rightTitleThickness / 2)
        + AXIS_TITLE_LABEL_GAP
        + textWidth('.right-axis-label')
        + AXIS_TICK_GAP
      : 0;
    const next = {
      leftGutter: Math.ceil(leftGutter),
      leftTitleX: Math.ceil(leftTitleX),
      rightGutter: Math.ceil(rightGutter),
      rightTitleInset: Math.ceil(rightTitleInset),
    };
    if (Object.keys(next).some((key) => next[key] !== this._axisMetrics[key])) {
      this._axisMetrics = next;
    }
  }

  _observeAxes() {
    this._axisResizeObserver ??= new ResizeObserver(() => this._measureAxes());
    this._axisResizeObserver.disconnect();
    this.renderRoot.querySelectorAll('.axis-label, .axis-title')
      .forEach((element) => this._axisResizeObserver.observe(element));
  }

  _measureCursorValueGap() {
    const heights = [...this.renderRoot.querySelectorAll('.cursor-value-label')]
      .map((element) => element.getBBox?.().height ?? 0)
      .filter((height) => Number.isFinite(height) && height > 0);
    if (!heights.length) return;
    const next = Math.ceil(Math.max(...heights) + CURSOR_VALUE_EXTRA_GAP);
    if (next !== this._cursorValueGap) this._cursorValueGap = next;
  }

  _hasLoadedRange(startTime = this._viewStart, endTime = this._viewEnd) {
    return Number.isFinite(this._loadedStart)
      && Number.isFinite(this._loadedEnd)
      && Number.isFinite(this._loadedResolutionMs)
      && this._loadedStart <= startTime
      && this._loadedEnd >= endTime
      && this._loadedResolutionMs <= this._desiredResolutionMs;
  }

  _needsPrefetch() {
    if (!this._hasLoadedRange()) return false;
    const threshold = this._durationMs * PREFETCH_THRESHOLD;
    const leftRemaining = this._viewStart - this._loadedStart;
    const rightRemaining = this._loadedEnd - this._viewEnd;
    return leftRemaining < threshold || (!this._followNow && rightRemaining < threshold);
  }

  _ensureHistory(force = false) {
    const covered = !force && this._hasLoadedRange();
    if (!covered) {
      this._loadHistory(false);
    } else {
      this._loading = false;
      this._error = undefined;
      if (this._needsPrefetch()) this._loadHistory(true);
    }
  }

  async _loadHistory(background = false) {
    if (!this.hass || !this.config) return;
    const version = ++this._requestVersion;
    const entityIds = this.config.entities.map(({ entity }) => entity);
    const booleanEntityIds = entityIds.filter((entityId) => (
      isBooleanEntity(entityId, this.hass.states?.[entityId])
    ));
    const startTime = this._viewStart - (this._durationMs * PREFETCH_WINDOWS);
    const endTime = Math.min(Date.now(), this._viewEnd + (this._durationMs * PREFETCH_WINDOWS));
    const statisticsPeriod = this._statisticsPeriod;
    const resolutionMs = this.config.optimize_data
      ? statisticsPeriod?.milliseconds ?? this._targetResolutionMs
      : 0;
    this._loading = !background;
    if (!background) this._error = undefined;

    try {
      const result = await fetchOptimizedGraphHistory(
        this.hass,
        entityIds,
        startTime,
        endTime,
        statisticsPeriod?.period,
        booleanEntityIds,
      );
      if (version !== this._requestVersion) return;
      this._history = Object.fromEntries(entityIds.map((entityId) => [
        entityId,
        decimateMinMax(
          result.history[entityId] ?? [],
          booleanEntityIds.includes(entityId) ? 0 : resolutionMs,
        ),
      ]));
      this._statisticsRanges = Object.fromEntries(entityIds.map((entityId) => [
        entityId,
        decimateRanges(result.ranges[entityId] ?? [], resolutionMs),
      ]));
      this._statisticsEntities = new Set(result.statisticsIds);
      this._loadedStart = startTime;
      this._loadedEnd = endTime;
      this._loadedResolutionMs = resolutionMs;
      this._error = undefined;
    } catch (error) {
      if (version !== this._requestVersion) return;
      if (!background) {
        this._error = error instanceof Error ? error.message : String(error);
      }
    } finally {
      if (version === this._requestVersion) this._loading = false;
    }
  }

  _shiftWindow(fraction) {
    const requestedEnd = this._viewEnd + (this._durationMs * fraction);
    const now = Date.now();
    this._followNow = requestedEnd >= now;
    this._viewEnd = this._followNow ? now : requestedEnd;
    this._syncCursorTime();
    this._ensureHistory();
  }

  _changeDuration(factor) {
    const duration = clamp(this._durationMs * factor, MIN_WINDOW_MS, MAX_WINDOW_MS);
    if (duration === this._durationMs) return;
    const wasAtPresent = this._isAtPresent;
    const center = this._viewEnd - (this._durationMs / 2);
    this._durationMs = duration;
    this._followNow = wasAtPresent;
    this._viewEnd = wasAtPresent ? Date.now() : Math.min(Date.now(), center + (duration / 2));
    this._syncCursorTime();
    this._ensureHistory();
  }

  _resetView() {
    this._durationMs = this.config.timeWindowMs;
    this._viewEnd = Date.now();
    this._followNow = true;
    this._cursorTime = undefined;
    this._cursorRatio = undefined;
    this._ensureHistory();
  }

  _eventSvgX(event) {
    const svgElement = event.currentTarget?.ownerSVGElement
      ?? this.renderRoot.querySelector('.graph-svg');
    const bounds = svgElement?.getBoundingClientRect();
    if (!bounds?.width) return undefined;
    return ((event.clientX - bounds.left) / bounds.width) * this._layout.width;
  }

  _pointerDown(event) {
    if (event.button != null && event.button !== 0) return;
    const x = this._eventSvgX(event);
    if (!Number.isFinite(x)) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    this._drag = {
      pointerId: event.pointerId,
      startX: x,
      currentX: x,
      baseViewEnd: this._viewEnd,
      baseFollowNow: this._followNow,
      axisDuration: this._axisDurationMs,
      hasDragged: false,
    };
  }

  _pointerMove(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    const x = this._eventSvgX(event);
    if (!Number.isFinite(x)) return;
    this._drag.currentX = x;
    const difference = x - this._drag.startX;
    if (!this._drag.hasDragged && Math.abs(difference) < 6) return;
    this._drag.hasDragged = true;
    const plotWidth = this._layout.right - this._layout.left;
    const requestedEnd = this._drag.baseViewEnd
      - ((difference / plotWidth) * this._drag.axisDuration);
    const now = Date.now();
    this._followNow = requestedEnd >= now;
    this._viewEnd = this._followNow ? now : requestedEnd;
    this._syncCursorTime();
  }

  _pointerUp(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    const drag = this._drag;
    this._drag = undefined;
    if (drag.hasDragged) {
      this._ensureHistory();
      return;
    }
    const plotWidth = this._layout.right - this._layout.left;
    const traceEndX = this._x(this._viewEnd, this._layout);
    const x = clamp(drag.currentX, this._layout.left, traceEndX);
    this._cursorRatio = (x - this._layout.left) / plotWidth;
    this._syncCursorTime();
  }

  _pointerCancel(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    if (this._drag.hasDragged) {
      this._viewEnd = this._drag.baseViewEnd;
      this._followNow = this._drag.baseFollowNow;
      this._syncCursorTime();
    }
    this._drag = undefined;
  }

  _pointsAroundRange(points, startTime, endTime) {
    const visible = [];
    let preceding;
    let following;
    for (const point of points) {
      if (point.time < startTime) {
        preceding = point;
      } else if (point.time <= endTime) {
        visible.push(point);
      } else {
        following = point;
        break;
      }
    }
    if (preceding) visible.unshift(preceding);
    if (following) visible.push(following);
    return visible;
  }

  _displaySeries(layout) {
    const renderResolutionMs = this.config.optimize_data
      ? this._durationMs / Math.max(1, layout.right - layout.left)
      : 0;
    return this.config.entities.map((entry) => {
      let points = mergeCurrentState(
        this._history[entry.entity] ?? [],
        this.hass?.states?.[entry.entity],
        this._viewStart,
        this._viewEnd,
      );
      const currentState = this._followNow && this._statisticsEntities.has(entry.entity)
        ? statePoint(this.hass?.states?.[entry.entity])
        : undefined;
      if (currentState?.value != null) {
        points = points.filter((point) => point.time < this._viewEnd);
        points.push({ time: this._viewEnd, value: currentState.value });
      }
      const lastPoint = points.at(-1);
      if (lastPoint?.value != null && lastPoint.time < this._viewEnd) {
        points = [...points, { time: this._viewEnd, value: lastPoint.value }];
      }
      const cursorPoints = this._pointsAroundRange(points, this._viewStart, this._viewEnd);
      const isBoolean = isBooleanEntity(entry.entity, this.hass?.states?.[entry.entity])
        || cursorPoints.some((point) => point.isBoolean);
      const ranges = (this._statisticsRanges[entry.entity] ?? [])
        .filter((range) => range.time >= this._viewStart && range.time <= this._viewEnd);
      return {
        ...entry,
        isBoolean,
        cursorPoints,
        points: isBoolean ? cursorPoints : decimateMinMax(cursorPoints, renderResolutionMs),
        ranges: decimateRanges(ranges, renderResolutionMs),
      };
    });
  }

  _prunedPoints(points, startTime) {
    const kept = points.filter((point) => point.time >= startTime);
    const preceding = [...points].reverse().find((point) => point.time < startTime);
    if (preceding) kept.unshift({ ...preceding, time: startTime });
    return kept;
  }

  _ingestLiveStates(oldHass) {
    const now = Date.now();
    const startTime = now - (this._durationMs * (PREFETCH_WINDOWS + 1));
    let changed = false;
    const history = { ...this._history };
    for (const { entity } of this.config.entities) {
      if (oldHass.states?.[entity] === this.hass?.states?.[entity]) continue;
      const points = mergeCurrentState(
        history[entity] ?? [],
        this.hass?.states?.[entity],
        startTime,
        now,
      );
      const prunedPoints = this._prunedPoints(points, startTime);
      history[entity] = isBooleanEntity(entity, this.hass?.states?.[entity])
        || prunedPoints.some((point) => point.isBoolean)
        ? prunedPoints
        : decimateMinMax(prunedPoints, this._loadedResolutionMs ?? this._targetResolutionMs);
      changed = true;
    }
    this._viewEnd = now;
    this._syncCursorTime();
    if (Number.isFinite(this._loadedStart)) this._loadedStart = Math.max(this._loadedStart, startTime);
    if (Number.isFinite(this._loadedEnd)) this._loadedEnd = now;
    if (changed) this._history = history;
  }

  _advanceLiveWindow() {
    if (!this._followNow || !this.config || this._drag) return;
    const now = Date.now();
    const startTime = now - (this._durationMs * (PREFETCH_WINDOWS + 1));
    this._viewEnd = now;
    this._syncCursorTime();
    if (Number.isFinite(this._loadedStart)) this._loadedStart = Math.max(this._loadedStart, startTime);
    if (Number.isFinite(this._loadedEnd)) this._loadedEnd = now;
    this._history = Object.fromEntries(
      Object.entries(this._history).map(([entity, points]) => [
        entity,
        decimateMinMax(
          this._prunedPoints(points, startTime),
          this._loadedResolutionMs ?? this._targetResolutionMs,
        ),
      ])
    );
  }

  _x(time, layout) {
    return layout.left + ((time - this._viewStart) / this._axisDurationMs) * (layout.right - layout.left);
  }

  _syncCursorTime() {
    this._cursorTime = Number.isFinite(this._cursorRatio)
      ? this._viewStart + (this._cursorRatio * this._axisDurationMs)
      : undefined;
  }

  _toggleCursor() {
    if (Number.isFinite(this._cursorRatio)) {
      this._cursorRatio = undefined;
      this._cursorTime = undefined;
      return;
    }
    this._cursorRatio = 0.5;
    this._syncCursorTime();
  }

  _y(value, axis, layout) {
    return layout.bottom - ((value - axis.min) / (axis.max - axis.min)) * (layout.bottom - layout.top);
  }

  _axisFor(entry) {
    if (entry.axis === 'right') return this.config.right_axis;
    if (entry.axis === 'hidden') return this.config.hidden_axis;
    return this.config.left_axis;
  }

  _formatNumber(value, axis) {
    const range = Math.abs(axis.max - axis.min);
    const maximumFractionDigits = range < 1 ? 3 : range < 10 ? 2 : range < 100 ? 1 : 0;
    return new Intl.NumberFormat(this.hass?.locale?.language, { maximumFractionDigits }).format(value);
  }

  _formatValue(value, axis) {
    const number = this._formatNumber(value, axis);
    return axis.unit ? `${number} ${axis.unit}` : number;
  }

  _formatTime(time, includeDate = false, includeTime = true) {
    const date = new Date(time);
    const parts = [];
    if (includeDate) {
      const dateParts = new Intl.DateTimeFormat(this.hass?.locale?.language, {
        day: '2-digit',
        month: 'short',
      }).formatToParts(date);
      const day = dateParts.find((part) => part.type === 'day')?.value ?? '';
      const rawMonth = dateParts.find((part) => part.type === 'month')?.value ?? '';
      const month = rawMonth ? `${rawMonth[0].toUpperCase()}${rawMonth.slice(1)}` : '';
      parts.push(`${day} ${month}`.trim());
    }
    if (includeTime) {
      parts.push(new Intl.DateTimeFormat(this.hass?.locale?.language, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }).format(date));
    }
    return parts.join(' ');
  }

  _path(points, axis, layout, step = false) {
    let drawing = false;
    return points.map((point) => {
      if (point.value == null) {
        if (step) drawing = false;
        return '';
      }
      const x = this._x(point.time, layout).toFixed(2);
      const y = this._y(point.value, axis, layout).toFixed(2);
      const command = drawing ? (step ? `H${x} V${y}` : `L${x},${y}`) : `M${x},${y}`;
      drawing = true;
      return command;
    }).join(' ');
  }

  _areaPath(points, axis, layout, step = false) {
    const numericPoints = points.filter((point) => point.value != null);
    if (numericPoints.length < 2) return '';
    const first = numericPoints[0];
    const last = numericPoints.at(-1);
    const line = numericPoints.map((point, index) => {
      const x = this._x(point.time, layout).toFixed(2);
      const y = this._y(point.value, axis, layout).toFixed(2);
      if (index === 0) return `M${x},${y}`;
      return step ? `H${x} V${y}` : `L${x},${y}`;
    }).join(' ');
    return `${line} L${this._x(last.time, layout).toFixed(2)},${layout.bottom} L${this._x(first.time, layout).toFixed(2)},${layout.bottom} Z`;
  }

  _statisticsRangePath(ranges, axis, layout) {
    if (ranges.length < 2) return '';
    const upper = ranges.map((range, index) => {
      const command = index === 0 ? 'M' : 'L';
      return `${command}${this._x(range.time, layout).toFixed(2)},${this._y(range.max, axis, layout).toFixed(2)}`;
    }).join(' ');
    const lower = [...ranges].reverse().map((range) => (
      `L${this._x(range.time, layout).toFixed(2)},${this._y(range.min, axis, layout).toFixed(2)}`
    )).join(' ');
    return `${upper} ${lower} Z`;
  }

  _pointAtTime(points, time, step = false) {
    let previous;
    for (const point of points) {
      if (point.value == null) continue;
      if (point.time === time) return point;
      if (point.time > time) {
        if (!previous) return undefined;
        if (step) return { time, value: previous.value };
        const fraction = (time - previous.time) / (point.time - previous.time);
        return {
          time,
          value: previous.value + fraction * (point.value - previous.value),
        };
      }
      previous = point;
    }
    return previous?.time === time ? previous : undefined;
  }

  _renderAxes(layout) {
    const verticalTicks = Array.from({ length: Y_TICK_COUNT }, (_, index) => index / (Y_TICK_COUNT - 1));
    const plotWidth = layout.right - layout.left;
    const timeTickCount = clamp(Math.floor(plotWidth / 140) + 1, 3, 5);
    const timeTicks = Array.from({ length: timeTickCount }, (_, index) => index / (timeTickCount - 1));
    return w`
      ${verticalTicks.map((fraction) => {
        const y = layout.bottom - fraction * (layout.bottom - layout.top);
        const leftValue = this.config.left_axis.min
          + fraction * (this.config.left_axis.max - this.config.left_axis.min);
        const rightValue = this.config.right_axis
          ? this.config.right_axis.min + fraction * (this.config.right_axis.max - this.config.right_axis.min)
          : undefined;
        return w`
          <line class="grid-line" x1=${layout.left} y1=${y} x2=${layout.right} y2=${y}></line>
          <text class="axis-label left-axis-label" x=${layout.left - AXIS_TICK_GAP} y=${y + 6} text-anchor="end">${this._formatValue(leftValue, this.config.left_axis)}</text>
          ${this.config.right_axis ? w`
            <text class="axis-label right-axis-label" x=${layout.right + AXIS_TICK_GAP} y=${y + 6}>${this._formatValue(rightValue, this.config.right_axis)}</text>
          ` : A}
        `;
      })}
      ${timeTicks.map((fraction, index) => {
        const x = layout.left + fraction * (layout.right - layout.left);
        const time = this._viewStart + fraction * this._axisDurationMs;
        const datesOnly = this._durationMs > 7 * 24 * 60 * 60 * 1000;
        const includeDate = datesOnly
          || this._durationMs > 24 * 60 * 60 * 1000
          || index === 0;
        return w`
          <line class="grid-line" x1=${x} y1=${layout.top} x2=${x} y2=${layout.bottom}></line>
          <text class="time-label" x=${x} y=${layout.bottom + 28} text-anchor=${fraction === 0 ? 'start' : fraction === 1 ? 'end' : 'middle'}>${this._formatTime(time, includeDate, !datesOnly)}</text>
        `;
      })}
      <text class="axis-title left-axis-title" x=${layout.leftTitleX} y=${(layout.top + layout.bottom) / 2} text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${layout.leftTitleX} ${(layout.top + layout.bottom) / 2})">${this.config.left_axis.name}</text>
      ${this.config.right_axis ? w`
        <text class="axis-title right-axis-title" x=${layout.rightTitleX} y=${(layout.top + layout.bottom) / 2} text-anchor="middle" dominant-baseline="middle" transform="rotate(90 ${layout.rightTitleX} ${(layout.top + layout.bottom) / 2})">${this.config.right_axis.name}</text>
      ` : A}
    `;
  }

  _renderLatestLabels(series, layout) {
    const entries = series.map((entry) => {
      const point = [...entry.points].reverse().find((candidate) =>
        candidate.time <= this._viewEnd && candidate.value != null
      );
      if (!point) return undefined;
      const axis = this._axisFor(entry);
      const y = this._y(point.value, axis, layout);
      if (y < layout.top || y > layout.bottom) return undefined;
      return { entry, point, x: this._x(point.time, layout), y };
    }).filter(Boolean);

    return distributeLabels(entries, layout.top + 7, layout.bottom - 3).map(({ entry, point, x, y, labelY }) => {
      const axis = this._axisFor(entry);
      const labelX = x + 8;
      return w`
        ${Math.abs(labelY - y) > 2 ? w`<line x1=${x} y1=${y} x2=${labelX} y2=${labelY} stroke=${entry.color} opacity=".55"></line>` : A}
        <circle cx=${x} cy=${y} r=${Math.max(2.5, entry.line_width + 1)} fill=${entry.color}></circle>
        <text class="value-label" x=${labelX} y=${labelY + 6} text-anchor="start" fill=${entry.color}>${this._formatValue(point.value, axis)}</text>
      `;
    });
  }

  _renderCursor(series, layout) {
    if (!Number.isFinite(this._cursorTime)) return A;
    const x = this._x(this._cursorTime, layout);
    const entries = series.map((entry) => {
      const point = this._pointAtTime(entry.cursorPoints, this._cursorTime, entry.isBoolean);
      if (!point) return undefined;
      const axis = this._axisFor(entry);
      const y = this._y(point.value, axis, layout);
      if (y < layout.top || y > layout.bottom) return undefined;
      return { entry, point, y };
    }).filter(Boolean);
    const placeLeft = x > (layout.left + layout.right) / 2;
    const labelX = placeLeft ? x - 8 : x + 8;
    const edgeInset = Math.ceil(this._cursorValueGap / 2);
    return w`
      <line class="cursor-line" x1=${x} y1=${layout.top} x2=${x} y2=${layout.bottom}></line>
      ${distributeLabels(
        entries,
        layout.top + edgeInset,
        layout.bottom - edgeInset,
        this._cursorValueGap,
      ).map(({ entry, point, y, labelY }) => {
        const axis = this._axisFor(entry);
        return w`
          ${Math.abs(labelY - y) > 2 ? w`<line x1=${x} y1=${y} x2=${labelX} y2=${labelY} stroke=${entry.color} opacity=".55"></line>` : A}
          <circle cx=${x} cy=${y} r="3.5" fill=${entry.color}></circle>
          <text class="value-label cursor-value-label" x=${labelX} y=${labelY + 6} text-anchor=${placeLeft ? 'end' : 'start'} fill=${entry.color}>${entry.name}: ${this._formatValue(point.value, axis)}</text>
        `;
      })}
      <text class="value-label cursor-time-label" x=${x} y=${layout.bottom + 28} text-anchor="middle" fill="var(--mo-graph-cursor-color, var(--primary-text-color))">${this._formatTime(this._cursorTime, true)}</text>
    `;
  }

  _renderGraph() {
    const layout = this._layout;
    const series = this._displaySeries(layout);
    const hasData = series.some((entry) =>
      this._pointAtTime(entry.cursorPoints, this._viewStart, entry.isBoolean)
      || entry.cursorPoints.some((point) =>
        point.time >= this._viewStart && point.time <= this._viewEnd && point.value != null
      )
    );
    const traceEndX = this._x(this._viewEnd, layout);
    return b`
      <svg class="graph-svg" viewBox="0 0 ${layout.width} ${layout.height}" preserveAspectRatio="none" role="img" aria-label="Entity history graph">
        <defs>
          <clipPath id=${this._clipId}>
            <rect x=${layout.left} y=${layout.top} width=${traceEndX - layout.left} height=${layout.bottom - layout.top}></rect>
          </clipPath>
        </defs>
        ${this._renderAxes(layout)}
        <g clip-path="url(#${this._clipId})">
          ${series.filter((entry) => entry.ranges.length > 1).map((entry) => w`
            <path
              class="statistics-range"
              d=${this._statisticsRangePath(entry.ranges, this._axisFor(entry), layout)}
              fill=${entry.color}
            ></path>
          `)}
          ${series.filter((entry) => entry.fill).map((entry) => w`
            <path
              class="series-area"
              d=${this._areaPath(entry.points, this._axisFor(entry), layout, entry.isBoolean)}
              fill=${entry.color}
            ></path>
          `)}
          ${series.map((entry) => {
            const axis = this._axisFor(entry);
            return w`
              <path
                class="series-line"
                d=${this._path(entry.points, axis, layout, entry.isBoolean)}
                stroke=${entry.color}
                stroke-width=${entry.line_width}
                stroke-dasharray=${entry.line_style === 'dashed' ? '8 6' : A}
              ></path>
            `;
          })}
        </g>
        ${hasData && !Number.isFinite(this._cursorTime) ? this._renderLatestLabels(series, layout) : A}
        ${this._renderCursor(series, layout)}
        ${!hasData && !this._loading && !this._error ? w`
          <text class="empty-label" x=${(layout.left + layout.right) / 2} y=${(layout.top + layout.bottom) / 2} text-anchor="middle">No numeric history in this period</text>
        ` : A}
        <rect
          class="plot-hit-area"
          x=${layout.left}
          y=${layout.top}
          width=${layout.right - layout.left}
          height=${layout.bottom - layout.top}
          @pointerdown=${this._pointerDown}
          @pointermove=${this._pointerMove}
          @pointerup=${this._pointerUp}
          @pointercancel=${this._pointerCancel}
        ></rect>
      </svg>
    `;
  }

  render() {
    if (!this.config || !this.hass) return A;
    return b`
      <ha-card>
        <div class="topbar">
          <div class="legend" aria-label="Graph legend">
            ${this.config.entities.map((entry) => b`
              <span class="legend-item">
                <svg class="legend-line" viewBox="0 0 32 10" aria-hidden="true">
                  ${entry.fill ? w`<rect class="legend-fill" x="1" y="5" width="30" height="5" fill=${entry.color}></rect>` : A}
                  <line x1="1" y1="5" x2="31" y2="5" stroke=${entry.color} stroke-width=${entry.line_width} stroke-dasharray=${entry.line_style === 'dashed' ? '8 6' : A}></line>
                </svg>
                <span>${entry.name}</span>
              </span>
            `)}
          </div>
          <div class="toolbar" aria-label="Graph navigation">
            <button class="control" type="button" title="Previous period" aria-label="Previous period" @click=${() => this._shiftWindow(-0.5)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <button class="control" type="button" title="Next period" aria-label="Next period" ?disabled=${this._isAtPresent} @click=${() => this._shiftWindow(0.5)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
            <button class="control" type="button" title="Shorter period" aria-label="Shorter period" ?disabled=${this._durationMs <= MIN_WINDOW_MS} @click=${() => this._changeDuration(0.5)}><ha-icon icon="mdi:magnify-plus-outline"></ha-icon></button>
            <span class="window-label">${formatWindow(this._durationMs)}</span>
            <button class="control" type="button" title="Longer period" aria-label="Longer period" ?disabled=${this._durationMs >= MAX_WINDOW_MS} @click=${() => this._changeDuration(2)}><ha-icon icon="mdi:magnify-minus-outline"></ha-icon></button>
            <button
              class="control ${Number.isFinite(this._cursorTime) ? 'active' : ''}"
              type="button"
              title=${Number.isFinite(this._cursorTime) ? 'Hide inspection cursor' : 'Show inspection cursor'}
              aria-label=${Number.isFinite(this._cursorTime) ? 'Hide inspection cursor' : 'Show inspection cursor'}
              aria-pressed=${String(Number.isFinite(this._cursorTime))}
              @click=${this._toggleCursor}
            ><ha-icon icon="mdi:cursor-default-click-outline"></ha-icon></button>
            <button class="control" type="button" title="Reset view" aria-label="Reset view" @click=${this._resetView}><ha-icon icon="mdi:restore"></ha-icon></button>
          </div>
        </div>
        <div class="graph-stage">
          ${this._renderGraph()}
          ${this._loading ? b`<div class="status">Loading history…</div>` : A}
          ${this._error ? b`<div class="status error" role="alert">${this._error}<button class="control retry" type="button" title="Retry" aria-label="Retry" @click=${() => this._ensureHistory(true)}><ha-icon icon="mdi:refresh"></ha-icon></button></div>` : A}
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, rows: 4, min_columns: 4, min_rows: 2 };
  }

  static getStubConfig(hass) {
    const numericEntities = Object.entries(hass?.states ?? {})
      .filter(([, state]) => Number.isFinite(Number(state.state)))
      .slice(0, 2);
    return {
      time_window: '24h',
      left_axis: { name: 'Value', min: 0, max: 100 },
      entities: numericEntities.length
        ? numericEntities.map(([entity], index) => ({ entity, axis: 'left', color: ['#FFC107', '#03A9F4'][index] }))
        : [{ entity: 'sensor.example', name: 'Example', axis: 'left', color: '#FFC107' }],
    };
  }
}

if (!customElements.get('mo-graph')) customElements.define('mo-graph', MoGraph);

const MODULE_KEY = Symbol.for('morgana-cards.sections-background');
const STYLE_ID = 'mo-sections-background-style';
const SECTION_VIEW_TAG = 'HUI-SECTIONS-VIEW';
const viewStates = new WeakMap();

const styleText = `
  :host .wrapper {
    padding: 0
      var(--mo-sections-column-gap_right, var(--column-gap))
      0
      var(--mo-sections-column-gap_left, var(--column-gap));
    background: var(--mo-sections-rest-background, var(--primary-background-color, transparent));
  }

  :host .container {
    padding:
      var(--mo-sections-row-gap_top, var(--row-gap))
      0
      var(--mo-sections-row-gap_bottom, var(--row-gap));
  }

  .content {
    position: relative;
    isolation: isolate;
    background: transparent;
  }

  .content::before {
    content: '';
    position: absolute;
    z-index: 0;
    grid-column: 1 / 2;
    inset-block-start: calc(-1 * var(--mo-sections-outer-top, 0px));
    inset-block-end: calc(-1 * var(--mo-sections-outer-bottom, 0px));
    inset-inline-start: calc(-1 * var(--mo-sections-outer-start, 0px));
    inset-inline-end: 0;
    pointer-events: none;
    background: var(
      --mo-sections-first-column-background,
      var(--mo-sections-rest-background, var(--primary-background-color, transparent))
    );
  }

  .content > .section {
    position: relative;
    z-index: 1;
  }
`;

function updateOuterOffsets(view, root) {
  const state = viewStates.get(view);
  if (!state || state.root !== root || !view.isConnected) return;

  const wrapperRect = state.wrapper.getBoundingClientRect();
  const contentRect = state.content.getBoundingClientRect();
  const direction = getComputedStyle(state.wrapper).direction;
  const offsets = {
    '--mo-sections-outer-top': Math.max(0, contentRect.top - wrapperRect.top),
    '--mo-sections-outer-bottom': Math.max(0, wrapperRect.bottom - contentRect.bottom),
    '--mo-sections-outer-start': Math.max(0, direction === 'rtl'
      ? wrapperRect.right - contentRect.right
      : contentRect.left - wrapperRect.left),
  };

  for (const [property, value] of Object.entries(offsets)) {
    const cssValue = `${value}px`;
    if (state.content.style.getPropertyValue(property) !== cssValue) {
      state.content.style.setProperty(property, cssValue);
    }
  }
}

function prepareView(view, root) {
  const wrapper = root.querySelector('.wrapper');
  const content = root.querySelector('.content');
  if (!wrapper || !content) return;

  let state = viewStates.get(view);
  if (!state || state.wrapper !== wrapper || state.content !== content) {
    state?.resizeObserver.disconnect();
    state = {
      root,
      wrapper,
      content,
      resizeObserver: new ResizeObserver(() => updateOuterOffsets(view, root)),
    };
    state.resizeObserver.observe(wrapper);
    state.resizeObserver.observe(content);
    viewStates.set(view, state);
  }

  updateOuterOffsets(view, root);
}

function installStyle(view) {
  const root = view.shadowRoot;
  if (!root || !root.querySelector('.content')) return;

  prepareView(view, root);
  if (root.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = styleText;
  root.append(style);
}

function initializeSectionsBackground() {
  if (window[MODULE_KEY]) return;

  const observedRoots = new WeakMap();
  const pendingViews = new WeakSet();

  const observeRoot = (root) => {
    if (observedRoots.has(root)) return;

    const observer = new MutationObserver((records) => {
      if (root instanceof ShadowRoot && root.host.tagName === SECTION_VIEW_TAG) {
        installStyle(root.host);
      }
      for (const record of records) {
        for (const node of record.addedNodes) scanTree(node);
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    observedRoots.set(root, observer);
  };

  const waitForShadowRoot = (view) => {
    if (view.shadowRoot) {
      observeRoot(view.shadowRoot);
      installStyle(view);
      return;
    }
    if (pendingViews.has(view)) return;
    pendingViews.add(view);

    const delays = [0, 50, 200, 1000, 3000];
    const retry = (index) => {
      if (!view.isConnected) {
        pendingViews.delete(view);
        return;
      }
      if (view.shadowRoot) {
        pendingViews.delete(view);
        observeRoot(view.shadowRoot);
        installStyle(view);
        return;
      }
      if (index < delays.length) {
        window.setTimeout(() => retry(index + 1), delays[index]);
      } else {
        pendingViews.delete(view);
      }
    };
    customElements.whenDefined('hui-sections-view').then(() => retry(0));
  };

  function scanTree(node) {
    if (!(node instanceof Document || node instanceof DocumentFragment || node instanceof Element)) return;

    if (node instanceof Element && node.tagName === SECTION_VIEW_TAG) waitForShadowRoot(node);
    if (node.shadowRoot) {
      observeRoot(node.shadowRoot);
      scanTree(node.shadowRoot);
    }

    for (const element of node.querySelectorAll?.('*') ?? []) {
      if (element.tagName === SECTION_VIEW_TAG) waitForShadowRoot(element);
      if (element.shadowRoot) {
        observeRoot(element.shadowRoot);
        scanTree(element.shadowRoot);
      }
    }
  }

  window[MODULE_KEY] = { scan: () => scanTree(document) };
  observeRoot(document);
  scanTree(document);

  let navigationScanPending = false;
  const scheduleScan = () => {
    if (navigationScanPending) return;
    navigationScanPending = true;
    window.requestAnimationFrame(() => {
      navigationScanPending = false;
      scanTree(document);
    });
  };
  window.addEventListener('location-changed', scheduleScan);
  window.addEventListener('resize', scheduleScan);
  document.addEventListener('fullscreenchange', scheduleScan);
  document.addEventListener('webkitfullscreenchange', scheduleScan);
}

initializeSectionsBackground();

window.customCards = window.customCards || [];

if (!window.customCards.some(
  card => card.type === 'mo-control-card'
)) {
  window.customCards.push({
    type: 'mo-control-card',
    name: 'Morgana Control',
    description: 'Configurable interactive control.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-grid'
)) {
  window.customCards.push({
    type: 'mo-grid',
    name: 'Morgana Grid',
    description: 'Transparent CSS Grid container for Lovelace cards.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-text'
)) {
  window.customCards.push({
    type: 'mo-text',
    name: 'Morgana Text',
    description: 'Text, icon, and entity state display.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-tabs'
)) {
  window.customCards.push({
    type: 'mo-tabs',
    name: 'Morgana Tabs',
    description: 'Tabbed container for Lovelace cards.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-window'
)) {
  window.customCards.push({
    type: 'mo-window',
    name: 'Morgana Window',
    description: 'Styled single-card container with a dashboard header.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-camera'
)) {
  window.customCards.push({
    type: 'mo-camera',
    name: 'Morgana Camera',
    description: 'Live camera stream with fullscreen viewing.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-picture'
)) {
  window.customCards.push({
    type: 'mo-picture',
    name: 'Morgana Picture',
    description: 'Transparent image-entity viewer.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-navbar'
)) {
  window.customCards.push({
    type: 'mo-navbar',
    name: 'Morgana Navbar',
    description: 'Vertical navigation menu driven by a numeric entity.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-graph'
)) {
  window.customCards.push({
    type: 'mo-graph',
    name: 'Morgana Graph',
    description: 'Interactive time-series graph with one or two fixed axes.',
    preview: true,
  });
}
