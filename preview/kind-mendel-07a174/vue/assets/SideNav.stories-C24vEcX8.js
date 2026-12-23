import{g as At,_ as Jt,s as Qt}from"./BaseSideNav-BjtFyENe.js";import{a as ke,T as Rt,e as Zt}from"./keyboard-test.constants-CjCB-RJa.js";import{d as T,b as n,o as c,e as v,f as h,c as u,F as xe,N as M,O as Ee,m as Ne,M as f,h as C,n as d,t as P,j as I,P as qt,r as L,D as en,E as an,a as B,p as V,l as tn,s as nn,u as Ke,U as sn,w as _e,A as on,R as rn,i as ln}from"./iframe-BycyvtMk.js";import{c as cn}from"./mock-router-CDkfQckQ.js";import{e as dn}from"./testing.utils-DWJWtQDP.js";import{_ as mn}from"./NavigationProvider-DVs2X0jN.js";import{_ as Te}from"./Divider-BzDyUyLf.js";import{u as Pt,r as Ht,a as pn,E as Dt}from"./link.constants-BsLDjXXg.js";import{E as Ae,S as Re,a as un}from"./keyboard.constants-CQQ7178-.js";import{P as qe}from"./button-badge-Ddovu7m1.js";import{I as Ie,s as gn,_ as Ot}from"./Badge-BLaheDos.js";import{_ as Pe}from"./Icon-CpCh9Xrb.js";import{_ as yn}from"./Tooltip-DKhWJquz.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-D_JuK1wQ.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-DikmK8EA.js";import"./Overlay-BMYPA-sA.js";const $e={HEADER_CONFIG_AND_CUSTOM:"SideNav: Both headerConfig and a custom header were provided. The custom header takes precedence.",FOOTER_ITEMS_AND_CUSTOM:"SideNav: Both footerItems (or collapsible default footer) and a custom footer were provided. The custom footer takes precedence."},vn=[{condition:e=>e.hasCustomHeader&&e.hasHeaderConfig,issue:$e.HEADER_CONFIG_AND_CUSTOM},{condition:e=>e.hasCustomFooter&&(e.hasFooterItems||!!e.collapsible),issue:$e.FOOTER_ITEMS_AND_CUSTOM}];function Mt(e){var t;return((t=vn.find(({condition:i})=>i(e)))==null?void 0:t.issue)??null}function hn(e,a,t){return!e&&!!(a!=null&&a.length||t)}Mt.__docgenInfo={exportName:"getSideNavConfigurationIssues",displayName:"getSideNavConfigurationIssues",type:2,props:[{name:"hasCustomHeader",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasHeaderConfig",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasCustomFooter",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasFooterItems",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapsible",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/side-nav/side-nav.utils.ts"};function He(e=!1,a=!1){return e?Ie.s:a?Ie.l:Ie.m}function Ce(e){return e?gn({showBadge:!0,badgeContent:e.content??"number",badgeCount:e.count,badgeIcon:e.icon}):!1}function Ft(e){return e.badgeType??"indicator"}He.__docgenInfo={exportName:"getNavItemLabelIconSize",displayName:"getNavItemLabelIconSize",type:2,props:[{name:"valueOf",global:!1,description:"Returns the primitive value of the specified object.",tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/side-nav/nav-item/nav-item.utils.ts"};Ce.__docgenInfo={exportName:"shouldDisplaySideNavBadge",displayName:"shouldDisplaySideNavBadge",type:2,props:[{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']}},{name:"size",global:!1,description:"",tags:[],required:!1,type:"BadgeSize",declarations:[],schema:{kind:"enum",type:"BadgeSize",schema:['"s"','"m"','"l"','"xs"']}},{name:"content",global:!1,description:"",tags:[],required:!1,type:"BadgeContent",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"count",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"withPlusSign",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/side-nav/nav-item/nav-item.utils.ts"};Ft.__docgenInfo={exportName:"getCollapsedSideNavBadgeType",displayName:"getCollapsedSideNavBadgeType",type:2,props:[{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']}},{name:"size",global:!1,description:"",tags:[],required:!1,type:"BadgeSize",declarations:[],schema:{kind:"enum",type:"BadgeSize",schema:['"s"','"m"','"l"','"xs"']}},{name:"content",global:!1,description:"",tags:[],required:!1,type:"BadgeContent",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"count",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"withPlusSign",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/side-nav/nav-item/nav-item.utils.ts"};const De=T({__name:"NavBadge",props:{badge:{}},setup(e){return(a,t)=>e.badge&&n(Ce)(e.badge)?(c(),v(Ot,{key:0,"badge-type":e.badge.badgeType,size:e.badge.size,content:e.badge.content,count:e.badge.count,icon:e.badge.icon},null,8,["badge-type","size","content","count","icon"])):h("",!0)}});De.__docgenInfo={exportName:"default",displayName:"NavBadge",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"badge",global:!1,description:"",tags:[],required:!1,type:"BadgeProps",declarations:[],schema:{kind:"object",type:"BadgeProps"}}],events:[],slots:[],exposed:[{name:"badge",type:"BadgeProps",description:"",declarations:[],schema:{kind:"object",type:"BadgeProps"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavBadge.vue"};const fn={key:1},Oe=T({__name:"NavLabel",props:{item:{},isCollapsed:{type:Boolean},isNested:{type:Boolean},iconClass:{}},setup(e){const a=I(()=>e.isCollapsed&&e.item.badge&&Ce(e.item.badge)?{badgeType:Ft(e.item.badge),size:"xs",content:"empty"}:void 0);return(t,i)=>(c(),u(xe,null,[e.item.icon&&e.item.hasLeadingIcon!==!1?(c(),v(M(a.value?Ot:n(qe)),Ee(Ne({key:0},a.value)),{default:f(()=>[C(Pe,{name:e.item.icon,class:d(e.iconClass),size:n(He)(e.isNested,e.isCollapsed)},null,8,["name","class","size"])]),_:1},16)):h("",!0),e.isCollapsed?h("",!0):(c(),u("span",fn,P(e.item.label),1))],64))}});Oe.__docgenInfo={exportName:"default",displayName:"NavLabel",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconClass",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"item",type:"NavItemProps",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconClass",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavLabel.vue"};const K=T({__name:"NavTooltip",props:{label:{},isCollapsed:{type:Boolean}},setup(e){return(a,t)=>(c(),v(M(e.isCollapsed&&e.label?yn:n(qe)),Ee(qt(e.isCollapsed&&e.label?{label:e.label,position:"right",arrow:!1,gap:12,shouldFocusTrigger:!1,triggerStyles:{outline:"none"}}:void 0)),{default:f(()=>[L(a.$slots,"default")]),_:3},16))}});K.__docgenInfo={exportName:"default",displayName:"NavTooltip",type:1,props:[{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavTooltip.vue"};function Lt(e,a){const t=Pt();return I(()=>{const{href:i,externalLink:s,label:r}=e();if(!i)return{component:"span",attrs:{role:"button","aria-label":a()?r:void 0}};const{component:p,target:y}=Ht(i,t.value),N=s?pn(r):r;return{component:p,attrs:{...y,target:s?"_blank":void 0,rel:s?"noopener noreferrer":void 0,"aria-label":a()?N:void 0}}})}const Wt=Symbol("side-nav-context");function Vt(e){an(Wt,e)}function Me(){const e=en(Wt);if(!e)throw new Error("The items of a SideNav must be used within a SideNav");return e}Vt.__docgenInfo={exportName:"provideSideNavContext",displayName:"provideSideNavContext",type:2,props:[{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"() => SideNavAppearance",declarations:[],schema:{kind:"event",type:"(): SideNavAppearance"}},{name:"contrast",global:!1,description:"",tags:[],required:!0,type:"() => SideNavContrast",declarations:[],schema:{kind:"event",type:"(): SideNavContrast"}},{name:"isActive",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => boolean",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): boolean"}},{name:"activate",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => void",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): void"}},{name:"isMenuOpen",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => boolean",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): boolean"}},{name:"changeMenuOpen",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps, isOpen: boolean) => void",declarations:[],schema:{kind:"event",type:"(item: NavItemProps, isOpen: boolean): void"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/side-nav-context.ts"};const bn="_navItemContainer_cyt4c_1",kn="_navItemLeft_cyt4c_54",Nn="_navItem_cyt4c_1",Cn="_navItemRight_cyt4c_71",wn="_srOnly_cyt4c_117",x={navItemContainer:bn,navItemLeft:kn,navItem:Nn,navItemRight:Cn,srOnly:wn},Kt=T({__name:"NavItem",props:{item:{},isNested:{type:Boolean}},setup(e){const a=Me(),t=I(()=>a.isCollapsed()),i=Lt(()=>e.item,()=>t.value),s=V(!1);function r(){var y,N;e.item.href&&a.activate(e.item),(N=(y=e.item).onClick)==null||N.call(y)}function p(y){(y.key===Ae||y.key===Re)&&(y.preventDefault(),r())}return(y,N)=>(c(),v(K,{label:e.item.label,"is-collapsed":t.value},{default:f(()=>[(c(),v(M(e.item.href?n(i).component:"div"),Ne({id:e.item.id},e.item.href?n(i).attrs:void 0,{class:n(x).navItemContainer,"aria-current":e.item.href&&n(a).isActive(e.item)?"page":void 0,"data-collapsed":t.value,"data-appearance":n(a).appearance(),"data-nested":e.isNested,"data-active":n(a).isActive(e.item),"data-focused":s.value||void 0,onClick:r}),{default:f(()=>[(c(),v(M(e.item.href?n(qe):"span"),Ee(qt(e.item.href?void 0:{...n(i).attrs,class:n(x).navItem,tabindex:0,onKeydown:p,onFocus:()=>s.value=!0,onBlur:()=>s.value=!1})),{default:f(()=>[B("div",{class:d(n(x).navItemLeft)},[C(Oe,{item:e.item,"is-collapsed":t.value,"is-nested":e.isNested,"icon-class":n(x).icon},null,8,["item","is-collapsed","is-nested","icon-class"])],2),B("div",{class:d(n(x).navItemRight)},[t.value?h("",!0):(c(),v(De,{key:0,badge:e.item.badge},null,8,["badge"]))],2)]),_:1},16)),e.item.externalLink&&e.item.href&&!t.value?(c(),u("span",{key:0,class:d(n(x).srOnly)},", "+P(n(Dt)),3)):h("",!0)]),_:1},16,["id","class","aria-current","data-collapsed","data-appearance","data-nested","data-active","data-focused"]))]),_:1},8,["label","is-collapsed"]))}});Kt.__docgenInfo={exportName:"default",displayName:"NavItem",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"item",type:"NavItemProps",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/navItem/NavItem.vue"};const In="_navMenuContainer_n8e33_1",Sn="_navMenu_n8e33_1",Bn="_menuContentLeft_n8e33_43",xn="_menuContentRight_n8e33_48",En="_menuIcon_n8e33_112",Tn="_nestedMenu_n8e33_127",An="_icon_n8e33_150",q={navMenuContainer:In,navMenu:Sn,menuContentLeft:Bn,menuContentRight:xn,menuIcon:En,nestedMenu:Tn,icon:An},Rn=["id","data-collapsed","data-appearance","data-nested","data-open","data-active"],_t=T({__name:"NavMenu",props:{item:{},isNested:{type:Boolean}},setup(e){const a=Me(),t=I(()=>a.isCollapsed()),i=I(()=>a.isMenuOpen(e.item)),s=Lt(()=>e.item,()=>t.value),r=`nav-menu-content-${tn()}`,p=I(()=>!t.value&&e.item.hasMenuIcon!==!1),y=I(()=>!t.value&&(Ce(e.item.badge)||p.value));function N(){var o,k;(k=(o=e.item).onClick)==null||k.call(o),a.changeMenuOpen(e.item,!i.value)}function j(o){o.key===Ae||o.key===Re?(o.preventDefault(),N()):o.key===un&&i.value&&(o.preventDefault(),a.changeMenuOpen(e.item,!1))}return(o,k)=>(c(),u("li",{id:e.item.id,class:d(n(q).navMenuContainer),"data-collapsed":t.value,"data-appearance":n(a).appearance(),"data-nested":e.isNested,"data-open":i.value,"data-active":e.item.active},[C(K,{label:e.item.label,"is-collapsed":t.value},{default:f(()=>[(c(),v(M(n(s).component),Ne(n(s).attrs,{class:n(q).navMenu,tabindex:"0",role:t.value?n(s).attrs.role:"button","aria-expanded":t.value?void 0:i.value,"aria-controls":t.value?void 0:r,onClick:N,onKeydown:j}),{default:f(()=>[B("div",{class:d(n(q).menuContentLeft)},[C(Oe,{item:e.item,"is-collapsed":t.value,"is-nested":e.isNested,"icon-class":n(q).icon},null,8,["item","is-collapsed","is-nested","icon-class"])],2),y.value?(c(),u("div",{key:0,class:d(n(q).menuContentRight)},[C(De,{badge:e.item.badge},null,8,["badge"]),p.value?(c(),v(Pe,{key:0,name:"arrow-chevron-right",class:d(n(q).menuIcon),"data-open":i.value},null,8,["class","data-open"])):h("",!0)],2)):h("",!0),e.item.externalLink&&e.item.href&&!t.value?(c(),u("span",{key:1,class:d(n(x).srOnly)}," , "+P(n(Dt)),3)):h("",!0)]),_:1},16,["class","role","aria-expanded","aria-controls"]))]),_:1},8,["label","is-collapsed"]),t.value?h("",!0):(c(),v(we,{key:0,id:r,class:d(n(q).nestedMenu),items:e.item.items??[],"is-nested":"","data-open":i.value,inert:!i.value},null,8,["class","items","data-open","inert"]))],10,Rn))}});_t.__docgenInfo={exportName:"default",displayName:"NavMenu",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps & Partial<NavMenuProps>",declarations:[],schema:{kind:"object",type:"NavItemProps & Partial<NavMenuProps>"}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"item",type:"NavItemProps & Partial<NavMenuProps>",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps & Partial<NavMenuProps>"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/navMenu/NavMenu.vue"};const qn={key:1},Pn={key:2,"aria-hidden":"true"},we=T({__name:"NavItems",props:{items:{},isNested:{type:Boolean}},setup(e){const a=Me(),t=I(()=>At(a.appearance(),a.contrast()));return(i,s)=>(c(),u("ul",null,[(c(!0),u(xe,null,nn(e.items,r=>{var p;return c(),u(xe,{key:r.id??r.label},[(p=r.items)!=null&&p.length?(c(),v(_t,{key:0,item:r,"is-nested":e.isNested},null,8,["item","is-nested"])):(c(),u("li",qn,[C(Kt,{item:r,"is-nested":e.isNested},null,8,["item","is-nested"])])),r.hasDivider?(c(),u("li",Pn,[C(Te,{appearance:t.value},null,8,["appearance"])])):h("",!0)],64)}),128))]))}});we.__docgenInfo={exportName:"default",displayName:"NavItems",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!0,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"isNested",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"items",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/NavItems.vue"};const Hn="_sideNavHeaderContainer_y5fd7_1",Dn="_sideNavHeader_y5fd7_1",On="_sideNavHeaderTitleContainer_y5fd7_43",Mn="_sideNavHeaderTitle_y5fd7_43",Fn="_sideNavHeaderIdentifier_y5fd7_52",Ln="_sideNavHeaderVersion_y5fd7_129",Wn="_sideNavBody_y5fd7_165",Vn="_sideNavFooterContainer_y5fd7_189",Kn="_sideNavFooter_y5fd7_189",_n="_sideNavFooterItems_y5fd7_202",$n="_collapsibleSection_y5fd7_219",zn="_collapseButton_y5fd7_234",S={sideNavHeaderContainer:Hn,sideNavHeader:Dn,sideNavHeaderTitleContainer:On,sideNavHeaderTitle:Mn,sideNavHeaderIdentifier:Fn,sideNavHeaderVersion:Ln,sideNavBody:Wn,sideNavFooterContainer:Vn,sideNavFooter:Kn,sideNavFooterItems:_n,collapsibleSection:$n,collapseButton:zn},Gn=["data-collapsed","data-appearance","aria-label"],jn={key:0},$t=T({__name:"SideNavDefaultFooter",props:{items:{},collapsible:{type:Boolean},isCollapsed:{type:Boolean},collapseLabel:{},appearance:{},dividerAppearance:{}},emits:["toggle"],setup(e,{emit:a}){const t=a;return(i,s)=>{var r;return c(),u("div",{class:d(n(S).sideNavFooterContainer)},[(r=e.items)!=null&&r.length?(c(),u("div",{key:0,class:d(n(S).sideNavFooterItems)},[C(we,{items:e.items},null,8,["items"])],2)):h("",!0),C(Te,{appearance:e.dividerAppearance},null,8,["appearance"]),B("div",{class:d(n(S).sideNavFooter)},[e.collapsible?(c(),u("div",{key:0,class:d(n(S).collapsibleSection)},[C(K,{label:e.collapseLabel,"is-collapsed":e.isCollapsed},{default:f(()=>[B("button",{type:"button",class:d([n(x).navItemContainer,n(S).collapseButton]),"data-collapsed":e.isCollapsed,"data-appearance":e.appearance,"aria-label":e.isCollapsed?e.collapseLabel:void 0,onClick:s[0]||(s[0]=p=>t("toggle"))},[B("span",{class:d(n(x).navItem)},[B("span",{class:d(n(x).navItemLeft)},[C(Pe,{name:e.isCollapsed?"arrow-double-right":"arrow-double-left",class:d(n(x).icon),size:n(He)(!1,e.isCollapsed)},null,8,["name","class","size"]),e.isCollapsed?h("",!0):(c(),u("span",jn,P(e.collapseLabel),1))],2)],2)],10,Gn)]),_:1},8,["label","is-collapsed"])],2)):h("",!0)],2)],2)}}});$t.__docgenInfo={exportName:"default",displayName:"SideNavDefaultFooter",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!1,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"collapsible",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapseLabel",global:!1,description:"Label of the button that collapses or expands the navigation.",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"toggle",description:"",tags:[],type:"[]",signature:'(event: "toggle"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"items",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapsible",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapseLabel",type:"string",description:"Label of the button that collapses or expands the navigation.",declarations:[],schema:"string"},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavDefaultFooter.vue"};const Yn=["data-compact","data-collapsed"],Un=["data-collapsed","data-appearance","data-compact"],Fe=T({__name:"SideNavHeaderContainer",props:{isCollapsed:{type:Boolean},isCompact:{type:Boolean},appearance:{},dividerAppearance:{}},setup(e){return(a,t)=>(c(),u("div",{class:d(n(S).sideNavHeaderContainer),"data-compact":e.isCompact,"data-collapsed":e.isCollapsed},[B("div",{class:d(n(S).sideNavHeader),"data-collapsed":e.isCollapsed,"data-appearance":e.appearance,"data-compact":e.isCompact},[L(a.$slots,"default")],10,Un),C(Te,{appearance:e.dividerAppearance},null,8,["appearance"])],10,Yn))}});Fe.__docgenInfo={exportName:"default",displayName:"SideNavHeaderContainer",type:1,props:[{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"isCompact",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavHeaderContainer.vue"};const Xn={key:0},Jn=["data-hidden"],zt=T({__name:"SideNavDefaultHeader",props:{headerConfig:{},isCollapsed:{type:Boolean},isVersionVisible:{type:Boolean},appearance:{},dividerAppearance:{}},setup(e){const a=Pt(),t=I(()=>{const{link:s,onClick:r,ariaLabel:p}=e.headerConfig;if(s){const{component:y,target:N}=Ht(s,a.value);return{component:y,attrs:{...N,"aria-label":p,onClick:r}}}return r?{component:"div",attrs:{role:"button",tabindex:0,"aria-label":p,onClick:r,onKeydown:i}}:{component:"div",attrs:{}}});function i(s){var r,p;(s.key===Ae||s.key===Re)&&(s.preventDefault(),(p=(r=e.headerConfig).onClick)==null||p.call(r))}return(s,r)=>(c(),v(Fe,{"is-collapsed":e.isCollapsed,"is-compact":!!e.headerConfig.isCompact,appearance:e.appearance,"divider-appearance":e.dividerAppearance},{default:f(()=>[C(K,{label:e.headerConfig.tooltip??e.headerConfig.title,"is-collapsed":e.isCollapsed},{default:f(()=>[(c(),v(M(t.value.component),Ne(t.value.attrs,{class:n(S).sideNavHeaderTitleContainer}),{default:f(()=>[B("div",{class:d(n(S).sideNavHeaderTitle)},[B("div",{class:d(n(S).sideNavHeaderIdentifier)},P(e.headerConfig.identifier),3),e.isCollapsed?h("",!0):(c(),u("h1",Xn,P(e.headerConfig.title),1))],2)]),_:1},16,["class"]))]),_:1},8,["label","is-collapsed"]),e.headerConfig.isCompact?h("",!0):(c(),u("div",{key:0,class:d(n(S).sideNavHeaderVersion),"data-hidden":!e.isVersionVisible},[B("span",null,P(e.headerConfig.version),1)],10,Jn))]),_:1},8,["is-collapsed","is-compact","appearance","divider-appearance"]))}});zt.__docgenInfo={exportName:"default",displayName:"SideNavDefaultHeader",type:1,props:[{name:"headerConfig",global:!1,description:"",tags:[],required:!0,type:"SideNavHeaderConfig",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isVersionVisible",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"headerConfig",type:"SideNavHeaderConfig",description:"",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"brand"','"inverse"']}},{name:"isVersionVisible",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavDefaultHeader.vue"};const Qn=300,_=T({__name:"SideNav",props:ln({defaultCollapsed:{type:Boolean},ariaLabel:{},collapsible:{type:Boolean},items:{},footerItems:{},headerConfig:{},openCollapseText:{default:"Ouvrir le menu"},closeCollapseText:{default:"Réduire le menu"},appearance:{default:"brand"},contrast:{default:"high"},size:{default:"m"}},{isCollapsed:{type:Boolean,default:void 0},isCollapsedModifiers:{},activeItem:{},activeItemModifiers:{}}),emits:["update:isCollapsed","update:activeItem"],setup(e){const a=Ke(e,"isCollapsed"),t=Ke(e,"activeItem"),i=sn(),s=I(()=>a.value??e.defaultCollapsed),r=I(()=>At(e.appearance,e.contrast)),p=I(()=>hn(i.footer,e.footerItems,e.collapsible)),y=V(!0);_e(s,(o,k,R)=>{if(o){y.value=!1;return}const Xt=setTimeout(()=>{y.value=!0},Qn);R(()=>clearTimeout(Xt))},{immediate:!0}),on(()=>{var k;const o=Mt({hasCustomHeader:!!i.header,hasHeaderConfig:!!e.headerConfig,hasCustomFooter:!!i.footer,hasFooterItems:!!((k=e.footerItems)!=null&&k.length),collapsible:e.collapsible});o&&console.warn(o)});const N=V(new Map);_e(()=>e.items,()=>N.value.clear());const j=({id:o,label:k})=>o??k;return Vt({isCollapsed:()=>s.value,appearance:()=>e.appearance,contrast:()=>e.contrast,isActive:o=>o.active??(!!o.id&&o.id===t.value),activate:({id:o})=>{t.value=o},isMenuOpen:o=>N.value.get(j(o))??!!o.open,changeMenuOpen:(o,k)=>{var R;N.value.set(j(o),k),(R=o.onOpenChange)==null||R.call(o,k)}}),(o,k)=>(c(),v(Jt,{size:e.size,"is-collapsed":s.value,appearance:e.appearance,contrast:e.contrast,"aria-label":e.ariaLabel},rn({body:f(()=>{var R;return[B("div",{class:d(n(S).sideNavBody)},[(R=e.items)!=null&&R.length?(c(),v(we,{key:0,items:e.items},null,8,["items"])):h("",!0)],2)]}),_:2},[o.$slots.header||e.headerConfig?{name:"header",fn:f(()=>[o.$slots.header?(c(),v(Fe,{key:0,"is-collapsed":s.value,appearance:e.appearance,"divider-appearance":r.value},{default:f(()=>[L(o.$slots,"header")]),_:3},8,["is-collapsed","appearance","divider-appearance"])):e.headerConfig?(c(),v(zt,{key:1,"header-config":e.headerConfig,"is-collapsed":s.value,"is-version-visible":y.value,appearance:e.appearance,"divider-appearance":r.value},null,8,["header-config","is-collapsed","is-version-visible","appearance","divider-appearance"])):h("",!0)]),key:"0"}:void 0,o.$slots.footer||p.value?{name:"footer",fn:f(()=>[L(o.$slots,"footer",{},()=>[C($t,{items:e.footerItems,collapsible:e.collapsible,"is-collapsed":s.value,"collapse-label":s.value?e.openCollapseText:e.closeCollapseText,appearance:e.appearance,"divider-appearance":r.value,onToggle:k[0]||(k[0]=R=>a.value=!s.value)},null,8,["items","collapsible","is-collapsed","collapse-label","appearance","divider-appearance"])])]),key:"1"}:void 0,o.$slots.default?{name:"default",fn:f(()=>[L(o.$slots,"default")]),key:"2"}:void 0]),1032,["size","is-collapsed","appearance","contrast","aria-label"]))}});_.__docgenInfo={exportName:"default",displayName:"SideNav",type:1,props:[{name:"defaultCollapsed",global:!1,description:"Initial state when `v-model:is-collapsed` is not used.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"size",global:!1,description:"",tags:[],required:!1,type:"SideNavSize",declarations:[],schema:{kind:"enum",type:"SideNavSize",schema:['"s"','"m"','"l"']},default:'"m"'},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']},default:'"brand"'},{name:"items",global:!1,description:"",tags:[],required:!0,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"contrast",global:!1,description:"",tags:[],required:!1,type:"SideNavContrast",declarations:[],schema:{kind:"enum",type:"SideNavContrast",schema:['"low"','"high"']},default:'"high"'},{name:"collapsible",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"footerItems",global:!1,description:"",tags:[],required:!1,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"headerConfig",global:!1,description:"",tags:[],required:!1,type:"SideNavHeaderConfig",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"openCollapseText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"Ouvrir le menu"'},{name:"closeCollapseText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"R\\u00E9duire le menu"'},{name:"isCollapsed",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"undefined"},{name:"activeItem",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:isCollapsed",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isCollapsed", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"update:activeItem",description:"",tags:[],type:"[value: string]",signature:'(event: "update:activeItem", value: string): void',declarations:[],schema:["string"]}],slots:[{name:"default",type:"any",description:"Content of the page, next to the navigation.",declarations:[],schema:"any"},{name:"header",type:"any",description:"Replaces headerConfig.",declarations:[],schema:"any"},{name:"footer",type:"any",description:"Replaces footerItems and the collapse button.",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"size",type:"SideNavSize",description:"",declarations:[],schema:{kind:"enum",type:"SideNavSize",schema:['"s"','"m"','"l"']}},{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"items",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"contrast",type:"SideNavContrast",description:"",declarations:[],schema:{kind:"enum",type:"SideNavContrast",schema:['"low"','"high"']}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"activeItem",type:"string",description:"",declarations:[],schema:"string"},{name:"collapsible",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"footerItems",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"headerConfig",type:"SideNavHeaderConfig",description:"",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"openCollapseText",type:"string",description:"",declarations:[],schema:"string"},{name:"closeCollapseText",type:"string",description:"",declarations:[],schema:"string"},{name:"defaultCollapsed",type:"boolean",description:"Initial state when `v-model:is-collapsed` is not used.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNav.vue"};const{expect:l,fn:Zn,userEvent:w,waitFor:Gt,within:m}=__STORYBOOK_MODULE_TEST__,es=["Welcome to the dashboard. Use the navigation on the left to explore different sections.","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.","Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.","Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.","Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."],jt={setup:()=>({pageParagraphs:es}),template:`
    <div style="padding: 2rem">
      <h1 style="margin: 0 0 1rem 0">Dashboard</h1>
      <p
        v-for="paragraph in pageParagraphs"
        :key="paragraph"
        style="line-height: 1.6; color: #555; margin-bottom: 1rem"
      >
        {{ paragraph }}
      </p>
    </div>
  `},$=(e="")=>a=>({components:{PageContent:jt,SideNav:_},setup:()=>({args:a}),template:`
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args">${e}<PageContent /></SideNav>
      </div>
    `}),Ns={title:"Composants/SideNav/SideNav",id:"SideNav",component:_,tags:["autodocs"],argTypes:{collapsible:{control:"boolean"},size:{control:"select",options:["s","m","l"]},appearance:{control:"select",options:["neutral","brand"]},contrast:{control:"select",options:["low","high"]},isCollapsed:{control:"boolean"},activeItem:{control:"text"}},render:e=>$()(e)},A=[{id:"home",label:"Home",icon:"home"},{id:"dashboard",label:"Dashboard",icon:"dashboard"},{id:"analytics",label:"Analytics",icon:"analytics"},{id:"settings",label:"Settings",icon:"settings"},{id:"profile",label:"Profile",icon:"user"}],[z,G,as,Le,We]=A,Yt=[z,{...G,items:[{label:"Overview"},{label:"Reports"},{label:"Analytics",icon:"analytics"}]},{...Le,items:[{label:"General"},{label:"Privacy"},{label:"Advanced",icon:"settings",items:[{label:"Security"},{label:"API Keys"}]}]},We],ts=[{id:"footer-settings",label:"Settings",icon:"settings"},{id:"footer-help",label:"Help & Support",icon:"help",href:"/help"},{id:"footer-account",label:"Account",icon:"user",items:[{id:"footer-profile",label:"Profile",href:"/profile",icon:"user"},{id:"footer-preferences",label:"Preferences",icon:"preferences"},{id:"footer-logout",label:"Logout",icon:"logout"}]}],b={identifier:"MA",title:"My Application",version:"V1.2.3",icon:"home",link:"/"},E={args:{headerConfig:{title:"My Header",icon:"home",identifier:"MA",link:"/my-application"},items:A}},g={args:{...E.args,collapsible:!0}},Y={tags:["!autodocs"],args:{...g.args,openCollapseText:"Ouvrir la navigation",closeCollapseText:"Fermer la navigation"},play:async({canvasElement:e})=>{const a=m(e);await w.click(a.getByRole("button",{name:"Fermer la navigation"})),await l(a.getByRole("button",{name:"Ouvrir la navigation"})).toBeInTheDocument()}},U={args:{...g.args,items:[{...z,href:"/"},{...G,href:"/dashboard"},{id:"docs",label:"Vue docs",icon:"link",href:"https://vuejs.org",externalLink:!0}]},play:async({canvasElement:e})=>{const t=m(e).getByRole("link",{name:/^Vue docs\s*, ouvre dans un nouvel onglet$/});await l(t).toHaveAttribute("target","_blank")}},X={args:{...E.args,items:A.map(e=>({...e,href:`/${e.id}`})),activeItem:"home"},render:e=>({components:{NavigationProvider:mn,SideNav:_},setup:()=>({args:e,activeItem:V(e.activeItem),...cn("/home")}),template:`
      <div style="height: 600px; width: 100%; display: flex">
        <NavigationProvider :link-component="RouterLink">
          <SideNav v-bind="args" v-model:active-item="activeItem">
            <div style="padding: 2rem"><h1 style="margin: 0 0 1rem 0">{{ path }}</h1></div>
          </SideNav>
        </NavigationProvider>
      </div>
    `}),play:async({canvasElement:e})=>{const a=m(e);await l(a.getByRole("link",{name:"Home"})).toHaveAttribute("aria-current","page"),await w.click(a.getByRole("link",{name:"Settings"})),await l(a.getByRole("heading",{name:"/settings"})).toBeInTheDocument(),await l(a.getByRole("link",{name:"Settings"})).toHaveAttribute("data-active","true"),await l(a.getByRole("link",{name:"Home"})).toHaveAttribute("data-active","false")}},J={tags:["!autodocs"],args:{...E.args,headerConfig:b}},Q={tags:["!autodocs"],args:{...E.args,headerConfig:{...b,isCompact:!0}}},Z={tags:["!autodocs"],args:{...E.args,headerConfig:{...b,title:"My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel"}},play:async({canvasElement:e})=>{const a=m(e).getByRole("navigation");await l(a.offsetWidth).toBe(Qt.m);const t=m(a).getByRole("heading");await l(t.scrollWidth).toBeGreaterThan(t.clientWidth)}},ee={tags:["!autodocs"],args:{...E.args,headerConfig:b,items:[{id:"supervision",label:"Supervision des processus et des opérations en temps réel",icon:"dashboard"},...A.slice(1)]},play:async({canvasElement:e})=>{const a=m(e).getByText(/^Supervision/);await l(a.scrollWidth).toBeGreaterThan(a.clientWidth)}},D={args:{...g.args,headerConfig:b,items:Yt}},ae={tags:["!autodocs"],args:{...D.args},play:async({canvasElement:e})=>{const a=m(e),t=r=>a.getByRole("button",{name:r}),i=async r=>{for(const p of r)await w.tab(),await l(t(p)).toHaveFocus()};for(const r of["Overview","General","Security"])await l(a.getByText(r).closest("[inert]")).not.toBeNull();const s=t("Dashboard");await l(s).toHaveAttribute("aria-expanded","false"),s.focus(),await w.keyboard(ke),await l(s).toHaveAttribute("aria-expanded","true"),await l(document.getElementById(s.getAttribute("aria-controls"))).toBeVisible(),await i(["Overview","Reports","Analytics","Settings"]),await w.keyboard(Rt),await i(["General","Privacy","Advanced"]),await w.keyboard(ke),await i(["Security","API Keys","Profile"]),s.focus(),await w.keyboard(Zt),await l(s).toHaveAttribute("aria-expanded","false"),await l(a.getByText("Overview").closest("[inert]")).not.toBeNull()}},te={tags:["!autodocs"],args:{...g.args,headerConfig:b},play:async({canvasElement:e})=>{const a=m(e);a.getByRole("button",{name:"Réduire le menu"}).focus(),await w.keyboard(ke),await Gt(()=>l(a.getByRole("button",{name:"Ouvrir le menu"})).toBeInTheDocument()),await l(a.queryByText("Réduire le menu")).not.toBeInTheDocument()}},ne={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,link:null}},play:async({canvasElement:e})=>{var t;const a=(t=m(e).getByText("MA").parentElement)==null?void 0:t.parentElement;await l(a==null?void 0:a.tagName).toBe("DIV"),await l(a).not.toHaveAttribute("role"),await l(a).not.toHaveAttribute("tabindex")}},se={tags:["!autodocs"],args:{...g.args,headerConfig:b},play:async({canvasElement:e})=>{await l(m(e).getByRole("link",{name:/My Application/})).toHaveAttribute("href","/")}},Se=Zn(),oe={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,link:null,onClick:Se}},play:async({canvasElement:e})=>{Se.mockClear();const a=m(e).getByRole("button",{name:/My Application/});await w.click(a),await w.keyboard(ke),await w.keyboard(Rt),await l(Se).toHaveBeenCalledTimes(3)}};async function W(e,a){e.focus(),await Gt(()=>l(m(document.body).getByText(a,{selector:"[role='tooltip']"})).toBeVisible())}const ie={tags:["!autodocs"],args:{...g.args,headerConfig:b,isCollapsed:!0},play:async({canvasElement:e})=>{const a=m(e);await W(a.getByRole("link"),"My Application"),await W(a.getByRole("button",{name:"Home"}),"Home"),await W(a.getByRole("button",{name:"Profile"}),"Profile")}},re={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,tooltip:"Custom header tooltip"},isCollapsed:!0},play:async({canvasElement:e})=>{await W(m(e).getByRole("link"),"Custom header tooltip")}},le={tags:["!autodocs"],args:{...D.args,isCollapsed:!0},play:async({canvasElement:e})=>{const a=m(e),t=a.getByRole("button",{name:"Dashboard"});await W(t,"Dashboard"),await l(t).not.toHaveAttribute("aria-expanded"),await l(a.queryByText("Overview")).not.toBeInTheDocument()}},ce={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[z,{...G,open:!0,items:[{label:"Overview",active:!0},{label:"Reports"}]}]},play:async({canvasElement:e})=>{const a=m(e);await l(a.getByRole("button",{name:"Overview"}).parentElement).toHaveAttribute("data-active","true"),await l(a.getByRole("button",{name:"Reports"}).parentElement).toHaveAttribute("data-active","false")}},de={tags:["!autodocs"],args:{...g.args,headerConfig:b},render:e=>({components:{PageContent:jt,SideNav:_},setup:()=>{const a=V("home"),t=I(()=>A.map(i=>({...i,onClick:()=>{a.value=i.id}})));return{args:e,activeItem:a,items:t}},template:`
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args" :items="items" :active-item="activeItem"><PageContent /></SideNav>
      </div>
    `}),play:async({canvasElement:e})=>{const a=m(e),t=()=>Array.from(a.getByRole("navigation").querySelectorAll("[data-active='true']")).map(({id:i})=>i);await l(t()).toEqual(["home"]),await w.click(a.getByRole("button",{name:"Dashboard"})),await l(t()).toEqual(["dashboard"])}},O={args:{...g.args,headerConfig:b,footerItems:ts}},me={tags:["!autodocs"],args:{...O.args,collapsible:!1}},pe={tags:["!autodocs"],args:{...O.args,items:Yt},play:async({canvasElement:e})=>{const a=m(e);await l(a.getByRole("link",{name:"Help & Support"})).toHaveAttribute("href","/help"),await w.click(a.getByRole("button",{name:"Account"})),await l(a.getByRole("button",{name:"Logout"})).toBeInTheDocument()}},H={size:"m",content:"number",badgeType:"indicator"},Be={...H,badgeType:"brand"},F={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[{...z,badge:{...H,count:5}},{...G,badge:{...H,count:3},items:[{label:"Overview",badge:{...Be,count:2}},{label:"Reports"},{label:"Analytics",icon:"analytics",badge:{...H,count:12}}]},{...Le,items:[{label:"General"},{label:"Privacy",badge:{...Be,count:1}},{label:"Advanced",icon:"settings",badge:{...H,count:7},items:[{label:"Security",badge:{...H,count:99}},{label:"API Keys"}]}]},{...We,badge:{...Be,count:8}}]}},ue={tags:["!autodocs"],args:{...F.args,isCollapsed:!0},play:async({canvasElement:e})=>{const a=m(e);for(const t of["Home","Dashboard"]){const i=m(a.getByRole("button",{name:t})).getByTestId("badge");await l(i).toHaveAttribute("data-size","xs"),await l(i).toBeEmptyDOMElement()}}},ge={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[z,{...G,open:!0,items:[{label:"Overview"},{label:"Reports",hasDivider:!0},{label:"Exports"}]},{...as,hasDivider:!0},{...Le,hasDivider:!0,items:[{label:"General"}]},We]}},Ve=`
  <template #header>
    <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0 1rem; color: white; font-weight: 600">
      <span style="font-size: 1.25rem">⬡</span><span>My App</span>
    </div>
  </template>
`,Ut=`
  <template #footer>
    <div style="padding: 1rem; color: white; font-size: 0.875rem">Custom footer content</div>
  </template>
`,ye={args:{items:A,appearance:"brand"},render:$(Ve)},ve={args:{items:A,appearance:"brand"},render:$(Ut)},he={args:{items:A,appearance:"brand"},render:$(Ve+Ut)},fe={args:{items:A,appearance:"brand",collapsible:!1}},be={tags:["!autodocs"],args:{...E.args},render:$(Ve),beforeEach:dn("Both headerConfig and a custom header were provided."),play:async({canvasElement:e})=>{await l(m(e).getByText("My App")).toBeInTheDocument(),await l(m(e).queryByText("My Header")).not.toBeInTheDocument()}};var ze,Ge,je;E.parameters={...E.parameters,docs:{...(ze=E.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    headerConfig: {
      title: "My Header",
      icon: "home",
      identifier: "MA",
      link: "/my-application"
    },
    items: navigationItems
  }
}`,...(je=(Ge=E.parameters)==null?void 0:Ge.docs)==null?void 0:je.source}}};var Ye,Ue,Xe;g.parameters={...g.parameters,docs:{...(Ye=g.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    collapsible: true
  }
}`,...(Xe=(Ue=g.parameters)==null?void 0:Ue.docs)==null?void 0:Xe.source}}};var Je,Qe,Ze;Y.parameters={...Y.parameters,docs:{...(Je=Y.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    openCollapseText: "Ouvrir la navigation",
    closeCollapseText: "Fermer la navigation"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Fermer la navigation"
    }));
    await expect(canvas.getByRole("button", {
      name: "Ouvrir la navigation"
    })).toBeInTheDocument();
  }
}`,...(Ze=(Qe=Y.parameters)==null?void 0:Qe.docs)==null?void 0:Ze.source}}};var ea,aa,ta;U.parameters={...U.parameters,docs:{...(ea=U.parameters)==null?void 0:ea.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    items: [{
      ...home,
      href: "/"
    }, {
      ...dashboard,
      href: "/dashboard"
    }, {
      id: "docs",
      label: "Vue docs",
      icon: "link",
      href: "https://vuejs.org",
      externalLink: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", {
      name: /^Vue docs\\s*, ouvre dans un nouvel onglet$/
    });
    await expect(link).toHaveAttribute("target", "_blank");
  }
}`,...(ta=(aa=U.parameters)==null?void 0:aa.docs)==null?void 0:ta.source}}};var na,sa,oa;X.parameters={...X.parameters,docs:{...(na=X.parameters)==null?void 0:na.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    items: navigationItems.map(item => ({
      ...item,
      href: \`/\${item.id}\`
    })),
    activeItem: "home"
  },
  render: args => ({
    components: {
      NavigationProvider,
      SideNav
    },
    setup: () => ({
      args,
      activeItem: ref(args.activeItem),
      ...createMockRouter("/home")
    }),
    template: \`
      <div style="height: 600px; width: 100%; display: flex">
        <NavigationProvider :link-component="RouterLink">
          <SideNav v-bind="args" v-model:active-item="activeItem">
            <div style="padding: 2rem"><h1 style="margin: 0 0 1rem 0">{{ path }}</h1></div>
          </SideNav>
        </NavigationProvider>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", {
      name: "Home"
    })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("link", {
      name: "Settings"
    }));
    await expect(canvas.getByRole("heading", {
      name: "/settings"
    })).toBeInTheDocument();
    await expect(canvas.getByRole("link", {
      name: "Settings"
    })).toHaveAttribute("data-active", "true");
    await expect(canvas.getByRole("link", {
      name: "Home"
    })).toHaveAttribute("data-active", "false");
  }
}`,...(oa=(sa=X.parameters)==null?void 0:sa.docs)==null?void 0:oa.source}}};var ia,ra,la;J.parameters={...J.parameters,docs:{...(ia=J.parameters)==null?void 0:ia.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig
  }
}`,...(la=(ra=J.parameters)==null?void 0:ra.docs)==null?void 0:la.source}}};var ca,da,ma;Q.parameters={...Q.parameters,docs:{...(ca=Q.parameters)==null?void 0:ca.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...headerConfig,
      isCompact: true
    }
  }
}`,...(ma=(da=Q.parameters)==null?void 0:da.docs)==null?void 0:ma.source}}};var pa,ua,ga;Z.parameters={...Z.parameters,docs:{...(pa=Z.parameters)==null?void 0:pa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...headerConfig,
      title: "My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel"
    }
  },
  play: async ({
    canvasElement
  }) => {
    const navigation = within(canvasElement).getByRole("navigation");
    await expect(navigation.offsetWidth).toBe(sideNavPanelSize.m);
    const title = within(navigation).getByRole("heading");
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
  }
}`,...(ga=(ua=Z.parameters)==null?void 0:ua.docs)==null?void 0:ga.source}}};var ya,va,ha;ee.parameters={...ee.parameters,docs:{...(ya=ee.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig,
    items: [{
      id: "supervision",
      label: "Supervision des processus et des opérations en temps réel",
      icon: "dashboard"
    }, ...navigationItems.slice(1)]
  },
  play: async ({
    canvasElement
  }) => {
    const label = within(canvasElement).getByText(/^Supervision/);
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
  }
}`,...(ha=(va=ee.parameters)==null?void 0:va.docs)==null?void 0:ha.source}}};var fa,ba,ka;D.parameters={...D.parameters,docs:{...(fa=D.parameters)==null?void 0:fa.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    headerConfig,
    items: nestedItems
  }
}`,...(ka=(ba=D.parameters)==null?void 0:ba.docs)==null?void 0:ka.source}}};var Na,Ca,wa;ae.parameters={...ae.parameters,docs:{...(Na=ae.parameters)==null?void 0:Na.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithNestedMenus.args
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const getItem = (name: string) => canvas.getByRole("button", {
      name
    });
    const expectTabOrder = async (names: string[]) => {
      for (const name of names) {
        await userEvent.tab();
        await expect(getItem(name)).toHaveFocus();
      }
    };

    // The items of a closed menu are inert, which userEvent.tab() does not take into account.
    for (const name of ["Overview", "General", "Security"]) {
      await expect(canvas.getByText(name).closest("[inert]")).not.toBeNull();
    }
    const dashboardMenu = getItem("Dashboard");
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
    dashboardMenu.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "true");
    await expect(document.getElementById(dashboardMenu.getAttribute("aria-controls")!)).toBeVisible();
    await expectTabOrder(["Overview", "Reports", "Analytics", "Settings"]);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expectTabOrder(["General", "Privacy", "Advanced"]);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expectTabOrder(["Security", "API Keys", "Profile"]);
    dashboardMenu.focus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByText("Overview").closest("[inert]")).not.toBeNull();
  }
}`,...(wa=(Ca=ae.parameters)==null?void 0:Ca.docs)==null?void 0:wa.source}}};var Ia,Sa,Ba;te.parameters={...te.parameters,docs:{...(Ia=te.parameters)==null?void 0:Ia.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const collapseButton = canvas.getByRole("button", {
      name: "Réduire le menu"
    });
    collapseButton.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Ouvrir le menu"
    })).toBeInTheDocument());
    await expect(canvas.queryByText("Réduire le menu")).not.toBeInTheDocument();
  }
}`,...(Ba=(Sa=te.parameters)==null?void 0:Sa.docs)==null?void 0:Ba.source}}};var xa,Ea,Ta;ne.parameters={...ne.parameters,docs:{...(xa=ne.parameters)==null?void 0:xa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig: {
      ...headerConfig,
      link: null
    }
  },
  play: async ({
    canvasElement
  }) => {
    const container = within(canvasElement).getByText("MA").parentElement?.parentElement;
    await expect(container?.tagName).toBe("DIV");
    await expect(container).not.toHaveAttribute("role");
    await expect(container).not.toHaveAttribute("tabindex");
  }
}`,...(Ta=(Ea=ne.parameters)==null?void 0:Ea.docs)==null?void 0:Ta.source}}};var Aa,Ra,qa;se.parameters={...se.parameters,docs:{...(Aa=se.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("link", {
      name: /My Application/
    })).toHaveAttribute("href", "/");
  }
}`,...(qa=(Ra=se.parameters)==null?void 0:Ra.docs)==null?void 0:qa.source}}};var Pa,Ha,Da;oe.parameters={...oe.parameters,docs:{...(Pa=oe.parameters)==null?void 0:Pa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig: {
      ...headerConfig,
      link: null,
      onClick: handleHeaderClick
    }
  },
  play: async ({
    canvasElement
  }) => {
    handleHeaderClick.mockClear();
    const header = within(canvasElement).getByRole("button", {
      name: /My Application/
    });
    await userEvent.click(header);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(handleHeaderClick).toHaveBeenCalledTimes(3);
  }
}`,...(Da=(Ha=oe.parameters)==null?void 0:Ha.docs)==null?void 0:Da.source}}};var Oa,Ma,Fa;ie.parameters={...ie.parameters,docs:{...(Oa=ie.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    isCollapsed: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expectTooltip(canvas.getByRole("link"), "My Application");
    await expectTooltip(canvas.getByRole("button", {
      name: "Home"
    }), "Home");
    await expectTooltip(canvas.getByRole("button", {
      name: "Profile"
    }), "Profile");
  }
}`,...(Fa=(Ma=ie.parameters)==null?void 0:Ma.docs)==null?void 0:Fa.source}}};var La,Wa,Va;re.parameters={...re.parameters,docs:{...(La=re.parameters)==null?void 0:La.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig: {
      ...headerConfig,
      tooltip: "Custom header tooltip"
    },
    isCollapsed: true
  },
  play: async ({
    canvasElement
  }) => {
    await expectTooltip(within(canvasElement).getByRole("link"), "Custom header tooltip");
  }
}`,...(Va=(Wa=re.parameters)==null?void 0:Wa.docs)==null?void 0:Va.source}}};var Ka,_a,$a;le.parameters={...le.parameters,docs:{...(Ka=le.parameters)==null?void 0:Ka.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithNestedMenus.args,
    isCollapsed: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole("button", {
      name: "Dashboard"
    });
    await expectTooltip(menu, "Dashboard");
    await expect(menu).not.toHaveAttribute("aria-expanded");
    await expect(canvas.queryByText("Overview")).not.toBeInTheDocument();
  }
}`,...($a=(_a=le.parameters)==null?void 0:_a.docs)==null?void 0:$a.source}}};var za,Ga,ja;ce.parameters={...ce.parameters,docs:{...(za=ce.parameters)==null?void 0:za.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [home, {
      ...dashboard,
      open: true,
      items: [{
        label: "Overview",
        active: true
      }, {
        label: "Reports"
      }]
    } as NavMenuProps]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", {
      name: "Overview"
    }).parentElement).toHaveAttribute("data-active", "true");
    await expect(canvas.getByRole("button", {
      name: "Reports"
    }).parentElement).toHaveAttribute("data-active", "false");
  }
}`,...(ja=(Ga=ce.parameters)==null?void 0:Ga.docs)==null?void 0:ja.source}}};var Ya,Ua,Xa;de.parameters={...de.parameters,docs:{...(Ya=de.parameters)==null?void 0:Ya.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig
  },
  render: args => ({
    components: {
      PageContent,
      SideNav
    },
    setup: () => {
      const activeItem = ref("home");
      const items = computed(() => navigationItems.map(item => ({
        ...item,
        onClick: () => {
          activeItem.value = item.id!;
        }
      })));
      return {
        args,
        activeItem,
        items
      };
    },
    template: \`
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args" :items="items" :active-item="activeItem"><PageContent /></SideNav>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const getActiveIds = () => Array.from(canvas.getByRole("navigation").querySelectorAll("[data-active='true']")).map(({
      id
    }) => id);
    await expect(getActiveIds()).toEqual(["home"]);
    await userEvent.click(canvas.getByRole("button", {
      name: "Dashboard"
    }));
    await expect(getActiveIds()).toEqual(["dashboard"]);
  }
}`,...(Xa=(Ua=de.parameters)==null?void 0:Ua.docs)==null?void 0:Xa.source}}};var Ja,Qa,Za;O.parameters={...O.parameters,docs:{...(Ja=O.parameters)==null?void 0:Ja.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    headerConfig,
    footerItems
  }
}`,...(Za=(Qa=O.parameters)==null?void 0:Qa.docs)==null?void 0:Za.source}}};var et,at,tt;me.parameters={...me.parameters,docs:{...(et=me.parameters)==null?void 0:et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithFooterItems.args,
    collapsible: false
  }
}`,...(tt=(at=me.parameters)==null?void 0:at.docs)==null?void 0:tt.source}}};var nt,st,ot;pe.parameters={...pe.parameters,docs:{...(nt=pe.parameters)==null?void 0:nt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithFooterItems.args,
    items: nestedItems
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", {
      name: "Help & Support"
    })).toHaveAttribute("href", "/help");
    await userEvent.click(canvas.getByRole("button", {
      name: "Account"
    }));
    await expect(canvas.getByRole("button", {
      name: "Logout"
    })).toBeInTheDocument();
  }
}`,...(ot=(st=pe.parameters)==null?void 0:st.docs)==null?void 0:ot.source}}};var it,rt,lt;F.parameters={...F.parameters,docs:{...(it=F.parameters)==null?void 0:it.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [{
      ...home,
      badge: {
        ...indicatorBadge,
        count: 5
      }
    }, {
      ...dashboard,
      badge: {
        ...indicatorBadge,
        count: 3
      },
      items: [{
        label: "Overview",
        badge: {
          ...brandBadge,
          count: 2
        }
      }, {
        label: "Reports"
      }, {
        label: "Analytics",
        icon: "analytics",
        badge: {
          ...indicatorBadge,
          count: 12
        }
      }]
    }, {
      ...settings,
      items: [{
        label: "General"
      }, {
        label: "Privacy",
        badge: {
          ...brandBadge,
          count: 1
        }
      }, {
        label: "Advanced",
        icon: "settings",
        badge: {
          ...indicatorBadge,
          count: 7
        },
        items: [{
          label: "Security",
          badge: {
            ...indicatorBadge,
            count: 99
          }
        }, {
          label: "API Keys"
        }]
      }]
    }, {
      ...profile,
      badge: {
        ...brandBadge,
        count: 8
      }
    }]
  }
}`,...(lt=(rt=F.parameters)==null?void 0:rt.docs)==null?void 0:lt.source}}};var ct,dt,mt;ue.parameters={...ue.parameters,docs:{...(ct=ue.parameters)==null?void 0:ct.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithBadges.args,
    isCollapsed: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const name of ["Home", "Dashboard"]) {
      const badge = within(canvas.getByRole("button", {
        name
      })).getByTestId("badge");
      await expect(badge).toHaveAttribute("data-size", "xs");
      await expect(badge).toBeEmptyDOMElement();
    }
  }
}`,...(mt=(dt=ue.parameters)==null?void 0:dt.docs)==null?void 0:mt.source}}};var pt,ut,gt;ge.parameters={...ge.parameters,docs:{...(pt=ge.parameters)==null?void 0:pt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [home, {
      ...dashboard,
      open: true,
      items: [{
        label: "Overview"
      }, {
        label: "Reports",
        hasDivider: true
      }, {
        label: "Exports"
      }]
    } as NavMenuProps, {
      ...analytics,
      hasDivider: true
    }, {
      ...settings,
      hasDivider: true,
      items: [{
        label: "General"
      }]
    }, profile]
  }
}`,...(gt=(ut=ge.parameters)==null?void 0:ut.docs)==null?void 0:gt.source}}};var yt,vt,ht;ye.parameters={...ye.parameters,docs:{...(yt=ye.parameters)==null?void 0:yt.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customHeader)
}`,...(ht=(vt=ye.parameters)==null?void 0:vt.docs)==null?void 0:ht.source}}};var ft,bt,kt;ve.parameters={...ve.parameters,docs:{...(ft=ve.parameters)==null?void 0:ft.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customFooter)
}`,...(kt=(bt=ve.parameters)==null?void 0:bt.docs)==null?void 0:kt.source}}};var Nt,Ct,wt;he.parameters={...he.parameters,docs:{...(Nt=he.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customHeader + customFooter)
}`,...(wt=(Ct=he.parameters)==null?void 0:Ct.docs)==null?void 0:wt.source}}};var It,St,Bt;fe.parameters={...fe.parameters,docs:{...(It=fe.parameters)==null?void 0:It.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand",
    collapsible: false
  }
}`,...(Bt=(St=fe.parameters)==null?void 0:St.docs)==null?void 0:Bt.source}}};var xt,Et,Tt;be.parameters={...be.parameters,docs:{...(xt=be.parameters)==null?void 0:xt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: renderSideNav(customHeader),
  beforeEach: expectLogWarn("Both headerConfig and a custom header were provided."),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("My App")).toBeInTheDocument();
    await expect(within(canvasElement).queryByText("My Header")).not.toBeInTheDocument();
  }
}`,...(Tt=(Et=be.parameters)==null?void 0:Et.docs)==null?void 0:Tt.source}}};const Cs=["Default","Collapsible","CustomCollapseButtonLabels","ExternalLinkScreenReader","WithCustomRouter","HeaderWithVersion","HeaderCompact","HeaderWithLongTitle","WithLongItemLabel","WithNestedMenus","KeyboardNavigation","CollapseButtonAccessibility","HeaderClickability","HeaderWithLink","HeaderWithOnClick","CollapsedTooltip","CollapsedHeaderTooltipCustom","CollapsedTooltipWithNested","NestedItemActivePreselected","ActiveItemState","WithFooterItems","FooterItemsOnly","FooterItemsWithNested","WithBadges","CollapsedWithBadges","WithDividers","WithCustomHeader","WithCustomFooter","WithCustomHeaderAndFooter","WithoutHeaderOrFooter","AmbiguousConfiguration"];export{de as ActiveItemState,be as AmbiguousConfiguration,te as CollapseButtonAccessibility,re as CollapsedHeaderTooltipCustom,ie as CollapsedTooltip,le as CollapsedTooltipWithNested,ue as CollapsedWithBadges,g as Collapsible,Y as CustomCollapseButtonLabels,E as Default,U as ExternalLinkScreenReader,me as FooterItemsOnly,pe as FooterItemsWithNested,ne as HeaderClickability,Q as HeaderCompact,se as HeaderWithLink,Z as HeaderWithLongTitle,oe as HeaderWithOnClick,J as HeaderWithVersion,ae as KeyboardNavigation,ce as NestedItemActivePreselected,F as WithBadges,ve as WithCustomFooter,ye as WithCustomHeader,he as WithCustomHeaderAndFooter,X as WithCustomRouter,ge as WithDividers,O as WithFooterItems,ee as WithLongItemLabel,D as WithNestedMenus,fe as WithoutHeaderOrFooter,Cs as __namedExportsOrder,Ns as default};
