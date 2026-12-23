import{w as Sa,p as L,Q as Na,d as ka,u as ce,c as h,n as i,b as r,a as v,r as P,f as g,t as ae,h as V,m as x,e as H,M,i as te,k as xa,N as le,F as de,s as me,j as pe,y as Ma,o as s,R as La,q as Pa}from"./iframe-BycyvtMk.js";import{c as Da}from"./mock-router-CDkfQckQ.js";import{_ as Ra}from"./NavigationProvider-DVs2X0jN.js";import{u as wa,r as ue,a as qa}from"./link.constants-BsLDjXXg.js";import{_ as Ea}from"./Avatar-DFM_5Tpc.js";import{_ as Ta}from"./Breadcrumbs-BWhOzNaM.js";import{_ as Va}from"./Button-BdvZHfbF.js";import{_ as $a}from"./Divider-BzDyUyLf.js";import{_ as he}from"./IconButton-BVdD1FV5.js";import{_ as Ba}from"./Searchbar-B7q7Z55t.js";import{a as Oa,_ as Wa}from"./DropdownItem-BlIhJXu6.js";import"./preload-helper-Dp1pzeXC.js";import"./Icon-CpCh9Xrb.js";import"./Badge-BLaheDos.js";import"./button-badge-Ddovu7m1.js";import"./Link-K3kUQ_IE.js";import"./Tooltip-DKhWJquz.js";import"./useFloatingPosition-D_JuK1wQ.js";import"./dom.constants-mb_MuKEi.js";import"./keyboard.constants-CQQ7178-.js";import"./useAnimatedMount-DikmK8EA.js";import"./Overlay-BMYPA-sA.js";import"./common-button.constants-BqjF-dmT.js";import"./IconButton.module-B9c4b2fx.js";import"./useContainerAttrs-DF0JyMzm.js";import"./BaseTextInput-DoW3zE2T.js";import"./AssistiveText-BLLnrInZ.js";import"./Label-AMQ-zuSJ.js";import"./RequiredIndicator-BugMhy7V.js";import"./Checkbox-Cg9MsYPD.js";const Fa=""+new URL("rte-BsegNGhf.png",import.meta.url).href,Ua=1024,ja="Navigation principale",za="Fil d'Ariane";function Ca(e,t,n=0){const c=t-e.lastScrollY;if(Math.abs(c)<=n)return{...e,lastScrollY:t};const b=c>0?"down":"up";return{lastScrollY:t,lastDirection:b}}Ca.__docgenInfo={exportName:"resolveScrollDirection",displayName:"resolveScrollDirection",type:2,props:[{name:"lastScrollY",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"lastDirection",global:!1,description:"",tags:[],required:!0,type:"ScrollDirection",declarations:[],schema:{kind:"enum",type:"ScrollDirection",schema:['"up"','"down"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/header/header.utils.ts"};const Ka=2;function Ya(){const e=()=>typeof window<"u"&&window.innerWidth<Ua,t=L(e());if(typeof window<"u"){const n=()=>{t.value=e()};window.addEventListener("resize",n),Na(()=>window.removeEventListener("resize",n))}return t}function Ja(e){const t=L(!0);return Sa(e,(n,c,b)=>{if(t.value=!0,!n)return;let I={lastScrollY:window.scrollY,lastDirection:"up"};const N=()=>{I=Ca(I,window.scrollY,Ka),t.value=window.scrollY<=0||I.lastDirection==="up"};window.addEventListener("scroll",N,{passive:!0}),b(()=>window.removeEventListener("scroll",N))},{immediate:!0}),t}const u={"rte-header":"_rte-header_1q8a0_1","rte-header-main":"_rte-header-main_1q8a0_7","rte-header-left":"_rte-header-left_1q8a0_20","rte-header-home":"_rte-header-home_1q8a0_27","rte-header-logo":"_rte-header-logo_1q8a0_40","rte-header-app-name":"_rte-header-app-name_1q8a0_46","rte-header-version":"_rte-header-version_1q8a0_67","rte-header-middle":"_rte-header-middle_1q8a0_80","rte-header-nav":"_rte-header-nav_1q8a0_88","rte-header-nav-list":"_rte-header-nav-list_1q8a0_91","rte-header-nav-item":"_rte-header-nav-item_1q8a0_100","rte-header-nav-link":"_rte-header-nav-link_1q8a0_107","rte-header-right":"_rte-header-right_1q8a0_139","rte-header-icon-buttons":"_rte-header-icon-buttons_1q8a0_147","rte-header-subheader":"_rte-header-subheader_1q8a0_166"},C={"rte-header-mobile":"_rte-header-mobile_47uhc_1","rte-header-left":"_rte-header-left_47uhc_9","rte-header-home":"_rte-header-home_47uhc_15","rte-header-logo":"_rte-header-logo_47uhc_22","rte-header-middle":"_rte-header-middle_47uhc_33","rte-header-app-name":"_rte-header-app-name_47uhc_41","rte-header-search":"_rte-header-search_47uhc_67","rte-searchbar-container":"_rte-searchbar-container_47uhc_78","rte-search-icon-container":"_rte-search-icon-container_47uhc_93","rte-header-right":"_rte-header-right_47uhc_104"},Ga=["data-compact","data-search-state"],Qa=["src"],Xa=["data-is-searchbar-expanded","aria-hidden"],Za=["data-is-searchbar-expanded"],_a=["data-is-searchbar-expanded"],Ha=ka({__name:"HeaderMobile",props:te({homeLink:{},logoSrc:{},applicationName:{},compactSpacing:{type:Boolean},appearance:{},hasLeftSection:{type:Boolean},hasSearchbar:{type:Boolean},searchbarProps:{},searchButtonAriaLabel:{},isMenuOpen:{type:Boolean},menuItems:{},menuIconProps:{}},{searchValue:{},searchValueModifiers:{}}),emits:te(["search","searchClear","searchActiveChange","menuClick","menuClose"],["update:searchValue"]),setup(e,{emit:t}){const n=ce(e,"searchValue"),c=t,b=wa(),I=pe(()=>ue(e.homeLink,b.value)),N=xa("header"),f=L(!1),D=Ma(null);function oe(p){D.value=p}function y(p){f.value=p,c("searchActiveChange",p)}Sa(f,(p,a,S)=>{if(p){const l=o();document.addEventListener("mousedown",R),S(()=>{l(),document.removeEventListener("mousedown",R)})}});function o(){let p=30,a=requestAnimationFrame(function S(){var B;const l=(B=D.value)==null?void 0:B.element;l==null||l.focus(),l&&document.activeElement!==l&&p-- >0&&(a=requestAnimationFrame(S))});return()=>cancelAnimationFrame(a)}function R(p){var a;(a=N.value)!=null&&a.contains(p.target)||y(!1)}return(p,a)=>{var S;return s(),h("div",{ref_key:"header",ref:N,class:i(r(C)["rte-header-mobile"]),"data-compact":e.compactSpacing,"data-search-state":f.value?"open":"closed"},[v("div",{class:i(r(C)["rte-header-left"])},[e.hasLeftSection?P(p.$slots,"leftSection",{},()=>[e.logoSrc?(s(),H(le(I.value.component),x({key:0},I.value.target,{"aria-label":"Accueil",class:r(C)["rte-header-home"]}),{default:M(()=>[v("img",{src:e.logoSrc,alt:"",class:i(r(C)["rte-header-logo"])},null,10,Qa)]),_:1},16,["class"])):g("",!0)],void 0,0):g("",!0)],2),v("div",{class:i(r(C)["rte-header-middle"])},[e.applicationName?(s(),h("span",{key:0,class:i(r(C)["rte-header-app-name"]),"data-is-searchbar-expanded":f.value,"aria-hidden":f.value||void 0},ae(e.applicationName),11,Xa)):g("",!0),e.hasSearchbar?(s(),h("div",{key:1,class:i(r(C)["rte-header-search"])},[v("div",{class:i(r(C)["rte-search-icon-container"]),"data-is-searchbar-expanded":f.value},[V(he,{name:"search",hierarchy:"text","compact-spacing":e.compactSpacing,"aria-label":e.searchButtonAriaLabel,"aria-expanded":f.value,onClick:a[0]||(a[0]=l=>y(!f.value))},null,8,["compact-spacing","aria-label","aria-expanded"])],10,Za),v("div",{class:i(r(C)["rte-searchbar-container"]),"data-is-searchbar-expanded":f.value},[V(Ba,x({ref:oe},e.searchbarProps,{value:n.value??((S=e.searchbarProps)==null?void 0:S.value),"compact-spacing":e.compactSpacing,appearance:e.appearance==="brand"?"primary":"secondary",width:"100%","onUpdate:value":a[1]||(a[1]=l=>n.value=l),onSearch:a[2]||(a[2]=l=>c("search",l)),onClear:a[3]||(a[3]=l=>c("searchClear"))}),null,16,["value","compact-spacing","appearance"])],10,_a)],2)):g("",!0)],2),v("div",{class:i(r(C)["rte-header-right"])},[p.$slots.menu||e.menuItems?(s(),H(Oa,{key:0,"is-open":e.isMenuOpen,"is-list":!p.$slots.menu,alignment:"end",onClose:a[5]||(a[5]=l=>c("menuClose"))},{trigger:M(()=>{var l,B;return[V(he,{name:((l=e.menuIconProps)==null?void 0:l.iconName)||"menu","aria-expanded":e.isMenuOpen,"aria-label":((B=e.menuIconProps)==null?void 0:B.ariaLabel)||"Menu",appearance:"neutral",hierarchy:"transparent","compact-spacing":e.compactSpacing,onClick:a[4]||(a[4]=ie=>c("menuClick"))},null,8,["name","aria-expanded","aria-label","compact-spacing"])]}),default:M(()=>[P(p.$slots,"menu",{},()=>[(s(!0),h(de,null,me(e.menuItems,(l,B)=>(s(),H(Wa,x({key:B},{ref_for:!0},l),null,16))),128))])]),_:3},8,["is-open","is-list"])):g("",!0)],2)],10,Ga)}}});Ha.__docgenInfo={exportName:"default",displayName:"HeaderMobile",type:1,props:[{name:"homeLink",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"logoSrc",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"applicationName",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"HeaderAppearance",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']}},{name:"hasLeftSection",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasSearchbar",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"searchbarProps",global:!1,description:"",tags:[],required:!1,type:"SearchBarProps",declarations:[],schema:{kind:"object",type:"SearchBarProps"}},{name:"searchButtonAriaLabel",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isMenuOpen",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"menuItems",global:!1,description:"",tags:[],required:!1,type:"DropdownItemProps[]",declarations:[],schema:{kind:"array",type:"DropdownItemProps[]"}},{name:"menuIconProps",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string>",declarations:[],schema:"HeaderIconButtonConfig<string>"},{name:"searchValue",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:searchValue",description:"",tags:[],type:"[value: string]",signature:'(event: "update:searchValue", value: string): void',declarations:[],schema:["string"]},{name:"searchClear",description:"",tags:[],type:"[]",signature:'(event: "searchClear"): void',declarations:[],schema:[]},{name:"searchActiveChange",description:"",tags:[],type:"[isActive: boolean]",signature:'(event: "searchActiveChange", isActive: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"menuClick",description:"",tags:[],type:"[]",signature:'(event: "menuClick"): void',declarations:[],schema:[]},{name:"menuClose",description:"",tags:[],type:"[]",signature:'(event: "menuClose"): void',declarations:[],schema:[]}],slots:[{name:"leftSection",type:"any",description:"",declarations:[],schema:"any"},{name:"menu",type:"any",description:"",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"HeaderAppearance",description:"",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']}},{name:"logoSrc",type:"string",description:"",declarations:[],schema:"string"},{name:"applicationName",type:"string",description:"",declarations:[],schema:"string"},{name:"hasLeftSection",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasSearchbar",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"searchbarProps",type:"SearchBarProps",description:"",declarations:[],schema:{kind:"object",type:"SearchBarProps"}},{name:"homeLink",type:"string",description:"",declarations:[],schema:"string"},{name:"searchValue",type:"string",description:"",declarations:[],schema:"string"},{name:"searchButtonAriaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"isMenuOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"menuItems",type:"DropdownItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"DropdownItemProps[]"}},{name:"menuIconProps",type:"HeaderIconButtonConfig<string>",description:"",declarations:[],schema:"HeaderIconButtonConfig<string>"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/header/headerMobile/HeaderMobile.vue"};const et=["data-compact","data-appearance","data-sticky","data-visible"],at=["data-compact"],tt={key:1,style:{display:"flex","align-items":"center","justify-content":"space-between",width:"100%","align-self":"stretch"}},nt=["src"],rt=["aria-label"],st=["data-disabled"],ot=["data-is-compact"],A=ka({__name:"Header",props:te({logoSrc:{},applicationName:{},versionNumber:{},compactSpacing:{type:Boolean},hasLeftSection:{type:Boolean,default:!0},appearance:{default:"brand"},hasRightSection:{type:Boolean,default:!0},hasDivider:{type:Boolean},subHeaderConfig:{},hasSearchbar:{type:Boolean,default:!0},searchbarProps:{},actionButton:{},iconButtons:{},navigationAriaLabel:{default:()=>ja},navigationItems:{default:()=>[]},hasAvatar:{type:Boolean,default:!0},avatarProps:{},isSticky:{type:Boolean},showAtScrollUp:{type:Boolean},homeLink:{default:"/"},mobileSearchButtonAriaLabel:{default:"Rechercher"},mobileMenuItems:{},mobileMenuIconProps:{}},{isMobileMenuOpen:{type:Boolean,default:!1},isMobileMenuOpenModifiers:{},searchValue:{},searchValueModifiers:{}}),emits:te(["search","searchClear","searchActiveChange","actionButtonClick","iconButtonClick"],["update:isMobileMenuOpen","update:searchValue"]),setup(e,{emit:t}){const n=ce(e,"isMobileMenuOpen"),c=ce(e,"searchValue"),b=t,I=Ya(),N=Ja(()=>!!e.isSticky&&!!e.showAtScrollUp),f=wa(),D=pe(()=>ue(e.homeLink,f.value)),oe=pe(()=>e.navigationItems.map(y=>{const o=y.ariaLabel||y.label;return{...y,...ue(y.href,y.externalLink?"a":f.value),accessibleName:y.externalLink?qa(o):o}}));return(y,o)=>{var R,p;return s(),h("header",{class:i(r(u)["rte-header"]),"data-compact":e.compactSpacing,"data-appearance":e.appearance,"data-sticky":e.isSticky,"data-visible":r(N)},[v("div",{class:i(r(u)["rte-header-main"]),"data-compact":e.compactSpacing},[r(I)?(s(),H(Ha,{key:0,"search-value":c.value,"onUpdate:searchValue":o[0]||(o[0]=a=>c.value=a),"home-link":e.homeLink,"logo-src":e.logoSrc,"application-name":e.applicationName,"has-left-section":e.hasLeftSection,"compact-spacing":e.compactSpacing,appearance:e.appearance,"has-searchbar":e.hasSearchbar,"searchbar-props":e.searchbarProps,"search-button-aria-label":e.mobileSearchButtonAriaLabel,"is-menu-open":n.value,"menu-items":e.mobileMenuItems,"menu-icon-props":e.mobileMenuIconProps,onSearch:o[1]||(o[1]=a=>b("search",a)),onSearchClear:o[2]||(o[2]=a=>b("searchClear")),onSearchActiveChange:o[3]||(o[3]=a=>b("searchActiveChange",a)),onMenuClick:o[4]||(o[4]=a=>n.value=!n.value),onMenuClose:o[5]||(o[5]=a=>n.value=!1)},La({_:2},[y.$slots.leftSection?{name:"leftSection",fn:M(()=>[P(y.$slots,"leftSection")]),key:"0"}:void 0,y.$slots.mobileMenu?{name:"menu",fn:M(()=>[P(y.$slots,"mobileMenu")]),key:"1"}:void 0]),1032,["search-value","home-link","logo-src","application-name","has-left-section","compact-spacing","appearance","has-searchbar","searchbar-props","search-button-aria-label","is-menu-open","menu-items","menu-icon-props"])):(s(),h("div",tt,[v("div",{class:i(r(u)["rte-header-left"])},[e.hasLeftSection?P(y.$slots,"leftSection",{},()=>[(s(),H(le(D.value.component),x(D.value.target,{"aria-label":e.applicationName?void 0:"Accueil",class:r(u)["rte-header-home"]}),{default:M(()=>[e.logoSrc?(s(),h("img",{key:0,src:e.logoSrc,alt:"",class:i(r(u)["rte-header-logo"])},null,10,nt)):g("",!0),e.applicationName?(s(),h("span",{key:1,class:i(r(u)["rte-header-app-name"])},ae(e.applicationName),3)):g("",!0)]),_:1},16,["aria-label","class"])),e.versionNumber&&!e.compactSpacing?(s(),h("div",{key:0,class:i(r(u)["rte-header-version"])},[v("span",null,ae(e.versionNumber),1)],2)):g("",!0)],void 0,0):g("",!0)],2),e.navigationItems.length>0?(s(),h("div",{key:0,class:i(r(u)["rte-header-middle"])},[v("nav",{class:i(r(u)["rte-header-nav"]),"aria-label":e.navigationAriaLabel},[v("ul",{class:i(r(u)["rte-header-nav-list"])},[(s(!0),h(de,null,me(oe.value,(a,S)=>(s(),h("li",{key:a.id??S,class:i(r(u)["rte-header-nav-item"]),"data-disabled":a.disabled},[(s(),H(le(a.component),x({ref_for:!0},a.target,{target:a.externalLink?"_blank":void 0,rel:a.externalLink?"noopener noreferrer":void 0,"aria-label":a.accessibleName,class:r(u)["rte-header-nav-link"],"aria-disabled":a.disabled,"aria-current":a.active?"page":void 0,tabindex:a.disabled?-1:0,"data-active":a.active,"data-disabled":a.disabled}),{default:M(()=>[Pa(ae(a.label),1)]),_:2},1040,["target","rel","aria-label","class","aria-disabled","aria-current","tabindex","data-active","data-disabled"]))],10,st))),128))],2)],10,rt)],2)):g("",!0),e.hasRightSection?(s(),h("div",{key:1,class:i(r(u)["rte-header-right"])},[v("div",null,[e.hasSearchbar?(s(),H(Ba,x({key:0},e.searchbarProps,{value:c.value??((R=e.searchbarProps)==null?void 0:R.value),appearance:e.appearance==="brand"?"primary":"secondary","compact-spacing":e.compactSpacing,"onUpdate:value":o[6]||(o[6]=a=>c.value=a),onSearch:o[7]||(o[7]=a=>b("search",a)),onClear:o[8]||(o[8]=a=>b("searchClear"))}),null,16,["value","appearance","compact-spacing"])):g("",!0)]),e.actionButton?(s(),H(Va,{key:0,label:e.actionButton.label,icon:e.actionButton.iconName,disabled:e.actionButton.disabled,size:e.compactSpacing?"s":"m",appearance:e.appearance,hierarchy:e.appearance==="brand"?"primary":"transparent",onClick:o[9]||(o[9]=a=>b("actionButtonClick"))},null,8,["label","icon","disabled","size","appearance","hierarchy"])):g("",!0),(p=e.iconButtons)!=null&&p.length?(s(),h("div",{key:1,class:i(r(u)["rte-header-icon-buttons"])},[(s(!0),h(de,null,me(e.iconButtons,a=>{var S,l,B,ie;return s(),h("div",{key:a.id??a.iconName,class:i(r(u)["rte-header-icon-button-wrapper"])},[V(he,{name:a.iconName,"aria-label":a.ariaLabel,disabled:a.disabled,size:e.compactSpacing?"m":"l",appearance:e.appearance,hierarchy:e.appearance==="brand"?"text":"transparent","badge-count":(S=a.badge)==null?void 0:S.count,"badge-content":(l=a.badge)==null?void 0:l.content,"badge-icon":(B=a.badge)==null?void 0:B.icon,"badge-type":(ie=a.badge)==null?void 0:ie.badgeType,onClick:it=>b("iconButtonClick",a.iconName)},null,8,["name","aria-label","disabled","size","appearance","hierarchy","badge-count","badge-content","badge-icon","badge-type","onClick"])],2)}),128))],2)):g("",!0),e.hasAvatar&&e.avatarProps?(s(),H(Ea,x({key:2},e.avatarProps,{size:e.compactSpacing?24:32}),null,16,["size"])):g("",!0),P(y.$slots,"rightSection")],2)):g("",!0)]))],10,at),e.hasDivider?(s(),H($a,{key:0})):g("",!0),e.subHeaderConfig?(s(),h("div",{key:1,class:i(r(u)["rte-header-subheader"]),"data-is-compact":e.compactSpacing},[v("div",{class:i(r(u)["rte-header-breadcrumbs"])},[V(Ta,{items:e.subHeaderConfig.items??[],"aria-label":e.subHeaderConfig.ariaLabel||r(za)},null,8,["items","aria-label"])],2)],10,ot)):g("",!0)],10,et)}}});A.__docgenInfo={exportName:"default",displayName:"Header",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"HeaderAppearance",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']},default:'"brand"'},{name:"iconButtons",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string>[]",declarations:[],schema:{kind:"array",type:"HeaderIconButtonConfig<string>[]"}},{name:"isMobileMenuOpen",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"false"},{name:"logoSrc",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"applicationName",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"versionNumber",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"hasLeftSection",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"hasRightSection",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"hasDivider",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"subHeaderConfig",global:!1,description:"",tags:[],required:!1,type:"HeaderSubHeaderConfig",declarations:[],schema:{kind:"object",type:"HeaderSubHeaderConfig"}},{name:"hasSearchbar",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"searchbarProps",global:!1,description:"",tags:[],required:!1,type:"SearchBarProps",declarations:[],schema:{kind:"object",type:"SearchBarProps"}},{name:"actionButton",global:!1,description:"",tags:[],required:!1,type:"HeaderActionButtonConfig",declarations:[],schema:{kind:"object",type:"HeaderActionButtonConfig"}},{name:"navigationAriaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:"HEADER_DEFAULT_NAV_ARIA_LABEL"},{name:"navigationItems",global:!1,description:"",tags:[],required:!1,type:"HeaderNavigationItem[]",declarations:[],schema:{kind:"array",type:"HeaderNavigationItem[]"},default:"[]"},{name:"hasAvatar",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"avatarProps",global:!1,description:"",tags:[],required:!1,type:"HeaderAvatarConfig",declarations:[],schema:"HeaderAvatarConfig"},{name:"isSticky",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showAtScrollUp",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"homeLink",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"/"'},{name:"mobileSearchButtonAriaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"Rechercher"'},{name:"mobileMenuItems",global:!1,description:"",tags:[],required:!1,type:"DropdownItemProps[]",declarations:[],schema:{kind:"array",type:"DropdownItemProps[]"}},{name:"mobileMenuIconProps",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string>",declarations:[],schema:"HeaderIconButtonConfig<string>"},{name:"searchValue",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:isMobileMenuOpen",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isMobileMenuOpen", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"update:searchValue",description:"",tags:[],type:"[value: string]",signature:'(event: "update:searchValue", value: string): void',declarations:[],schema:["string"]},{name:"searchClear",description:"",tags:[],type:"[]",signature:'(event: "searchClear"): void',declarations:[],schema:[]},{name:"searchActiveChange",description:"The search field is unfolded or folded, on mobile.",tags:[],type:"[isActive: boolean]",signature:'(event: "searchActiveChange", isActive: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"actionButtonClick",description:"",tags:[],type:"[]",signature:'(event: "actionButtonClick"): void',declarations:[],schema:[]},{name:"iconButtonClick",description:"",tags:[],type:"[iconName: string]",signature:'(event: "iconButtonClick", iconName: string): void',declarations:[],schema:["string"]}],slots:[{name:"leftSection",type:"any",description:"Replaces the logo, the name and the version of the application.",declarations:[],schema:"any"},{name:"rightSection",type:"any",description:"Displayed after the avatar.",declarations:[],schema:"any"},{name:"mobileMenu",type:"any",description:"Content of the mobile menu. Takes precedence over mobileMenuItems.",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"HeaderAppearance",description:"",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']}},{name:"iconButtons",type:"HeaderIconButtonConfig<string>[]",description:"",declarations:[],schema:{kind:"array",type:"HeaderIconButtonConfig<string>[]"}},{name:"isMobileMenuOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"logoSrc",type:"string",description:"",declarations:[],schema:"string"},{name:"applicationName",type:"string",description:"",declarations:[],schema:"string"},{name:"versionNumber",type:"string",description:"",declarations:[],schema:"string"},{name:"hasLeftSection",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasRightSection",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasDivider",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"subHeaderConfig",type:"HeaderSubHeaderConfig",description:"",declarations:[],schema:{kind:"object",type:"HeaderSubHeaderConfig"}},{name:"hasSearchbar",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"searchbarProps",type:"SearchBarProps",description:"",declarations:[],schema:{kind:"object",type:"SearchBarProps"}},{name:"actionButton",type:"HeaderActionButtonConfig",description:"",declarations:[],schema:{kind:"object",type:"HeaderActionButtonConfig"}},{name:"navigationAriaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"navigationItems",type:"HeaderNavigationItem[]",description:"",declarations:[],schema:{kind:"array",type:"HeaderNavigationItem[]"}},{name:"hasAvatar",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"avatarProps",type:"HeaderAvatarConfig",description:"",declarations:[],schema:"HeaderAvatarConfig"},{name:"isSticky",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showAtScrollUp",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"homeLink",type:"string",description:"",declarations:[],schema:"string"},{name:"mobileSearchButtonAriaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"mobileMenuItems",type:"DropdownItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"DropdownItemProps[]"}},{name:"mobileMenuIconProps",type:"HeaderIconButtonConfig<string>",description:"",declarations:[],schema:"HeaderIconButtonConfig<string>"},{name:"searchValue",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/header/Header.vue"};const{expect:m,fn:q,userEvent:k,waitFor:ne,within:w}=__STORYBOOK_MODULE_TEST__,Vt={title:"Composants/Header/Header",component:A,tags:["autodocs"],argTypes:{versionNumber:{control:"text"}}},d={args:{logoSrc:Fa,applicationName:"Nom de l'application",compactSpacing:!1,appearance:"brand",hasDivider:!1,hasAvatar:!0,hasSearchbar:!0,actionButton:{label:"Partager",iconName:"share"},iconButtons:[{iconName:"notification",ariaLabel:"Notification",badge:{count:3,badgeType:"indicator",size:"s",content:"number"}},{iconName:"map",ariaLabel:"Map"},{iconName:"info",ariaLabel:"Help"},{iconName:"settings",ariaLabel:"Settings"}],navigationItems:[{label:"Accueil",href:"/"},{label:"Tableau de bord",href:"/dashboard",active:!0},{label:"Documentation",href:"/documentation",disabled:!0}],avatarProps:{alt:"Profil",initials:"JD",layout:"initials",colorType:"brand",status:"available"},subHeaderConfig:{items:[{label:"Accueil",link:"/"},{label:"Section",link:"/section"},{label:"Page active",link:"/active-page"}],ariaLabel:"Breadcrumbs"}}},$={args:{...d.args,subHeaderConfig:void 0,navigationItems:[{label:"Accueil",href:"/"},{label:"Tableau de bord",href:"/dashboard",active:!0},{label:"Documentation externe",href:"https://vuejs.org",externalLink:!0}]},play:async({canvasElement:e})=>{const t=w(e).getByRole("link",{name:"Documentation externe, ouvre dans un nouvel onglet"});await m(t).toHaveAttribute("target","_blank")}},O={args:{...d.args},render:e=>({components:{Header:A,NavigationProvider:Ra},setup:()=>({args:e,...Da("")}),template:`
      <NavigationProvider :link-component="RouterLink"><Header v-bind="args" /></NavigationProvider>
      <div v-if="path">Lien router vers {{ path }}</div>
    `}),play:async({canvasElement:e})=>{const t=w(e);await k.click(t.getByRole("link",{name:"Tableau de bord"})),await m(t.getByText("Lien router vers /dashboard")).toBeInTheDocument(),await k.click(t.getByRole("link",{name:"Section"})),await m(t.getByText("Lien router vers /section")).toBeInTheDocument()}},W={args:{...d.args,appearance:"neutral"}},F={args:{...d.args,compactSpacing:!0},render:e=>({components:{Header:A},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-direction: column; gap: 2rem">
        <Header v-bind="args" />
        <Header v-bind="args" appearance="neutral" />
      </div>
    `})},E={args:{...d.args,applicationName:"Nom de l'appli/page",versionNumber:"V1.1.3"},play:async({canvasElement:e})=>{await m(w(e).getByText("V1.1.3")).toBeInTheDocument()}},U={args:{...E.args,compactSpacing:!0},play:async({canvasElement:e})=>{await m(w(e).queryByText("V1.1.3")).not.toBeInTheDocument()}},j={args:{...d.args,navigationItems:void 0}},Aa=(e,t)=>n=>({components:{Header:A},setup:()=>({args:n}),template:`
      <Header v-bind="args" />
      <div style="margin: 1rem 12rem">
        <h2 style="margin: 0">${e}</h2>
        <p>${t}</p>
        <div style="border-radius: 12px; height: 200vh; background: rgba(0, 0, 0, 0.04)" />
      </div>
    `}),z={args:{...d.args,isSticky:!0,showAtScrollUp:!1},render:Aa("Sticky Header","Scroll down to see the sticky header in action.")},K={args:{...d.args,isSticky:!0,showAtScrollUp:!0},render:Aa("Show at Scroll Up","Scroll down and then scroll up to see the header reappear."),play:async({canvasElement:e})=>{const t=w(e).getByRole("banner");window.scrollTo(0,400),await ne(()=>m(t).toHaveAttribute("data-visible","false")),window.scrollTo(0,300),await ne(()=>m(t).toHaveAttribute("data-visible","true")),window.scrollTo(0,0)}},Ia=`
  <div style="width: 36px; height: 36px; background-color: rgba(255, 0, 0, 0.1); border-radius: 4px" />
`,ge=e=>t=>({components:{Header:A},setup:()=>({args:t}),template:`<Header v-bind="args">${e}</Header>`}),Y={args:{...d.args},render:ge(`<template #rightSection>${Ia}</template>`)},J={args:{...d.args},render:ge(`<template #leftSection>${Ia}</template>`)},G={args:{...d.args},render:ge(`
    <template #leftSection><div>Contexte de navigation</div></template>
    <template #rightSection><div>Indicateur personnalisé</div></template>
    <template #mobileMenu><div>Menu personnalisé</div></template>
  `)},re=()=>{const e=window.innerWidth,t=n=>{Object.defineProperty(window,"innerWidth",{configurable:!0,value:n}),window.dispatchEvent(new Event("resize"))};return t(414),()=>t(e)},se=e=>`<div style="max-width: 414px">${e}</div>`,T={beforeEach:re,args:{...d.args},render:e=>({components:{Header:A},setup:()=>({args:e,isSearchActive:L(!1)}),template:se(`
      <Header v-bind="args" @search-active-change="isSearchActive = $event" />
      <p style="font-family: monospace">isSearchActive: <strong>{{ isSearchActive }}</strong></p>
    `)})},Q={...T,tags:["!autodocs"],args:{...d.args,onSearch:q()},play:async({args:e,canvasElement:t})=>{const n=w(t),c=n.getByText("Nom de l'application");await m(n.queryByRole("search")).not.toBeInTheDocument(),await k.click(n.getByRole("button",{name:"Rechercher"}));const b=await n.findByRole("textbox");await ne(()=>m(b).toHaveFocus()),await m(c).toHaveAttribute("aria-hidden","true"),await k.type(b,"abc{Enter}"),await m(e.onSearch).toHaveBeenCalledWith("abc"),await k.click(n.getByText("isSearchActive:")),await ne(()=>m(n.queryByRole("search")).not.toBeInTheDocument()),await m(c).not.toHaveAttribute("aria-hidden")}},X={beforeEach:re,args:{...d.args,applicationName:"Nom de l'application avec un nom très long"},render:e=>({components:{Header:A},setup:()=>({args:e}),template:se('<Header v-bind="args" />')})},Z={beforeEach:re,args:{...d.args},render:e=>({components:{Header:A},setup:()=>{const t=L("none"),n=["Profil","Paramètres","Déconnexion"].map(c=>({label:c,onClick:()=>{t.value=c}}));return{args:e,isMenuOpen:L(!1),menuItems:n,selectedItem:t}},template:se(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen" :mobile-menu-items="menuItems" />
      <p style="font-family: monospace">selectedMenuItem: <strong>{{ selectedItem }}</strong></p>
    `)}),play:async({canvasElement:e})=>{const t=w(e),n=t.getByRole("button",{name:"Menu"});await k.click(n),await m(n).toHaveAttribute("aria-expanded","true"),await k.click(await w(document.body).findByRole("menuitem",{name:"Paramètres"})),await m(t.getByText("Paramètres")).toBeInTheDocument(),await m(n).toHaveAttribute("aria-expanded","false")}},_={beforeEach:re,args:{...d.args},render:e=>({components:{Header:A},setup:()=>({args:e,isMenuOpen:L(!1)}),template:se(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen">
        <template #mobileMenu>
          <div style="display: flex; flex-direction: column; gap: 8px; padding: 8px">
            <a href="/profile">Profil</a>
            <a href="/settings">Paramètres</a>
            <a href="/logout">Déconnexion</a>
          </div>
        </template>
      </Header>
    `)})};var be;const ee={args:{...d.args,searchValue:"rte",searchbarProps:{label:"Rechercher",assistiveText:"Rechercher dans l'application"},avatarProps:{...(be=d.args)==null?void 0:be.avatarProps,onClick:q()},onSearch:q(),onActionButtonClick:q(),onIconButtonClick:q()},play:async({args:e,canvasElement:t})=>{var c;const n=w(w(t).getByRole("banner"));await k.click(w(n.getByRole("search")).getByRole("button",{name:"Rechercher"})),await m(e.onSearch).toHaveBeenCalledWith("rte"),await k.click(n.getByRole("button",{name:"Partager"})),await m(e.onActionButtonClick).toHaveBeenCalledOnce(),await k.click(n.getByRole("button",{name:"Notification"})),await m(e.onIconButtonClick).toHaveBeenCalledWith("notification"),await k.click(n.getByRole("button",{name:"Avatar button"})),await m((c=e.avatarProps)==null?void 0:c.onClick).toHaveBeenCalledOnce()}};var ye,ve,fe;d.parameters={...d.parameters,docs:{...(ye=d.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    logoSrc: headerStoryRteLogoUrl,
    applicationName: "Nom de l'application",
    compactSpacing: false,
    appearance: "brand",
    hasDivider: false,
    hasAvatar: true,
    hasSearchbar: true,
    actionButton: {
      label: "Partager",
      iconName: "share"
    },
    iconButtons: [{
      iconName: "notification",
      ariaLabel: "Notification",
      badge: {
        count: 3,
        badgeType: "indicator",
        size: "s",
        content: "number"
      }
    }, {
      iconName: "map",
      ariaLabel: "Map"
    }, {
      iconName: "info",
      ariaLabel: "Help"
    }, {
      iconName: "settings",
      ariaLabel: "Settings"
    }],
    navigationItems: [{
      label: "Accueil",
      href: "/"
    }, {
      label: "Tableau de bord",
      href: "/dashboard",
      active: true
    }, {
      label: "Documentation",
      href: "/documentation",
      disabled: true
    }],
    avatarProps: {
      alt: "Profil",
      initials: "JD",
      layout: "initials",
      colorType: "brand",
      status: "available"
    },
    subHeaderConfig: {
      items: [{
        label: "Accueil",
        link: "/"
      }, {
        label: "Section",
        link: "/section"
      }, {
        label: "Page active",
        link: "/active-page"
      }],
      ariaLabel: "Breadcrumbs"
    }
  }
}`,...(fe=(ve=d.parameters)==null?void 0:ve.docs)==null?void 0:fe.source}}};var Se,ke,we;$.parameters={...$.parameters,docs:{...(Se=$.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    subHeaderConfig: undefined,
    navigationItems: [{
      label: "Accueil",
      href: "/"
    }, {
      label: "Tableau de bord",
      href: "/dashboard",
      active: true
    }, {
      label: "Documentation externe",
      href: "https://vuejs.org",
      externalLink: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const link = within(canvasElement).getByRole("link", {
      name: "Documentation externe, ouvre dans un nouvel onglet"
    });
    await expect(link).toHaveAttribute("target", "_blank");
  }
}`,...(we=(ke=$.parameters)==null?void 0:ke.docs)==null?void 0:we.source}}};var Be,Ce,He;O.parameters={...O.parameters,docs:{...(Be=O.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Header,
      NavigationProvider
    },
    setup: () => ({
      args,
      ...createMockRouter("")
    }),
    template: \`
      <NavigationProvider :link-component="RouterLink"><Header v-bind="args" /></NavigationProvider>
      <div v-if="path">Lien router vers {{ path }}</div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("link", {
      name: "Tableau de bord"
    }));
    await expect(canvas.getByText("Lien router vers /dashboard")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("link", {
      name: "Section"
    }));
    await expect(canvas.getByText("Lien router vers /section")).toBeInTheDocument();
  }
}`,...(He=(Ce=O.parameters)==null?void 0:Ce.docs)==null?void 0:He.source}}};var Ae,Ie,Ne;W.parameters={...W.parameters,docs:{...(Ae=W.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  }
}`,...(Ne=(Ie=W.parameters)==null?void 0:Ie.docs)==null?void 0:Ne.source}}};var xe,Me,Le;F.parameters={...F.parameters,docs:{...(xe=F.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: args => ({
    components: {
      Header
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 2rem">
        <Header v-bind="args" />
        <Header v-bind="args" appearance="neutral" />
      </div>
    \`
  })
}`,...(Le=(Me=F.parameters)==null?void 0:Me.docs)==null?void 0:Le.source}}};var Pe,De,Re;E.parameters={...E.parameters,docs:{...(Pe=E.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    applicationName: "Nom de l'appli/page",
    versionNumber: "V1.1.3"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("V1.1.3")).toBeInTheDocument();
  }
}`,...(Re=(De=E.parameters)==null?void 0:De.docs)==null?void 0:Re.source}}};var qe,Ee,Te;U.parameters={...U.parameters,docs:{...(qe=U.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    ...WithVersionNumber.args,
    compactSpacing: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText("V1.1.3")).not.toBeInTheDocument();
  }
}`,...(Te=(Ee=U.parameters)==null?void 0:Ee.docs)==null?void 0:Te.source}}};var Ve,$e,Oe;j.parameters={...j.parameters,docs:{...(Ve=j.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    navigationItems: undefined
  }
}`,...(Oe=($e=j.parameters)==null?void 0:$e.docs)==null?void 0:Oe.source}}};var We,Fe,Ue;z.parameters={...z.parameters,docs:{...(We=z.parameters)==null?void 0:We.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isSticky: true,
    showAtScrollUp: false
  },
  render: renderWithPage("Sticky Header", "Scroll down to see the sticky header in action.")
}`,...(Ue=(Fe=z.parameters)==null?void 0:Fe.docs)==null?void 0:Ue.source}}};var je,ze,Ke;K.parameters={...K.parameters,docs:{...(je=K.parameters)==null?void 0:je.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isSticky: true,
    showAtScrollUp: true
  },
  render: renderWithPage("Show at Scroll Up", "Scroll down and then scroll up to see the header reappear."),
  play: async ({
    canvasElement
  }) => {
    const header = within(canvasElement).getByRole("banner");
    window.scrollTo(0, 400);
    await waitFor(() => expect(header).toHaveAttribute("data-visible", "false"));
    window.scrollTo(0, 300);
    await waitFor(() => expect(header).toHaveAttribute("data-visible", "true"));
    window.scrollTo(0, 0);
  }
}`,...(Ke=(ze=K.parameters)==null?void 0:ze.docs)==null?void 0:Ke.source}}};var Ye,Je,Ge;Y.parameters={...Y.parameters,docs:{...(Ye=Y.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderWithSlots(\`<template #rightSection>\${placeholder}</template>\`)
}`,...(Ge=(Je=Y.parameters)==null?void 0:Je.docs)==null?void 0:Ge.source}}};var Qe,Xe,Ze;J.parameters={...J.parameters,docs:{...(Qe=J.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderWithSlots(\`<template #leftSection>\${placeholder}</template>\`)
}`,...(Ze=(Xe=J.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var _e,ea,aa;G.parameters={...G.parameters,docs:{...(_e=G.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderWithSlots(\`
    <template #leftSection><div>Contexte de navigation</div></template>
    <template #rightSection><div>Indicateur personnalisé</div></template>
    <template #mobileMenu><div>Menu personnalisé</div></template>
  \`)
}`,...(aa=(ea=G.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var ta,na,ra;T.parameters={...T.parameters,docs:{...(ta=T.parameters)==null?void 0:ta.docs,source:{originalSource:`{
  beforeEach: useMobileWidth,
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Header
    },
    setup: () => ({
      args,
      isSearchActive: ref(false)
    }),
    template: mobileFrame(\`
      <Header v-bind="args" @search-active-change="isSearchActive = $event" />
      <p style="font-family: monospace">isSearchActive: <strong>{{ isSearchActive }}</strong></p>
    \`)
  })
}`,...(ra=(na=T.parameters)==null?void 0:na.docs)==null?void 0:ra.source}}};var sa,oa,ia;Q.parameters={...Q.parameters,docs:{...(sa=Q.parameters)==null?void 0:sa.docs,source:{originalSource:`{
  ...MobileSearch,
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onSearch: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const applicationName = canvas.getByText("Nom de l'application");
    await expect(canvas.queryByRole("search")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Rechercher"
    }));
    const input = await canvas.findByRole("textbox");
    await waitFor(() => expect(input).toHaveFocus());
    await expect(applicationName).toHaveAttribute("aria-hidden", "true");
    await userEvent.type(input, "abc{Enter}");
    await expect(args.onSearch).toHaveBeenCalledWith("abc");
    await userEvent.click(canvas.getByText("isSearchActive:"));
    await waitFor(() => expect(canvas.queryByRole("search")).not.toBeInTheDocument());
    await expect(applicationName).not.toHaveAttribute("aria-hidden");
  }
}`,...(ia=(oa=Q.parameters)==null?void 0:oa.docs)==null?void 0:ia.source}}};var ca,la,da;X.parameters={...X.parameters,docs:{...(ca=X.parameters)==null?void 0:ca.docs,source:{originalSource:`{
  beforeEach: useMobileWidth,
  args: {
    ...Default.args,
    applicationName: "Nom de l'application avec un nom très long"
  },
  render: args => ({
    components: {
      Header
    },
    setup: () => ({
      args
    }),
    template: mobileFrame(\`<Header v-bind="args" />\`)
  })
}`,...(da=(la=X.parameters)==null?void 0:la.docs)==null?void 0:da.source}}};var ma,pa,ua;Z.parameters={...Z.parameters,docs:{...(ma=Z.parameters)==null?void 0:ma.docs,source:{originalSource:`{
  beforeEach: useMobileWidth,
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Header
    },
    setup: () => {
      const selectedItem = ref("none");
      const menuItems = ["Profil", "Paramètres", "Déconnexion"].map(label => ({
        label,
        onClick: () => {
          selectedItem.value = label;
        }
      }));
      return {
        args,
        isMenuOpen: ref(false),
        menuItems,
        selectedItem
      };
    },
    template: mobileFrame(\`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen" :mobile-menu-items="menuItems" />
      <p style="font-family: monospace">selectedMenuItem: <strong>{{ selectedItem }}</strong></p>
    \`)
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const menuButton = canvas.getByRole("button", {
      name: "Menu"
    });
    await userEvent.click(menuButton);
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(await within(document.body).findByRole("menuitem", {
      name: "Paramètres"
    }));
    await expect(canvas.getByText("Paramètres")).toBeInTheDocument();
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  }
}`,...(ua=(pa=Z.parameters)==null?void 0:pa.docs)==null?void 0:ua.source}}};var ha,ga,ba;_.parameters={..._.parameters,docs:{...(ha=_.parameters)==null?void 0:ha.docs,source:{originalSource:`{
  beforeEach: useMobileWidth,
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Header
    },
    setup: () => ({
      args,
      isMenuOpen: ref(false)
    }),
    template: mobileFrame(\`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen">
        <template #mobileMenu>
          <div style="display: flex; flex-direction: column; gap: 8px; padding: 8px">
            <a href="/profile">Profil</a>
            <a href="/settings">Paramètres</a>
            <a href="/logout">Déconnexion</a>
          </div>
        </template>
      </Header>
    \`)
  })
}`,...(ba=(ga=_.parameters)==null?void 0:ga.docs)==null?void 0:ba.source}}};var ya,va,fa;ee.parameters={...ee.parameters,docs:{...(ya=ee.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    searchValue: "rte",
    searchbarProps: {
      label: "Rechercher",
      assistiveText: "Rechercher dans l'application"
    },
    avatarProps: {
      ...Default.args?.avatarProps,
      onClick: fn()
    },
    onSearch: fn(),
    onActionButtonClick: fn(),
    onIconButtonClick: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const header = within(within(canvasElement).getByRole("banner"));
    await userEvent.click(within(header.getByRole("search")).getByRole("button", {
      name: "Rechercher"
    }));
    await expect(args.onSearch).toHaveBeenCalledWith("rte");
    await userEvent.click(header.getByRole("button", {
      name: "Partager"
    }));
    await expect(args.onActionButtonClick).toHaveBeenCalledOnce();
    await userEvent.click(header.getByRole("button", {
      name: "Notification"
    }));
    await expect(args.onIconButtonClick).toHaveBeenCalledWith("notification");
    await userEvent.click(header.getByRole("button", {
      name: "Avatar button"
    }));
    await expect(args.avatarProps?.onClick).toHaveBeenCalledOnce();
  }
}`,...(fa=(va=ee.parameters)==null?void 0:va.docs)==null?void 0:fa.source}}};const $t=["Default","ExternalLinkScreenReader","WithCustomRouter","Neutral","Compact","WithVersionNumber","WithVersionNumberCompact","NoMidSection","Sticky","ShowAtScrollUp","WithRightSectionContent","WithLeftSectionContent","CustomHeader","MobileSearch","MobileSearchInteraction","MobileLongApplicationName","MobileMenuItems","MobileMenuContent","DesktopInteraction"];export{F as Compact,G as CustomHeader,d as Default,ee as DesktopInteraction,$ as ExternalLinkScreenReader,X as MobileLongApplicationName,_ as MobileMenuContent,Z as MobileMenuItems,T as MobileSearch,Q as MobileSearchInteraction,W as Neutral,j as NoMidSection,K as ShowAtScrollUp,z as Sticky,O as WithCustomRouter,J as WithLeftSectionContent,Y as WithRightSectionContent,E as WithVersionNumber,U as WithVersionNumberCompact,$t as __namedExportsOrder,Vt as default};
