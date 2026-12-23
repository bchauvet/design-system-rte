import{i as Wa,g as ka,h as Ba,f as xa}from"./keyboard-test.constants-CjCB-RJa.js";import{d as Sa,A as Na,k as Ca,o as m,c as D,F as de,a as k,m as le,b as B,e as E,f as T,t as Ea,g as V,n as L,j as x,p as S,u as qa,w as me,M as ge,s as fe,i as Fa,l as Pa,h as Va}from"./iframe-BSBRVPVE.js";import{b as $a,a as za,f as Ka}from"./testing.utils-DWJWtQDP.js";import{p as re}from"./animation-BebxwkA_.js";import{u as Ga,t as Ya}from"./useSelectedIndicator-B0EnJmkM.js";import{_ as Ra,s as Ma}from"./Badge-zPrvGY8W.js";import{_ as Ua}from"./Dropdown-BZBPiP94.js";import{_ as ja}from"./DropdownItem-Bo9jPQ9a.js";import{_ as Aa}from"./Icon-oAHrElHH.js";import{_ as se}from"./IconButton-DdqRVi46.js";import{g as Za}from"./accessibility.utils-CQrSvvLg.js";import{c as Ja,d as Qa,A as Xa,b as _a}from"./keyboard.constants-CQQ7178-.js";import{l as en}from"./log-handlers-Hz0GUguM.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./Checkbox-CZit-umI.js";import"./useContainerAttrs-N38ygdxd.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./common-button.constants-_H72tDHq.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";const an=(e,a,n)=>{if(!nn(e,a,n))return;const o=a.getBoundingClientRect(),i=e.getBoundingClientRect();if(n==="horizontal"){const r=a.scrollLeft+tn(i,o);a.scrollTo({left:r,behavior:re()?"auto":"smooth"})}else{const r=a.scrollTop+on(i,o);a.scrollTo({top:r,behavior:re()?"auto":"smooth"})}},nn=(e,a,n)=>{if(a&&e){const o=a.getBoundingClientRect(),i=e.getBoundingClientRect(),r=i.left<o.left,s=i.right>o.right,f=i.top<o.top,b=i.bottom>o.bottom;return n==="horizontal"?r||s:f||b}return!1},tn=(e,a)=>{const n=e.left<a.left,o=e.right>a.right;return n?e.left-a.left:o?e.right-a.right:0},on=(e,a)=>{const n=e.top<a.top,o=e.bottom>a.bottom;return n?e.top-a.top:o?e.bottom-a.bottom:0},dn="_tab_1p8jr_1",A={"tab-container":"_tab-container_1p8jr_1",tab:dn,"tab-selected-indicator":"_tab-selected-indicator_1p8jr_43","tab-separator":"_tab-separator_1p8jr_71","tab-dropdown-layout":"_tab-dropdown-layout_1p8jr_76","tab-dropdown-tablist":"_tab-dropdown-tablist_1p8jr_77","tab-border-horizontal":"_tab-border-horizontal_1p8jr_83","tab-border-vertical":"_tab-border-vertical_1p8jr_95","tab-dropdown-button":"_tab-dropdown-button_1p8jr_104"},sn="_tabitem_1rgd2_1",ye={tabitem:sn,"segment-hover-indicator":"_segment-hover-indicator_1rgd2_53"},ln=["id","aria-selected","aria-controls","aria-disabled","aria-label","tabindex","data-selected","data-disabled","data-direction","data-inverted","data-compact-spacing"],rn={key:1},cn=["data-disabled"],La=Sa({inheritAttrs:!1,__name:"TabItem",props:{isFocusable:{type:Boolean},id:{},panelId:{},label:{},isSelected:{type:Boolean},icon:{},badgeCount:{},badgeContent:{default:"empty"},badgeIcon:{},badgeType:{default:"indicator"},showBadge:{type:Boolean},compactSpacing:{type:Boolean},direction:{},disabled:{type:Boolean},inverted:{type:Boolean},ariaLabel:{}},emits:["click","navigate"],setup(e,{emit:a}){const n=a,o=x(()=>e.showBadge||e.badgeContent==="number"&&e.badgeCount!==void 0&&e.badgeCount>0||e.badgeContent==="icon"&&!!e.badgeIcon),i=x(()=>!e.disabled&&Ma({showBadge:o.value,badgeContent:e.badgeContent,badgeCount:e.badgeCount,badgeIcon:e.badgeIcon})),r=x(()=>Za({id:e.id,ariaLabel:e.ariaLabel,labelText:e.label,icon:e.icon,showBadge:o.value,badgeCount:e.badgeCount,badgeContent:e.badgeContent,badgeIcon:e.badgeIcon})),s=x(()=>!!e.label||!!e.ariaLabel);Na(()=>{s.value||en("Tab",`Option with id "${e.id}" must have either a label or an ariaLabel if it's icon only.`)});const f=Ca("button"),b=S(!1),u=S({});function y(){if(!f.value)return;b.value=!0;const{offsetLeft:w,offsetTop:I,offsetWidth:C,offsetHeight:z}=f.value;u.value=e.direction==="vertical"?{left:0,top:`${I}px`,height:`${z}px`}:{left:`${w}px`,top:`${I+z}px`,width:`${C}px`}}function F(){!e.disabled&&!e.isSelected&&(b.value=!1,n("click"))}function P(w){const[I,C]=e.direction==="vertical"?[Ja,Qa]:[Xa,_a];(w.key===I||w.key===C)&&(w.preventDefault(),n("navigate",w.key===C?"next":"previous"))}return(w,I)=>s.value?(m(),D(de,{key:0},[k("button",le({id:e.id,ref_key:"button",ref:f,type:"button",class:B(ye).tabitem,role:"tab","aria-selected":e.isSelected,"aria-controls":e.panelId,"aria-disabled":e.disabled,"aria-label":r.value,tabindex:e.isFocusable?0:-1,"data-selected":e.isSelected,"data-disabled":e.disabled,"data-direction":e.direction,"data-inverted":e.inverted,"data-compact-spacing":e.compactSpacing},w.$attrs,{onClick:F,onKeydown:P,onMouseenter:y,onMouseleave:I[0]||(I[0]=C=>b.value=!1)}),[e.icon?(m(),E(Aa,{key:0,name:e.icon,appearance:e.isSelected?"filled":"outlined"},null,8,["name","appearance"])):T("",!0),e.label?(m(),D("span",rn,Ea(e.label),1)):T("",!0),i.value?(m(),E(Ra,{key:2,count:e.badgeCount,content:e.badgeContent,icon:e.badgeIcon,"badge-type":e.badgeType},null,8,["count","content","icon","badge-type"])):T("",!0)],16,ln),k("span",{"data-disabled":e.disabled,class:L(B(ye)["segment-hover-indicator"]),style:V({...u.value,opacity:b.value&&!e.isSelected?1:0})},null,14,cn)],64)):T("",!0)}});La.__docgenInfo={exportName:"default",displayName:"TabItem",type:1,props:[{name:"isFocusable",global:!1,description:"Only one tab of the list can be reached with the Tab key.",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"panelId",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isSelected",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent | undefined",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']},default:'"empty"'},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType | undefined",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']},default:'"indicator"'},{name:"showBadge",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"inverted",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]},{name:"navigate",description:"",tags:[],type:'[direction: "next" | "previous"]',signature:'(event: "navigate", direction: "next" | "previous"): void',declarations:[],schema:[{kind:"enum",type:'"next" | "previous"',schema:['"next"','"previous"']}]}],slots:[],exposed:[{name:"label",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"showBadge",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"icon",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeCount",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",type:"BadgeContent | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",type:"BadgeType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']}},{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"direction",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"inverted",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isSelected",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isFocusable",type:"boolean",description:"Only one tab of the list can be reached with the Tab key.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"panelId",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/tab/tabitem/TabItem.vue"};const bn=["data-direction"],un=["data-direction","data-compact-spacing","data-scrollable"],pn=["role","data-alignment","data-direction","aria-orientation","aria-label","aria-labelledby","data-overflow-type"],mn=["aria-label","aria-labelledby","aria-orientation"],gn=["aria-controls","aria-label","data-inverted"],fn={key:1,style:{"flex-shrink":"0"}},yn=["data-direction","data-compact-spacing","data-scrollable"],ve=300,vn=32,H=Sa({inheritAttrs:!1,__name:"Tab",props:Fa({ariaLabel:{},ariaLabelledby:{},options:{},direction:{default:"horizontal"},alignment:{default:"start"},compactSpacing:{type:Boolean},overflowType:{default:"scrollable"},inverted:{type:Boolean}},{selectedTabId:{},selectedTabIdModifiers:{}}),emits:["update:selectedTabId"],setup(e){const a=qa(e,"selectedTabId"),n=Ca("container"),o=`tab-dropdown-${Pa()}`,i=S(!1),r=x(()=>e.options.filter(({disabled:l})=>!l)),s=x(()=>e.options.find(({id:l})=>l===a.value)??r.value[0]),f=x(()=>{var l,c;return(c=(l=s.value)!=null&&l.disabled?r.value[0]:s.value)==null?void 0:c.id});me(s,l=>{l&&l.id!==a.value&&(a.value=l.id)},{immediate:!0});const b=S({start:!1,end:!1}),u=x(()=>b.value.start||b.value.end),y=x(()=>u.value&&e.direction==="horizontal"&&e.overflowType==="dropdown");function F(){if(!n.value)return;const{scrollLeft:l,scrollWidth:c,clientWidth:d,scrollTop:h,scrollHeight:W,clientHeight:K}=n.value;b.value={start:l>0||h>0,end:c-d-l>0||W-K-h>0}}me([n,()=>e.options,()=>e.direction],([l],c,d)=>{if(!l)return;F();const h=new ResizeObserver(F);h.observe(l),d(()=>h.disconnect())},{flush:"post"});const{indicator:P}=Ga(n,()=>a.value,()=>e.direction==="horizontal"?"bottom":"left"),w=x(()=>Ya(y.value?{...P.value,left:0,width:(P.value.width??0)+vn}:P.value));function I(l){var c;return((c=n.value)==null?void 0:c.querySelector(`#${CSS.escape(l)}`))??null}function C(l){a.value=l;const c=I(l);n.value&&c&&!y.value&&an(c,n.value,e.direction)}function z(l,c){var K;const d=r.value.map(({id:Oa})=>Oa),h=c==="next"?1:-1,W=d[(d.indexOf(l)+h+d.length)%d.length];W!==void 0&&((K=I(W))==null||K.focus(),W!==a.value&&C(W))}function pe(l){var c;(c=n.value)==null||c.scrollBy({[e.direction==="horizontal"?"left":"top"]:l,behavior:re()?"auto":"smooth"})}return(l,c)=>(m(),D("div",{class:L(B(A)["tab-container"]),"data-direction":e.direction},[k("div",{class:L(B(A)["tab-border-vertical"]),"aria-hidden":"true","data-direction":e.direction,"data-compact-spacing":e.compactSpacing,"data-scrollable":u.value&&e.overflowType==="scrollable"||void 0},null,10,un),k("div",{style:V({position:"relative",display:"flex",alignItems:"center",flexDirection:e.direction==="horizontal"?"row":"column"})},[u.value&&!y.value?(m(),E(se,{key:0,name:e.direction==="horizontal"?"arrow-chevron-left":"arrow-chevron-up","aria-label":"Voir les onglets précédents",hierarchy:"transparent",tabindex:"-1",style:V({zIndex:11,opacity:b.value.start?1:0,pointerEvents:b.value.start?"auto":"none"}),onClick:c[0]||(c[0]=d=>pe(-ve))},null,8,["name","style"])):T("",!0),k("div",le({ref_key:"container",ref:n,role:y.value?void 0:"tablist",class:B(A).tab,"data-alignment":u.value?"start":e.alignment,"data-direction":e.direction,"aria-orientation":y.value?void 0:e.direction,"aria-label":y.value?void 0:e.ariaLabel,"aria-labelledby":y.value?void 0:e.ariaLabelledby,"data-overflow-type":e.overflowType},l.$attrs,{onScroll:F}),[k("div",{class:L(B(A)["tab-selected-indicator"]),style:V(w.value)},null,6),y.value&&s.value?(m(),E(Ua,{key:0,"is-open":i.value,"onUpdate:isOpen":c[2]||(c[2]=d=>i.value=d),"dropdown-id":o,offset:10},{trigger:ge(()=>[k("div",{class:L(B(A)["tab-dropdown-layout"])},[k("div",{role:"tablist",class:L(B(A)["tab-dropdown-tablist"]),"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-orientation":e.direction},[k("div",{class:L(B(A)["tab-dropdown-button"]),role:"tab","aria-selected":"true","aria-controls":s.value.panelId,"aria-label":s.value.ariaLabel??s.value.label,"data-inverted":e.inverted},[s.value.icon?(m(),E(Aa,{key:0,name:s.value.icon,appearance:"filled"},null,8,["name"])):T("",!0),s.value.label?(m(),D("div",fn,Ea(s.value.label),1)):T("",!0),s.value.badgeContent==="number"&&(s.value.badgeCount??0)>0?(m(),E(Ra,{key:2,content:"number","badge-type":s.value.badgeType,count:s.value.badgeCount},null,8,["badge-type","count"])):T("",!0)],10,gn)],10,mn),Va(se,{"aria-label":"Afficher les onglets",appearance:"neutral",hierarchy:"transparent",style:{flexShrink:0,marginBottom:0,padding:0,height:"24px"},"aria-haspopup":"menu","aria-expanded":i.value,name:i.value?"arrow-chevron-up":"arrow-chevron-down",onClick:c[1]||(c[1]=d=>i.value=!i.value)},null,8,["aria-expanded","name"])],2)]),default:ge(()=>[(m(!0),D(de,null,fe(e.options,d=>(m(),D(de,{key:d.id},[d.id!==a.value?(m(),E(ja,{key:0,label:d.label??d.ariaLabel,disabled:d.disabled,"left-icon":d.icon,"show-badge":"","badge-count":d.badgeCount,"badge-content":d.badgeContent,"badge-icon":d.badgeIcon,"badge-type":d.badgeType,onClick:h=>C(d.id)},null,8,["label","disabled","left-icon","badge-count","badge-content","badge-icon","badge-type","onClick"])):T("",!0)],64))),128))]),_:1},8,["is-open"])):T("",!0),(m(!0),D(de,null,fe(e.options,d=>(m(),E(La,le({key:d.id,"compact-spacing":e.compactSpacing,direction:e.direction,inverted:e.inverted},{ref_for:!0},d,{"is-selected":d.id===a.value,"is-focusable":d.id===f.value,"data-hidden":y.value,onClick:h=>C(d.id),onNavigate:h=>z(d.id,h)}),null,16,["compact-spacing","direction","inverted","is-selected","is-focusable","data-hidden","onClick","onNavigate"]))),128))],16,pn),u.value&&!y.value?(m(),E(se,{key:1,name:e.direction==="horizontal"?"arrow-chevron-right":"arrow-chevron-down","aria-label":"Voir les onglets suivants",hierarchy:"transparent",tabindex:"-1",style:V({zIndex:11,opacity:b.value.end?1:0,pointerEvents:b.value.end?"auto":"none"}),onClick:c[3]||(c[3]=d=>pe(ve))},null,8,["name","style"])):T("",!0)],4),k("div",{class:L(B(A)["tab-border-horizontal"]),"aria-hidden":"true","data-direction":e.direction,"data-compact-spacing":e.compactSpacing,"data-scrollable":u.value&&e.overflowType==="scrollable"||void 0},null,10,yn)],10,bn))}});H.__docgenInfo={exportName:"default",displayName:"Tab",type:1,props:[{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"ariaLabelledby",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"alignment",global:!1,description:"",tags:[],required:!1,type:"TabAlignment | undefined",declarations:[],schema:{kind:"enum",type:"TabAlignment | undefined",schema:["undefined",'"center"','"start"']},default:'"start"'},{name:"options",global:!1,description:"",tags:[],required:!0,type:"TabItemProps[]",declarations:[],schema:{kind:"array",type:"TabItemProps[]"}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']},default:'"horizontal"'},{name:"overflowType",global:!1,description:"",tags:[],required:!1,type:'"scrollable" | "dropdown" | undefined',declarations:[],schema:{kind:"enum",type:'"scrollable" | "dropdown" | undefined',schema:["undefined",'"scrollable"','"dropdown"']},default:'"scrollable"'},{name:"inverted",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"selectedTabId",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedTabId",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:selectedTabId", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]}],slots:[],exposed:[{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"alignment",type:"TabAlignment | undefined",description:"",declarations:[],schema:{kind:"enum",type:"TabAlignment | undefined",schema:["undefined",'"center"','"start"']}},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"options",type:"TabItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"TabItemProps[]"}},{name:"direction",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"selectedTabId",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"overflowType",type:'"scrollable" | "dropdown" | undefined',description:"",declarations:[],schema:{kind:"enum",type:'"scrollable" | "dropdown" | undefined',schema:["undefined",'"scrollable"','"dropdown"']}},{name:"inverted",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ariaLabelledby",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/tab/Tab.vue"};const{expect:t,fn:hn,userEvent:g,waitFor:G,within:R}=__STORYBOOK_MODULE_TEST__,Mn={title:"Composants/Tab",component:H,argTypes:{options:{control:"object"},alignment:{control:"select",options:["start","center"]},direction:{control:"select",options:["horizontal","vertical"]},selectedTabId:{control:"text"},compactSpacing:{control:"boolean"},inverted:{control:"boolean"},overflowType:{control:"select",options:["scrollable","dropdown"]},ariaLabel:{control:"text",description:"Accessible name for the tab list"}}},O=[{id:"tab-1",label:"First Tab",panelId:"panel-1"},{id:"tab-2",label:"Second Tab",panelId:"panel-2"},{id:"tab-3",label:"Third Tab",panelId:"panel-3"}],be="color: var(--content-secondary); font-family: Arial",ue={props:{options:{type:Array,required:!0},selectedTabId:{type:String,default:void 0}},template:`
    <div style="height: 100px; border: 1px solid var(--border-secondary); padding: 8px; margin-top: 16px; ${be}">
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
  `},q=(e="")=>a=>({components:{Panels:ue,Tab:H},setup:()=>({args:a,selectedTabId:S(a.selectedTabId)}),template:`
      <div style="${e}">
        <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        <Panels :options="args.options" :selected-tab-id="selectedTabId" />
      </div>
    `}),v={args:{options:O,selectedTabId:"tab-2",alignment:"start",overflowType:"scrollable",ariaLabel:"Sample tabs"},render:e=>({components:{Tab:H},setup:()=>({args:e,selectedTabId:S(e.selectedTabId)}),template:`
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
      <div style="height: 100px; border: 1px solid #ccc; padding: 8px; margin-top: 64px; ${be}">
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
    `})},Y={args:{...v.args,selectedTabId:"tab-1",direction:"vertical"},render:q("display: flex; gap: 16px")},M={args:{...v.args,selectedTabId:"tab-1",compactSpacing:!0},render:e=>({components:{Panels:ue,Tab:H},setup:()=>({args:e,selectedTabId:S(e.selectedTabId)}),template:`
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
    `})},ce=[{id:"photos",label:"Photos",panelId:"panel-1",icon:"photo-camera"},{id:"videos",label:"Vidéos",panelId:"panel-2",icon:"video-camera"},{id:"musique",label:"Musique",panelId:"panel-3",icon:"headphones"}],U={args:{...v.args,selectedTabId:"photos",options:ce.map(e=>({...e,disabled:e.id==="videos"}))},render:q()},j={args:{...v.args,selectedTabId:"home",options:[{id:"home",panelId:"panel-1",icon:"home",ariaLabel:"Home"},{id:"bookmarks",panelId:"panel-2",icon:"bookmarks",ariaLabel:"Bookmarks"},{id:"chat",panelId:"panel-3",icon:"chat",ariaLabel:"Chat"},{id:"settings",panelId:"panel-4",icon:"settings",ariaLabel:"Settings"}]},render:q()},Z={args:{...v.args,selectedTabId:"photos",options:[{...ce[0],badgeCount:5,badgeContent:"number",badgeType:"indicator",showBadge:!0},...ce.slice(1)]},render:q()},J={tags:["!autodocs"],args:{...v.args,options:[{id:"none",label:"No badge"},{id:"indicator",label:"Indicator",showBadge:!0},{id:"number",label:"Number",badgeContent:"number",badgeCount:5},{id:"icon",label:"Icon",badgeContent:"icon",badgeIcon:"notification"},{id:"neutral",label:"Neutral",showBadge:!0,badgeType:"neutral"},{id:"type-only",label:"Type only",badgeType:"neutral"},{id:"count-only",label:"Count only",badgeCount:5},{id:"zero",label:"Zero",badgeContent:"number",badgeCount:0},{id:"missing-icon",label:"Missing icon",badgeContent:"icon"},{id:"disabled-number",label:"Disabled",disabled:!0,badgeContent:"number",badgeCount:5}].map(e=>({...e,panelId:`panel-${e.id}`})),selectedTabId:"none",direction:"vertical",ariaLabel:"Badge visibility"},render:q(),play:async({canvasElement:e})=>{const a=R(e),n=["indicator","number","icon","neutral"];for(const o of a.getAllByRole("tab")){const i=R(o).queryByTestId("badge");n.includes(o.id)?(await t(i).toBeVisible(),await t(i).toHaveAttribute("data-badge-type",o.id==="neutral"?"neutral":"indicator")):await t(i).not.toBeInTheDocument()}await t(a.getByRole("tab",{name:"Number, 5"})).toBeInTheDocument(),await t(a.getByRole("tab",{name:"Icon. Notification"})).toBeInTheDocument()}},Ha=[{...O[0],label:"First Tab very long and descriptive"},...O.slice(1),{id:"tab-4",label:"Fourth Tab",panelId:"panel-4",disabled:!0},{id:"tab-5",label:"Fifth Tab",panelId:"panel-5"}],N={args:{...v.args,options:Ha,selectedTabId:"tab-1"},render:e=>({components:{Panels:ue,Tab:H},setup:()=>({args:e,selectedTabId:S(e.selectedTabId)}),template:`
      <div style="display: flex; flex-direction: column; gap: 32px; ${be}">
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
    `})},Q={tags:["!autodocs"],args:{...N.args},render:N.render,play:async({canvasElement:e})=>{const a=R(e),n=R(document.body),o=await a.findByRole("button",{name:"Voir les onglets suivants"}),i=a.getByRole("tablist",{name:"Sample tabs"});await g.click(o),await G(()=>t(i.scrollLeft).toBeGreaterThan(0));const r=await a.findByRole("button",{name:"Afficher les onglets"}),s=R(a.getByRole("tablist",{name:"Dropdown tabs"}));await t(r).toHaveAttribute("aria-expanded","false"),await g.click(r),await t(r).toHaveAttribute("aria-expanded","true"),await g.click(await n.findByRole("menuitem",{name:"Second Tab"})),await G(()=>t(n.queryByRole("menu")).not.toBeInTheDocument()),await t(s.getByRole("tab",{name:"Second Tab",selected:!0})).toBeVisible(),await t(r).toHaveFocus(),await g.keyboard("{Enter}"),await G(()=>t(n.getByRole("menuitem",{name:"First Tab very long and descriptive"})).toHaveFocus()),await g.keyboard(Ba),await g.keyboard("{Enter}"),await G(()=>t(n.queryByRole("menu")).not.toBeInTheDocument()),await t(s.getByRole("tab",{name:"Third Tab",selected:!0})).toBeVisible(),await t(r).toHaveFocus()}},X={tags:["!autodocs"],args:{...v.args,options:Ha,selectedTabId:"tab-1"},render:q("height: 150px"),play:async({canvasElement:e})=>{const a=R(e),[n,o,i,r,s]=a.getAllByRole("tab"),f=async b=>{await t(b).toHaveAttribute("aria-selected","true"),await t(b).toHaveFocus(),await t(document.getElementById(b.getAttribute("aria-controls"))).toBeVisible()};Ka(),await g.tab(),await f(n);for(const b of[o,i,s,n])await g.keyboard(xa),await f(b);await t(r).toHaveAttribute("aria-disabled","true"),await g.keyboard(ka),await f(s)}},p={tags:["!autodocs"],args:{options:O,ariaLabel:"Fallback tabs","onUpdate:selectedTabId":hn()},render:e=>({components:{Tab:H},setup:()=>({args:e,selectedTabId:S(e.selectedTabId)}),template:`
      <button type="button">Before tabs</button>
      <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
      <button type="button">After tabs</button>
    `}),play:async({canvasElement:e,args:a})=>{const n=R(e),o=n.getAllByRole("tab"),i=o.filter(u=>u.getAttribute("aria-disabled")!=="true"),r=i.find(u=>u.id===a.selectedTabId)??i[0],s=a.direction==="vertical";n.getByRole("button",{name:"Before tabs"}).focus(),await g.tab(),await t(r).toHaveFocus(),await t(r).toHaveAttribute("aria-selected","true"),await t(o.filter(u=>u.tabIndex===0)).toEqual([r]);const f=a.options.some(u=>u.id===a.selectedTabId);await t(a["onUpdate:selectedTabId"]).toHaveBeenCalledTimes(f?0:1);const b=i[(i.indexOf(r)-1+i.length)%i.length];await g.keyboard(s?Wa:ka),await t(b).toHaveFocus(),await t(a["onUpdate:selectedTabId"]).toHaveBeenLastCalledWith(b.id),await g.keyboard(s?Ba:xa),await t(r).toHaveFocus(),await t(r).toHaveAttribute("aria-selected","true"),await g.tab(),await t(n.getByRole("button",{name:"After tabs"})).toHaveFocus()}},Da=O.map((e,a)=>({...e,disabled:a===0})),_={...p,args:{...p.args,selectedTabId:"missing-tab"}},ee={...p,args:{...p.args,options:Da}},ae={...p,args:{...p.args,options:Da,selectedTabId:"missing-tab"}},ne={...p,args:{...p.args,direction:"vertical"}},te={...p,args:{...p.args,selectedTabId:"tab-2"}},$={...p,args:{...p.args,options:O.map(e=>({...e,disabled:!0}))},play:async({canvasElement:e,args:a})=>{const n=R(e);for(const o of n.queryAllByRole("tab"))await t(o).toHaveAttribute("tabindex","-1"),await t(o).toHaveAttribute("aria-selected","false");await t(a["onUpdate:selectedTabId"]).not.toHaveBeenCalled(),n.getByRole("button",{name:"Before tabs"}).focus(),await g.tab(),await t(n.getByRole("button",{name:"After tabs"})).toHaveFocus()}},ie={...$,args:{...p.args,options:[]}},he=`[Tab] Option with id "home" must have either a label or an ariaLabel if it's icon only.`,oe={tags:["!autodocs"],args:{options:O,ariaLabel:"Accessible names"},beforeEach:za(he),render:e=>({components:{Tab:H},setup:()=>({args:e,options:S([{id:"label",label:"Libellé seul",panelId:"p1"},{id:"aria-label",label:"Visible",ariaLabel:"3 nouvelles alertes",panelId:"p2"},{id:"badge",label:"Alertes",badgeContent:"number",badgeCount:3,panelId:"p3"},{id:"icon",icon:"view-column",ariaLabel:"Colonnes",badgeContent:"number",badgeCount:3,panelId:"p4"}]),invalidOption:{id:"home",icon:"home",panelId:"p5"}}),template:`
      <Tab v-bind="args" :options="options" />
      <button type="button" @click="options = [...options, invalidOption]">Add a tab without name</button>
    `}),play:async({canvasElement:e})=>{const a=R(e),n=["Libellé seul","3 nouvelles alertes","Alertes, 3","Colonnes. Notifications, 3"],o=a.getAllByRole("tab").map(i=>i.getAttribute("aria-label"));await t(o).toEqual(n),await $a(he,()=>g.click(a.getByRole("button"))),await t(a.getAllByRole("tab")).toHaveLength(n.length)}};var Te,we,Ie;v.parameters={...v.parameters,docs:{...(Te=v.parameters)==null?void 0:Te.docs,source:{originalSource:`{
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
}`,...(Ie=(we=v.parameters)==null?void 0:we.docs)==null?void 0:Ie.source}}};var ke,Be,xe;Y.parameters={...Y.parameters,docs:{...(ke=Y.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "tab-1",
    direction: "vertical"
  },
  render: renderWithPanels("display: flex; gap: 16px")
}`,...(xe=(Be=Y.parameters)==null?void 0:Be.docs)==null?void 0:xe.source}}};var Se,Ce,Ee;M.parameters={...M.parameters,docs:{...(Se=M.parameters)==null?void 0:Se.docs,source:{originalSource:`{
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
}`,...(Ee=(Ce=M.parameters)==null?void 0:Ce.docs)==null?void 0:Ee.source}}};var Re,Ae,Le;U.parameters={...U.parameters,docs:{...(Re=U.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedTabId: "photos",
    options: mediaTabs.map(tab => ({
      ...tab,
      disabled: tab.id === "videos"
    }))
  },
  render: renderWithPanels()
}`,...(Le=(Ae=U.parameters)==null?void 0:Ae.docs)==null?void 0:Le.source}}};var He,De,Oe;j.parameters={...j.parameters,docs:{...(He=j.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Oe=(De=j.parameters)==null?void 0:De.docs)==null?void 0:Oe.source}}};var We,Ne,qe;Z.parameters={...Z.parameters,docs:{...(We=Z.parameters)==null?void 0:We.docs,source:{originalSource:`{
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
}`,...(qe=(Ne=Z.parameters)==null?void 0:Ne.docs)==null?void 0:qe.source}}};var Fe,Pe,Ve;J.parameters={...J.parameters,docs:{...(Fe=J.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(Ve=(Pe=J.parameters)==null?void 0:Pe.docs)==null?void 0:Ve.source}}};var $e,ze,Ke;N.parameters={...N.parameters,docs:{...($e=N.parameters)==null?void 0:$e.docs,source:{originalSource:`{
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
}`,...(Ke=(ze=N.parameters)==null?void 0:ze.docs)==null?void 0:Ke.source}}};var Ge,Ye,Me;Q.parameters={...Q.parameters,docs:{...(Ge=Q.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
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
}`,...(Me=(Ye=Q.parameters)==null?void 0:Ye.docs)==null?void 0:Me.source}}};var Ue,je,Ze;X.parameters={...X.parameters,docs:{...(Ue=X.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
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
}`,...(Ze=(je=X.parameters)==null?void 0:je.docs)==null?void 0:Ze.source}}};var Je,Qe,Xe;p.parameters={...p.parameters,docs:{...(Je=p.parameters)==null?void 0:Je.docs,source:{originalSource:`{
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
}`,...(Xe=(Qe=p.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};var _e,ea,aa;_.parameters={..._.parameters,docs:{...(_e=_.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    selectedTabId: "missing-tab"
  }
}`,...(aa=(ea=_.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var na,ta,ia;ee.parameters={...ee.parameters,docs:{...(na=ee.parameters)==null?void 0:na.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    options: firstDisabledTabs
  }
}`,...(ia=(ta=ee.parameters)==null?void 0:ta.docs)==null?void 0:ia.source}}};var oa,da,sa;ae.parameters={...ae.parameters,docs:{...(oa=ae.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    options: firstDisabledTabs,
    selectedTabId: "missing-tab"
  }
}`,...(sa=(da=ae.parameters)==null?void 0:da.docs)==null?void 0:sa.source}}};var la,ra,ca;ne.parameters={...ne.parameters,docs:{...(la=ne.parameters)==null?void 0:la.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    direction: "vertical"
  }
}`,...(ca=(ra=ne.parameters)==null?void 0:ra.docs)==null?void 0:ca.source}}};var ba,ua,pa;te.parameters={...te.parameters,docs:{...(ba=te.parameters)==null?void 0:ba.docs,source:{originalSource:`{
  ...WithoutSelectedTab,
  args: {
    ...WithoutSelectedTab.args,
    selectedTabId: "tab-2"
  }
}`,...(pa=(ua=te.parameters)==null?void 0:ua.docs)==null?void 0:pa.source}}};var ma,ga,fa;$.parameters={...$.parameters,docs:{...(ma=$.parameters)==null?void 0:ma.docs,source:{originalSource:`{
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
}`,...(fa=(ga=$.parameters)==null?void 0:ga.docs)==null?void 0:fa.source}}};var ya,va,ha;ie.parameters={...ie.parameters,docs:{...(ya=ie.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  ...AllTabsDisabled,
  args: {
    ...WithoutSelectedTab.args,
    options: []
  }
}`,...(ha=(va=ie.parameters)==null?void 0:va.docs)==null?void 0:ha.source}}};var Ta,wa,Ia;oe.parameters={...oe.parameters,docs:{...(Ta=oe.parameters)==null?void 0:Ta.docs,source:{originalSource:`{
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
}`,...(Ia=(wa=oe.parameters)==null?void 0:wa.docs)==null?void 0:Ia.source}}};const Un=["Default","Vertical","CompactSpacing","WithIcons","IconsOnly","WithBadge","BadgeVisibility","OverflowType","OverflowTypeInteraction","KeyboardInteraction","WithoutSelectedTab","InvalidSelectedTab","FirstTabDisabled","InvalidSelectedTabWithFirstDisabled","VerticalWithoutSelectedTab","SelectedTabIsPreserved","AllTabsDisabled","EmptyOptions","AccessibleNameValidation"];export{oe as AccessibleNameValidation,$ as AllTabsDisabled,J as BadgeVisibility,M as CompactSpacing,v as Default,ie as EmptyOptions,ee as FirstTabDisabled,j as IconsOnly,_ as InvalidSelectedTab,ae as InvalidSelectedTabWithFirstDisabled,X as KeyboardInteraction,N as OverflowType,Q as OverflowTypeInteraction,te as SelectedTabIsPreserved,Y as Vertical,ne as VerticalWithoutSelectedTab,Z as WithBadge,U as WithIcons,p as WithoutSelectedTab,Un as __namedExportsOrder,Mn as default};
