import{g as Rn,_ as Xn,s as Jn}from"./BaseSideNav-JiGphBng.js";import{a as ke,T as Tn,e as Qn}from"./keyboard-test.constants-CjCB-RJa.js";import{d as A,b as t,o as l,e as f,f as v,c as p,F as Be,N as M,O as xe,m as Ne,M as h,h as C,n as c,t as q,j as I,P as Pn,r as F,D as Zn,E as et,a as B,p as W,l as at,s as nt,u as We,V as tt,w as Ke,A as st,R as it,i as ot}from"./iframe-BSBRVPVE.js";import{c as rt}from"./mock-router-9KSE73bv.js";import{e as dt}from"./testing.utils-DWJWtQDP.js";import{_ as lt}from"./NavigationProvider-BJH_83ko.js";import{_ as Ee}from"./Divider-CAhFghEk.js";import{u as qn,r as Hn,a as ct,E as On}from"./link.constants-BIW238oi.js";import{E as Ae,S as Re,a as ut}from"./keyboard.constants-CQQ7178-.js";import{P as Te}from"./button-badge-DjENpC8z.js";import{I as we,s as mt,_ as Dn}from"./Badge-zPrvGY8W.js";import{_ as Pe}from"./Icon-oAHrElHH.js";import{_ as pt}from"./Tooltip-Bk2RiaUI.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";const $e={HEADER_CONFIG_AND_CUSTOM:"SideNav: Both headerConfig and a custom header were provided. The custom header takes precedence.",FOOTER_ITEMS_AND_CUSTOM:"SideNav: Both footerItems (or collapsible default footer) and a custom footer were provided. The custom footer takes precedence."},gt=[{condition:e=>e.hasCustomHeader&&e.hasHeaderConfig,issue:$e.HEADER_CONFIG_AND_CUSTOM},{condition:e=>e.hasCustomFooter&&(e.hasFooterItems||!!e.collapsible),issue:$e.FOOTER_ITEMS_AND_CUSTOM}];function yt(e){var n;return((n=gt.find(({condition:o})=>o(e)))==null?void 0:n.issue)??null}function ft(e,a,n){return!e&&!!(a!=null&&a.length||n)}function Mn(e=!1,a=!1){return e?we.s:a?we.l:we.m}function qe(e){return e?mt({showBadge:!0,badgeContent:e.content??"number",badgeCount:e.count,badgeIcon:e.icon}):!1}function vt(e){return e.badgeType??"indicator"}const He=A({__name:"NavBadge",props:{badge:{}},setup(e){return(a,n)=>e.badge&&t(qe)(e.badge)?(l(),f(Dn,{key:0,"badge-type":e.badge.badgeType,size:e.badge.size,content:e.badge.content,count:e.badge.count,icon:e.badge.icon},null,8,["badge-type","size","content","count","icon"])):v("",!0)}});He.__docgenInfo={exportName:"default",displayName:"NavBadge",type:1,props:[{name:"badge",global:!1,description:"",tags:[],required:!1,type:"BadgeProps | undefined",declarations:[],schema:{kind:"enum",type:"BadgeProps | undefined",schema:["undefined",{kind:"object",type:"BadgeProps"}]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"badge",type:"BadgeProps | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeProps | undefined",schema:["undefined",{kind:"object",type:"BadgeProps"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavBadge.vue"};const ht={key:1},Oe=A({__name:"NavLabel",props:{item:{},isCollapsed:{type:Boolean},isNested:{type:Boolean},iconClass:{}},setup(e){const a=I(()=>e.isCollapsed&&e.item.badge&&qe(e.item.badge)?{badgeType:vt(e.item.badge),size:"xs",content:"empty"}:void 0);return(n,o)=>(l(),p(Be,null,[e.item.icon&&e.item.hasLeadingIcon!==!1?(l(),f(M(a.value?Dn:t(Te)),xe(Ne({key:0},a.value)),{default:h(()=>[C(Pe,{name:e.item.icon,class:c(e.iconClass),size:t(Mn)(e.isNested,e.isCollapsed)},null,8,["name","class","size"])]),_:1},16)):v("",!0),e.isCollapsed?v("",!0):(l(),p("span",ht,q(e.item.label),1))],64))}});Oe.__docgenInfo={exportName:"default",displayName:"NavLabel",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconClass",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"item",type:"NavItemProps",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconClass",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavLabel.vue"};const K=A({__name:"NavTooltip",props:{label:{},isCollapsed:{type:Boolean}},setup(e){return(a,n)=>(l(),f(M(e.isCollapsed&&e.label?pt:t(Te)),xe(Pn(e.isCollapsed&&e.label?{label:e.label,position:"right",arrow:!1,gap:12,shouldFocusTrigger:!1,triggerStyles:{outline:"none"}}:void 0)),{default:h(()=>[F(a.$slots,"default")]),_:3},16))}});K.__docgenInfo={exportName:"default",displayName:"NavTooltip",type:1,props:[{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/shared/NavTooltip.vue"};function Ln(e,a){const n=qn();return I(()=>{const{href:o,externalLink:s,label:r}=e();if(!o)return{component:"span",attrs:{role:"button","aria-label":a()?r:void 0}};const{component:m,target:y}=Hn(o,n.value),N=s?ct(r):r;return{component:m,attrs:{...y,target:s?"_blank":void 0,rel:s?"noopener noreferrer":void 0,"aria-label":a()?N:void 0}}})}const Fn=Symbol("side-nav-context");function Vn(e){et(Fn,e)}function De(){const e=Zn(Fn);if(!e)throw new Error("The items of a SideNav must be used within a SideNav");return e}Vn.__docgenInfo={exportName:"provideSideNavContext",displayName:"provideSideNavContext",type:2,props:[{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"() => SideNavAppearance",declarations:[],schema:{kind:"event",type:"(): SideNavAppearance"}},{name:"contrast",global:!1,description:"",tags:[],required:!0,type:"() => SideNavContrast",declarations:[],schema:{kind:"event",type:"(): SideNavContrast"}},{name:"isActive",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => boolean",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): boolean"}},{name:"activate",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => void",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): void"}},{name:"isMenuOpen",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps) => boolean",declarations:[],schema:{kind:"event",type:"(item: NavItemProps): boolean"}},{name:"changeMenuOpen",global:!1,description:"",tags:[],required:!0,type:"(item: NavItemProps, isOpen: boolean) => void",declarations:[],schema:{kind:"event",type:"(item: NavItemProps, isOpen: boolean): void"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/side-nav-context.ts"};const bt="_navItemContainer_cyt4c_1",kt="_navItemLeft_cyt4c_54",Nt="_navItem_cyt4c_1",Ct="_navItemRight_cyt4c_71",wt="_srOnly_cyt4c_117",x={navItemContainer:bt,navItemLeft:kt,navItem:Nt,navItemRight:Ct,srOnly:wt},Wn=A({__name:"NavItem",props:{item:{},isNested:{type:Boolean}},setup(e){const a=De(),n=I(()=>a.isCollapsed()),o=Ln(()=>e.item,()=>n.value),s=W(!1);function r(){var y,N;e.item.href&&a.activate(e.item),(N=(y=e.item).onClick)==null||N.call(y)}function m(y){(y.key===Ae||y.key===Re)&&(y.preventDefault(),r())}return(y,N)=>(l(),f(K,{label:e.item.label,"is-collapsed":n.value},{default:h(()=>[(l(),f(M(e.item.href?t(o).component:"div"),Ne({id:e.item.id},e.item.href?t(o).attrs:void 0,{class:t(x).navItemContainer,"aria-current":e.item.href&&t(a).isActive(e.item)?"page":void 0,"data-collapsed":n.value,"data-appearance":t(a).appearance(),"data-nested":e.isNested,"data-active":t(a).isActive(e.item),"data-focused":s.value||void 0,onClick:r}),{default:h(()=>[(l(),f(M(e.item.href?t(Te):"span"),xe(Pn(e.item.href?void 0:{...t(o).attrs,class:t(x).navItem,tabindex:0,onKeydown:m,onFocus:()=>s.value=!0,onBlur:()=>s.value=!1})),{default:h(()=>[B("div",{class:c(t(x).navItemLeft)},[C(Oe,{item:e.item,"is-collapsed":n.value,"is-nested":e.isNested,"icon-class":t(x).icon},null,8,["item","is-collapsed","is-nested","icon-class"])],2),B("div",{class:c(t(x).navItemRight)},[n.value?v("",!0):(l(),f(He,{key:0,badge:e.item.badge},null,8,["badge"]))],2)]),_:1},16)),e.item.externalLink&&e.item.href&&!n.value?(l(),p("span",{key:0,class:c(t(x).srOnly)},", "+q(t(On)),3)):v("",!0)]),_:1},16,["id","class","aria-current","data-collapsed","data-appearance","data-nested","data-active","data-focused"]))]),_:1},8,["label","is-collapsed"]))}});Wn.__docgenInfo={exportName:"default",displayName:"NavItem",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"item",type:"NavItemProps",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/navItem/NavItem.vue"};const It="_navMenuContainer_n8e33_1",St="_navMenu_n8e33_1",Bt="_menuContentLeft_n8e33_43",xt="_menuContentRight_n8e33_48",Et="_menuIcon_n8e33_112",At="_nestedMenu_n8e33_127",Rt="_icon_n8e33_150",P={navMenuContainer:It,navMenu:St,menuContentLeft:Bt,menuContentRight:xt,menuIcon:Et,nestedMenu:At,icon:Rt},Tt=["id","data-collapsed","data-appearance","data-nested","data-open","data-active"],Kn=A({__name:"NavMenu",props:{item:{},isNested:{type:Boolean}},setup(e){const a=De(),n=I(()=>a.isCollapsed()),o=I(()=>a.isMenuOpen(e.item)),s=Ln(()=>e.item,()=>n.value),r=`nav-menu-content-${at()}`,m=I(()=>!n.value&&e.item.hasMenuIcon!==!1),y=I(()=>!n.value&&(qe(e.item.badge)||m.value));function N(){var i,k;(k=(i=e.item).onClick)==null||k.call(i),a.changeMenuOpen(e.item,!o.value)}function j(i){i.key===Ae||i.key===Re?(i.preventDefault(),N()):i.key===ut&&o.value&&(i.preventDefault(),a.changeMenuOpen(e.item,!1))}return(i,k)=>(l(),p("li",{id:e.item.id,class:c(t(P).navMenuContainer),"data-collapsed":n.value,"data-appearance":t(a).appearance(),"data-nested":e.isNested,"data-open":o.value,"data-active":e.item.active},[C(K,{label:e.item.label,"is-collapsed":n.value},{default:h(()=>[(l(),f(M(t(s).component),Ne(t(s).attrs,{class:t(P).navMenu,tabindex:"0",role:n.value?t(s).attrs.role:"button","aria-expanded":n.value?void 0:o.value,"aria-controls":n.value?void 0:r,onClick:N,onKeydown:j}),{default:h(()=>[B("div",{class:c(t(P).menuContentLeft)},[C(Oe,{item:e.item,"is-collapsed":n.value,"is-nested":e.isNested,"icon-class":t(P).icon},null,8,["item","is-collapsed","is-nested","icon-class"])],2),y.value?(l(),p("div",{key:0,class:c(t(P).menuContentRight)},[C(He,{badge:e.item.badge},null,8,["badge"]),m.value?(l(),f(Pe,{key:0,name:"arrow-chevron-right",class:c(t(P).menuIcon),"data-open":o.value},null,8,["class","data-open"])):v("",!0)],2)):v("",!0),e.item.externalLink&&e.item.href&&!n.value?(l(),p("span",{key:1,class:c(t(x).srOnly)}," , "+q(t(On)),3)):v("",!0)]),_:1},16,["class","role","aria-expanded","aria-controls"]))]),_:1},8,["label","is-collapsed"]),n.value?v("",!0):(l(),f(Ce,{key:0,id:r,class:c(t(P).nestedMenu),items:e.item.items??[],"is-nested":"","data-open":o.value,inert:!o.value},null,8,["class","items","data-open","inert"]))],10,Tt))}});Kn.__docgenInfo={exportName:"default",displayName:"NavMenu",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"NavItemProps & Partial<NavMenuProps>",declarations:[],schema:{kind:"object",type:"NavItemProps & Partial<NavMenuProps>"}},{name:"isNested",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"item",type:"NavItemProps & Partial<NavMenuProps>",description:"",declarations:[],schema:{kind:"object",type:"NavItemProps & Partial<NavMenuProps>"}},{name:"isNested",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/navMenu/NavMenu.vue"};const Pt={key:1},qt={key:2,"aria-hidden":"true"},Ce=A({__name:"NavItems",props:{items:{},isNested:{type:Boolean}},setup(e){const a=De(),n=I(()=>Rn(a.appearance(),a.contrast()));return(o,s)=>(l(),p("ul",null,[(l(!0),p(Be,null,nt(e.items,r=>{var m;return l(),p(Be,{key:r.id??r.label},[(m=r.items)!=null&&m.length?(l(),f(Kn,{key:0,item:r,"is-nested":e.isNested},null,8,["item","is-nested"])):(l(),p("li",Pt,[C(Wn,{item:r,"is-nested":e.isNested},null,8,["item","is-nested"])])),r.hasDivider?(l(),p("li",qt,[C(Ee,{appearance:n.value},null,8,["appearance"])])):v("",!0)],64)}),128))]))}});Ce.__docgenInfo={exportName:"default",displayName:"NavItems",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!0,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"isNested",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"items",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"isNested",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/NavItems.vue"};const Ht="_sideNavHeaderContainer_y5fd7_1",Ot="_sideNavHeader_y5fd7_1",Dt="_sideNavHeaderTitleContainer_y5fd7_43",Mt="_sideNavHeaderTitle_y5fd7_43",Lt="_sideNavHeaderIdentifier_y5fd7_52",Ft="_sideNavHeaderVersion_y5fd7_129",Vt="_sideNavBody_y5fd7_165",Wt="_sideNavFooterContainer_y5fd7_189",Kt="_sideNavFooter_y5fd7_189",$t="_sideNavFooterItems_y5fd7_202",_t="_collapsibleSection_y5fd7_219",zt="_collapseButton_y5fd7_234",S={sideNavHeaderContainer:Ht,sideNavHeader:Ot,sideNavHeaderTitleContainer:Dt,sideNavHeaderTitle:Mt,sideNavHeaderIdentifier:Lt,sideNavHeaderVersion:Ft,sideNavBody:Vt,sideNavFooterContainer:Wt,sideNavFooter:Kt,sideNavFooterItems:$t,collapsibleSection:_t,collapseButton:zt},Gt=["data-collapsed","data-appearance","aria-label"],jt={key:0},$n=A({__name:"SideNavDefaultFooter",props:{items:{},collapsible:{type:Boolean},isCollapsed:{type:Boolean},collapseLabel:{},appearance:{},dividerAppearance:{}},emits:["toggle"],setup(e,{emit:a}){const n=a;return(o,s)=>{var r;return l(),p("div",{class:c(t(S).sideNavFooterContainer)},[(r=e.items)!=null&&r.length?(l(),p("div",{key:0,class:c(t(S).sideNavFooterItems)},[C(Ce,{items:e.items},null,8,["items"])],2)):v("",!0),C(Ee,{appearance:e.dividerAppearance},null,8,["appearance"]),B("div",{class:c(t(S).sideNavFooter)},[e.collapsible?(l(),p("div",{key:0,class:c(t(S).collapsibleSection)},[C(K,{label:e.collapseLabel,"is-collapsed":e.isCollapsed},{default:h(()=>[B("button",{type:"button",class:c([t(x).navItemContainer,t(S).collapseButton]),"data-collapsed":e.isCollapsed,"data-appearance":e.appearance,"aria-label":e.isCollapsed?e.collapseLabel:void 0,onClick:s[0]||(s[0]=m=>n("toggle"))},[B("span",{class:c(t(x).navItem)},[B("span",{class:c(t(x).navItemLeft)},[C(Pe,{name:e.isCollapsed?"arrow-double-right":"arrow-double-left",class:c(t(x).icon),size:t(Mn)(!1,e.isCollapsed)},null,8,["name","class","size"]),e.isCollapsed?v("",!0):(l(),p("span",jt,q(e.collapseLabel),1))],2)],2)],10,Gt)]),_:1},8,["label","is-collapsed"])],2)):v("",!0)],2)],2)}}});$n.__docgenInfo={exportName:"default",displayName:"SideNavDefaultFooter",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!1,type:"NavItemProps[] | undefined",declarations:[],schema:{kind:"enum",type:"NavItemProps[] | undefined",schema:["undefined",{kind:"array",type:"NavItemProps[]"}]}},{name:"collapsible",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapseLabel",global:!1,description:"Label of the button that collapses or expands the navigation.",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"toggle",description:"",tags:[],type:"[]",signature:'(event: "toggle"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"collapsible",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",type:"NavItemProps[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"NavItemProps[] | undefined",schema:["undefined",{kind:"array",type:"NavItemProps[]"}]}},{name:"collapseLabel",type:"string",description:"Label of the button that collapses or expands the navigation.",declarations:[],schema:"string"},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavDefaultFooter.vue"};const Yt=["data-compact","data-collapsed"],Ut=["data-collapsed","data-appearance","data-compact"],Me=A({__name:"SideNavHeaderContainer",props:{isCollapsed:{type:Boolean},isCompact:{type:Boolean},appearance:{},dividerAppearance:{}},setup(e){return(a,n)=>(l(),p("div",{class:c(t(S).sideNavHeaderContainer),"data-compact":e.isCompact,"data-collapsed":e.isCollapsed},[B("div",{class:c(t(S).sideNavHeader),"data-collapsed":e.isCollapsed,"data-appearance":e.appearance,"data-compact":e.isCompact},[F(a.$slots,"default")],10,Ut),C(Ee,{appearance:e.dividerAppearance},null,8,["appearance"])],10,Yt))}});Me.__docgenInfo={exportName:"default",displayName:"SideNavHeaderContainer",type:1,props:[{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavHeaderContainer.vue"};const Xt={key:0},Jt=["data-hidden"],_n=A({__name:"SideNavDefaultHeader",props:{headerConfig:{},isCollapsed:{type:Boolean},isVersionVisible:{type:Boolean},appearance:{},dividerAppearance:{}},setup(e){const a=qn(),n=I(()=>{const{link:s,onClick:r,ariaLabel:m}=e.headerConfig;if(s){const{component:y,target:N}=Hn(s,a.value);return{component:y,attrs:{...N,"aria-label":m,onClick:r}}}return r?{component:"div",attrs:{role:"button",tabindex:0,"aria-label":m,onClick:r,onKeydown:o}}:{component:"div",attrs:{}}});function o(s){var r,m;(s.key===Ae||s.key===Re)&&(s.preventDefault(),(m=(r=e.headerConfig).onClick)==null||m.call(r))}return(s,r)=>(l(),f(Me,{"is-collapsed":e.isCollapsed,"is-compact":!!e.headerConfig.isCompact,appearance:e.appearance,"divider-appearance":e.dividerAppearance},{default:h(()=>[C(K,{label:e.headerConfig.tooltip??e.headerConfig.title,"is-collapsed":e.isCollapsed},{default:h(()=>[(l(),f(M(n.value.component),Ne(n.value.attrs,{class:t(S).sideNavHeaderTitleContainer}),{default:h(()=>[B("div",{class:c(t(S).sideNavHeaderTitle)},[B("div",{class:c(t(S).sideNavHeaderIdentifier)},q(e.headerConfig.identifier),3),e.isCollapsed?v("",!0):(l(),p("h1",Xt,q(e.headerConfig.title),1))],2)]),_:1},16,["class"]))]),_:1},8,["label","is-collapsed"]),e.headerConfig.isCompact?v("",!0):(l(),p("div",{key:0,class:c(t(S).sideNavHeaderVersion),"data-hidden":!e.isVersionVisible},[B("span",null,q(e.headerConfig.version),1)],10,Jt))]),_:1},8,["is-collapsed","is-compact","appearance","divider-appearance"]))}});_n.__docgenInfo={exportName:"default",displayName:"SideNavDefaultHeader",type:1,props:[{name:"headerConfig",global:!1,description:"",tags:[],required:!0,type:"SideNavHeaderConfig",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"isCollapsed",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isVersionVisible",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"SideNavAppearance",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"dividerAppearance",global:!1,description:"",tags:[],required:!0,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"appearance",type:"SideNavAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance",schema:['"neutral"','"brand"']}},{name:"isCollapsed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"headerConfig",type:"SideNavHeaderConfig",description:"",declarations:[],schema:{kind:"object",type:"SideNavHeaderConfig"}},{name:"dividerAppearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"neutral"','"inverse"','"brand"']}},{name:"isVersionVisible",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNavDefaultHeader.vue"};const Qt=300,$=A({__name:"SideNav",props:ot({defaultCollapsed:{type:Boolean},ariaLabel:{},collapsible:{type:Boolean},items:{},footerItems:{},headerConfig:{},openCollapseText:{default:"Ouvrir le menu"},closeCollapseText:{default:"Réduire le menu"},appearance:{default:"brand"},contrast:{default:"high"},size:{default:"m"}},{isCollapsed:{type:Boolean,default:void 0},isCollapsedModifiers:{},activeItem:{},activeItemModifiers:{}}),emits:["update:isCollapsed","update:activeItem"],setup(e){const a=We(e,"isCollapsed"),n=We(e,"activeItem"),o=tt(),s=I(()=>a.value??e.defaultCollapsed),r=I(()=>Rn(e.appearance,e.contrast)),m=I(()=>ft(o.footer,e.footerItems,e.collapsible)),y=W(!0);Ke(s,(i,k,T)=>{if(i){y.value=!1;return}const Un=setTimeout(()=>{y.value=!0},Qt);T(()=>clearTimeout(Un))},{immediate:!0}),st(()=>{var k;const i=yt({hasCustomHeader:!!o.header,hasHeaderConfig:!!e.headerConfig,hasCustomFooter:!!o.footer,hasFooterItems:!!((k=e.footerItems)!=null&&k.length),collapsible:e.collapsible});i&&console.warn(i)});const N=W(new Map);Ke(()=>e.items,()=>N.value.clear());const j=({id:i,label:k})=>i??k;return Vn({isCollapsed:()=>s.value,appearance:()=>e.appearance,contrast:()=>e.contrast,isActive:i=>i.active??(!!i.id&&i.id===n.value),activate:({id:i})=>{n.value=i},isMenuOpen:i=>N.value.get(j(i))??!!i.open,changeMenuOpen:(i,k)=>{var T;N.value.set(j(i),k),(T=i.onOpenChange)==null||T.call(i,k)}}),(i,k)=>(l(),f(Xn,{size:e.size,"is-collapsed":s.value,appearance:e.appearance,contrast:e.contrast,"aria-label":e.ariaLabel},it({body:h(()=>{var T;return[B("div",{class:c(t(S).sideNavBody)},[(T=e.items)!=null&&T.length?(l(),f(Ce,{key:0,items:e.items},null,8,["items"])):v("",!0)],2)]}),_:2},[i.$slots.header||e.headerConfig?{name:"header",fn:h(()=>[i.$slots.header?(l(),f(Me,{key:0,"is-collapsed":s.value,appearance:e.appearance,"divider-appearance":r.value},{default:h(()=>[F(i.$slots,"header")]),_:3},8,["is-collapsed","appearance","divider-appearance"])):e.headerConfig?(l(),f(_n,{key:1,"header-config":e.headerConfig,"is-collapsed":s.value,"is-version-visible":y.value,appearance:e.appearance,"divider-appearance":r.value},null,8,["header-config","is-collapsed","is-version-visible","appearance","divider-appearance"])):v("",!0)]),key:"0"}:void 0,i.$slots.footer||m.value?{name:"footer",fn:h(()=>[F(i.$slots,"footer",{},()=>[C($n,{items:e.footerItems,collapsible:e.collapsible,"is-collapsed":s.value,"collapse-label":s.value?e.openCollapseText:e.closeCollapseText,appearance:e.appearance,"divider-appearance":r.value,onToggle:k[0]||(k[0]=T=>a.value=!s.value)},null,8,["items","collapsible","is-collapsed","collapse-label","appearance","divider-appearance"])])]),key:"1"}:void 0,i.$slots.default?{name:"default",fn:h(()=>[F(i.$slots,"default")]),key:"2"}:void 0]),1032,["size","is-collapsed","appearance","contrast","aria-label"]))}});$.__docgenInfo={exportName:"default",displayName:"SideNav",type:1,props:[{name:"defaultCollapsed",global:!1,description:"Initial state when `v-model:is-collapsed` is not used.",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"SideNavAppearance | undefined",declarations:[],schema:{kind:"enum",type:"SideNavAppearance | undefined",schema:["undefined",'"neutral"','"brand"']},default:'"brand"'},{name:"size",global:!1,description:"",tags:[],required:!1,type:"SideNavSize | undefined",declarations:[],schema:{kind:"enum",type:"SideNavSize | undefined",schema:["undefined",'"s"','"m"','"l"']},default:'"m"'},{name:"collapsible",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",global:!1,description:"",tags:[],required:!0,type:"NavItemProps[]",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"footerItems",global:!1,description:"",tags:[],required:!1,type:"NavItemProps[] | undefined",declarations:[],schema:{kind:"enum",type:"NavItemProps[] | undefined",schema:["undefined",{kind:"array",type:"NavItemProps[]"}]}},{name:"headerConfig",global:!1,description:"",tags:[],required:!1,type:"SideNavHeaderConfig | undefined",declarations:[],schema:{kind:"enum",type:"SideNavHeaderConfig | undefined",schema:["undefined",{kind:"object",type:"SideNavHeaderConfig"}]}},{name:"openCollapseText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'"Ouvrir le menu"'},{name:"closeCollapseText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'"R\\u00E9duire le menu"'},{name:"contrast",global:!1,description:"",tags:[],required:!1,type:"SideNavContrast | undefined",declarations:[],schema:{kind:"enum",type:"SideNavContrast | undefined",schema:["undefined",'"low"','"high"']},default:'"high"'},{name:"isCollapsed",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"undefined"},{name:"activeItem",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:isCollapsed",description:"",tags:[],type:"[value: boolean | undefined]",signature:'(event: "update:isCollapsed", value: boolean | undefined): void',declarations:[],schema:[{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}]},{name:"update:activeItem",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:activeItem", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]}],slots:[{name:"default",type:"any",description:"Content of the page, next to the navigation.",declarations:[],schema:"any"},{name:"header",type:"any",description:"Replaces headerConfig.",declarations:[],schema:"any"},{name:"footer",type:"any",description:"Replaces footerItems and the collapse button.",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"appearance",type:"SideNavAppearance | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SideNavAppearance | undefined",schema:["undefined",'"neutral"','"brand"']}},{name:"size",type:"SideNavSize | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SideNavSize | undefined",schema:["undefined",'"s"','"m"','"l"']}},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCollapsed",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"activeItem",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"collapsible",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",type:"NavItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"NavItemProps[]"}},{name:"footerItems",type:"NavItemProps[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"NavItemProps[] | undefined",schema:["undefined",{kind:"array",type:"NavItemProps[]"}]}},{name:"headerConfig",type:"SideNavHeaderConfig | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SideNavHeaderConfig | undefined",schema:["undefined",{kind:"object",type:"SideNavHeaderConfig"}]}},{name:"openCollapseText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"closeCollapseText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"contrast",type:"SideNavContrast | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SideNavContrast | undefined",schema:["undefined",'"low"','"high"']}},{name:"defaultCollapsed",type:"boolean | undefined",description:"Initial state when `v-model:is-collapsed` is not used.",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/sideNav/SideNav.vue"};const{expect:d,fn:Zt,userEvent:w,waitFor:zn,within:u}=__STORYBOOK_MODULE_TEST__,es=["Welcome to the dashboard. Use the navigation on the left to explore different sections.","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.","Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.","Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.","Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."],Gn={setup:()=>({pageParagraphs:es}),template:`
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
  `},_=(e="")=>a=>({components:{PageContent:Gn,SideNav:$},setup:()=>({args:a}),template:`
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args">${e}<PageContent /></SideNav>
      </div>
    `}),Ns={title:"Composants/SideNav/SideNav",id:"SideNav",component:$,tags:["autodocs"],argTypes:{collapsible:{control:"boolean"},size:{control:"select",options:["s","m","l"]},appearance:{control:"select",options:["neutral","brand"]},contrast:{control:"select",options:["low","high"]},isCollapsed:{control:"boolean"},activeItem:{control:"text"}},render:e=>_()(e)},R=[{id:"home",label:"Home",icon:"home"},{id:"dashboard",label:"Dashboard",icon:"dashboard"},{id:"analytics",label:"Analytics",icon:"analytics"},{id:"settings",label:"Settings",icon:"settings"},{id:"profile",label:"Profile",icon:"user"}],[z,G,as,Le,Fe]=R,jn=[z,{...G,items:[{label:"Overview"},{label:"Reports"},{label:"Analytics",icon:"analytics"}]},{...Le,items:[{label:"General"},{label:"Privacy"},{label:"Advanced",icon:"settings",items:[{label:"Security"},{label:"API Keys"}]}]},Fe],ns=[{id:"footer-settings",label:"Settings",icon:"settings"},{id:"footer-help",label:"Help & Support",icon:"help",href:"/help"},{id:"footer-account",label:"Account",icon:"user",items:[{id:"footer-profile",label:"Profile",href:"/profile",icon:"user"},{id:"footer-preferences",label:"Preferences",icon:"preferences"},{id:"footer-logout",label:"Logout",icon:"logout"}]}],b={identifier:"MA",title:"My Application",version:"V1.2.3",icon:"home",link:"/"},E={args:{headerConfig:{title:"My Header",icon:"home",identifier:"MA",link:"/my-application"},items:R}},g={args:{...E.args,collapsible:!0}},Y={tags:["!autodocs"],args:{...g.args,openCollapseText:"Ouvrir la navigation",closeCollapseText:"Fermer la navigation"},play:async({canvasElement:e})=>{const a=u(e);await w.click(a.getByRole("button",{name:"Fermer la navigation"})),await d(a.getByRole("button",{name:"Ouvrir la navigation"})).toBeInTheDocument()}},U={args:{...g.args,items:[{...z,href:"/"},{...G,href:"/dashboard"},{id:"docs",label:"Vue docs",icon:"link",href:"https://vuejs.org",externalLink:!0}]},play:async({canvasElement:e})=>{const n=u(e).getByRole("link",{name:/^Vue docs\s*, ouvre dans un nouvel onglet$/});await d(n).toHaveAttribute("target","_blank")}},X={args:{...E.args,items:R.map(e=>({...e,href:`/${e.id}`})),activeItem:"home"},render:e=>({components:{NavigationProvider:lt,SideNav:$},setup:()=>({args:e,activeItem:W(e.activeItem),...rt("/home")}),template:`
      <div style="height: 600px; width: 100%; display: flex">
        <NavigationProvider :link-component="RouterLink">
          <SideNav v-bind="args" v-model:active-item="activeItem">
            <div style="padding: 2rem"><h1 style="margin: 0 0 1rem 0">{{ path }}</h1></div>
          </SideNav>
        </NavigationProvider>
      </div>
    `}),play:async({canvasElement:e})=>{const a=u(e);await d(a.getByRole("link",{name:"Home"})).toHaveAttribute("aria-current","page"),await w.click(a.getByRole("link",{name:"Settings"})),await d(a.getByRole("heading",{name:"/settings"})).toBeInTheDocument(),await d(a.getByRole("link",{name:"Settings"})).toHaveAttribute("data-active","true"),await d(a.getByRole("link",{name:"Home"})).toHaveAttribute("data-active","false")}},J={tags:["!autodocs"],args:{...E.args,headerConfig:b}},Q={tags:["!autodocs"],args:{...E.args,headerConfig:{...b,isCompact:!0}}},Z={tags:["!autodocs"],args:{...E.args,headerConfig:{...b,title:"My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel"}},play:async({canvasElement:e})=>{const a=u(e).getByRole("navigation");await d(a.offsetWidth).toBe(Jn.m);const n=u(a).getByRole("heading");await d(n.scrollWidth).toBeGreaterThan(n.clientWidth)}},ee={tags:["!autodocs"],args:{...E.args,headerConfig:b,items:[{id:"supervision",label:"Supervision des processus et des opérations en temps réel",icon:"dashboard"},...R.slice(1)]},play:async({canvasElement:e})=>{const a=u(e).getByText(/^Supervision/);await d(a.scrollWidth).toBeGreaterThan(a.clientWidth)}},O={args:{...g.args,headerConfig:b,items:jn}},ae={tags:["!autodocs"],args:{...O.args},play:async({canvasElement:e})=>{const a=u(e),n=r=>a.getByRole("button",{name:r}),o=async r=>{for(const m of r)await w.tab(),await d(n(m)).toHaveFocus()};for(const r of["Overview","General","Security"])await d(a.getByText(r).closest("[inert]")).not.toBeNull();const s=n("Dashboard");await d(s).toHaveAttribute("aria-expanded","false"),s.focus(),await w.keyboard(ke),await d(s).toHaveAttribute("aria-expanded","true"),await d(document.getElementById(s.getAttribute("aria-controls"))).toBeVisible(),await o(["Overview","Reports","Analytics","Settings"]),await w.keyboard(Tn),await o(["General","Privacy","Advanced"]),await w.keyboard(ke),await o(["Security","API Keys","Profile"]),s.focus(),await w.keyboard(Qn),await d(s).toHaveAttribute("aria-expanded","false"),await d(a.getByText("Overview").closest("[inert]")).not.toBeNull()}},ne={tags:["!autodocs"],args:{...g.args,headerConfig:b},play:async({canvasElement:e})=>{const a=u(e);a.getByRole("button",{name:"Réduire le menu"}).focus(),await w.keyboard(ke),await zn(()=>d(a.getByRole("button",{name:"Ouvrir le menu"})).toBeInTheDocument()),await d(a.queryByText("Réduire le menu")).not.toBeInTheDocument()}},te={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,link:null}},play:async({canvasElement:e})=>{var n;const a=(n=u(e).getByText("MA").parentElement)==null?void 0:n.parentElement;await d(a==null?void 0:a.tagName).toBe("DIV"),await d(a).not.toHaveAttribute("role"),await d(a).not.toHaveAttribute("tabindex")}},se={tags:["!autodocs"],args:{...g.args,headerConfig:b},play:async({canvasElement:e})=>{await d(u(e).getByRole("link",{name:/My Application/})).toHaveAttribute("href","/")}},Ie=Zt(),ie={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,link:null,onClick:Ie}},play:async({canvasElement:e})=>{Ie.mockClear();const a=u(e).getByRole("button",{name:/My Application/});await w.click(a),await w.keyboard(ke),await w.keyboard(Tn),await d(Ie).toHaveBeenCalledTimes(3)}};async function V(e,a){e.focus(),await zn(()=>d(u(document.body).getByText(a,{selector:"[role='tooltip']"})).toBeVisible())}const oe={tags:["!autodocs"],args:{...g.args,headerConfig:b,isCollapsed:!0},play:async({canvasElement:e})=>{const a=u(e);await V(a.getByRole("link"),"My Application"),await V(a.getByRole("button",{name:"Home"}),"Home"),await V(a.getByRole("button",{name:"Profile"}),"Profile")}},re={tags:["!autodocs"],args:{...g.args,headerConfig:{...b,tooltip:"Custom header tooltip"},isCollapsed:!0},play:async({canvasElement:e})=>{await V(u(e).getByRole("link"),"Custom header tooltip")}},de={tags:["!autodocs"],args:{...O.args,isCollapsed:!0},play:async({canvasElement:e})=>{const a=u(e),n=a.getByRole("button",{name:"Dashboard"});await V(n,"Dashboard"),await d(n).not.toHaveAttribute("aria-expanded"),await d(a.queryByText("Overview")).not.toBeInTheDocument()}},le={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[z,{...G,open:!0,items:[{label:"Overview",active:!0},{label:"Reports"}]}]},play:async({canvasElement:e})=>{const a=u(e);await d(a.getByRole("button",{name:"Overview"}).parentElement).toHaveAttribute("data-active","true"),await d(a.getByRole("button",{name:"Reports"}).parentElement).toHaveAttribute("data-active","false")}},ce={tags:["!autodocs"],args:{...g.args,headerConfig:b},render:e=>({components:{PageContent:Gn,SideNav:$},setup:()=>{const a=W("home"),n=I(()=>R.map(o=>({...o,onClick:()=>{a.value=o.id}})));return{args:e,activeItem:a,items:n}},template:`
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args" :items="items" :active-item="activeItem"><PageContent /></SideNav>
      </div>
    `}),play:async({canvasElement:e})=>{const a=u(e),n=()=>Array.from(a.getByRole("navigation").querySelectorAll("[data-active='true']")).map(({id:o})=>o);await d(n()).toEqual(["home"]),await w.click(a.getByRole("button",{name:"Dashboard"})),await d(n()).toEqual(["dashboard"])}},D={args:{...g.args,headerConfig:b,footerItems:ns}},ue={tags:["!autodocs"],args:{...D.args,collapsible:!1}},me={tags:["!autodocs"],args:{...D.args,items:jn},play:async({canvasElement:e})=>{const a=u(e);await d(a.getByRole("link",{name:"Help & Support"})).toHaveAttribute("href","/help"),await w.click(a.getByRole("button",{name:"Account"})),await d(a.getByRole("button",{name:"Logout"})).toBeInTheDocument()}},H={size:"m",content:"number",badgeType:"indicator"},Se={...H,badgeType:"brand"},L={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[{...z,badge:{...H,count:5}},{...G,badge:{...H,count:3},items:[{label:"Overview",badge:{...Se,count:2}},{label:"Reports"},{label:"Analytics",icon:"analytics",badge:{...H,count:12}}]},{...Le,items:[{label:"General"},{label:"Privacy",badge:{...Se,count:1}},{label:"Advanced",icon:"settings",badge:{...H,count:7},items:[{label:"Security",badge:{...H,count:99}},{label:"API Keys"}]}]},{...Fe,badge:{...Se,count:8}}]}},pe={tags:["!autodocs"],args:{...L.args,isCollapsed:!0},play:async({canvasElement:e})=>{const a=u(e);for(const n of["Home","Dashboard"]){const o=u(a.getByRole("button",{name:n})).getByTestId("badge");await d(o).toHaveAttribute("data-size","xs"),await d(o).toBeEmptyDOMElement()}}},ge={tags:["!autodocs"],args:{...g.args,headerConfig:b,items:[z,{...G,open:!0,items:[{label:"Overview"},{label:"Reports",hasDivider:!0},{label:"Exports"}]},{...as,hasDivider:!0},{...Le,hasDivider:!0,items:[{label:"General"}]},Fe]}},Ve=`
  <template #header>
    <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0 1rem; color: white; font-weight: 600">
      <span style="font-size: 1.25rem">⬡</span><span>My App</span>
    </div>
  </template>
`,Yn=`
  <template #footer>
    <div style="padding: 1rem; color: white; font-size: 0.875rem">Custom footer content</div>
  </template>
`,ye={args:{items:R,appearance:"brand"},render:_(Ve)},fe={args:{items:R,appearance:"brand"},render:_(Yn)},ve={args:{items:R,appearance:"brand"},render:_(Ve+Yn)},he={args:{items:R,appearance:"brand",collapsible:!1}},be={tags:["!autodocs"],args:{...E.args},render:_(Ve),beforeEach:dt("Both headerConfig and a custom header were provided."),play:async({canvasElement:e})=>{await d(u(e).getByText("My App")).toBeInTheDocument(),await d(u(e).queryByText("My Header")).not.toBeInTheDocument()}};var _e,ze,Ge;E.parameters={...E.parameters,docs:{...(_e=E.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  args: {
    headerConfig: {
      title: "My Header",
      icon: "home",
      identifier: "MA",
      link: "/my-application"
    },
    items: navigationItems
  }
}`,...(Ge=(ze=E.parameters)==null?void 0:ze.docs)==null?void 0:Ge.source}}};var je,Ye,Ue;g.parameters={...g.parameters,docs:{...(je=g.parameters)==null?void 0:je.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    collapsible: true
  }
}`,...(Ue=(Ye=g.parameters)==null?void 0:Ye.docs)==null?void 0:Ue.source}}};var Xe,Je,Qe;Y.parameters={...Y.parameters,docs:{...(Xe=Y.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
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
}`,...(Qe=(Je=Y.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ze,ea,aa;U.parameters={...U.parameters,docs:{...(Ze=U.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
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
}`,...(aa=(ea=U.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var na,ta,sa;X.parameters={...X.parameters,docs:{...(na=X.parameters)==null?void 0:na.docs,source:{originalSource:`{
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
}`,...(sa=(ta=X.parameters)==null?void 0:ta.docs)==null?void 0:sa.source}}};var ia,oa,ra;J.parameters={...J.parameters,docs:{...(ia=J.parameters)==null?void 0:ia.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig
  }
}`,...(ra=(oa=J.parameters)==null?void 0:oa.docs)==null?void 0:ra.source}}};var da,la,ca;Q.parameters={...Q.parameters,docs:{...(da=Q.parameters)==null?void 0:da.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...headerConfig,
      isCompact: true
    }
  }
}`,...(ca=(la=Q.parameters)==null?void 0:la.docs)==null?void 0:ca.source}}};var ua,ma,pa;Z.parameters={...Z.parameters,docs:{...(ua=Z.parameters)==null?void 0:ua.docs,source:{originalSource:`{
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
}`,...(pa=(ma=Z.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var ga,ya,fa;ee.parameters={...ee.parameters,docs:{...(ga=ee.parameters)==null?void 0:ga.docs,source:{originalSource:`{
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
}`,...(fa=(ya=ee.parameters)==null?void 0:ya.docs)==null?void 0:fa.source}}};var va,ha,ba;O.parameters={...O.parameters,docs:{...(va=O.parameters)==null?void 0:va.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    headerConfig,
    items: nestedItems
  }
}`,...(ba=(ha=O.parameters)==null?void 0:ha.docs)==null?void 0:ba.source}}};var ka,Na,Ca;ae.parameters={...ae.parameters,docs:{...(ka=ae.parameters)==null?void 0:ka.docs,source:{originalSource:`{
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
}`,...(Ca=(Na=ae.parameters)==null?void 0:Na.docs)==null?void 0:Ca.source}}};var wa,Ia,Sa;ne.parameters={...ne.parameters,docs:{...(wa=ne.parameters)==null?void 0:wa.docs,source:{originalSource:`{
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
}`,...(Sa=(Ia=ne.parameters)==null?void 0:Ia.docs)==null?void 0:Sa.source}}};var Ba,xa,Ea;te.parameters={...te.parameters,docs:{...(Ba=te.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
}`,...(Ea=(xa=te.parameters)==null?void 0:xa.docs)==null?void 0:Ea.source}}};var Aa,Ra,Ta;se.parameters={...se.parameters,docs:{...(Aa=se.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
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
}`,...(Ta=(Ra=se.parameters)==null?void 0:Ra.docs)==null?void 0:Ta.source}}};var Pa,qa,Ha;ie.parameters={...ie.parameters,docs:{...(Pa=ie.parameters)==null?void 0:Pa.docs,source:{originalSource:`{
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
}`,...(Ha=(qa=ie.parameters)==null?void 0:qa.docs)==null?void 0:Ha.source}}};var Oa,Da,Ma;oe.parameters={...oe.parameters,docs:{...(Oa=oe.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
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
}`,...(Ma=(Da=oe.parameters)==null?void 0:Da.docs)==null?void 0:Ma.source}}};var La,Fa,Va;re.parameters={...re.parameters,docs:{...(La=re.parameters)==null?void 0:La.docs,source:{originalSource:`{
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
}`,...(Va=(Fa=re.parameters)==null?void 0:Fa.docs)==null?void 0:Va.source}}};var Wa,Ka,$a;de.parameters={...de.parameters,docs:{...(Wa=de.parameters)==null?void 0:Wa.docs,source:{originalSource:`{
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
}`,...($a=(Ka=de.parameters)==null?void 0:Ka.docs)==null?void 0:$a.source}}};var _a,za,Ga;le.parameters={...le.parameters,docs:{...(_a=le.parameters)==null?void 0:_a.docs,source:{originalSource:`{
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
}`,...(Ga=(za=le.parameters)==null?void 0:za.docs)==null?void 0:Ga.source}}};var ja,Ya,Ua;ce.parameters={...ce.parameters,docs:{...(ja=ce.parameters)==null?void 0:ja.docs,source:{originalSource:`{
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
}`,...(Ua=(Ya=ce.parameters)==null?void 0:Ya.docs)==null?void 0:Ua.source}}};var Xa,Ja,Qa;D.parameters={...D.parameters,docs:{...(Xa=D.parameters)==null?void 0:Xa.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    headerConfig,
    footerItems
  }
}`,...(Qa=(Ja=D.parameters)==null?void 0:Ja.docs)==null?void 0:Qa.source}}};var Za,en,an;ue.parameters={...ue.parameters,docs:{...(Za=ue.parameters)==null?void 0:Za.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithFooterItems.args,
    collapsible: false
  }
}`,...(an=(en=ue.parameters)==null?void 0:en.docs)==null?void 0:an.source}}};var nn,tn,sn;me.parameters={...me.parameters,docs:{...(nn=me.parameters)==null?void 0:nn.docs,source:{originalSource:`{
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
}`,...(sn=(tn=me.parameters)==null?void 0:tn.docs)==null?void 0:sn.source}}};var on,rn,dn;L.parameters={...L.parameters,docs:{...(on=L.parameters)==null?void 0:on.docs,source:{originalSource:`{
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
}`,...(dn=(rn=L.parameters)==null?void 0:rn.docs)==null?void 0:dn.source}}};var ln,cn,un;pe.parameters={...pe.parameters,docs:{...(ln=pe.parameters)==null?void 0:ln.docs,source:{originalSource:`{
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
}`,...(un=(cn=pe.parameters)==null?void 0:cn.docs)==null?void 0:un.source}}};var mn,pn,gn;ge.parameters={...ge.parameters,docs:{...(mn=ge.parameters)==null?void 0:mn.docs,source:{originalSource:`{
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
}`,...(gn=(pn=ge.parameters)==null?void 0:pn.docs)==null?void 0:gn.source}}};var yn,fn,vn;ye.parameters={...ye.parameters,docs:{...(yn=ye.parameters)==null?void 0:yn.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customHeader)
}`,...(vn=(fn=ye.parameters)==null?void 0:fn.docs)==null?void 0:vn.source}}};var hn,bn,kn;fe.parameters={...fe.parameters,docs:{...(hn=fe.parameters)==null?void 0:hn.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customFooter)
}`,...(kn=(bn=fe.parameters)==null?void 0:bn.docs)==null?void 0:kn.source}}};var Nn,Cn,wn;ve.parameters={...ve.parameters,docs:{...(Nn=ve.parameters)==null?void 0:Nn.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: renderSideNav(customHeader + customFooter)
}`,...(wn=(Cn=ve.parameters)==null?void 0:Cn.docs)==null?void 0:wn.source}}};var In,Sn,Bn;he.parameters={...he.parameters,docs:{...(In=he.parameters)==null?void 0:In.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand",
    collapsible: false
  }
}`,...(Bn=(Sn=he.parameters)==null?void 0:Sn.docs)==null?void 0:Bn.source}}};var xn,En,An;be.parameters={...be.parameters,docs:{...(xn=be.parameters)==null?void 0:xn.docs,source:{originalSource:`{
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
}`,...(An=(En=be.parameters)==null?void 0:En.docs)==null?void 0:An.source}}};const Cs=["Default","Collapsible","CustomCollapseButtonLabels","ExternalLinkScreenReader","WithCustomRouter","HeaderWithVersion","HeaderCompact","HeaderWithLongTitle","WithLongItemLabel","WithNestedMenus","KeyboardNavigation","CollapseButtonAccessibility","HeaderClickability","HeaderWithLink","HeaderWithOnClick","CollapsedTooltip","CollapsedHeaderTooltipCustom","CollapsedTooltipWithNested","NestedItemActivePreselected","ActiveItemState","WithFooterItems","FooterItemsOnly","FooterItemsWithNested","WithBadges","CollapsedWithBadges","WithDividers","WithCustomHeader","WithCustomFooter","WithCustomHeaderAndFooter","WithoutHeaderOrFooter","AmbiguousConfiguration"];export{ce as ActiveItemState,be as AmbiguousConfiguration,ne as CollapseButtonAccessibility,re as CollapsedHeaderTooltipCustom,oe as CollapsedTooltip,de as CollapsedTooltipWithNested,pe as CollapsedWithBadges,g as Collapsible,Y as CustomCollapseButtonLabels,E as Default,U as ExternalLinkScreenReader,ue as FooterItemsOnly,me as FooterItemsWithNested,te as HeaderClickability,Q as HeaderCompact,se as HeaderWithLink,Z as HeaderWithLongTitle,ie as HeaderWithOnClick,J as HeaderWithVersion,ae as KeyboardNavigation,le as NestedItemActivePreselected,L as WithBadges,fe as WithCustomFooter,ye as WithCustomHeader,ve as WithCustomHeaderAndFooter,X as WithCustomRouter,ge as WithDividers,D as WithFooterItems,ee as WithLongItemLabel,O as WithNestedMenus,he as WithoutHeaderOrFooter,Cs as __namedExportsOrder,Ns as default};
