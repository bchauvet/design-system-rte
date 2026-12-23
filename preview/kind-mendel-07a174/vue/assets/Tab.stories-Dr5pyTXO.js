import{i as Lt,g as Mt,h as It,f as Rt}from"./keyboard-test.constants-CjCB-RJa.js";import{d as At,A as St,k as kt,o as g,c as W,F as re,a as M,m as ie,b as I,e as w,f as E,t as wt,g as O,n as q,j as R,p as A,u as Gt,w as ge,M as ue,s as ve,i as Ct,l as Ot,h as Bt}from"./iframe-BycyvtMk.js";import{b as Kt,a as _t,f as Ft}from"./testing.utils-DWJWtQDP.js";import{p as de}from"./animation-BebxwkA_.js";import{u as Vt,t as jt}from"./useSelectedIndicator-BMD9ij-h.js";import{_ as Dt,s as Ut}from"./Badge-BLaheDos.js";import{a as $t,_ as Yt}from"./DropdownItem-BlIhJXu6.js";import{_ as Ht}from"./Icon-CpCh9Xrb.js";import{_ as le}from"./IconButton-BVdD1FV5.js";import{g as Zt}from"./accessibility.utils-C4ZQHIjR.js";import{c as Xt,d as Jt,A as Qt,b as ea}from"./keyboard.constants-CQQ7178-.js";import{l as ta}from"./log-handlers-Dec9J-2e.js";import"./preload-helper-Dp1pzeXC.js";import"./Checkbox-Cg9MsYPD.js";import"./useContainerAttrs-DF0JyMzm.js";import"./Divider-BzDyUyLf.js";import"./Link-K3kUQ_IE.js";import"./link.constants-BsLDjXXg.js";import"./useFloatingPosition-D_JuK1wQ.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-DikmK8EA.js";import"./Overlay-BMYPA-sA.js";import"./common-button.constants-BqjF-dmT.js";import"./button-badge-Ddovu7m1.js";import"./IconButton.module-B9c4b2fx.js";const qt=(e,t,a)=>{if(!aa(e,t,a))return;const s=t.getBoundingClientRect(),o=e.getBoundingClientRect();if(a==="horizontal"){const d=t.scrollLeft+na(o,s);t.scrollTo({left:d,behavior:de()?"auto":"smooth"})}else{const d=t.scrollTop+oa(o,s);t.scrollTo({top:d,behavior:de()?"auto":"smooth"})}},aa=(e,t,a)=>{if(t&&e){const s=t.getBoundingClientRect(),o=e.getBoundingClientRect(),d=o.left<s.left,l=o.right>s.right,v=o.top<s.top,p=o.bottom>s.bottom;return a==="horizontal"?d||l:v||p}return!1},na=(e,t)=>{const a=e.left<t.left,s=e.right>t.right;return a?e.left-t.left:s?e.right-t.right:0},oa=(e,t)=>{const a=e.top<t.top,s=e.bottom>t.bottom;return a?e.top-t.top:s?e.bottom-t.bottom:0};qt.__docgenInfo={exportName:"scrollToSelectedTab",displayName:"scrollToSelectedTab",type:2,props:[{name:"accessKey",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"accessKeyLabel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"autocapitalize",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"dir",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"draggable",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hidden",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"inert",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"innerText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"lang",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"offsetHeight",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"offsetLeft",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"offsetParent",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent)",tags:[],required:!0,type:"Element",declarations:[],schema:{kind:"object",type:"Element"}},{name:"offsetTop",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"offsetWidth",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"outerText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"popover",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"spellcheck",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"title",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"translate",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"writingSuggestions",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"attachInternals",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attachInternals)",tags:[],required:!0,type:"() => ElementInternals",declarations:[],schema:{kind:"event",type:"(): ElementInternals"}},{name:"click",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/click)",tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"hidePopover",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover)",tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"showPopover",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/showPopover)",tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"togglePopover",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/togglePopover)",tags:[],required:!0,type:"(force?: boolean) => boolean",declarations:[],schema:{kind:"event",type:"(force?: boolean): boolean"}},{name:"addEventListener",global:!1,description:`
Appends an event listener for events whose type attribute value is type. The callback argument sets the callback that will be invoked when the event is dispatched.

The options argument sets listener-specific options. For compatibility this can be a boolean, in which case the method behaves exactly as if the value was specified as options's capture.

When set to true, options's capture prevents callback from being invoked when the event's eventPhase attribute value is BUBBLING_PHASE. When false (or not present), callback will not be invoked when event's eventPhase attribute value is CAPTURING_PHASE. Either way, callback will be invoked if event's eventPhase attribute value is AT_TARGET.

When set to true, options's passive indicates that the callback will not cancel the event by invoking preventDefault(). This is used to enable performance optimizations described in § 2.8 Observing event listeners.

When set to true, options's once indicates that the callback will only be invoked once after which the event listener will be removed.

If an AbortSignal is passed for options's signal, then the event listener will be removed when signal is aborted.

The event listener is appended to target's event listener list and is not appended if it has the same type, callback, and capture.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)
Appends an event listener for events whose type attribute value is type. The callback argument sets the callback that will be invoked when the event is dispatched.

The options argument sets listener-specific options. For compatibility this can be a boolean, in which case the method behaves exactly as if the value was specified as options's capture.

When set to true, options's capture prevents callback from being invoked when the event's eventPhase attribute value is BUBBLING_PHASE. When false (or not present), callback will not be invoked when event's eventPhase attribute value is CAPTURING_PHASE. Either way, callback will be invoked if event's eventPhase attribute value is AT_TARGET.

When set to true, options's passive indicates that the callback will not cancel the event by invoking preventDefault(). This is used to enable performance optimizations described in § 2.8 Observing event listeners.

When set to true, options's once indicates that the callback will only be invoked once after which the event listener will be removed.

If an AbortSignal is passed for options's signal, then the event listener will be removed when signal is aborted.

The event listener is appended to target's event listener list and is not appended if it has the same type, callback, and capture.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)`,tags:[],required:!0,type:"{ <K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void; (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void; }",declarations:[],schema:"{ <K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void; (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void; }"},{name:"removeEventListener",global:!1,description:`
Removes the event listener in target's event listener list with the same type, callback, and options.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)
Removes the event listener in target's event listener list with the same type, callback, and options.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)`,tags:[],required:!0,type:"{ <K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void; (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void; }",declarations:[],schema:"{ <K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void; (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void; }"},{name:"attributes",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes)",tags:[],required:!0,type:"NamedNodeMap",declarations:[],schema:{kind:"object",type:"NamedNodeMap"}},{name:"classList",global:!1,description:`Allows for manipulation of element's class content attribute as a set of whitespace-separated tokens through a DOMTokenList object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/classList)`,tags:[],required:!0,type:"DOMTokenList",declarations:[],schema:{kind:"object",type:"DOMTokenList"}},{name:"className",global:!1,description:`Returns the value of element's class content attribute. Can be set to change it.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"clientHeight",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"clientLeft",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"clientTop",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"clientWidth",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"currentCSSZoom",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"id",global:!1,description:`Returns the value of element's id content attribute. Can be set to change it.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"innerHTML",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"localName",global:!1,description:`Returns the local name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"namespaceURI",global:!1,description:`Returns the namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"onfullscreenchange",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event)",tags:[],required:!0,type:"(this: Element, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: Element, ev: Event): any"}},{name:"onfullscreenerror",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event)",tags:[],required:!0,type:"(this: Element, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: Element, ev: Event): any"}},{name:"outerHTML",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ownerDocument",global:!1,description:`Returns the node document. Returns null for documents.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument)`,tags:[],required:!0,type:"Document",declarations:[],schema:{kind:"object",type:"Document"}},{name:"part",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/part)",tags:[],required:!0,type:"DOMTokenList",declarations:[],schema:{kind:"object",type:"DOMTokenList"}},{name:"prefix",global:!1,description:`Returns the namespace prefix.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"scrollHeight",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"scrollLeft",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"scrollTop",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"scrollWidth",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"shadowRoot",global:!1,description:`Returns element's shadow root, if any, and if shadow root's mode is "open", and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot)`,tags:[],required:!0,type:"ShadowRoot",declarations:[],schema:{kind:"object",type:"ShadowRoot"}},{name:"slot",global:!1,description:`Returns the value of element's slot content attribute. Can be set to change it.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"tagName",global:!1,description:`Returns the HTML-uppercased qualified name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"attachShadow",global:!1,description:`Creates a shadow root for element and returns it.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attachShadow)`,tags:[],required:!0,type:"(init: ShadowRootInit) => ShadowRoot",declarations:[],schema:{kind:"event",type:"(init: ShadowRootInit): ShadowRoot"}},{name:"checkVisibility",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/checkVisibility)",tags:[],required:!0,type:"(options?: CheckVisibilityOptions) => boolean",declarations:[],schema:{kind:"event",type:"(options?: CheckVisibilityOptions): boolean"}},{name:"closest",global:!1,description:`Returns the first (starting at element) inclusive ancestor that matches selectors, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/closest)`,tags:[],required:!0,type:"{ <K extends keyof HTMLElementTagNameMap>(selector: K): HTMLElementTagNameMap[K]; <K extends keyof SVGElementTagNameMap>(selector: K): SVGElementTagNameMap[K]; <K extends keyof MathMLElementTagNameMap>(selector: K): MathMLElementTagNameMap[K]; <E extends Element = Element>(selectors: string): E; }",declarations:[],schema:"{ <K extends keyof HTMLElementTagNameMap>(selector: K): HTMLElementTagNameMap[K]; <K extends keyof SVGElementTagNameMap>(selector: K): SVGElementTagNameMap[K]; <K extends keyof MathMLElementTagNameMap>(selector: K): MathMLElementTagNameMap[K]; <E extends Element = Element>(selectors: string): E; }"},{name:"computedStyleMap",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/computedStyleMap)",tags:[],required:!0,type:"() => StylePropertyMapReadOnly",declarations:[],schema:{kind:"event",type:"(): StylePropertyMapReadOnly"}},{name:"getAttribute",global:!1,description:`Returns element's first attribute whose qualified name is qualifiedName, and null if there is no such attribute otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttribute)`,tags:[],required:!0,type:"(qualifiedName: string) => string",declarations:[],schema:{kind:"event",type:"(qualifiedName: string): string"}},{name:"getAttributeNS",global:!1,description:`Returns element's attribute whose namespace is namespace and local name is localName, and null if there is no such attribute otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNS)`,tags:[],required:!0,type:"(namespace: string, localName: string) => string",declarations:[],schema:{kind:"event",type:"(namespace: string, localName: string): string"}},{name:"getAttributeNames",global:!1,description:`Returns the qualified names of all element's attributes. Can contain duplicates.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNames)`,tags:[],required:!0,type:"() => string[]",declarations:[],schema:{kind:"event",type:"(): string[]"}},{name:"getAttributeNode",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNode)",tags:[],required:!0,type:"(qualifiedName: string) => Attr",declarations:[],schema:{kind:"event",type:"(qualifiedName: string): Attr"}},{name:"getAttributeNodeNS",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNodeNS)",tags:[],required:!0,type:"(namespace: string, localName: string) => Attr",declarations:[],schema:{kind:"event",type:"(namespace: string, localName: string): Attr"}},{name:"getBoundingClientRect",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect)",tags:[],required:!0,type:"() => DOMRect",declarations:[],schema:{kind:"event",type:"(): DOMRect"}},{name:"getClientRects",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getClientRects)",tags:[],required:!0,type:"() => DOMRectList",declarations:[],schema:{kind:"event",type:"(): DOMRectList"}},{name:"getElementsByClassName",global:!1,description:`Returns a HTMLCollection of the elements in the object on which the method was invoked (a document or an element) that have all the classes given by classNames. The classNames argument is interpreted as a space-separated list of classes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByClassName)`,tags:[],required:!0,type:"(classNames: string) => HTMLCollectionOf<Element>",declarations:[],schema:{kind:"event",type:"(classNames: string): HTMLCollectionOf<Element>"}},{name:"getElementsByTagName",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagName)",tags:[{name:"deprecated"}],required:!0,type:"{ <K extends keyof HTMLElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<HTMLElementTagNameMap[K]>; <K extends keyof SVGElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<...>; <K extends keyof MathMLElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<...>; <K extends keyof HTMLElementDeprecatedTagNameMa...",declarations:[],schema:"{ <K extends keyof HTMLElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<HTMLElementTagNameMap[K]>; <K extends keyof SVGElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<...>; <K extends keyof MathMLElementTagNameMap>(qualifiedName: K): HTMLCollectionOf<...>; <K extends keyof HTMLElementDeprecatedTagNameMa..."},{name:"getElementsByTagNameNS",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagNameNS)",tags:[],required:!0,type:'{ (namespaceURI: "http://www.w3.org/1999/xhtml", localName: string): HTMLCollectionOf<HTMLElement>; (namespaceURI: "http://www.w3.org/2000/svg", localName: string): HTMLCollectionOf<...>; (namespaceURI: "http://www.w3.org/1998/Math/MathML", localName: string): HTMLCollectionOf<...>; (namespace: string, localName: st...',declarations:[],schema:'{ (namespaceURI: "http://www.w3.org/1999/xhtml", localName: string): HTMLCollectionOf<HTMLElement>; (namespaceURI: "http://www.w3.org/2000/svg", localName: string): HTMLCollectionOf<...>; (namespaceURI: "http://www.w3.org/1998/Math/MathML", localName: string): HTMLCollectionOf<...>; (namespace: string, localName: st...'},{name:"getHTML",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getHTML)",tags:[],required:!0,type:"(options?: GetHTMLOptions) => string",declarations:[],schema:{kind:"event",type:"(options?: GetHTMLOptions): string"}},{name:"hasAttribute",global:!1,description:`Returns true if element has an attribute whose qualified name is qualifiedName, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttribute)`,tags:[],required:!0,type:"(qualifiedName: string) => boolean",declarations:[],schema:{kind:"event",type:"(qualifiedName: string): boolean"}},{name:"hasAttributeNS",global:!1,description:`Returns true if element has an attribute whose namespace is namespace and local name is localName.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributeNS)`,tags:[],required:!0,type:"(namespace: string, localName: string) => boolean",declarations:[],schema:{kind:"event",type:"(namespace: string, localName: string): boolean"}},{name:"hasAttributes",global:!1,description:`Returns true if element has attributes, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributes)`,tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}},{name:"hasPointerCapture",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasPointerCapture)",tags:[],required:!0,type:"(pointerId: number) => boolean",declarations:[],schema:{kind:"event",type:"(pointerId: number): boolean"}},{name:"insertAdjacentElement",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentElement)",tags:[],required:!0,type:"(where: InsertPosition, element: Element) => Element",declarations:[],schema:{kind:"event",type:"(where: InsertPosition, element: Element): Element"}},{name:"insertAdjacentHTML",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentHTML)",tags:[],required:!0,type:"(position: InsertPosition, string: string) => void",declarations:[],schema:{kind:"event",type:"(position: InsertPosition, string: string): void"}},{name:"insertAdjacentText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentText)",tags:[],required:!0,type:"(where: InsertPosition, data: string) => void",declarations:[],schema:{kind:"event",type:"(where: InsertPosition, data: string): void"}},{name:"matches",global:!1,description:`Returns true if matching selectors against element's root yields element, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)`,tags:[],required:!0,type:"(selectors: string) => boolean",declarations:[],schema:{kind:"event",type:"(selectors: string): boolean"}},{name:"releasePointerCapture",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/releasePointerCapture)",tags:[],required:!0,type:"(pointerId: number) => void",declarations:[],schema:{kind:"event",type:"(pointerId: number): void"}},{name:"removeAttribute",global:!1,description:`Removes element's first attribute whose qualified name is qualifiedName.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttribute)`,tags:[],required:!0,type:"(qualifiedName: string) => void",declarations:[],schema:{kind:"event",type:"(qualifiedName: string): void"}},{name:"removeAttributeNS",global:!1,description:`Removes element's attribute whose namespace is namespace and local name is localName.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNS)`,tags:[],required:!0,type:"(namespace: string, localName: string) => void",declarations:[],schema:{kind:"event",type:"(namespace: string, localName: string): void"}},{name:"removeAttributeNode",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNode)",tags:[],required:!0,type:"(attr: Attr) => Attr",declarations:[],schema:{kind:"event",type:"(attr: Attr): Attr"}},{name:"requestFullscreen",global:!1,description:`Displays element fullscreen and resolves promise when done.

