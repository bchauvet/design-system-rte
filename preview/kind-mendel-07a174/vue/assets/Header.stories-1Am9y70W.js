import{w as ka,p as x,Q as Ia,d as Sa,u as de,c as h,n as o,b as r,a as y,r as L,f as g,t as ae,h as V,m as P,e as H,M,i as ne,k as Na,N as ce,F as le,s as ue,j as me,y as Pa,o as i,R as Ma,q as xa}from"./iframe-BSBRVPVE.js";import{c as La}from"./mock-router-9KSE73bv.js";import{_ as Ra}from"./NavigationProvider-BJH_83ko.js";import{u as wa,r as pe,a as Da}from"./link.constants-BIW238oi.js";import{_ as qa}from"./Avatar-B5DibdtK.js";import{_ as Ea}from"./Breadcrumbs-A0IvVVEZ.js";import{_ as Ta}from"./Button-CTGapXRt.js";import{_ as Va}from"./Divider-CAhFghEk.js";import{_ as he}from"./IconButton-DdqRVi46.js";import{_ as Ba}from"./Searchbar-BYPzWHhW.js";import{_ as $a}from"./Dropdown-BZBPiP94.js";import{_ as Oa}from"./DropdownItem-Bo9jPQ9a.js";import"./preload-helper-Dp1pzeXC.js";import"./Icon-oAHrElHH.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./Link-Ba5xXKho.js";import"./Tooltip-Bk2RiaUI.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./keyboard.constants-CQQ7178-.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";import"./common-button.constants-_H72tDHq.js";import"./IconButton.module-B9c4b2fx.js";import"./useContainerAttrs-N38ygdxd.js";import"./BaseTextInput-CSWCJBHi.js";import"./AssistiveText-DTtrauv3.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";import"./Checkbox-CZit-umI.js";const Wa=""+new URL("rte-BsegNGhf.png",import.meta.url).href,Fa=1024,Ua="Navigation principale",ja="Fil d'Ariane";function za(e,n,t=0){const d=n-e.lastScrollY;if(Math.abs(d)<=t)return{...e,lastScrollY:n};const f=d>0?"down":"up";return{lastScrollY:n,lastDirection:f}}const Ka=2;function Ya(){const e=()=>typeof window<"u"&&window.innerWidth<Fa,n=x(e());if(typeof window<"u"){const t=()=>{n.value=e()};window.addEventListener("resize",t),Ia(()=>window.removeEventListener("resize",t))}return n}function Ja(e){const n=x(!0);return ka(e,(t,d,f)=>{if(n.value=!0,!t)return;let I={lastScrollY:window.scrollY,lastDirection:"up"};const N=()=>{I=za(I,window.scrollY,Ka),n.value=window.scrollY<=0||I.lastDirection==="up"};window.addEventListener("scroll",N,{passive:!0}),f(()=>window.removeEventListener("scroll",N))},{immediate:!0}),n}const p={"rte-header":"_rte-header_1q8a0_1","rte-header-main":"_rte-header-main_1q8a0_7","rte-header-left":"_rte-header-left_1q8a0_20","rte-header-home":"_rte-header-home_1q8a0_27","rte-header-logo":"_rte-header-logo_1q8a0_40","rte-header-app-name":"_rte-header-app-name_1q8a0_46","rte-header-version":"_rte-header-version_1q8a0_67","rte-header-middle":"_rte-header-middle_1q8a0_80","rte-header-nav":"_rte-header-nav_1q8a0_88","rte-header-nav-list":"_rte-header-nav-list_1q8a0_91","rte-header-nav-item":"_rte-header-nav-item_1q8a0_100","rte-header-nav-link":"_rte-header-nav-link_1q8a0_107","rte-header-right":"_rte-header-right_1q8a0_139","rte-header-icon-buttons":"_rte-header-icon-buttons_1q8a0_147","rte-header-subheader":"_rte-header-subheader_1q8a0_166"},C={"rte-header-mobile":"_rte-header-mobile_47uhc_1","rte-header-left":"_rte-header-left_47uhc_9","rte-header-home":"_rte-header-home_47uhc_15","rte-header-logo":"_rte-header-logo_47uhc_22","rte-header-middle":"_rte-header-middle_47uhc_33","rte-header-app-name":"_rte-header-app-name_47uhc_41","rte-header-search":"_rte-header-search_47uhc_67","rte-searchbar-container":"_rte-searchbar-container_47uhc_78","rte-search-icon-container":"_rte-search-icon-container_47uhc_93","rte-header-right":"_rte-header-right_47uhc_104"},Ga=["data-compact","data-search-state"],Qa=["src"],Xa=["data-is-searchbar-expanded","aria-hidden"],Za=["data-is-searchbar-expanded"],_a=["data-is-searchbar-expanded"],Ca=Sa({__name:"HeaderMobile",props:ne({homeLink:{},logoSrc:{},applicationName:{},compactSpacing:{type:Boolean},appearance:{},hasLeftSection:{type:Boolean},hasSearchbar:{type:Boolean},searchbarProps:{},searchButtonAriaLabel:{},isMenuOpen:{type:Boolean},menuItems:{},menuIconProps:{}},{searchValue:{},searchValueModifiers:{}}),emits:ne(["search","searchClear","searchActiveChange","menuClick","menuClose"],["update:searchValue"]),setup(e,{emit:n}){const t=de(e,"searchValue"),d=n,f=wa(),I=me(()=>pe(e.homeLink,f.value)),N=Na("header"),v=x(!1),R=Pa(null);function se(m){R.value=m}function b(m){v.value=m,d("searchActiveChange",m)}ka(v,(m,a,k)=>{if(m){const c=s();document.addEventListener("mousedown",D),k(()=>{c(),document.removeEventListener("mousedown",D)})}});function s(){let m=30,a=requestAnimationFrame(function k(){var B;const c=(B=R.value)==null?void 0:B.element;c==null||c.focus(),c&&document.activeElement!==c&&m-- >0&&(a=requestAnimationFrame(k))});return()=>cancelAnimationFrame(a)}function D(m){var a;(a=N.value)!=null&&a.contains(m.target)||b(!1)}return(m,a)=>{var k;return i(),h("div",{ref_key:"header",ref:N,class:o(r(C)["rte-header-mobile"]),"data-compact":e.compactSpacing,"data-search-state":v.value?"open":"closed"},[y("div",{class:o(r(C)["rte-header-left"])},[e.hasLeftSection?L(m.$slots,"leftSection",{},()=>[e.logoSrc?(i(),H(ce(I.value.component),P({key:0},I.value.target,{"aria-label":"Accueil",class:r(C)["rte-header-home"]}),{default:M(()=>[y("img",{src:e.logoSrc,alt:"",class:o(r(C)["rte-header-logo"])},null,10,Qa)]),_:1},16,["class"])):g("",!0)],void 0,0):g("",!0)],2),y("div",{class:o(r(C)["rte-header-middle"])},[e.applicationName?(i(),h("span",{key:0,class:o(r(C)["rte-header-app-name"]),"data-is-searchbar-expanded":v.value,"aria-hidden":v.value||void 0},ae(e.applicationName),11,Xa)):g("",!0),e.hasSearchbar?(i(),h("div",{key:1,class:o(r(C)["rte-header-search"])},[y("div",{class:o(r(C)["rte-search-icon-container"]),"data-is-searchbar-expanded":v.value},[V(he,{name:"search",hierarchy:"text","compact-spacing":e.compactSpacing,"aria-label":e.searchButtonAriaLabel,"aria-expanded":v.value,onClick:a[0]||(a[0]=c=>b(!v.value))},null,8,["compact-spacing","aria-label","aria-expanded"])],10,Za),y("div",{class:o(r(C)["rte-searchbar-container"]),"data-is-searchbar-expanded":v.value},[V(Ba,P({ref:se},e.searchbarProps,{value:t.value??((k=e.searchbarProps)==null?void 0:k.value),"compact-spacing":e.compactSpacing,appearance:e.appearance==="brand"?"primary":"secondary",width:"100%","onUpdate:value":a[1]||(a[1]=c=>t.value=c),onSearch:a[2]||(a[2]=c=>d("search",c)),onClear:a[3]||(a[3]=c=>d("searchClear"))}),null,16,["value","compact-spacing","appearance"])],10,_a)],2)):g("",!0)],2),y("div",{class:o(r(C)["rte-header-right"])},[m.$slots.menu||e.menuItems?(i(),H($a,{key:0,"is-open":e.isMenuOpen,"is-list":!m.$slots.menu,alignment:"end",onClose:a[5]||(a[5]=c=>d("menuClose"))},{trigger:M(()=>{var c,B;return[V(he,{name:((c=e.menuIconProps)==null?void 0:c.iconName)||"menu","aria-expanded":e.isMenuOpen,"aria-label":((B=e.menuIconProps)==null?void 0:B.ariaLabel)||"Menu",appearance:"neutral",hierarchy:"transparent","compact-spacing":e.compactSpacing,onClick:a[4]||(a[4]=oe=>d("menuClick"))},null,8,["name","aria-expanded","aria-label","compact-spacing"])]}),default:M(()=>[L(m.$slots,"menu",{},()=>[(i(!0),h(le,null,ue(e.menuItems,(c,B)=>(i(),H(Oa,P({key:B},{ref_for:!0},c),null,16))),128))])]),_:3},8,["is-open","is-list"])):g("",!0)],2)],10,Ga)}}});Ca.__docgenInfo={exportName:"default",displayName:"HeaderMobile",type:1,props:[{name:"homeLink",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"logoSrc",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"applicationName",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"HeaderAppearance",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']}},{name:"hasLeftSection",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasSearchbar",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"searchbarProps",global:!1,description:"",tags:[],required:!1,type:"SearchBarProps | undefined",declarations:[],schema:{kind:"enum",type:"SearchBarProps | undefined",schema:["undefined",{kind:"object",type:"SearchBarProps"}]}},{name:"searchButtonAriaLabel",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isMenuOpen",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"menuItems",global:!1,description:"",tags:[],required:!1,type:"DropdownItemProps[] | undefined",declarations:[],schema:{kind:"enum",type:"DropdownItemProps[] | undefined",schema:["undefined",{kind:"array",type:"DropdownItemProps[]"}]}},{name:"menuIconProps",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string> | undefined",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string> | undefined",schema:["undefined","HeaderIconButtonConfig<string>"]}},{name:"searchValue",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:searchValue",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:searchValue", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]},{name:"searchClear",description:"",tags:[],type:"[]",signature:'(event: "searchClear"): void',declarations:[],schema:[]},{name:"searchActiveChange",description:"",tags:[],type:"[isActive: boolean]",signature:'(event: "searchActiveChange", isActive: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"menuClick",description:"",tags:[],type:"[]",signature:'(event: "menuClick"): void',declarations:[],schema:[]},{name:"menuClose",description:"",tags:[],type:"[]",signature:'(event: "menuClose"): void',declarations:[],schema:[]}],slots:[{name:"leftSection",type:"any",description:"",declarations:[],schema:"any"},{name:"menu",type:"any",description:"",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"appearance",type:"HeaderAppearance",description:"",declarations:[],schema:{kind:"enum",type:"HeaderAppearance",schema:['"neutral"','"brand"']}},{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"logoSrc",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"applicationName",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasLeftSection",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasSearchbar",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"searchbarProps",type:"SearchBarProps | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SearchBarProps | undefined",schema:["undefined",{kind:"object",type:"SearchBarProps"}]}},{name:"homeLink",type:"string",description:"",declarations:[],schema:"string"},{name:"searchValue",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"searchButtonAriaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"isMenuOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"menuItems",type:"DropdownItemProps[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"DropdownItemProps[] | undefined",schema:["undefined",{kind:"array",type:"DropdownItemProps[]"}]}},{name:"menuIconProps",type:"HeaderIconButtonConfig<string> | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string> | undefined",schema:["undefined","HeaderIconButtonConfig<string>"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/header/headerMobile/HeaderMobile.vue"};const en=["data-compact","data-appearance","data-sticky","data-visible"],an=["data-compact"],nn={key:1,style:{display:"flex","align-items":"center","justify-content":"space-between",width:"100%","align-self":"stretch"}},tn=["src"],rn=["aria-label"],sn=["data-disabled"],on=["data-is-compact"],A=Sa({__name:"Header",props:ne({logoSrc:{},applicationName:{},versionNumber:{},compactSpacing:{type:Boolean},hasLeftSection:{type:Boolean,default:!0},appearance:{default:"brand"},hasRightSection:{type:Boolean,default:!0},hasDivider:{type:Boolean},subHeaderConfig:{},hasSearchbar:{type:Boolean,default:!0},searchbarProps:{},actionButton:{},iconButtons:{},navigationAriaLabel:{default:()=>Ua},navigationItems:{default:()=>[]},hasAvatar:{type:Boolean,default:!0},avatarProps:{},isSticky:{type:Boolean},showAtScrollUp:{type:Boolean},homeLink:{default:"/"},mobileSearchButtonAriaLabel:{default:"Rechercher"},mobileMenuItems:{},mobileMenuIconProps:{}},{isMobileMenuOpen:{type:Boolean,default:!1},isMobileMenuOpenModifiers:{},searchValue:{},searchValueModifiers:{}}),emits:ne(["search","searchClear","searchActiveChange","actionButtonClick","iconButtonClick"],["update:isMobileMenuOpen","update:searchValue"]),setup(e,{emit:n}){const t=de(e,"isMobileMenuOpen"),d=de(e,"searchValue"),f=n,I=Ya(),N=Ja(()=>!!e.isSticky&&!!e.showAtScrollUp),v=wa(),R=me(()=>pe(e.homeLink,v.value)),se=me(()=>e.navigationItems.map(b=>{const s=b.ariaLabel||b.label;return{...b,...pe(b.href,b.externalLink?"a":v.value),accessibleName:b.externalLink?Da(s):s}}));return(b,s)=>{var D,m;return i(),h("header",{class:o(r(p)["rte-header"]),"data-compact":e.compactSpacing,"data-appearance":e.appearance,"data-sticky":e.isSticky,"data-visible":r(N)},[y("div",{class:o(r(p)["rte-header-main"]),"data-compact":e.compactSpacing},[r(I)?(i(),H(Ca,{key:0,"search-value":d.value,"onUpdate:searchValue":s[0]||(s[0]=a=>d.value=a),"home-link":e.homeLink,"logo-src":e.logoSrc,"application-name":e.applicationName,"has-left-section":e.hasLeftSection,"compact-spacing":e.compactSpacing,appearance:e.appearance,"has-searchbar":e.hasSearchbar,"searchbar-props":e.searchbarProps,"search-button-aria-label":e.mobileSearchButtonAriaLabel,"is-menu-open":t.value,"menu-items":e.mobileMenuItems,"menu-icon-props":e.mobileMenuIconProps,onSearch:s[1]||(s[1]=a=>f("search",a)),onSearchClear:s[2]||(s[2]=a=>f("searchClear")),onSearchActiveChange:s[3]||(s[3]=a=>f("searchActiveChange",a)),onMenuClick:s[4]||(s[4]=a=>t.value=!t.value),onMenuClose:s[5]||(s[5]=a=>t.value=!1)},Ma({_:2},[b.$slots.leftSection?{name:"leftSection",fn:M(()=>[L(b.$slots,"leftSection")]),key:"0"}:void 0,b.$slots.mobileMenu?{name:"menu",fn:M(()=>[L(b.$slots,"mobileMenu")]),key:"1"}:void 0]),1032,["search-value","home-link","logo-src","application-name","has-left-section","compact-spacing","appearance","has-searchbar","searchbar-props","search-button-aria-label","is-menu-open","menu-items","menu-icon-props"])):(i(),h("div",nn,[y("div",{class:o(r(p)["rte-header-left"])},[e.hasLeftSection?L(b.$slots,"leftSection",{},()=>[(i(),H(ce(R.value.component),P(R.value.target,{"aria-label":e.applicationName?void 0:"Accueil",class:r(p)["rte-header-home"]}),{default:M(()=>[e.logoSrc?(i(),h("img",{key:0,src:e.logoSrc,alt:"",class:o(r(p)["rte-header-logo"])},null,10,tn)):g("",!0),e.applicationName?(i(),h("span",{key:1,class:o(r(p)["rte-header-app-name"])},ae(e.applicationName),3)):g("",!0)]),_:1},16,["aria-label","class"])),e.versionNumber&&!e.compactSpacing?(i(),h("div",{key:0,class:o(r(p)["rte-header-version"])},[y("span",null,ae(e.versionNumber),1)],2)):g("",!0)],void 0,0):g("",!0)],2),e.navigationItems.length>0?(i(),h("div",{key:0,class:o(r(p)["rte-header-middle"])},[y("nav",{class:o(r(p)["rte-header-nav"]),"aria-label":e.navigationAriaLabel},[y("ul",{class:o(r(p)["rte-header-nav-list"])},[(i(!0),h(le,null,ue(se.value,(a,k)=>(i(),h("li",{key:a.id??k,class:o(r(p)["rte-header-nav-item"]),"data-disabled":a.disabled},[(i(),H(ce(a.component),P({ref_for:!0},a.target,{target:a.externalLink?"_blank":void 0,rel:a.externalLink?"noopener noreferrer":void 0,"aria-label":a.accessibleName,class:r(p)["rte-header-nav-link"],"aria-disabled":a.disabled,"aria-current":a.active?"page":void 0,tabindex:a.disabled?-1:0,"data-active":a.active,"data-disabled":a.disabled}),{default:M(()=>[xa(ae(a.label),1)]),_:2},1040,["target","rel","aria-label","class","aria-disabled","aria-current","tabindex","data-active","data-disabled"]))],10,sn))),128))],2)],10,rn)],2)):g("",!0),e.hasRightSection?(i(),h("div",{key:1,class:o(r(p)["rte-header-right"])},[y("div",null,[e.hasSearchbar?(i(),H(Ba,P({key:0},e.searchbarProps,{value:d.value??((D=e.searchbarProps)==null?void 0:D.value),appearance:e.appearance==="brand"?"primary":"secondary","compact-spacing":e.compactSpacing,"onUpdate:value":s[6]||(s[6]=a=>d.value=a),onSearch:s[7]||(s[7]=a=>f("search",a)),onClear:s[8]||(s[8]=a=>f("searchClear"))}),null,16,["value","appearance","compact-spacing"])):g("",!0)]),e.actionButton?(i(),H(Ta,{key:0,label:e.actionButton.label,icon:e.actionButton.iconName,disabled:e.actionButton.disabled,size:e.compactSpacing?"s":"m",appearance:e.appearance,hierarchy:e.appearance==="brand"?"primary":"transparent",onClick:s[9]||(s[9]=a=>f("actionButtonClick"))},null,8,["label","icon","disabled","size","appearance","hierarchy"])):g("",!0),(m=e.iconButtons)!=null&&m.length?(i(),h("div",{key:1,class:o(r(p)["rte-header-icon-buttons"])},[(i(!0),h(le,null,ue(e.iconButtons,a=>{var k,c,B,oe;return i(),h("div",{key:a.id??a.iconName,class:o(r(p)["rte-header-icon-button-wrapper"])},[V(he,{name:a.iconName,"aria-label":a.ariaLabel,disabled:a.disabled,size:e.compactSpacing?"m":"l",appearance:e.appearance,hierarchy:e.appearance==="brand"?"text":"transparent","badge-count":(k=a.badge)==null?void 0:k.count,"badge-content":(c=a.badge)==null?void 0:c.content,"badge-icon":(B=a.badge)==null?void 0:B.icon,"badge-type":(oe=a.badge)==null?void 0:oe.badgeType,onClick:dn=>f("iconButtonClick",a.iconName)},null,8,["name","aria-label","disabled","size","appearance","hierarchy","badge-count","badge-content","badge-icon","badge-type","onClick"])],2)}),128))],2)):g("",!0),e.hasAvatar&&e.avatarProps?(i(),H(qa,P({key:2},e.avatarProps,{size:e.compactSpacing?24:32}),null,16,["size"])):g("",!0),L(b.$slots,"rightSection")],2)):g("",!0)]))],10,an),e.hasDivider?(i(),H(Va,{key:0})):g("",!0),e.subHeaderConfig?(i(),h("div",{key:1,class:o(r(p)["rte-header-subheader"]),"data-is-compact":e.compactSpacing},[y("div",{class:o(r(p)["rte-header-breadcrumbs"])},[V(Ea,{items:e.subHeaderConfig.items??[],"aria-label":e.subHeaderConfig.ariaLabel||r(ja)},null,8,["items","aria-label"])],2)],10,on)):g("",!0)],10,en)}}});A.__docgenInfo={exportName:"default",displayName:"Header",type:1,props:[{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"HeaderAppearance | undefined",declarations:[],schema:{kind:"enum",type:"HeaderAppearance | undefined",schema:["undefined",'"neutral"','"brand"']},default:'"brand"'},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"iconButtons",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string>[] | undefined",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string>[] | undefined",schema:["undefined",{kind:"array",type:"HeaderIconButtonConfig<string>[]"}]}},{name:"logoSrc",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"applicationName",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"versionNumber",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasLeftSection",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"hasRightSection",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"hasDivider",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"subHeaderConfig",global:!1,description:"",tags:[],required:!1,type:"HeaderSubHeaderConfig | undefined",declarations:[],schema:{kind:"enum",type:"HeaderSubHeaderConfig | undefined",schema:["undefined",{kind:"object",type:"HeaderSubHeaderConfig"}]}},{name:"hasSearchbar",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"searchbarProps",global:!1,description:"",tags:[],required:!1,type:"SearchBarProps | undefined",declarations:[],schema:{kind:"enum",type:"SearchBarProps | undefined",schema:["undefined",{kind:"object",type:"SearchBarProps"}]}},{name:"actionButton",global:!1,description:"",tags:[],required:!1,type:"HeaderActionButtonConfig | undefined",declarations:[],schema:{kind:"enum",type:"HeaderActionButtonConfig | undefined",schema:["undefined",{kind:"object",type:"HeaderActionButtonConfig"}]}},{name:"navigationAriaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:"HEADER_DEFAULT_NAV_ARIA_LABEL"},{name:"navigationItems",global:!1,description:"",tags:[],required:!1,type:"HeaderNavigationItem[] | undefined",declarations:[],schema:{kind:"enum",type:"HeaderNavigationItem[] | undefined",schema:["undefined",{kind:"array",type:"HeaderNavigationItem[]"}]},default:"[]"},{name:"hasAvatar",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"avatarProps",global:!1,description:"",tags:[],required:!1,type:"HeaderAvatarConfig | undefined",declarations:[],schema:{kind:"enum",type:"HeaderAvatarConfig | undefined",schema:["undefined","HeaderAvatarConfig"]}},{name:"isSticky",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showAtScrollUp",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"homeLink",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'"/"'},{name:"mobileSearchButtonAriaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'"Rechercher"'},{name:"mobileMenuItems",global:!1,description:"",tags:[],required:!1,type:"DropdownItemProps[] | undefined",declarations:[],schema:{kind:"enum",type:"DropdownItemProps[] | undefined",schema:["undefined",{kind:"array",type:"DropdownItemProps[]"}]}},{name:"mobileMenuIconProps",global:!1,description:"",tags:[],required:!1,type:"HeaderIconButtonConfig<string> | undefined",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string> | undefined",schema:["undefined","HeaderIconButtonConfig<string>"]}},{name:"isMobileMenuOpen",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"false"},{name:"searchValue",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:isMobileMenuOpen",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isMobileMenuOpen", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"update:searchValue",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:searchValue", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]},{name:"searchClear",description:"",tags:[],type:"[]",signature:'(event: "searchClear"): void',declarations:[],schema:[]},{name:"searchActiveChange",description:"The search field is unfolded or folded, on mobile.",tags:[],type:"[isActive: boolean]",signature:'(event: "searchActiveChange", isActive: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"actionButtonClick",description:"",tags:[],type:"[]",signature:'(event: "actionButtonClick"): void',declarations:[],schema:[]},{name:"iconButtonClick",description:"",tags:[],type:"[iconName: string]",signature:'(event: "iconButtonClick", iconName: string): void',declarations:[],schema:["string"]}],slots:[{name:"leftSection",type:"any",description:"Replaces the logo, the name and the version of the application.",declarations:[],schema:"any"},{name:"rightSection",type:"any",description:"Displayed after the avatar.",declarations:[],schema:"any"},{name:"mobileMenu",type:"any",description:"Content of the mobile menu. Takes precedence over mobileMenuItems.",declarations:[],schema:"any"}],exposed:[{name:"$slots",type:"Readonly<InternalSlots> & __VLS_Slots",description:"",declarations:[],schema:{kind:"object",type:"Readonly<InternalSlots> & __VLS_Slots"}},{name:"appearance",type:"HeaderAppearance | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderAppearance | undefined",schema:["undefined",'"neutral"','"brand"']}},{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"iconButtons",type:"HeaderIconButtonConfig<string>[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string>[] | undefined",schema:["undefined",{kind:"array",type:"HeaderIconButtonConfig<string>[]"}]}},{name:"isMobileMenuOpen",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"logoSrc",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"applicationName",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"versionNumber",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasLeftSection",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasRightSection",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasDivider",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"subHeaderConfig",type:"HeaderSubHeaderConfig | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderSubHeaderConfig | undefined",schema:["undefined",{kind:"object",type:"HeaderSubHeaderConfig"}]}},{name:"hasSearchbar",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"searchbarProps",type:"SearchBarProps | undefined",description:"",declarations:[],schema:{kind:"enum",type:"SearchBarProps | undefined",schema:["undefined",{kind:"object",type:"SearchBarProps"}]}},{name:"actionButton",type:"HeaderActionButtonConfig | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderActionButtonConfig | undefined",schema:["undefined",{kind:"object",type:"HeaderActionButtonConfig"}]}},{name:"navigationAriaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"navigationItems",type:"HeaderNavigationItem[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderNavigationItem[] | undefined",schema:["undefined",{kind:"array",type:"HeaderNavigationItem[]"}]}},{name:"hasAvatar",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"avatarProps",type:"HeaderAvatarConfig | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderAvatarConfig | undefined",schema:["undefined","HeaderAvatarConfig"]}},{name:"isSticky",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showAtScrollUp",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"homeLink",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"mobileSearchButtonAriaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"mobileMenuItems",type:"DropdownItemProps[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"DropdownItemProps[] | undefined",schema:["undefined",{kind:"array",type:"DropdownItemProps[]"}]}},{name:"mobileMenuIconProps",type:"HeaderIconButtonConfig<string> | undefined",description:"",declarations:[],schema:{kind:"enum",type:"HeaderIconButtonConfig<string> | undefined",schema:["undefined","HeaderIconButtonConfig<string>"]}},{name:"searchValue",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/header/Header.vue"};const{expect:u,fn:q,userEvent:S,waitFor:te,within:w}=__STORYBOOK_MODULE_TEST__,On={title:"Composants/Header/Header",component:A,tags:["autodocs"],argTypes:{versionNumber:{control:"text"}}},l={args:{logoSrc:Wa,applicationName:"Nom de l'application",compactSpacing:!1,appearance:"brand",hasDivider:!1,hasAvatar:!0,hasSearchbar:!0,actionButton:{label:"Partager",iconName:"share"},iconButtons:[{iconName:"notification",ariaLabel:"Notification",badge:{count:3,badgeType:"indicator",size:"s",content:"number"}},{iconName:"map",ariaLabel:"Map"},{iconName:"info",ariaLabel:"Help"},{iconName:"settings",ariaLabel:"Settings"}],navigationItems:[{label:"Accueil",href:"/"},{label:"Tableau de bord",href:"/dashboard",active:!0},{label:"Documentation",href:"/documentation",disabled:!0}],avatarProps:{alt:"Profil",initials:"JD",layout:"initials",colorType:"brand",status:"available"},subHeaderConfig:{items:[{label:"Accueil",link:"/"},{label:"Section",link:"/section"},{label:"Page active",link:"/active-page"}],ariaLabel:"Breadcrumbs"}}},$={args:{...l.args,subHeaderConfig:void 0,navigationItems:[{label:"Accueil",href:"/"},{label:"Tableau de bord",href:"/dashboard",active:!0},{label:"Documentation externe",href:"https://vuejs.org",externalLink:!0}]},play:async({canvasElement:e})=>{const n=w(e).getByRole("link",{name:"Documentation externe, ouvre dans un nouvel onglet"});await u(n).toHaveAttribute("target","_blank")}},O={args:{...l.args},render:e=>({components:{Header:A,NavigationProvider:Ra},setup:()=>({args:e,...La("")}),template:`
      <NavigationProvider :link-component="RouterLink"><Header v-bind="args" /></NavigationProvider>
      <div v-if="path">Lien router vers {{ path }}</div>
    `}),play:async({canvasElement:e})=>{const n=w(e);await S.click(n.getByRole("link",{name:"Tableau de bord"})),await u(n.getByText("Lien router vers /dashboard")).toBeInTheDocument(),await S.click(n.getByRole("link",{name:"Section"})),await u(n.getByText("Lien router vers /section")).toBeInTheDocument()}},W={args:{...l.args,appearance:"neutral"}},F={args:{...l.args,compactSpacing:!0},render:e=>({components:{Header:A},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-direction: column; gap: 2rem">
        <Header v-bind="args" />
        <Header v-bind="args" appearance="neutral" />
      </div>
    `})},E={args:{...l.args,applicationName:"Nom de l'appli/page",versionNumber:"V1.1.3"},play:async({canvasElement:e})=>{await u(w(e).getByText("V1.1.3")).toBeInTheDocument()}},U={args:{...E.args,compactSpacing:!0},play:async({canvasElement:e})=>{await u(w(e).queryByText("V1.1.3")).not.toBeInTheDocument()}},j={args:{...l.args,navigationItems:void 0}},Ha=(e,n)=>t=>({components:{Header:A},setup:()=>({args:t}),template:`
      <Header v-bind="args" />
      <div style="margin: 1rem 12rem">
        <h2 style="margin: 0">${e}</h2>
        <p>${n}</p>
        <div style="border-radius: 12px; height: 200vh; background: rgba(0, 0, 0, 0.04)" />
      </div>
    `}),z={args:{...l.args,isSticky:!0,showAtScrollUp:!1},render:Ha("Sticky Header","Scroll down to see the sticky header in action.")},K={args:{...l.args,isSticky:!0,showAtScrollUp:!0},render:Ha("Show at Scroll Up","Scroll down and then scroll up to see the header reappear."),play:async({canvasElement:e})=>{const n=w(e).getByRole("banner");window.scrollTo(0,400),await te(()=>u(n).toHaveAttribute("data-visible","false")),window.scrollTo(0,300),await te(()=>u(n).toHaveAttribute("data-visible","true")),window.scrollTo(0,0)}},Aa=`
  <div style="width: 36px; height: 36px; background-color: rgba(255, 0, 0, 0.1); border-radius: 4px" />
`,ge=e=>n=>({components:{Header:A},setup:()=>({args:n}),template:`<Header v-bind="args">${e}</Header>`}),Y={args:{...l.args},render:ge(`<template #rightSection>${Aa}</template>`)},J={args:{...l.args},render:ge(`<template #leftSection>${Aa}</template>`)},G={args:{...l.args},render:ge(`
    <template #leftSection><div>Contexte de navigation</div></template>
    <template #rightSection><div>Indicateur personnalisé</div></template>
    <template #mobileMenu><div>Menu personnalisé</div></template>
  `)},re=()=>{const e=window.innerWidth,n=t=>{Object.defineProperty(window,"innerWidth",{configurable:!0,value:t}),window.dispatchEvent(new Event("resize"))};return n(414),()=>n(e)},ie=e=>`<div style="max-width: 414px">${e}</div>`,T={beforeEach:re,args:{...l.args},render:e=>({components:{Header:A},setup:()=>({args:e,isSearchActive:x(!1)}),template:ie(`
      <Header v-bind="args" @search-active-change="isSearchActive = $event" />
      <p style="font-family: monospace">isSearchActive: <strong>{{ isSearchActive }}</strong></p>
    `)})},Q={...T,tags:["!autodocs"],args:{...l.args,onSearch:q()},play:async({args:e,canvasElement:n})=>{const t=w(n),d=t.getByText("Nom de l'application");await u(t.queryByRole("search")).not.toBeInTheDocument(),await S.click(t.getByRole("button",{name:"Rechercher"}));const f=await t.findByRole("textbox");await te(()=>u(f).toHaveFocus()),await u(d).toHaveAttribute("aria-hidden","true"),await S.type(f,"abc{Enter}"),await u(e.onSearch).toHaveBeenCalledWith("abc"),await S.click(t.getByText("isSearchActive:")),await te(()=>u(t.queryByRole("search")).not.toBeInTheDocument()),await u(d).not.toHaveAttribute("aria-hidden")}},X={beforeEach:re,args:{...l.args,applicationName:"Nom de l'application avec un nom très long"},render:e=>({components:{Header:A},setup:()=>({args:e}),template:ie('<Header v-bind="args" />')})},Z={beforeEach:re,args:{...l.args},render:e=>({components:{Header:A},setup:()=>{const n=x("none"),t=["Profil","Paramètres","Déconnexion"].map(d=>({label:d,onClick:()=>{n.value=d}}));return{args:e,isMenuOpen:x(!1),menuItems:t,selectedItem:n}},template:ie(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen" :mobile-menu-items="menuItems" />
      <p style="font-family: monospace">selectedMenuItem: <strong>{{ selectedItem }}</strong></p>
    `)}),play:async({canvasElement:e})=>{const n=w(e),t=n.getByRole("button",{name:"Menu"});await S.click(t),await u(t).toHaveAttribute("aria-expanded","true"),await S.click(await w(document.body).findByRole("menuitem",{name:"Paramètres"})),await u(n.getByText("Paramètres")).toBeInTheDocument(),await u(t).toHaveAttribute("aria-expanded","false")}},_={beforeEach:re,args:{...l.args},render:e=>({components:{Header:A},setup:()=>({args:e,isMenuOpen:x(!1)}),template:ie(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen">
        <template #mobileMenu>
          <div style="display: flex; flex-direction: column; gap: 8px; padding: 8px">
            <a href="/profile">Profil</a>
            <a href="/settings">Paramètres</a>
            <a href="/logout">Déconnexion</a>
          </div>
        </template>
      </Header>
    `)})};var fe;const ee={args:{...l.args,searchValue:"rte",searchbarProps:{label:"Rechercher",assistiveText:"Rechercher dans l'application"},avatarProps:{...(fe=l.args)==null?void 0:fe.avatarProps,onClick:q()},onSearch:q(),onActionButtonClick:q(),onIconButtonClick:q()},play:async({args:e,canvasElement:n})=>{var d;const t=w(w(n).getByRole("banner"));await S.click(w(t.getByRole("search")).getByRole("button",{name:"Rechercher"})),await u(e.onSearch).toHaveBeenCalledWith("rte"),await S.click(t.getByRole("button",{name:"Partager"})),await u(e.onActionButtonClick).toHaveBeenCalledOnce(),await S.click(t.getByRole("button",{name:"Notification"})),await u(e.onIconButtonClick).toHaveBeenCalledWith("notification"),await S.click(t.getByRole("button",{name:"Avatar button"})),await u((d=e.avatarProps)==null?void 0:d.onClick).toHaveBeenCalledOnce()}};var be,ye,ve;l.parameters={...l.parameters,docs:{...(be=l.parameters)==null?void 0:be.docs,source:{originalSource:`{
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
}`,...(ve=(ye=l.parameters)==null?void 0:ye.docs)==null?void 0:ve.source}}};var ke,Se,we;$.parameters={...$.parameters,docs:{...(ke=$.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(we=(Se=$.parameters)==null?void 0:Se.docs)==null?void 0:we.source}}};var Be,Ce,He;O.parameters={...O.parameters,docs:{...(Be=O.parameters)==null?void 0:Be.docs,source:{originalSource:`{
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
}`,...(Ne=(Ie=W.parameters)==null?void 0:Ie.docs)==null?void 0:Ne.source}}};var Pe,Me,xe;F.parameters={...F.parameters,docs:{...(Pe=F.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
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
}`,...(xe=(Me=F.parameters)==null?void 0:Me.docs)==null?void 0:xe.source}}};var Le,Re,De;E.parameters={...E.parameters,docs:{...(Le=E.parameters)==null?void 0:Le.docs,source:{originalSource:`{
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
}`,...(De=(Re=E.parameters)==null?void 0:Re.docs)==null?void 0:De.source}}};var qe,Ee,Te;U.parameters={...U.parameters,docs:{...(qe=U.parameters)==null?void 0:qe.docs,source:{originalSource:`{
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
}`,...(aa=(ea=G.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var na,ta,ra;T.parameters={...T.parameters,docs:{...(na=T.parameters)==null?void 0:na.docs,source:{originalSource:`{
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
}`,...(ra=(ta=T.parameters)==null?void 0:ta.docs)==null?void 0:ra.source}}};var ia,sa,oa;Q.parameters={...Q.parameters,docs:{...(ia=Q.parameters)==null?void 0:ia.docs,source:{originalSource:`{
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
}`,...(oa=(sa=Q.parameters)==null?void 0:sa.docs)==null?void 0:oa.source}}};var da,ca,la;X.parameters={...X.parameters,docs:{...(da=X.parameters)==null?void 0:da.docs,source:{originalSource:`{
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
}`,...(la=(ca=X.parameters)==null?void 0:ca.docs)==null?void 0:la.source}}};var ua,ma,pa;Z.parameters={...Z.parameters,docs:{...(ua=Z.parameters)==null?void 0:ua.docs,source:{originalSource:`{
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
}`,...(pa=(ma=Z.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var ha,ga,fa;_.parameters={..._.parameters,docs:{...(ha=_.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(fa=(ga=_.parameters)==null?void 0:ga.docs)==null?void 0:fa.source}}};var ba,ya,va;ee.parameters={...ee.parameters,docs:{...(ba=ee.parameters)==null?void 0:ba.docs,source:{originalSource:`{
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
}`,...(va=(ya=ee.parameters)==null?void 0:ya.docs)==null?void 0:va.source}}};const Wn=["Default","ExternalLinkScreenReader","WithCustomRouter","Neutral","Compact","WithVersionNumber","WithVersionNumberCompact","NoMidSection","Sticky","ShowAtScrollUp","WithRightSectionContent","WithLeftSectionContent","CustomHeader","MobileSearch","MobileSearchInteraction","MobileLongApplicationName","MobileMenuItems","MobileMenuContent","DesktopInteraction"];export{F as Compact,G as CustomHeader,l as Default,ee as DesktopInteraction,$ as ExternalLinkScreenReader,X as MobileLongApplicationName,_ as MobileMenuContent,Z as MobileMenuItems,T as MobileSearch,Q as MobileSearchInteraction,W as Neutral,j as NoMidSection,K as ShowAtScrollUp,z as Sticky,O as WithCustomRouter,J as WithLeftSectionContent,Y as WithRightSectionContent,E as WithVersionNumber,U as WithVersionNumberCompact,Wn as __namedExportsOrder,On as default};