When supplied, options's navigationUI member indicates whether showing navigation UI while in fullscreen is preferred or not. If set to "show", navigation simplicity is preferred over screen space, and if set to "hide", more screen space is preferred. User agents are always free to honor user preference over the application's. The default value "auto" indicates no application preference.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestFullscreen)`,tags:[],required:!0,type:"(options?: FullscreenOptions) => Promise<void>",declarations:[],schema:{kind:"event",type:"(options?: FullscreenOptions): Promise<void>"}},{name:"requestPointerLock",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestPointerLock)",tags:[],required:!0,type:"(options?: PointerLockOptions) => Promise<void>",declarations:[],schema:{kind:"event",type:"(options?: PointerLockOptions): Promise<void>"}},{name:"scroll",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scroll)",tags:[],required:!0,type:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }",declarations:[],schema:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }"},{name:"scrollBy",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollBy)",tags:[],required:!0,type:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }",declarations:[],schema:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }"},{name:"scrollIntoView",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollIntoView)",tags:[],required:!0,type:"(arg?: boolean | ScrollIntoViewOptions) => void",declarations:[],schema:{kind:"event",type:"(arg?: boolean | ScrollIntoViewOptions): void"}},{name:"scrollTo",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTo)",tags:[],required:!0,type:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }",declarations:[],schema:"{ (options?: ScrollToOptions): void; (x: number, y: number): void; }"},{name:"setAttribute",global:!1,description:`Sets the value of element's first attribute whose qualified name is qualifiedName to value.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttribute)`,tags:[],required:!0,type:"(qualifiedName: string, value: string) => void",declarations:[],schema:{kind:"event",type:"(qualifiedName: string, value: string): void"}},{name:"setAttributeNS",global:!1,description:`Sets the value of element's attribute whose namespace is namespace and local name is localName to value.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNS)`,tags:[],required:!0,type:"(namespace: string, qualifiedName: string, value: string) => void",declarations:[],schema:{kind:"event",type:"(namespace: string, qualifiedName: string, value: string): void"}},{name:"setAttributeNode",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNode)",tags:[],required:!0,type:"(attr: Attr) => Attr",declarations:[],schema:{kind:"event",type:"(attr: Attr): Attr"}},{name:"setAttributeNodeNS",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNodeNS)",tags:[],required:!0,type:"(attr: Attr) => Attr",declarations:[],schema:{kind:"event",type:"(attr: Attr): Attr"}},{name:"setHTMLUnsafe",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setHTMLUnsafe)",tags:[],required:!0,type:"(html: string) => void",declarations:[],schema:{kind:"event",type:"(html: string): void"}},{name:"setPointerCapture",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture)",tags:[],required:!0,type:"(pointerId: number) => void",declarations:[],schema:{kind:"event",type:"(pointerId: number): void"}},{name:"toggleAttribute",global:!1,description:`If force is not given, "toggles" qualifiedName, removing it if it is present and adding it if it is not present. If force is true, adds qualifiedName. If force is false, removes qualifiedName.

Returns true if qualifiedName is now present, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/toggleAttribute)`,tags:[],required:!0,type:"(qualifiedName: string, force?: boolean) => boolean",declarations:[],schema:{kind:"event",type:"(qualifiedName: string, force?: boolean): boolean"}},{name:"webkitMatchesSelector",global:!1,description:"",tags:[{name:"deprecated",text:"This is a legacy alias of `matches`.\n\n[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)"}],required:!0,type:"(selectors: string) => boolean",declarations:[],schema:{kind:"event",type:"(selectors: string): boolean"}},{name:"___jsaction_fns",global:!1,description:"",tags:[],required:!0,type:"Map<string, Function[]>",declarations:[],schema:"Map<string, Function[]>"},{name:"__@PointerEventsCheck@71718",global:!1,description:"",tags:[],required:!1,type:"{ 2?: object; 1?: object; } & { result: { pointerEvents: string; tree: Element[]; }; }",declarations:[],schema:{kind:"object",type:"{ 2?: object; 1?: object; } & { result: { pointerEvents: string; tree: Element[]; }; }"}},{name:"__@UIValue@71720",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"__@InitialValue@71722",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"__@UISelection@71724",global:!1,description:"",tags:[],required:!1,type:"UISelection",declarations:[],schema:{kind:"object",type:"UISelection"}},{name:"__@TrackChanges@71726",global:!1,description:"",tags:[],required:!1,type:"{ previousValue?: string; tracked?: string[]; nextValue?: string; }",declarations:[],schema:{kind:"object",type:"{ previousValue?: string; tracked?: string[]; nextValue?: string; }"}},{name:"baseURI",global:!1,description:`Returns node's node document's document base URL.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"childNodes",global:!1,description:`Returns the children.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes)`,tags:[],required:!0,type:"NodeListOf<ChildNode>",declarations:[],schema:"NodeListOf<ChildNode>"},{name:"firstChild",global:!1,description:`Returns the first child.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild)`,tags:[],required:!0,type:"ChildNode",declarations:[],schema:{kind:"object",type:"ChildNode"}},{name:"isConnected",global:!1,description:`Returns true if node is connected and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected)`,tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"lastChild",global:!1,description:`Returns the last child.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild)`,tags:[],required:!0,type:"ChildNode",declarations:[],schema:{kind:"object",type:"ChildNode"}},{name:"nextSibling",global:!1,description:`Returns the next sibling.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling)`,tags:[],required:!0,type:"ChildNode",declarations:[],schema:{kind:"object",type:"ChildNode"}},{name:"nodeName",global:!1,description:`Returns a string appropriate for the type of node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName)`,tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"nodeType",global:!1,description:`Returns the type of node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType)`,tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"nodeValue",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"parentElement",global:!1,description:`Returns the parent element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement)`,tags:[],required:!0,type:"HTMLElement",declarations:[],schema:{kind:"object",type:"HTMLElement"}},{name:"parentNode",global:!1,description:`Returns the parent.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode)`,tags:[],required:!0,type:"ParentNode",declarations:[],schema:{kind:"object",type:"ParentNode"}},{name:"previousSibling",global:!1,description:`Returns the previous sibling.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling)`,tags:[],required:!0,type:"ChildNode",declarations:[],schema:{kind:"object",type:"ChildNode"}},{name:"textContent",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/textContent)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appendChild",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/appendChild)",tags:[],required:!0,type:"<T extends Node>(node: T) => T",declarations:[],schema:{kind:"event",type:"<T extends Node>(node: T): T"}},{name:"cloneNode",global:!1,description:`Returns a copy of node. If deep is true, the copy also includes the node's descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/cloneNode)`,tags:[],required:!0,type:"(deep?: boolean) => Node",declarations:[],schema:{kind:"event",type:"(deep?: boolean): Node"}},{name:"compareDocumentPosition",global:!1,description:`Returns a bitmask indicating the position of other relative to node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/compareDocumentPosition)`,tags:[],required:!0,type:"(other: Node) => number",declarations:[],schema:{kind:"event",type:"(other: Node): number"}},{name:"contains",global:!1,description:`Returns true if other is an inclusive descendant of node, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/contains)`,tags:[],required:!0,type:"(other: Node) => boolean",declarations:[],schema:{kind:"event",type:"(other: Node): boolean"}},{name:"getRootNode",global:!1,description:`Returns node's root.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/getRootNode)`,tags:[],required:!0,type:"(options?: GetRootNodeOptions) => Node",declarations:[],schema:{kind:"event",type:"(options?: GetRootNodeOptions): Node"}},{name:"hasChildNodes",global:!1,description:`Returns whether node has children.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/hasChildNodes)`,tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}},{name:"insertBefore",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/insertBefore)",tags:[],required:!0,type:"<T extends Node>(node: T, child: Node) => T",declarations:[],schema:{kind:"event",type:"<T extends Node>(node: T, child: Node): T"}},{name:"isDefaultNamespace",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isDefaultNamespace)",tags:[],required:!0,type:"(namespace: string) => boolean",declarations:[],schema:{kind:"event",type:"(namespace: string): boolean"}},{name:"isEqualNode",global:!1,description:`Returns whether node and otherNode have the same properties.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isEqualNode)`,tags:[],required:!0,type:"(otherNode: Node) => boolean",declarations:[],schema:{kind:"event",type:"(otherNode: Node): boolean"}},{name:"isSameNode",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isSameNode)",tags:[],required:!0,type:"(otherNode: Node) => boolean",declarations:[],schema:{kind:"event",type:"(otherNode: Node): boolean"}},{name:"lookupNamespaceURI",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupNamespaceURI)",tags:[],required:!0,type:"(prefix: string) => string",declarations:[],schema:{kind:"event",type:"(prefix: string): string"}},{name:"lookupPrefix",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupPrefix)",tags:[],required:!0,type:"(namespace: string) => string",declarations:[],schema:{kind:"event",type:"(namespace: string): string"}},{name:"normalize",global:!1,description:`Removes empty exclusive Text nodes and concatenates the data of remaining contiguous exclusive Text nodes into the first of their nodes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/normalize)`,tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"removeChild",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/removeChild)",tags:[],required:!0,type:"<T extends Node>(child: T) => T",declarations:[],schema:{kind:"event",type:"<T extends Node>(child: T): T"}},{name:"replaceChild",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/replaceChild)",tags:[],required:!0,type:"<T extends Node>(node: Node, child: T) => T",declarations:[],schema:{kind:"event",type:"<T extends Node>(node: Node, child: T): T"}},{name:"ELEMENT_NODE",global:!1,description:"node is an element.",tags:[],required:!0,type:"1",declarations:[],schema:"1"},{name:"ATTRIBUTE_NODE",global:!1,description:"",tags:[],required:!0,type:"2",declarations:[],schema:"2"},{name:"TEXT_NODE",global:!1,description:"node is a Text node.",tags:[],required:!0,type:"3",declarations:[],schema:"3"},{name:"CDATA_SECTION_NODE",global:!1,description:"node is a CDATASection node.",tags:[],required:!0,type:"4",declarations:[],schema:"4"},{name:"ENTITY_REFERENCE_NODE",global:!1,description:"",tags:[],required:!0,type:"5",declarations:[],schema:"5"},{name:"ENTITY_NODE",global:!1,description:"",tags:[],required:!0,type:"6",declarations:[],schema:"6"},{name:"PROCESSING_INSTRUCTION_NODE",global:!1,description:"node is a ProcessingInstruction node.",tags:[],required:!0,type:"7",declarations:[],schema:"7"},{name:"COMMENT_NODE",global:!1,description:"node is a Comment node.",tags:[],required:!0,type:"8",declarations:[],schema:"8"},{name:"DOCUMENT_NODE",global:!1,description:"node is a document.",tags:[],required:!0,type:"9",declarations:[],schema:"9"},{name:"DOCUMENT_TYPE_NODE",global:!1,description:"node is a doctype.",tags:[],required:!0,type:"10",declarations:[],schema:"10"},{name:"DOCUMENT_FRAGMENT_NODE",global:!1,description:"node is a DocumentFragment node.",tags:[],required:!0,type:"11",declarations:[],schema:"11"},{name:"NOTATION_NODE",global:!1,description:"",tags:[],required:!0,type:"12",declarations:[],schema:"12"},{name:"DOCUMENT_POSITION_DISCONNECTED",global:!1,description:"Set when node and other are not in the same tree.",tags:[],required:!0,type:"1",declarations:[],schema:"1"},{name:"DOCUMENT_POSITION_PRECEDING",global:!1,description:"Set when other is preceding node.",tags:[],required:!0,type:"2",declarations:[],schema:"2"},{name:"DOCUMENT_POSITION_FOLLOWING",global:!1,description:"Set when other is following node.",tags:[],required:!0,type:"4",declarations:[],schema:"4"},{name:"DOCUMENT_POSITION_CONTAINS",global:!1,description:"Set when other is an ancestor of node.",tags:[],required:!0,type:"8",declarations:[],schema:"8"},{name:"DOCUMENT_POSITION_CONTAINED_BY",global:!1,description:"Set when other is a descendant of node.",tags:[],required:!0,type:"16",declarations:[],schema:"16"},{name:"DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC",global:!1,description:"",tags:[],required:!0,type:"32",declarations:[],schema:"32"},{name:"dispatchEvent",global:!1,description:`Dispatches a synthetic event event to target and returns true if either event's cancelable attribute value is false or its preventDefault() method was not invoked, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)`,tags:[],required:!0,type:"(event: Event) => boolean",declarations:[],schema:{kind:"event",type:"(event: Event): boolean"}},{name:"ariaAtomic",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaAutoComplete",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaBrailleLabel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaBrailleRoleDescription",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaBusy",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaChecked",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaColCount",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaColIndex",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaColIndexText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaColSpan",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaCurrent",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaDescription",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaDisabled",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaExpanded",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaHasPopup",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaHidden",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaInvalid",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaKeyShortcuts",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaLabel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaLevel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaLive",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaModal",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaMultiLine",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaMultiSelectable",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaOrientation",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaPlaceholder",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaPosInSet",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaPressed",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaReadOnly",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRequired",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRoleDescription",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRowCount",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRowIndex",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRowIndexText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaRowSpan",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaSelected",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaSetSize",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaSort",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaValueMax",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaValueMin",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaValueNow",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"ariaValueText",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"role",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"animate",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animate)",tags:[],required:!0,type:"(keyframes: Keyframe[] | PropertyIndexedKeyframes, options?: number | KeyframeAnimationOptions) => Animation",declarations:[],schema:{kind:"event",type:"(keyframes: Keyframe[] | PropertyIndexedKeyframes, options?: number | KeyframeAnimationOptions): Animation"}},{name:"getAnimations",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAnimations)",tags:[],required:!0,type:"(options?: GetAnimationsOptions) => Animation[]",declarations:[],schema:{kind:"event",type:"(options?: GetAnimationsOptions): Animation[]"}},{name:"after",global:!1,description:`Inserts nodes just after node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/after)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"before",global:!1,description:`Inserts nodes just before node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/before)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"remove",global:!1,description:`Removes node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/remove)`,tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"replaceWith",global:!1,description:`Replaces node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/replaceWith)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"nextElementSibling",global:!1,description:`Returns the first following sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling)`,tags:[],required:!0,type:"Element",declarations:[],schema:{kind:"object",type:"Element"}},{name:"previousElementSibling",global:!1,description:`Returns the first preceding sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling)`,tags:[],required:!0,type:"Element",declarations:[],schema:{kind:"object",type:"Element"}},{name:"childElementCount",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"children",global:!1,description:`Returns the child elements.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children)`,tags:[],required:!0,type:"HTMLCollection",declarations:[],schema:{kind:"object",type:"HTMLCollection"}},{name:"firstElementChild",global:!1,description:`Returns the first child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild)`,tags:[],required:!0,type:"Element",declarations:[],schema:{kind:"object",type:"Element"}},{name:"lastElementChild",global:!1,description:`Returns the last child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild)`,tags:[],required:!0,type:"Element",declarations:[],schema:{kind:"object",type:"Element"}},{name:"append",global:!1,description:`Inserts nodes after the last child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/append)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"prepend",global:!1,description:`Inserts nodes before the first child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/prepend)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"querySelector",global:!1,description:`Returns the first element that is a descendant of node that matches selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelector)`,tags:[{name:"deprecated"}],required:!0,type:"{ <K extends keyof HTMLElementTagNameMap>(selectors: K): HTMLElementTagNameMap[K]; <K extends keyof SVGElementTagNameMap>(selectors: K): SVGElementTagNameMap[K]; <K extends keyof MathMLElementTagNameMap>(selectors: K): MathMLElementTagNameMap[K]; <K extends keyof HTMLElementDeprecatedTagNameMap>(selectors: K): HTMLE...",declarations:[],schema:"{ <K extends keyof HTMLElementTagNameMap>(selectors: K): HTMLElementTagNameMap[K]; <K extends keyof SVGElementTagNameMap>(selectors: K): SVGElementTagNameMap[K]; <K extends keyof MathMLElementTagNameMap>(selectors: K): MathMLElementTagNameMap[K]; <K extends keyof HTMLElementDeprecatedTagNameMap>(selectors: K): HTMLE..."},{name:"querySelectorAll",global:!1,description:`Returns all element descendants of node that match selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelectorAll)`,tags:[{name:"deprecated"}],required:!0,type:"{ <K extends keyof HTMLElementTagNameMap>(selectors: K): NodeListOf<HTMLElementTagNameMap[K]>; <K extends keyof SVGElementTagNameMap>(selectors: K): NodeListOf<...>; <K extends keyof MathMLElementTagNameMap>(selectors: K): NodeListOf<...>; <K extends keyof HTMLElementDeprecatedTagNameMap>(selectors: K): NodeListOf<....",declarations:[],schema:"{ <K extends keyof HTMLElementTagNameMap>(selectors: K): NodeListOf<HTMLElementTagNameMap[K]>; <K extends keyof SVGElementTagNameMap>(selectors: K): NodeListOf<...>; <K extends keyof MathMLElementTagNameMap>(selectors: K): NodeListOf<...>; <K extends keyof HTMLElementDeprecatedTagNameMap>(selectors: K): NodeListOf<...."},{name:"replaceChildren",global:!1,description:`Replace all children of node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/replaceChildren)`,tags:[],required:!0,type:"(...nodes: (string | Node)[]) => void",declarations:[],schema:{kind:"event",type:"(...nodes: (string | Node)[]): void"}},{name:"assignedSlot",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot)",tags:[],required:!0,type:"HTMLSlotElement",declarations:[],schema:{kind:"object",type:"HTMLSlotElement"}},{name:"attributeStyleMap",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap)",tags:[],required:!0,type:"StylePropertyMap",declarations:[],schema:{kind:"object",type:"StylePropertyMap"}},{name:"style",global:!0,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/style)",tags:[],required:!0,type:"CSSStyleDeclaration",declarations:[],schema:{kind:"object",type:"CSSStyleDeclaration"}},{name:"contentEditable",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"enterKeyHint",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"inputMode",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode)",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isContentEditable",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"onabort",global:!1,description:"Fires when the user aborts the download.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: UIEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: UIEvent): any"}},{name:"onanimationcancel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: AnimationEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: AnimationEvent): any"}},{name:"onanimationend",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: AnimationEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: AnimationEvent): any"}},{name:"onanimationiteration",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: AnimationEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: AnimationEvent): any"}},{name:"onanimationstart",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: AnimationEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: AnimationEvent): any"}},{name:"onauxclick",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onbeforeinput",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: InputEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: InputEvent): any"}},{name:"onbeforetoggle",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onblur",global:!1,description:"Fires when the object loses the input focus.",tags:[{name:"param",text:`ev The focus event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: FocusEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: FocusEvent): any"}},{name:"oncancel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/cancel_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncanplay",global:!1,description:"Occurs when playback is possible, but would require further buffering.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncanplaythrough",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onchange",global:!1,description:"Fires when the contents of the object or selection have changed.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onclick",global:!1,description:"Fires when the user clicks the left mouse button on the object",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onclose",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncontextlost",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/webglcontextlost_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncontextmenu",global:!1,description:"Fires when the user clicks the right mouse button in the client area, opening the context menu.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"oncontextrestored",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncopy",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: ClipboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: ClipboardEvent): any"}},{name:"oncuechange",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oncut",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: ClipboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: ClipboardEvent): any"}},{name:"ondblclick",global:!1,description:"Fires when the user double-clicks the object.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"ondrag",global:!1,description:"Fires on the source object continuously during a drag operation.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondragend",global:!1,description:"Fires on the source object when the user releases the mouse at the close of a drag operation.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondragenter",global:!1,description:"Fires on the target element when the user drags the object to a valid drop target.",tags:[{name:"param",text:`ev The drag event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondragleave",global:!1,description:"Fires on the target object when the user moves the mouse out of a valid drop target during a drag operation.",tags:[{name:"param",text:`ev The drag event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondragover",global:!1,description:"Fires on the target element continuously while the user drags the object over a valid drop target.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondragstart",global:!1,description:"Fires on the source object when the user starts to drag a text selection or selected object.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondrop",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: DragEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: DragEvent): any"}},{name:"ondurationchange",global:!1,description:"Occurs when the duration attribute is updated.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onemptied",global:!1,description:"Occurs when the media element is reset to its initial state.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onended",global:!1,description:"Occurs when the end of playback is reached.",tags:[{name:"param",text:`ev The event

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onerror",global:!1,description:"Fires when an error occurs during object loading.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event)`}],required:!0,type:"OnErrorEventHandlerNonNull",declarations:[],schema:{kind:"event",type:"(event: string | Event, source?: string, lineno?: number, colno?: number, error?: Error): any"}},{name:"onfocus",global:!1,description:"Fires when the object receives focus.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: FocusEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: FocusEvent): any"}},{name:"onformdata",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: FormDataEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: FormDataEvent): any"}},{name:"ongotpointercapture",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"oninput",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"oninvalid",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onkeydown",global:!1,description:"Fires when the user presses a key.",tags:[{name:"param",text:`ev The keyboard event

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: KeyboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: KeyboardEvent): any"}},{name:"onkeypress",global:!1,description:"Fires when the user presses an alphanumeric key.",tags:[{name:"param",text:"ev The event."},{name:"deprecated",text:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event)"}],required:!0,type:"(this: GlobalEventHandlers, ev: KeyboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: KeyboardEvent): any"}},{name:"onkeyup",global:!1,description:"Fires when the user releases a key.",tags:[{name:"param",text:`ev The keyboard event

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: KeyboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: KeyboardEvent): any"}},{name:"onload",global:!1,description:"Fires immediately after the browser loads the object.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/SVGElement/load_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onloadeddata",global:!1,description:"Occurs when media data is loaded at the current playback position.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onloadedmetadata",global:!1,description:"Occurs when the duration and dimensions of the media have been determined.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onloadstart",global:!1,description:"Occurs when Internet Explorer begins looking for media data.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onlostpointercapture",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onmousedown",global:!1,description:"Fires when the user clicks the object with either mouse button.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmouseenter",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmouseleave",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmousemove",global:!1,description:"Fires when the user moves the mouse over the object.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmouseout",global:!1,description:"Fires when the user moves the mouse pointer outside the boundaries of the object.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmouseover",global:!1,description:"Fires when the user moves the mouse pointer into the object.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onmouseup",global:!1,description:"Fires when the user releases a mouse button while the mouse is over the object.",tags:[{name:"param",text:`ev The mouse event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: MouseEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: MouseEvent): any"}},{name:"onpaste",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: ClipboardEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: ClipboardEvent): any"}},{name:"onpause",global:!1,description:"Occurs when playback is paused.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onplay",global:!1,description:"Occurs when the play method is requested.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onplaying",global:!1,description:"Occurs when the audio or video has started playing.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onpointercancel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerdown",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerenter",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerleave",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointermove",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerout",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerover",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onpointerup",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: PointerEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: PointerEvent): any"}},{name:"onprogress",global:!1,description:"Occurs to indicate progress while downloading media data.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: ProgressEvent<EventTarget>) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: ProgressEvent<EventTarget>): any"}},{name:"onratechange",global:!1,description:"Occurs when the playback rate is increased or decreased.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onreset",global:!1,description:"Fires when the user resets a form.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onresize",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: UIEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: UIEvent): any"}},{name:"onscroll",global:!1,description:"Fires when the user repositions the scroll box in the scroll bar on the object.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onscrollend",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onsecuritypolicyviolation",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: SecurityPolicyViolationEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: SecurityPolicyViolationEvent): any"}},{name:"onseeked",global:!1,description:"Occurs when the seek operation ends.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onseeking",global:!1,description:"Occurs when the current playback position is moved.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onselect",global:!1,description:"Fires when the current selection changes.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onselectionchange",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onselectstart",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onslotchange",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onstalled",global:!1,description:"Occurs when the download has stopped.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onsubmit",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: SubmitEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: SubmitEvent): any"}},{name:"onsuspend",global:!1,description:"Occurs if the load operation has been intentionally halted.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"ontimeupdate",global:!1,description:"Occurs to indicate the current playback position.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"ontoggle",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDetailsElement/toggle_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"ontouchcancel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event)",tags:[],required:!1,type:"(this: GlobalEventHandlers, ev: TouchEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TouchEvent): any"}},{name:"ontouchend",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event)",tags:[],required:!1,type:"(this: GlobalEventHandlers, ev: TouchEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TouchEvent): any"}},{name:"ontouchmove",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event)",tags:[],required:!1,type:"(this: GlobalEventHandlers, ev: TouchEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TouchEvent): any"}},{name:"ontouchstart",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event)",tags:[],required:!1,type:"(this: GlobalEventHandlers, ev: TouchEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TouchEvent): any"}},{name:"ontransitioncancel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: TransitionEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TransitionEvent): any"}},{name:"ontransitionend",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: TransitionEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TransitionEvent): any"}},{name:"ontransitionrun",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: TransitionEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TransitionEvent): any"}},{name:"ontransitionstart",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: TransitionEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: TransitionEvent): any"}},{name:"onvolumechange",global:!1,description:"Occurs when the volume is changed, or playback is muted or unmuted.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwaiting",global:!1,description:"Occurs when playback stops because the next frame of a video resource is not available.",tags:[{name:"param",text:`ev The event.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event)`}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwebkitanimationend",global:!1,description:"",tags:[{name:"deprecated",text:"This is a legacy alias of `onanimationend`.\n\n[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)"}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwebkitanimationiteration",global:!1,description:"",tags:[{name:"deprecated",text:"This is a legacy alias of `onanimationiteration`.\n\n[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)"}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwebkitanimationstart",global:!1,description:"",tags:[{name:"deprecated",text:"This is a legacy alias of `onanimationstart`.\n\n[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)"}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwebkittransitionend",global:!1,description:"",tags:[{name:"deprecated",text:"This is a legacy alias of `ontransitionend`.\n\n[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)"}],required:!0,type:"(this: GlobalEventHandlers, ev: Event) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: Event): any"}},{name:"onwheel",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event)",tags:[],required:!0,type:"(this: GlobalEventHandlers, ev: WheelEvent) => any",declarations:[],schema:{kind:"event",type:"(this: GlobalEventHandlers, ev: WheelEvent): any"}},{name:"autofocus",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus)",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"dataset",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset)",tags:[],required:!0,type:"DOMStringMap",declarations:[],schema:{kind:"object",type:"DOMStringMap"}},{name:"nonce",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce)",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"tabIndex",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex)",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"blur",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/blur)",tags:[],required:!0,type:"() => void",declarations:[],schema:{kind:"event",type:"(): void"}},{name:"focus",global:!1,description:"[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/focus)",tags:[],required:!0,type:"(options?: FocusOptions) => void",declarations:[],schema:{kind:"event",type:"(options?: FocusOptions): void"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/tab/tab.utils.ts"};const sa="_tab_1p8jr_1",H={"tab-container":"_tab-container_1p8jr_1",tab:sa,"tab-selected-indicator":"_tab-selected-indicator_1p8jr_43","tab-separator":"_tab-separator_1p8jr_71","tab-dropdown-layout":"_tab-dropdown-layout_1p8jr_76","tab-dropdown-tablist":"_tab-dropdown-tablist_1p8jr_77","tab-border-horizontal":"_tab-border-horizontal_1p8jr_83","tab-border-vertical":"_tab-border-vertical_1p8jr_95","tab-dropdown-button":"_tab-dropdown-button_1p8jr_104"},ra="_tabitem_1rgd2_1",he={tabitem:ra,"segment-hover-indicator":"_segment-hover-indicator_1rgd2_53"},la=["id","aria-selected","aria-controls","aria-disabled","aria-label","tabindex","data-selected","data-disabled","data-direction","data-inverted","data-compact-spacing"],ia={key:1},da=["data-disabled"],Pt=At({inheritAttrs:!1,__name:"TabItem",props:{isFocusable:{type:Boolean},id:{},panelId:{},label:{},isSelected:{type:Boolean},icon:{},badgeCount:{},badgeContent:{default:"empty"},badgeIcon:{},badgeType:{default:"indicator"},showBadge:{type:Boolean},compactSpacing:{type:Boolean},direction:{},disabled:{type:Boolean},inverted:{type:Boolean},ariaLabel:{}},emits:["click","navigate"],setup(e,{emit:t}){const a=t,s=R(()=>e.showBadge||e.badgeContent==="number"&&e.badgeCount!==void 0&&e.badgeCount>0||e.badgeContent==="icon"&&!!e.badgeIcon),o=R(()=>!e.disabled&&Ut({showBadge:s.value,badgeContent:e.badgeContent,badgeCount:e.badgeCount,badgeIcon:e.badgeIcon})),d=R(()=>Zt({id:e.id,ariaLabel:e.ariaLabel,labelText:e.label,icon:e.icon,showBadge:s.value,badgeCount:e.badgeCount,badgeContent:e.badgeContent,badgeIcon:e.badgeIcon})),l=R(()=>!!e.label||!!e.ariaLabel);St(()=>{l.value||ta("Tab",`Option with id "${e.id}" must have either a label or an ariaLabel if it's icon only.`)});const v=kt("button"),p=A(!1),m=A({});function h(){if(!v.value)return;p.value=!0;const{offsetLeft:T,offsetTop:N,offsetWidth:k,offsetHeight:K}=v.value;m.value=e.direction==="vertical"?{left:0,top:`${N}px`,height:`${K}px`}:{left:`${T}px`,top:`${N+K}px`,width:`${k}px`}}function G(){!e.disabled&&!e.isSelected&&(p.value=!1,a("click"))}function C(T){const[N,k]=e.direction==="vertical"?[Xt,Jt]:[Qt,ea];(T.key===N||T.key===k)&&(T.preventDefault(),a("navigate",T.key===k?"next":"previous"))}return(T,N)=>l.value?(g(),W(re,{key:0},[M("button",ie({id:e.id,ref_key:"button",ref:v,type:"button",class:I(he).tabitem,role:"tab","aria-selected":e.isSelected,"aria-controls":e.panelId,"aria-disabled":e.disabled,"aria-label":d.value,tabindex:e.isFocusable?0:-1,"data-selected":e.isSelected,"data-disabled":e.disabled,"data-direction":e.direction,"data-inverted":e.inverted,"data-compact-spacing":e.compactSpacing},T.$attrs,{onClick:G,onKeydown:C,onMouseenter:h,onMouseleave:N[0]||(N[0]=k=>p.value=!1)}),[e.icon?(g(),w(Ht,{key:0,name:e.icon,appearance:e.isSelected?"filled":"outlined"},null,8,["name","appearance"])):E("",!0),e.label?(g(),W("span",ia,wt(e.label),1)):E("",!0),o.value?(g(),w(Dt,{key:2,count:e.badgeCount,content:e.badgeContent,icon:e.badgeIcon,"badge-type":e.badgeType},null,8,["count","content","icon","badge-type"])):E("",!0)],16,la),M("span",{"data-disabled":e.disabled,class:q(I(he)["segment-hover-indicator"]),style:O({...m.value,opacity:p.value&&!e.isSelected?1:0})},null,14,da)],64)):E("",!0)}});Pt.__docgenInfo={exportName:"default",displayName:"TabItem",type:1,props:[{name:"isFocusable",global:!1,description:"Only one tab of the list can be reached with the Tab key.",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"panelId",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"isSelected",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']},default:'"empty"'},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']},default:'"indicator"'},{name:"showBadge",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"inverted",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]},{name:"navigate",description:"",tags:[],type:'[direction: "next" | "previous"]',signature:'(event: "navigate", direction: "next" | "previous"): void',declarations:[],schema:[{kind:"enum",type:'"next" | "previous"',schema:['"next"','"previous"']}]}],slots:[],exposed:[{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"icon",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"showBadge",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"badgeCount",type:"number",description:"",declarations:[],schema:"number"},{name:"badgeContent",type:"BadgeContent",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string",description:"",declarations:[],schema:"string"},{name:"badgeType",type:"BadgeType",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']}},{name:"direction",type:"Direction",description:"",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"isSelected",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"inverted",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isFocusable",type:"boolean",description:"Only one tab of the list can be reached with the Tab key.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"panelId",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/tab/tabitem/TabItem.vue"};const ca=["data-direction"],pa=["data-direction","data-compact-spacing","data-scrollable"],ma=["role","data-alignment","data-direction","aria-orientation","aria-label","aria-labelledby","data-overflow-type"],ba=["aria-label","aria-labelledby","aria-orientation"],ga=["aria-controls","aria-label","data-inverted"],ua={key:1,style:{"flex-shrink":"0"}},va=["data-direction","data-compact-spacing","data-scrollable"],ye=300,ha=32,P=At({inheritAttrs:!1,__name:"Tab",props:Ct({ariaLabel:{},ariaLabelledby:{},options:{},direction:{default:"horizontal"},alignment:{default:"start"},compactSpacing:{type:Boolean},overflowType:{default:"scrollable"},inverted:{type:Boolean}},{selectedTabId:{},selectedTabIdModifiers:{}}),emits:["update:selectedTabId"],setup(e){const t=Gt(e,"selectedTabId"),a=kt("container"),s=`tab-dropdown-${Ot()}`,o=A(!1),d=R(()=>e.options.filter(({disabled:i})=>!i)),l=R(()=>e.options.find(({id:i})=>i===t.value)??d.value[0]),v=R(()=>{var i,c;return(c=(i=l.value)!=null&&i.disabled?d.value[0]:l.value)==null?void 0:c.id});ge(l,i=>{i&&i.id!==t.value&&(t.value=i.id)},{immediate:!0});const p=A({start:!1,end:!1}),m=R(()=>p.value.start||p.value.end),h=R(()=>m.value&&e.direction==="horizontal"&&e.overflowType==="dropdown");function G(){if(!a.value)return;const{scrollLeft:i,scrollWidth:c,clientWidth:r,scrollTop:f,scrollHeight:z,clientHeight:_}=a.value;p.value={start:i>0||f>0,end:c-r-i>0||z-_-f>0}}ge([a,()=>e.options,()=>e.direction],([i],c,r)=>{if(!i)return;G();const f=new ResizeObserver(G);f.observe(i),r(()=>f.disconnect())},{flush:"post"});const{indicator:C}=Vt(a,()=>t.value,()=>e.direction==="horizontal"?"bottom":"left"),T=R(()=>jt(h.value?{...C.value,left:0,width:(C.value.width??0)+ha}:C.value));function N(i){var c;return((c=a.value)==null?void 0:c.querySelector(`#${CSS.escape(i)}`))??null}function k(i){t.value=i;const c=N(i);a.value&&c&&!h.value&&qt(c,a.value,e.direction)}function K(i,c){var _;const r=d.value.map(({id:zt})=>zt),f=c==="next"?1:-1,z=r[(r.indexOf(i)+f+r.length)%r.length];z!==void 0&&((_=N(z))==null||_.focus(),z!==t.value&&k(z))}function be(i){var c;(c=a.value)==null||c.scrollBy({[e.direction==="horizontal"?"left":"top"]:i,behavior:de()?"auto":"smooth"})}return(i,c)=>(g(),W("div",{class:q(I(H)["tab-container"]),"data-direction":e.direction},[M("div",{class:q(I(H)["tab-border-vertical"]),"aria-hidden":"true","data-direction":e.direction,"data-compact-spacing":e.compactSpacing,"data-scrollable":m.value&&e.overflowType==="scrollable"||void 0},null,10,pa),M("div",{style:O({position:"relative",display:"flex",alignItems:"center",flexDirection:e.direction==="horizontal"?"row":"column"})},[m.value&&!h.value?(g(),w(le,{key:0,name:e.direction==="horizontal"?"arrow-chevron-left":"arrow-chevron-up","aria-label":"Voir les onglets précédents",hierarchy:"transparent",tabindex:"-1",style:O({zIndex:11,opacity:p.value.start?1:0,pointerEvents:p.value.start?"auto":"none"}),onClick:c[0]||(c[0]=r=>be(-ye))},null,8,["name","style"])):E("",!0),M("div",ie({ref_key:"container",ref:a,role:h.value?void 0:"tablist",class:I(H).tab,"data-alignment":m.value?"start":e.alignment,"data-direction":e.direction,"aria-orientation":h.value?void 0:e.direction,"aria-label":h.value?void 0:e.ariaLabel,"aria-labelledby":h.value?void 0:e.ariaLabelledby,"data-overflow-type":e.overflowType},i.$attrs,{onScroll:G}),[M("div",{class:q(I(H)["tab-selected-indicator"]),style:O(T.value)},null,6),h.value&&l.value?(g(),w($t,{key:0,"is-open":o.value,"onUpdate:isOpen":c[2]||(c[2]=r=>o.value=r),"dropdown-id":s,offset:10},{trigger:ue(()=>[M("div",{class:q(I(H)["tab-dropdown-layout"])},[M("div",{role:"tablist",class:q(I(H)["tab-dropdown-tablist"]),"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-orientation":e.direction},[M("div",{class:q(I(H)["tab-dropdown-button"]),role:"tab","aria-selected":"true","aria-controls":l.value.panelId,"aria-label":l.value.ariaLabel??l.value.label,"data-inverted":e.inverted},[l.value.icon?(g(),w(Ht,{key:0,name:l.value.icon,appearance:"filled"},null,8,["name"])):E("",!0),l.value.label?(g(),W("div",ua,wt(l.value.label),1)):E("",!0),l.value.badgeContent==="number"&&(l.value.badgeCount??0)>0?(g(),w(Dt,{key:2,content:"number","badge-type":l.value.badgeType,count:l.value.badgeCount},null,8,["badge-type","count"])):E("",!0)],10,ga)],10,ba),Bt(le,{"aria-label":"Afficher les onglets",appearance:"neutral",hierarchy:"transparent",style:{flexShrink:0,marginBottom:0,padding:0,height:"24px"},"aria-haspopup":"menu","aria-expanded":o.value,name:o.value?"arrow-chevron-up":"arrow-chevron-down",onClick:c[1]||(c[1]=r=>o.value=!o.value)},null,8,["aria-expanded","name"])],2)]),default:ue(()=>[(g(!0),W(re,null,ve(e.options,r=>(g(),W(re,{key:r.id},[r.id!==t.value?(g(),w(Yt,{key:0,label:r.label??r.ariaLabel,disabled:r.disabled,"left-icon":r.icon,"show-badge":"","badge-count":r.badgeCount,"badge-content":r.badgeContent,"badge-icon":r.badgeIcon,"badge-type":r.badgeType,onClick:f=>k(r.id)},null,8,["label","disabled","left-icon","badge-count","badge-content","badge-icon","badge-type","onClick"])):E("",!0)],64))),128))]),_:1},8,["is-open"])):E("",!0),(g(!0),W(re,null,ve(e.options,r=>(g(),w(Pt,ie({key:r.id,"compact-spacing":e.compactSpacing,direction:e.direction,inverted:e.inverted},{ref_for:!0},r,{"is-selected":r.id===t.value,"is-focusable":r.id===v.value,"data-hidden":h.value,onClick:f=>k(r.id),onNavigate:f=>K(r.id,f)}),null,16,["compact-spacing","direction","inverted","is-selected","is-focusable","data-hidden","onClick","onNavigate"]))),128))],16,ma),m.value&&!h.value?(g(),w(le,{key:1,name:e.direction==="horizontal"?"arrow-chevron-right":"arrow-chevron-down","aria-label":"Voir les onglets suivants",hierarchy:"transparent",tabindex:"-1",style:O({zIndex:11,opacity:p.value.end?1:0,pointerEvents:p.value.end?"auto":"none"}),onClick:c[3]||(c[3]=r=>be(ye))},null,8,["name","style"])):E("",!0)],4),M("div",{class:q(I(H)["tab-border-horizontal"]),"aria-hidden":"true","data-direction":e.direction,"data-compact-spacing":e.compactSpacing,"data-scrollable":m.value&&e.overflowType==="scrollable"||void 0},null,10,va)],10,ca))}});P.__docgenInfo={exportName:"default",displayName:"Tab",type:1,props:[{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"ariaLabelledby",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"alignment",global:!1,description:"",tags:[],required:!1,type:"TabAlignment",declarations:[],schema:{kind:"enum",type:"TabAlignment",schema:['"start"','"center"']},default:'"start"'},{name:"options",global:!1,description:"",tags:[],required:!0,type:"TabItemProps[]",declarations:[],schema:{kind:"array",type:"TabItemProps[]"}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']},default:'"horizontal"'},{name:"overflowType",global:!1,description:"",tags:[],required:!1,type:'"scrollable" | "dropdown"',declarations:[],schema:{kind:"enum",type:'"scrollable" | "dropdown"',schema:['"scrollable"','"dropdown"']},default:'"scrollable"'},{name:"inverted",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"selectedTabId",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedTabId",description:"",tags:[],type:"[value: string]",signature:'(event: "update:selectedTabId", value: string): void',declarations:[],schema:["string"]}],slots:[],exposed:[{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"alignment",type:"TabAlignment",description:"",declarations:[],schema:{kind:"enum",type:"TabAlignment",schema:['"start"','"center"']}},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabelledby",type:"string",description:"",declarations:[],schema:"string"},{name:"options",type:"TabItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"TabItemProps[]"}},{name:"selectedTabId",type:"string",description:"",declarations:[],schema:"string"},{name:"direction",type:"Direction",description:"",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"overflowType",type:'"scrollable" | "dropdown"',description:"",declarations:[],schema:{kind:"enum",type:'"scrollable" | "dropdown"',schema:['"scrollable"','"dropdown"']}},{name:"inverted",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/tab/Tab.vue"};const{expect:n,fn:ya,userEvent:u,waitFor:F,within:D}=__STORYBOOK_MODULE_TEST__,Fa={title:"Composants/Tab",component:P,argTypes:{options:{control:"object"},alignment:{control:"select",options:["start","center"]},direction:{control:"select",options:["horizontal","vertical"]},selectedTabId:{control:"text"},compactSpacing:{control:"boolean"},inverted:{control:"boolean"},overflowType:{control:"select",options:["scrollable","dropdown"]},ariaLabel:{control:"text",description:"Accessible name for the tab list"}}},x=[{id:"tab-1",label:"First Tab",panelId:"panel-1"},{id:"tab-2",label:"Second Tab",panelId:"panel-2"},{id:"tab-3",label:"Third Tab",panelId:"panel-3"}],pe="color: var(--content-secondary); font-family: Arial",me={props:{options:{type:Array,required:!0},selectedTabId:{type:String,default:void 0}},template:`
    <div style="height: 100px; border: 1px solid var(--border-secondary); padding: 8px; margin-top: 16px; ${pe}">
      <div
        v-for="tab in options"
        :id="tab.panelId"
        :key="tab.id"
        role="tabpanel"
        :aria-labelledby="tab.id"
        :hidden="selectedTabId !== tab.id"
      >
        Contenu onglet {{ tab.label ?? tab.id }}
      </div>
    </div>
  `},S=(e="")=>t=>({components:{Panels:me,Tab:P},setup:()=>({args:t,selectedTabId:A(t.selectedTabId)}),template:`
      <div style="${e}">
        <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        <Panels :options="args.options" :selected-tab-id="selectedTabId" />
      </div>
    `}),y={args:{options:x,selectedTabId:"tab-2",alignment:"start",overflowType:"scrollable",ariaLabel:"Sample tabs"},render:e=>({components:{Tab:P},setup:()=>({args:e,selectedTabId:A(e.selectedTabId)}),template:`
      <div>
        <div style="height: 100%; padding: 16px; font-family: Arial">
          <span>Normal</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        </div>
        <div
          style="background-color: var(--background-inverse); margin-top: 16px; padding: 10px; font-family: Arial"
        >
          <span style="color: var(--content-primary-inverse)">Inverted</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" inverted />
        </div>
      </div>
      <div style="height: 100px; border: 1px solid #ccc; padding: 8px; margin-top: 64px; ${pe}">
        <div
          v-for="tab in args.options"
          :id="tab.panelId"
          :key="tab.id"
          role="tabpanel"
          :aria-labelledby="tab.id"
          :hidden="selectedTabId !== tab.id"
        >
          Contenu onglet {{ tab.label }}
        </div>
      </div>
    `})},V={args:{...y.args,selectedTabId:"tab-1",direction:"vertical"},render:S("display: flex; gap: 16px")},j={args:{...y.args,selectedTabId:"tab-1",compactSpacing:!0},render:e=>({components:{Panels:me,Tab:P},setup:()=>({args:e,selectedTabId:A(e.selectedTabId)}),template:`
      <div style="display: flex; flex-direction: column; gap: 32px">
        <div>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="display: flex; gap: 16px; height: 200px">
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" direction="vertical" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    `})},ce=[{id:"photos",label:"Photos",panelId:"panel-1",icon:"photo-camera"},{id:"videos",label:"Vidéos",panelId:"panel-2",icon:"video-camera"},{id:"musique",label:"Musique",panelId:"panel-3",icon:"headphones"}],U={args:{...y.args,selectedTabId:"photos",options:ce.map(e=>({...e,disabled:e.id==="videos"}))},render:S()},$={args:{...y.args,selectedTabId:"home",options:[{id:"home",panelId:"panel-1",icon:"home",ariaLabel:"Home"},{id:"bookmarks",panelId:"panel-2",icon:"bookmarks",ariaLabel:"Bookmarks"},{id:"chat",panelId:"panel-3",icon:"chat",ariaLabel:"Chat"},{id:"settings",panelId:"panel-4",icon:"settings",ariaLabel:"Settings"}]},render:S()},Y={args:{...y.args,selectedTabId:"photos",options:[{...ce[0],badgeCount:5,badgeContent:"number",badgeType:"indicator",showBadge:!0},...ce.slice(1)]},render:S()},Z={tags:["!autodocs"],args:{...y.args,options:[{id:"none",label:"No badge"},{id:"indicator",label:"Indicator",showBadge:!0},{id:"number",label:"Number",badgeContent:"number",badgeCount:5},{id:"icon",label:"Icon",badgeContent:"icon",badgeIcon:"notification"},{id:"neutral",label:"Neutral",showBadge:!0,badgeType:"neutral"},{id:"type-only",label:"Type only",badgeType:"neutral"},{id:"count-only",label:"Count only",badgeCount:5},{id:"zero",label:"Zero",badgeContent:"number",badgeCount:0},{id:"missing-icon",label:"Missing icon",badgeContent:"icon"},{id:"disabled-number",label:"Disabled",disabled:!0,badgeContent:"number",badgeCount:5}].map(e=>({...e,panelId:`panel-${e.id}`})),selectedTabId:"none",direction:"vertical",ariaLabel:"Badge visibility"},render:S(),play:async({canvasElement:e})=>{const t=D(e),a=["indicator","number","icon","neutral"];for(const s of t.getAllByRole("tab")){const o=D(s).queryByTestId("badge");a.includes(s.id)?(await n(o).toBeVisible(),await n(o).toHaveAttribute("data-badge-type",s.id==="neutral"?"neutral":"indicator")):await n(o).not.toBeInTheDocument()}await n(t.getByRole("tab",{name:"Number, 5"})).toBeInTheDocument(),await n(t.getByRole("tab",{name:"Icon. Notification"})).toBeInTheDocument()}},Wt=[{...x[0],label:"First Tab very long and descriptive"},...x.slice(1),{id:"tab-4",label:"Fourth Tab",panelId:"panel-4",disabled:!0},{id:"tab-5",label:"Fifth Tab",panelId:"panel-5"}],L={args:{...y.args,options:Wt,selectedTabId:"tab-1"},render:e=>({components:{Panels:me,Tab:P},setup:()=>({args:e,selectedTabId:A(e.selectedTabId)}),template:`
      <div style="display: flex; flex-direction: column; gap: 32px; ${pe}">
        <div style="width: 400px">
          <span>Scrollable</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="width: 400px">
          <span>Dropdown</span>
          <Tab
            v-bind="args"
            v-model:selected-tab-id="selectedTabId"
            overflow-type="dropdown"
            aria-label="Dropdown tabs"
          />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    `})},X={tags:["!autodocs"],args:{...L.args},render:L.render,play:async({canvasElement:e})=>{const t=D(e),a=D(document.body),s=await t.findByRole("button",{name:"Voir les onglets suivants"}),o=t.getByRole("tablist",{name:"Sample tabs"});await u.click(s),await F(()=>n(o.scrollLeft).toBeGreaterThan(0));const d=await t.findByRole("button",{name:"Afficher les onglets"}),l=D(t.getByRole("tablist",{name:"Dropdown tabs"}));await n(d).toHaveAttribute("aria-expanded","false"),await u.click(d),await n(d).toHaveAttribute("aria-expanded","true"),await u.click(await a.findByRole("menuitem",{name:"Second Tab"})),await F(()=>n(a.queryByRole("menu")).not.toBeInTheDocument()),await n(l.getByRole("tab",{name:"Second Tab",selected:!0})).toBeVisible(),await n(d).toHaveFocus(),await u.keyboard("{Enter}"),await F(()=>n(a.getByRole("menuitem",{name:"First Tab very long and descriptive"})).toHaveFocus()),await u.keyboard(It),await u.keyboard("{Enter}"),await F(()=>n(a.queryByRole("menu")).not.toBeInTheDocument()),await n(l.getByRole("tab",{name:"Third Tab",selected:!0})).toBeVisible(),await n(d).toHaveFocus()}},J={tags:["!autodocs"],args:{...y.args,options:Wt,selectedTabId:"tab-1"},render:S("height: 150px"),play:async({canvasElement:e})=>{const t=D(e),[a,s,o,d,l]=t.getAllByRole("tab"),v=async p=>{await n(p).toHaveAttribute("aria-selected","true"),await n(p).toHaveFocus(),await n(document.getElementById(p.getAttribute("aria-controls"))).toBeVisible()};Ft(),await u.tab(),await v(a);for(const p of[s,o,l,a])await u.keyboard(Rt),await v(p);await n(d).toHaveAttribute("aria-disabled","true"),await u.keyboard(Mt),await v(l)}},b={tags:["!autodocs"],args:{options:x,ariaLabel:"Fallback tabs","onUpdate:selectedTabId":ya()},render:e=>({components:{Tab:P},setup:()=>({args:e,selectedTabId:A(e.selectedTabId)}),template:`
      <button type="button">Before tabs</button>
      <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
      <button type="button">After tabs</button>
    `}),play:async({canvasElement:e,args:t})=>{const a=D(e),s=a.getAllByRole("tab"),o=s.filter(m=>m.getAttribute("aria-disabled")!=="true"),d=o.find(m=>m.id===t.selectedTabId)??o[0],l=t.direction==="vertical";a.getByRole("button",{name:"Before tabs"}).focus(),await u.tab(),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-selected","true"),await n(s.filter(m=>m.tabIndex===0)).toEqual([d]);const v=t.options.some(m=>m.id===t.selectedTabId);await n(t["onUpdate:selectedTabId"]).toHaveBeenCalledTimes(v?0:1);const p=o[(o.indexOf(d)-1+o.length)%o.length];await u.keyboard(l?Lt:Mt),await n(p).toHaveFocus(),await n(t["onUpdate:selectedTabId"]).toHaveBeenLastCalledWith(p.id),await u.keyboard(l?It:Rt),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-selected","true"),await u.tab(),await n(a.getByRole("button",{name:"After tabs"})).toHaveFocus()}},xt=x.map((e,t)=>({...e,disabled:t===0})),Q={...b,args:{...b.args,selectedTabId:"missing-tab"}},ee={...b,args:{...b.args,options:xt}},te={...b,args:{...b.args,options:xt,selectedTabId:"missing-tab"}},ae={...b,args:{...b.args,direction:"vertical"}},ne={...b,args:{...b.args,selectedTabId:"tab-2"}},B={...b,args:{...b.args,options:x.map(e=>({...e,disabled:!0}))},play:async({canvasElement:e,args:t})=>{const a=D(e);for(const s of a.queryAllByRole("tab"))await n(s).toHaveAttribute("tabindex","-1"),await n(s).toHaveAttribute("aria-selected","false");await n(t["onUpdate:selectedTabId"]).not.toHaveBeenCalled(),a.getByRole("button",{name:"Before tabs"}).focus(),await u.tab(),await n(a.getByRole("button",{name:"After tabs"})).toHaveFocus()}},oe={...B,args:{...b.args,options:[]}},fe=`[Tab] Option with id "home" must have either a label or an ariaLabel if it's icon only.`,se={tags:["!autodocs"],args:{options:x,ariaLabel:"Accessible names"},beforeEach:_t(fe),render:e=>({components:{Tab:P},setup:()=>({args:e,options:A([{id:"label",label:"Libellé seul",panelId:"p1"},{id:"aria-label",label:"Visible",ariaLabel:"3 nouvelles alertes",panelId:"p2"},{id:"badge",label:"Alertes",badgeContent:"number",badgeCount:3,panelId:"p3"},{id:"icon",icon:"view-column",ariaLabel:"Colonnes",badgeContent:"number",badgeCount:3,panelId:"p4"}]),invalidOption:{id:"home",icon:"home",panelId:"p5"}}),template:`
      <Tab v-bind="args" :options="options" />
      <button type="button" @click="options = [...options, invalidOption]">Add a tab without name</button>
    `}),play:async({canvasElement:e})=>{const t=D(e),a=["Libellé seul","3 nouvelles alertes","Alertes, 3","Colonnes. Notifications, 3"],s=t.getAllByRole("tab").map(o=>o.getAttribute("aria-label"));await n(s).toEqual(a),await Kt(fe,()=>u.click(t.getByRole("button"))),await n(t.getAllByRole("tab")).toHaveLength(a.length)}};var Ee,Te,Ne;y.parameters={...y.parameters,docs:{...(Ee=y.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    options: threeTabs,
    selectedTabId: "tab-2",
    alignment: "start",
    overflowType: "scrollable",
    ariaLabel: "Sample tabs"
  },
  render: args => ({
    components: {
      Tab
    },
    setup: () => ({
      args,
      selectedTabId: ref(args.selectedTabId)
    }),
    template: \`
      <div>
        <div style="height: 100%; padding: 16px; font-family: Arial">
          <span>Normal</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        </div>
        <div
          style="background-color: var(--background-inverse); margin-top: 16px; padding: 10px; font-family: Arial"
        >
          <span style="color: var(--content-primary-inverse)">Inverted</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" inverted />
        </div>
      </div>
      <div style="height: 100px; border: 1px solid #ccc; padding: 8px; margin-top: 64px; \${textStyle}">
        <div
          v-for="tab in args.options"
          :id="tab.panelId"
          :key="tab.id"
          role="tabpanel"
          :aria-labelledby="tab.id"
          :hidden="selectedTabId !== tab.id"
        >
          Contenu onglet {{ tab.label }}
        </div>
      </div>
    \`
  })
}`,...(Ne=(Te=y.parameters)==null?void 0:Te.docs)==null?void 0:Ne.source}}};var Me,Ie,Re;V.parameters={...V.parameters,docs:{...(Me=V.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "tab-1",
    direction: "vertical"
  },
  render: renderWithPanels("display: flex; gap: 16px")
}`,...(Re=(Ie=V.parameters)==null?void 0:Ie.docs)==null?void 0:Re.source}}};var Ae,ke,we;j.parameters={...j.parameters,docs:{...(Ae=j.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "tab-1",
    compactSpacing: true
  },
  render: args => ({
    components: {
      Panels,
      Tab
    },
    setup: () => ({
      args,
      selectedTabId: ref(args.selectedTabId)
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 32px">
        <div>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="display: flex; gap: 16px; height: 200px">
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" direction="vertical" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    \`
  })
}`,...(we=(ke=j.parameters)==null?void 0:ke.docs)==null?void 0:we.source}}};var De,He,qe;U.parameters={...U.parameters,docs:{...(De=U.parameters)==null?void 0:De.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "photos",
    options: mediaTabs.map(tab => ({
      ...tab,
      disabled: tab.id === "videos"
    }))
  },
  render: renderWithPanels()
}`,...(qe=(He=U.parameters)==null?void 0:He.docs)==null?void 0:qe.source}}};var Pe,We,xe;$.parameters={...$.parameters,docs:{...(Pe=$.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "home",
    options: [{
      id: "home",
      panelId: "panel-1",
      icon: "home",
      ariaLabel: "Home"
    }, {
      id: "bookmarks",
      panelId: "panel-2",
      icon: "bookmarks",
      ariaLabel: "Bookmarks"
    }, {
      id: "chat",
      panelId: "panel-3",
      icon: "chat",
      ariaLabel: "Chat"
    }, {
      id: "settings",
      panelId: "panel-4",
      icon: "settings",
      ariaLabel: "Settings"
    }]
  },
  render: renderWithPanels()
}`,...(xe=(We=$.parameters)==null?void 0:We.docs)==null?void 0:xe.source}}};var ze,Le,Se;Y.parameters={...Y.parameters,docs:{...(ze=Y.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "photos",
    options: [{
      ...mediaTabs[0],
      badgeCount: 5,
      badgeContent: "number",
      badgeType: "indicator",
      showBadge: true
    }, ...mediaTabs.slice(1)]
  },
  render: renderWithPanels()
}`,...(Se=(Le=Y.parameters)==null?void 0:Le.docs)==null?void 0:Se.source}}};var Ge,Ce,Oe;Z.parameters={...Z.parameters,docs:{...(Ge=Z.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    options: ([{
      id: "none",
      label: "No badge"
    }, {
      id: "indicator",
      label: "Indicator",
      showBadge: true
    }, {
      id: "number",
      label: "Number",
      badgeContent: "number",
      badgeCount: 5
    }, {
      id: "icon",
      label: "Icon",
      badgeContent: "icon",
      badgeIcon: "notification"
    }, {
      id: "neutral",
      label: "Neutral",
      showBadge: true,
      badgeType: "neutral"
    }, {
      id: "type-only",
      label: "Type only",
      badgeType: "neutral"
    }, {
      id: "count-only",
      label: "Count only",
      badgeCount: 5
    }, {
      id: "zero",
      label: "Zero",
      badgeContent: "number",
      badgeCount: 0
    }, {
      id: "missing-icon",
      label: "Missing icon",
      badgeContent: "icon"
    }, {
      id: "disabled-number",
      label: "Disabled",
      disabled: true,
      badgeContent: "number",
      badgeCount: 5
    }] satisfies Omit<TabItemProps, "panelId">[]).map(tab => ({
      ...tab,
      panelId: \`panel-\${tab.id}\`
    })),
    selectedTabId: "none",
    direction: "vertical",
    ariaLabel: "Badge visibility"
  },
  render: renderWithPanels(),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const tabsWithBadge = ["indicator", "number", "icon", "neutral"];
    for (const tab of canvas.getAllByRole("tab")) {
      const badge = within(tab).queryByTestId("badge");
      if (tabsWithBadge.includes(tab.id)) {
        await expect(badge).toBeVisible();
        await expect(badge).toHaveAttribute("data-badge-type", tab.id === "neutral" ? "neutral" : "indicator");
      } else {
        await expect(badge).not.toBeInTheDocument();
      }
    }
    await expect(canvas.getByRole("tab", {
      name: "Number, 5"
    })).toBeInTheDocument();
    await expect(canvas.getByRole("tab", {
      name: "Icon. Notification"
    })).toBeInTheDocument();
  }
}`,...(Oe=(Ce=Z.parameters)==null?void 0:Ce.docs)==null?void 0:Oe.source}}};var Be,Ke,_e;L.parameters={...L.parameters,docs:{...(Be=L.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    options: longTabs,
    selectedTabId: "tab-1"
  },
  render: args => ({
    components: {
      Panels,
      Tab
    },
    setup: () => ({
      args,
      selectedTabId: ref(args.selectedTabId)
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 32px; \${textStyle}">
        <div style="width: 400px">
          <span>Scrollable</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="width: 400px">
          <span>Dropdown</span>
          <Tab
            v-bind="args"
            v-model:selected-tab-id="selectedTabId"
            overflow-type="dropdown"
            aria-label="Dropdown tabs"
          />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    \`
  })
}`,...(_e=(Ke=L.parameters)==null?void 0:Ke.docs)==null?void 0:_e.source}}};var Fe,Ve,je;X.parameters={...X.parameters,docs:{...(Fe=X.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...OverflowType.args
  },
  render: OverflowType.render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);

    // The arrows appear when the tabs overflow, and scroll them.
    const nextButton = await canvas.findByRole("button", {
      name: "Voir les onglets suivants"
    });
    const scrollableTabs = canvas.getByRole("tablist", {
      name: "Sample tabs"
    });
    await userEvent.click(nextButton);
    await waitFor(() => expect(scrollableTabs.scrollLeft).toBeGreaterThan(0));
    const dropdownButton = await canvas.findByRole("button", {
      name: "Afficher les onglets"
    });
    const tabList = within(canvas.getByRole("tablist", {
      name: "Dropdown tabs"
    }));
    await expect(dropdownButton).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(dropdownButton);
    await expect(dropdownButton).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(await page.findByRole("menuitem", {
      name: "Second Tab"
    }));
    await waitFor(() => expect(page.queryByRole("menu")).not.toBeInTheDocument());
    await expect(tabList.getByRole("tab", {
      name: "Second Tab",
      selected: true
    })).toBeVisible();
    await expect(dropdownButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(page.getByRole("menuitem", {
      name: "First Tab very long and descriptive"
    })).toHaveFocus());
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(page.queryByRole("menu")).not.toBeInTheDocument());
    await expect(tabList.getByRole("tab", {
      name: "Third Tab",
      selected: true
    })).toBeVisible();
    await expect(dropdownButton).toHaveFocus();
  }
}`,...(je=(Ve=X.parameters)==null?void 0:Ve.docs)==null?void 0:je.source}}};var Ue,$e,Ye;J.parameters={...J.parameters,docs:{...(Ue=J.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    options: longTabs,
    selectedTabId: "tab-1"
  },
  render: renderWithPanels("height: 150px"),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [first, second, third, fourth, fifth] = canvas.getAllByRole("tab");
    const expectSelected = async (tab: HTMLElement) => {
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(tab).toHaveFocus();
      await expect(document.getElementById(tab.getAttribute("aria-controls")!)).toBeVisible();
    };
    focusElementBeforeComponent();
    await userEvent.tab();
    await expectSelected(first);
    for (const nextTab of [second, third, fifth, first]) {
      await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
      await expectSelected(nextTab);
    }
    await expect(fourth).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await expectSelected(fifth);
  }
}`,...(Ye=($e=J.parameters)==null?void 0:$e.docs)==null?void 0:Ye.source}}};var Ze,Xe,Je;b.parameters={...b.parameters,docs:{...(Ze=b.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    options: threeTabs,
    ariaLabel: "Fallback tabs",
    "onUpdate:selectedTabId": fn()
  },
  render: args => ({
    components: {
      Tab
    },
    setup: () => ({
      args,
      selectedTabId: ref(args.selectedTabId)
    }),
    template: \`
      <button type="button">Before tabs</button>
      <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
      <button type="button">After tabs</button>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    const enabledTabs = tabs.filter(tab => tab.getAttribute("aria-disabled") !== "true");
    const initialTab = enabledTabs.find(tab => tab.id === args.selectedTabId) ?? enabledTabs[0];
    const isVertical = args.direction === "vertical";
    canvas.getByRole("button", {
      name: "Before tabs"
    }).focus();
    await userEvent.tab();
    await expect(initialTab).toHaveFocus();
    await expect(initialTab).toHaveAttribute("aria-selected", "true");
    await expect(tabs.filter(tab => tab.tabIndex === 0)).toEqual([initialTab]);
    const isSelectionValid = args.options.some(option => option.id === args.selectedTabId);
    await expect(args["onUpdate:selectedTabId"]).toHaveBeenCalledTimes(isSelectionValid ? 0 : 1);
    const previousTab = enabledTabs[(enabledTabs.indexOf(initialTab) - 1 + enabledTabs.length) % enabledTabs.length];
    await userEvent.keyboard(isVertical ? TESTING_ARROW_UP_KEY : TESTING_ARROW_LEFT_KEY);
    await expect(previousTab).toHaveFocus();
    await expect(args["onUpdate:selectedTabId"]).toHaveBeenLastCalledWith(previousTab.id);
    await userEvent.keyboard(isVertical ? TESTING_ARROW_DOWN_KEY : TESTING_ARROW_RIGHT_KEY);
    await expect(initialTab).toHaveFocus();
    await expect(initialTab).toHaveAttribute("aria-selected", "true");
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "After tabs"
    })).toHaveFocus();
  }
}`,...(Je=(Xe=b.parameters)==null?void 0:Xe.docs)==null?void 0:Je.source}}};var Qe,et,tt;Q.parameters={...Q.parameters,docs:{...(Qe=Q.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    selectedTabId: "missing-tab"
  }
}`,...(tt=(et=Q.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var at,nt,ot;ee.parameters={...ee.parameters,docs:{...(at=ee.parameters)==null?void 0:at.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    options: firstDisabledTabs
  }
}`,...(ot=(nt=ee.parameters)==null?void 0:nt.docs)==null?void 0:ot.source}}};var st,rt,lt;te.parameters={...te.parameters,docs:{...(st=te.parameters)==null?void 0:st.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    options: firstDisabledTabs,
    selectedTabId: "missing-tab"
  }
}`,...(lt=(rt=te.parameters)==null?void 0:rt.docs)==null?void 0:lt.source}}};var it,dt,ct;ae.parameters={...ae.parameters,docs:{...(it=ae.parameters)==null?void 0:it.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    direction: "vertical"
  }
}`,...(ct=(dt=ae.parameters)==null?void 0:dt.docs)==null?void 0:ct.source}}};var pt,mt,bt;ne.parameters={...ne.parameters,docs:{...(pt=ne.parameters)==null?void 0:pt.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    selectedTabId: "tab-2"
  }
}`,...(bt=(mt=ne.parameters)==null?void 0:mt.docs)==null?void 0:bt.source}}};var gt,ut,vt;B.parameters={...B.parameters,docs:{...(gt=B.parameters)==null?void 0:gt.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    options: threeTabs.map(tab => ({
      ...tab,
      disabled: true
    }))
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    for (const tab of canvas.queryAllByRole("tab")) {
      await expect(tab).toHaveAttribute("tabindex", "-1");
      await expect(tab).toHaveAttribute("aria-selected", "false");
    }
    await expect(args["onUpdate:selectedTabId"]).not.toHaveBeenCalled();
    canvas.getByRole("button", {
      name: "Before tabs"
    }).focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "After tabs"
    })).toHaveFocus();
  }
}`,...(vt=(ut=B.parameters)==null?void 0:ut.docs)==null?void 0:vt.source}}};var ht,yt,ft;oe.parameters={...oe.parameters,docs:{...(ht=oe.parameters)==null?void 0:ht.docs,source:{originalSource:`{
  ...AllTabsDisabled,
  args: {
    ...WithoutSelectedTab.args,
    options: []
  }
}`,...(ft=(yt=oe.parameters)==null?void 0:yt.docs)==null?void 0:ft.source}}};var Et,Tt,Nt;se.parameters={...se.parameters,docs:{...(Et=se.parameters)==null?void 0:Et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    options: threeTabs,
    ariaLabel: "Accessible names"
  },
  beforeEach: acceptLogError(missingNameError),
  render: args => ({
    components: {
      Tab
    },
    setup: () => ({
      args,
      options: ref<TabItemProps[]>([{
        id: "label",
        label: "Libellé seul",
        panelId: "p1"
      }, {
        id: "aria-label",
        label: "Visible",
        ariaLabel: "3 nouvelles alertes",
        panelId: "p2"
      }, {
        id: "badge",
        label: "Alertes",
        badgeContent: "number",
        badgeCount: 3,
        panelId: "p3"
      }, {
        id: "icon",
        icon: "view-column",
        ariaLabel: "Colonnes",
        badgeContent: "number",
        badgeCount: 3,
        panelId: "p4"
      }]),
      invalidOption: {
        id: "home",
        icon: "home",
        panelId: "p5"
      }
    }),
    template: \`
      <Tab v-bind="args" :options="options" />
      <button type="button" @click="options = [...options, invalidOption]">Add a tab without name</button>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const expectedNames = ["Libellé seul", "3 nouvelles alertes", "Alertes, 3", "Colonnes. Notifications, 3"];
    const names = canvas.getAllByRole("tab").map(tab => tab.getAttribute("aria-label"));
    await expect(names).toEqual(expectedNames);
    await expectConsoleErrorDuring(missingNameError, () => userEvent.click(canvas.getByRole("button")));
    await expect(canvas.getAllByRole("tab")).toHaveLength(expectedNames.length);
  }
}`,...(Nt=(Tt=se.parameters)==null?void 0:Tt.docs)==null?void 0:Nt.source}}};const Va=["Default","Vertical","CompactSpacing","WithIcons","IconsOnly","WithBadge","BadgeVisibility","OverflowType","OverflowTypeInteraction","KeyboardInteraction","WithoutSelectedTab","InvalidSelectedTab","FirstTabDisabled","InvalidSelectedTabWithFirstDisabled","VerticalWithoutSelectedTab","SelectedTabIsPreserved","AllTabsDisabled","EmptyOptions","AccessibleNameValidation"];export{se as AccessibleNameValidation,B as AllTabsDisabled,Z as BadgeVisibility,j as CompactSpacing,y as Default,oe as EmptyOptions,ee as FirstTabDisabled,$ as IconsOnly,Q as InvalidSelectedTab,te as InvalidSelectedTabWithFirstDisabled,J as KeyboardInteraction,L as OverflowType,X as OverflowTypeInteraction,ne as SelectedTabIsPreserved,V as Vertical,ae as VerticalWithoutSelectedTab,Y as WithBadge,U as WithIcons,b as WithoutSelectedTab,Va as __namedExportsOrder,Fa as default};
