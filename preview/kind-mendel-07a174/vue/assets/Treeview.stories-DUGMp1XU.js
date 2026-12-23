import{f as pe,T as B,b as xe,c as Fe,g as He}from"./keyboard-test.constants-CjCB-RJa.js";import{D as mn,E as pn,d as Se,o as u,c as f,n as m,b as c,F as A,s as K,j as S,p as Te,w as Ie,Y as hn,a as E,h as F,f as O,e as R,t as bn,L as Le,M as qe,u as Ke,k as fn,i as Me}from"./iframe-BSBRVPVE.js";import{S as gn,E as vn,b as yn,A as wn,d as xn,c as kn}from"./keyboard.constants-CQQ7178-.js";import{_ as Tn}from"./Badge-zPrvGY8W.js";import{_ as In}from"./Checkbox-CZit-umI.js";import{_ as Cn}from"./Dropdown-BZBPiP94.js";import{_ as En}from"./DropdownItem-Bo9jPQ9a.js";import{_ as U}from"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./useContainerAttrs-N38ygdxd.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";const Jt="phase2-inuit-1-indice-1-active",Sn=[{id:"dem0265433-reflecto",labelText:"DEM0265433-Reflecto_P.ORG-RC",icon:"folder",isOpen:!0,items:[{id:"phase0-so-sur-t",labelText:"Phase0-SO-SUR-T",disabled:!0,isOpen:!1,items:[{id:"phase0-indice-1",labelText:"Indice 1",disabled:!0}]},{id:"phase1-so-sur-t",labelText:"Phase1-SO-SUR-T",disabled:!0,isOpen:!0,items:[{id:"phase1-indice-1",labelText:"Indice 1",disabled:!0,isOpen:!0,items:[{id:"phase1-indice-1-child",labelText:"Indice 1",disabled:!0}]}]},{id:"phase2-inuit-1",labelText:"Phase2-SO-INUIT",isOpen:!0,items:[{id:"phase2-inuit-1-indice-1-disabled",labelText:"Indice 1",disabled:!0},{id:"phase2-inuit-1-indice-2-disabled",labelText:"Indice 2",disabled:!0},{id:Jt,labelText:"Indice 1",isOpen:!0,items:[{id:"phase2-inuit-1-rejouer-nested",labelText:"Rejouer",icon:"play-circle"}]},{id:"phase2-inuit-1-indice-3",labelText:"Indice 3"},{id:"phase2-inuit-1-rejouer",labelText:"Rejouer",icon:"play-circle"}]},{id:"phase2-inuit-2",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-2-indice-1",labelText:"Indice 1"}]},{id:"phase2-inuit-3",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-3-indice-1",labelText:"Indice 1"}]},{id:"phase2-inuit-4",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-4-indice-1",labelText:"Indice 1"}]},{id:"nouvelle-ait",labelText:"Nouvelle AIT",icon:"add-circle",actionIcon:"add-circle"}]}],fe="data-treeview-focusable",_n=["checkbox","chevron","content","action"],Qt=16,Zt=32,An=24,H={viewBox:"0 0 16 32",width:Qt,height:Zt},On={vertical:{...H,elements:[{kind:"path",d:"M8 32L8 0"}]},branch:{...H,elements:[{kind:"path",d:"M8 32L8 0"},{kind:"line",x1:8,y1:15.5,x2:16,y2:15.5}]},corner:{...H,elements:[{kind:"path",d:"M8 16L8 0"},{kind:"line",x1:8,y1:15.5,x2:16,y2:15.5}]},horizontal:{...H,elements:[{kind:"line",x1:0,y1:15.5,x2:16,y2:15.5}]},spacer:{...H,elements:[]}},L={viewBox:"0 0 16 24",width:Qt,height:An},Bn={vertical:{...L,elements:[{kind:"path",d:"M8 24L8 0"}]},branch:{...L,elements:[{kind:"path",d:"M8 24L8 0"},{kind:"line",x1:8,y1:11.5,x2:16,y2:11.5}]},corner:{...L,elements:[{kind:"path",d:"M8 12L8 0"},{kind:"line",x1:8,y1:11.5,x2:16,y2:11.5}]},horizontal:{...L,elements:[{kind:"line",x1:0,y1:11.5,x2:16,y2:11.5}]},spacer:{...L,elements:[]}},Rn=2e3,Pn=15,en=Math.ceil(Rn/Zt)+Pn,Nn=Math.ceil(en/2);function Ce(e,t="leaf"){return Array.from({length:e},(n,a)=>{const i=a+1;return{id:`${t}-${i}`,labelText:`${t}-${String(i).padStart(3,"0")}`}})}function Dn(e=en){return[{id:"dem0265433-reflecto",labelText:"DEM0265433-Reflecto_P.ORG-RC",icon:"folder",isOpen:!0,items:[{id:"phase2-inuit-many-indices",labelText:"Phase2-SO-INUIT",icon:"folder",isOpen:!0,items:Ce(e,"CM-Indice")},{id:"cm-sibling-after-large-branch",labelText:"CM-SiblingAfterLargeBranch",icon:"folder"},{id:"cm-sibling-second",labelText:"CM-SecondSibling",icon:"folder"},{id:"nouvelle-ait",labelText:"Nouvelle AIT",icon:"add-circle",actionIcon:"add-circle"}]}]}const Fn=Dn();function Hn(e=Nn){return[{id:"nested-root",labelText:"Nested large expansion",icon:"folder",isOpen:!0,items:[{id:"nested-level-1",labelText:"Level 1 (many children)",icon:"folder",isOpen:!0,items:Ce(e,"L1-Item")},{id:"nested-level-1-sibling",labelText:"CM-Level1-Sibling",icon:"folder",isOpen:!0,items:[{id:"nested-level-2",labelText:"Level 2 (many children)",icon:"folder",isOpen:!0,items:Ce(e,"L2-Item")},{id:"nested-level-2-sibling",labelText:"CM-Level2-Sibling",icon:"folder"}]}]}]}const Ln=Hn();function tn(e){return Array.from(e.querySelectorAll("li.treeview-item[role='treeitem']")).filter(zn).map(n=>({rowElement:n,focusables:jn(n)}))}function qn(e){return e.hasAttribute(fe)}function Kn(e,t){const n={rowIndex:-1,focusableIndex:-1};return e.map((i,r)=>({rowIndex:r,focusableIndex:i.focusables.indexOf(t)})).find(i=>i.focusableIndex!==-1)??n}function Mn(e,t,n,a){if(a){let s=t.rowIndex+n;for(;s>=0&&s<e.length;){const v=e[s];if(!_e(v.rowElement)){const x=sn(v);return x?{rowIndex:s,focusableIndex:v.focusables.indexOf(x)}:null}s+=n}return null}const i=e[t.rowIndex];if(!i)return null;let r=t.focusableIndex+n;for(;r>=0&&r<i.focusables.length;){const s=i.focusables[r];if(!be(s))return{rowIndex:t.rowIndex,focusableIndex:r};r+=n}return null}function Wn(e,t){rn(e).forEach(n=>n.setAttribute("tabindex",n===t?"0":"-1"))}function We(e){rn(e).forEach(n=>n.setAttribute("tabindex","-1"));const t=tn(e);if(t.length){const n=sn(t[0]);n&&n.setAttribute("tabindex","0")}}function P(e){return!!(e!=null&&e.length)}function $n(e){const{depth:t=0,isCompact:n,resolvedBorderTypes:a=[],hasChildren:i}=e;if(n)return Array(t).fill("spacer");const r=[];for(let s=0;s<a.length;s++){const v=s===a.length-1;r.push(v?a[s]:Qn(a[s]))}return t&&r.length&&!i&&r.push("horizontal"),r}function Gn(e,t){const n=t?"corner":"branch";return[...e,n]}function he(e){return e.id??e.labelText}function Yn(e,t,n){const a=N(t),i=new Set(e),r=W(t);return a.length?Xn(t,e)?a.forEach(s=>i.delete(s)):(a.forEach(s=>i.add(s)),n!=null&&n.length&&Ee(i,n)):e.has(r)?i.delete(r):(i.add(r),n!=null&&n.length&&Ee(i,n)),n!=null&&n.length?Jn(i,n):i}function Un(e,t){const a=N(e).slice(1);if(!a.length)return!1;const i=a.filter(r=>t.has(r)).length;return!!i&&i<a.length}function nn(e,t){const a=N(e).slice(1);return!!a.length&&(a==null?void 0:a.every(i=>t.has(i)))}function Vn(e){return e.trim()?e.split("-").map(t=>parseInt(t.trim(),10)).filter(t=>!Number.isNaN(t)&&t>=0):[]}function an(e,t){if(!t.length||!e.length)return;const[n,...a]=t,i=e[n];if(i===void 0)return;if(!a.length)return i;const r=i.items??[];return an(r,a)}function _e(e){return(e==null?void 0:e.classList.contains("disabled"))||(e==null?void 0:e.getAttribute("data-disabled"))==="true"}function be(e){const t=e.closest("li.treeview-item");return!!t&&_e(t)}function zn(e){let t=e;for(;t;){const n=t.parentElement;if(!n)break;if(n.classList.contains("treeview-item-children")&&!n.classList.contains("treeview-item-children-open"))return!1;t=n}return!0}function jn(e){return _e(e)?[]:_n.map(t=>Array.from(e.querySelectorAll(`[${fe}="${t}"]`)).find(a=>a.closest("li.treeview-item")===e)??null).filter(t=>t!==null)}function sn(e){const t=e.focusables.find(a=>a.getAttribute(fe)==="content");return t&&!be(t)?t:e.focusables.find(a=>!be(a))??null}function rn(e){return Array.from(e.querySelectorAll(`[${fe}]`))}function W(e){return e.id??e.labelText}function N(e){const t=[W(e)],n=e.items??[];for(const a of n)t.push(...N(a));return t}function Xn(e,t){const n=P(e.items);return nn(e,t)||t.has(W(e))&&!n}function Ee(e,t){for(const n of t){P(n.items)&&Ee(e,n.items);const a=W(n);if(!P(n.items))continue;N(n).slice(1).every(s=>e.has(s))&&e.add(a)}}function on(e,t){for(const n of t){P(n.items)&&on(e,n.items);const a=W(n);if(!e.has(a)||!P(n.items))continue;N(n).slice(1).some(s=>e.has(s))||e.delete(a)}}function Jn(e,t){const n=new Set(e);return on(n,t),n}function Qn(e){return e==="corner"?"spacer":"vertical"}const cn=Symbol("treeview-context");function dn(e){pn(cn,e)}function Zn(){const e=mn(cn);if(!e)throw new Error("TreeviewItem component must be used within a Treeview");return e}dn.__docgenInfo={exportName:"provideTreeviewContext",displayName:"provideTreeviewContext",type:2,props:[{name:"isCompact",global:!1,description:"",tags:[],required:!0,type:"() => boolean",declarations:[],schema:{kind:"event",type:"(): boolean"}},{name:"selectedId",global:!1,description:"",tags:[],required:!0,type:"() => string | undefined",declarations:[],schema:{kind:"event",type:"(): string | undefined"}},{name:"checkedIds",global:!1,description:"",tags:[],required:!0,type:"() => ReadonlySet<string>",declarations:[],schema:{kind:"event",type:"(): ReadonlySet<string>"}},{name:"select",global:!1,description:"",tags:[],required:!0,type:"(id: string) => void",declarations:[],schema:{kind:"event",type:"(id: string): void"}},{name:"toggleChecked",global:!1,description:"",tags:[],required:!0,type:"(item: TreeviewItemProps) => void",declarations:[],schema:{kind:"event",type:"(item: TreeviewItemProps): void"}},{name:"changeOpen",global:!1,description:"",tags:[],required:!0,type:"(id: string, isOpen: boolean) => void",declarations:[],schema:{kind:"event",type:"(id: string, isOpen: boolean): void"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/treeview/treeview-context.ts"};const ea={"rte-treeview":"_rte-treeview_gnncd_1","has-nested-items":"_has-nested-items_gnncd_8"},V={"rte-treeview-item-border-container":"_rte-treeview-item-border-container_11urv_1","rte-treeview-item-border":"_rte-treeview-item-border_11urv_1","rte-treeview-item-border-path":"_rte-treeview-item-border-path_11urv_18","rte-treeview-item-border-dashed":"_rte-treeview-item-border-dashed_11urv_22"},ta=["data-is-compact"],na=["width","height","viewBox"],aa=["d"],ia=["x1","y1","x2","y2"],ln=Se({__name:"TreeviewItemBorder",props:{isCompact:{type:Boolean},borderType:{}},setup(e){const t=S(()=>(e.isCompact?Bn:On)[e.borderType]);return(n,a)=>(u(),f("div",{class:m(c(V)["rte-treeview-item-border-container"]),"data-is-compact":e.isCompact},[(u(),f("svg",{class:m(c(V)["rte-treeview-item-border"]),fill:"none","aria-hidden":"true",width:t.value.width,height:t.value.height,viewBox:t.value.viewBox},[(u(!0),f(A,null,K(t.value.elements,(i,r)=>(u(),f(A,{key:r},[i.kind==="path"?(u(),f("path",{key:0,class:m(c(V)["rte-treeview-item-border-path"]),d:i.d},null,10,aa)):(u(),f("line",{key:1,class:m(c(V)["rte-treeview-item-border-path"]),x1:i.x1,y1:i.y1,x2:i.x2,y2:i.y2},null,10,ia))],64))),128))],10,na))],10,ta))}});ln.__docgenInfo={exportName:"default",displayName:"TreeviewItemBorder",type:1,props:[{name:"isCompact",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"borderType",global:!1,description:"",tags:[],required:!0,type:"TreeviewBorderType",declarations:[],schema:{kind:"enum",type:"TreeviewBorderType",schema:['"spacer"','"horizontal"','"vertical"','"branch"','"corner"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"isCompact",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"borderType",type:"TreeviewBorderType",description:"",declarations:[],schema:{kind:"enum",type:"TreeviewBorderType",schema:['"spacer"','"horizontal"','"vertical"','"branch"','"corner"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/treeview/treeviewItemBorder/TreeviewItemBorder.vue"};const sa="_selected_1uvn0_204",b={"rte-treeview-item":"_rte-treeview-item_1uvn0_1","rte-treeview-item-checkbox":"_rte-treeview-item-checkbox_1uvn0_9","rte-treeview-item-borders-container":"_rte-treeview-item-borders-container_1uvn0_12","rte-treeview-item-row":"_rte-treeview-item-row_1uvn0_18","rte-treeview-item-main-content":"_rte-treeview-item-main-content_1uvn0_21","rte-treeview-item-chevron":"_rte-treeview-item-chevron_1uvn0_25","rte-treeview-item-content":"_rte-treeview-item-content_1uvn0_42","rte-treeview-item-icon":"_rte-treeview-item-icon_1uvn0_43","rte-treeview-item-content-wrapper":"_rte-treeview-item-content-wrapper_1uvn0_92","rte-treeview-item-action-button":"_rte-treeview-item-action-button_1uvn0_116","rte-treeview-item-checkbox-spacer":"_rte-treeview-item-checkbox-spacer_1uvn0_140","rte-treeview-item-chevron-spacer":"_rte-treeview-item-chevron-spacer_1uvn0_170","rte-treeview-item-action":"_rte-treeview-item-action_1uvn0_116",selected:sa,"rte-treeview-item-label":"_rte-treeview-item-label_1uvn0_236","rte-treeview-item-badge":"_rte-treeview-item-badge_1uvn0_245","rte-treeview-item-children":"_rte-treeview-item-children_1uvn0_250","rte-treeview-item-children-open":"_rte-treeview-item-children-open_1uvn0_263","rte-treeview-item-children-list":"_rte-treeview-item-children-list_1uvn0_267"},ra=["aria-label","aria-disabled","aria-expanded","aria-selected","aria-level","data-item-id","data-disabled","data-has-children","data-is-expanded","data-is-compact","data-root-depth","data-is-selected","data-depth","data-has-checked-items"],oa=["aria-checked","aria-disabled","aria-label"],ca=["aria-label","disabled"],da=["aria-label","aria-expanded","disabled"],la=["aria-label","disabled"],un=Se({__name:"TreeviewItem",props:{item:{},hasCheckbox:{type:Boolean},depth:{default:0},borderTypes:{default:()=>[]}},setup(e){const t=Zn(),n=S(()=>he(e.item)),a=S(()=>P(e.item.items)),i=S(()=>t.selectedId()===n.value),r=S(()=>$n({depth:e.depth,isCompact:t.isCompact(),resolvedBorderTypes:e.borderTypes,hasChildren:a.value})),s=S(()=>a.value?nn(e.item,t.checkedIds()):t.checkedIds().has(n.value)),v=S(()=>Un(e.item,t.checkedIds())),g=Te(!!e.item.isOpen);Ie(()=>e.item.isOpen,y=>{g.value=!!y});const x=Te(!1);function ye(){g.value=!g.value,t.changeOpen(n.value,g.value)}function G(){e.item.disabled||t.toggleChecked(e.item)}function o(){e.item.disabled||t.select(n.value)}function k(y,h){(y.key===gn||y.key===vn)&&(y.preventDefault(),h())}return(y,h)=>{const Y=hn("TreeviewItem",!0);return u(),f("li",{class:m([c(b)["rte-treeview-item"],"treeview-item"]),role:"treeitem","aria-label":e.item.labelText,"aria-disabled":e.item.disabled||void 0,"aria-expanded":a.value?g.value:void 0,"aria-selected":i.value,"aria-level":e.depth+1,"data-item-id":n.value,"data-disabled":e.item.disabled,"data-has-children":a.value,"data-is-expanded":g.value&&a.value,"data-is-compact":c(t).isCompact(),"data-root-depth":e.depth===0,"data-is-selected":i.value,"data-depth":e.depth,"data-has-checked-items":c(t).checkedIds().size>0},[E("div",{class:m(c(b)["rte-treeview-item-row"])},[e.hasCheckbox?(u(),f("div",{key:0,class:m(c(b)["rte-treeview-item-checkbox"]),role:"checkbox","data-treeview-focusable":"checkbox","aria-checked":v.value?"mixed":s.value,"aria-disabled":e.item.disabled||void 0,"aria-label":e.item.labelText,tabindex:"-1",onKeydown:h[0]||(h[0]=l=>k(l,G))},[F(In,{"aria-hidden":"true",tabindex:"-1","is-disabled":e.item.disabled,checked:s.value,indeterminate:v.value,"onUpdate:checked":G},null,8,["is-disabled","checked","indeterminate"])],42,oa)):O("",!0),E("div",{class:m(c(b)["rte-treeview-item-borders-container"])},[(u(!0),f(A,null,K(r.value,(l,C)=>(u(),R(ln,{key:C,"is-compact":c(t).isCompact(),"border-type":l},null,8,["is-compact","border-type"]))),128)),a.value?(u(),f("button",{key:0,type:"button",class:m([c(b)["rte-treeview-item-chevron"],{[c(b)["rte-treeview-item-chevron-open"]]:g.value}]),"aria-label":`${g.value?"Fermer":"Ouvrir"} les enfants de ${e.item.labelText}`,disabled:e.item.disabled,tabindex:"-1","data-treeview-focusable":"chevron",onClick:ye},[F(U,{name:g.value?"arrow-chevron-down":"arrow-chevron-right",size:16},null,8,["name"])],10,ca)):O("",!0)],2),E("div",{class:m(c(b)["rte-treeview-item-content-wrapper"])},[E("div",{class:m(c(b)["rte-treeview-item-main-content"]),onClick:o},[e.item.icon&&!c(t).isCompact()?(u(),R(U,{key:0,name:e.item.icon,class:m(c(b)["rte-treeview-item-icon"]),size:16},null,8,["name","class"])):O("",!0),E("div",{class:m([c(b)["rte-treeview-item-content"],{[c(b)["rte-treeview-item-content-compact"]]:c(t).isCompact()}]),"data-treeview-focusable":"content",tabindex:"-1",onKeydown:h[1]||(h[1]=l=>k(l,o))},[E("span",{class:m(c(b)["rte-treeview-item-label"])},bn(e.item.labelText),3)],34),e.item.hasBadge?(u(),R(Tn,{key:1,"badge-type":"indicator",content:"empty",size:"s"})):O("",!0),e.item.actionIcon?(u(),f(A,{key:2},[e.item.actionMenuItems?(u(),f("div",{key:0,class:m(c(b)["rte-treeview-item-action"]),onClick:h[4]||(h[4]=Le(()=>{},["stop"]))},[F(Cn,{"is-open":x.value,"onUpdate:isOpen":h[3]||(h[3]=l=>x.value=l)},{trigger:qe(()=>[E("button",{type:"button",class:m(c(b)["rte-treeview-item-action-button"]),"data-treeview-focusable":"action",tabindex:"-1","aria-label":`Actions pour ${e.item.labelText}`,"aria-haspopup":"menu","aria-expanded":x.value,disabled:e.item.disabled,onClick:h[2]||(h[2]=l=>x.value=!0)},[F(U,{name:e.item.actionIcon,size:16},null,8,["name"])],10,da)]),default:qe(()=>[(u(!0),f(A,null,K(e.item.actionMenuItems,(l,C)=>(u(),R(En,{key:l.id??C,label:l.label,"left-icon":l.leftIcon,"has-separator":l.hasSeparator,disabled:l.disabled,onClick:we=>{var De;return(De=l.onClick)==null?void 0:De.call(l)}},null,8,["label","left-icon","has-separator","disabled","onClick"]))),128))]),_:1},8,["is-open"])],2)):(u(),f("button",{key:1,type:"button",class:m(c(b)["rte-treeview-item-action-button"]),"data-treeview-focusable":"action",tabindex:"-1","aria-label":`Actions pour ${e.item.labelText}`,disabled:e.item.disabled,onClick:h[5]||(h[5]=Le(l=>{var C,we;return(we=(C=e.item).onActionIconClick)==null?void 0:we.call(C,n.value)},["stop"]))},[F(U,{name:e.item.actionIcon,size:16},null,8,["name"])],10,la))],64)):O("",!0)],2)],2)],2),e.item.items&&a.value?(u(),f("div",{key:0,class:m([c(b)["rte-treeview-item-children"],"treeview-item-children",{[c(b)["rte-treeview-item-children-open"]]:g.value,"treeview-item-children-open":g.value}])},[E("ul",{class:m(c(b)["rte-treeview-item-children-list"]),role:"group"},[(u(!0),f(A,null,K(e.item.items,(l,C)=>(u(),R(Y,{key:c(he)(l),item:l,"has-checkbox":l.hasCheckbox??e.hasCheckbox,depth:e.depth+1,"border-types":c(Gn)(e.borderTypes,C===e.item.items.length-1)},null,8,["item","has-checkbox","depth","border-types"]))),128))],2)],2)):O("",!0)],10,ra)}}});un.__docgenInfo={exportName:"default",displayName:"TreeviewItem",type:1,props:[{name:"item",global:!1,description:"",tags:[],required:!0,type:"TreeviewItemProps",declarations:[],schema:{kind:"object",type:"TreeviewItemProps"}},{name:"hasCheckbox",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"depth",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},default:"0"},{name:"borderTypes",global:!1,description:"",tags:[],required:!1,type:"TreeviewBorderType[] | undefined",declarations:[],schema:{kind:"enum",type:"TreeviewBorderType[] | undefined",schema:["undefined",{kind:"array",type:"TreeviewBorderType[]"}]},default:"[]"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"hasCheckbox",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"item",type:"TreeviewItemProps",description:"",declarations:[],schema:{kind:"object",type:"TreeviewItemProps"}},{name:"depth",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"borderTypes",type:"TreeviewBorderType[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"TreeviewBorderType[] | undefined",schema:["undefined",{kind:"array",type:"TreeviewBorderType[]"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/treeview/treeviewItem/TreeviewItem.vue"};const ua=["id","data-compact"],D=Se({__name:"Treeview",props:Me({items:{},isCompact:{type:Boolean},selectedPath:{},hasCheckbox:{type:Boolean},id:{}},{selectedId:{},selectedIdModifiers:{},checkedIds:{default:()=>[]},checkedIdsModifiers:{}}),emits:Me(["openChange"],["update:selectedId","update:checkedIds"]),setup(e,{emit:t}){const n=Ke(e,"selectedId"),a=Ke(e,"checkedIds"),i=t;Ie([()=>e.selectedPath,()=>e.items],()=>{if(e.selectedPath&&!n.value){const o=an(e.items,Vn(e.selectedPath));n.value=o&&he(o)}},{immediate:!0});const r=S(()=>new Set(a.value));dn({isCompact:()=>!!e.isCompact,selectedId:()=>n.value,checkedIds:()=>r.value,select:o=>{n.value=o},toggleChecked:o=>{a.value=Array.from(Yn(r.value,o,e.items))},changeOpen:(o,k)=>i("openChange",{id:o,open:k})});const s=fn("tree");Ie([s,()=>e.items],([o])=>{o&&!o.contains(document.activeElement)&&We(o)},{flush:"post",deep:1});const v={[kn]:{step:-1,isVertical:!0},[xn]:{step:1,isVertical:!0},[wn]:{step:-1,isVertical:!1},[yn]:{step:1,isVertical:!1}};function g(o){return o instanceof HTMLElement&&qn(o)&&!be(o)}function x(o){const k=v[o.key],y=o.altKey||o.ctrlKey||o.metaKey;if(!k||y||!s.value||!g(o.target))return;o.preventDefault();const h=tn(s.value),Y=Kn(h,o.target),l=Y.rowIndex===-1?null:Mn(h,Y,k.step,k.isVertical);l&&h[l.rowIndex].focusables[l.focusableIndex].focus()}function ye(o){s.value&&g(o.target)&&Wn(s.value,o.target)}function G(o){s.value&&!s.value.contains(o.relatedTarget)&&We(s.value)}return(o,k)=>(u(),f("ul",{id:e.id,ref_key:"tree",ref:s,class:m(c(ea)["rte-treeview"]),role:"tree","data-compact":e.isCompact,onKeydown:x,onFocusin:ye,onFocusout:G},[(u(!0),f(A,null,K(e.items,y=>(u(),R(un,{key:c(he)(y),item:y,"has-checkbox":y.hasCheckbox??!!e.hasCheckbox},null,8,["item","has-checkbox"]))),128))],42,ua))}});D.__docgenInfo={exportName:"default",displayName:"Treeview",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",global:!1,description:"",tags:[],required:!0,type:"TreeviewItemProps[]",declarations:[],schema:{kind:"array",type:"TreeviewItemProps[]"}},{name:"selectedPath",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasCheckbox",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"selectedId",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"checkedIds",global:!1,description:"",tags:[],required:!1,type:"string[] | undefined",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]},default:"[]"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedId",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:selectedId", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]},{name:"update:checkedIds",description:"",tags:[],type:"[value: string[]]",signature:'(event: "update:checkedIds", value: string[]): void',declarations:[],schema:[{kind:"array",type:"string[]"}]},{name:"openChange",description:"",tags:[],type:"[event: TreeviewOpenChangeEvent]",signature:'(event: "openChange", event: TreeviewOpenChangeEvent): void',declarations:[],schema:[{kind:"object",type:"TreeviewOpenChangeEvent"}]}],slots:[],exposed:[{name:"id",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",type:"TreeviewItemProps[]",description:"",declarations:[],schema:{kind:"array",type:"TreeviewItemProps[]"}},{name:"selectedId",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"selectedPath",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasCheckbox",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"checkedIds",type:"string[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/treeview/Treeview.vue"};const{expect:d,fn:$,userEvent:p,waitFor:$e,within:Ae}=__STORYBOOK_MODULE_TEST__,ge=e=>t=>({components:{Treeview:D},setup:()=>({args:t}),template:`<div style="${e}"><Treeview v-bind="args" aria-label="Arborescence" /></div>`}),Aa={title:"Composants/Treeview/Treeview",component:D,render:ge("min-width: 200px")},M=[{id:"documents",labelText:"Documents",icon:"folder",isOpen:!0,items:[{id:"work",labelText:"Work",icon:"folder",items:[{id:"project-a",labelText:"Project A"},{id:"project-b",labelText:"Project B"}]},{id:"personal",labelText:"Personal",icon:"folder"}]}],Oe=[{id:"home",labelText:"Home",icon:"home"},...M],Be=[{label:"Edit",leftIcon:"edit",hasSeparator:!0,onClick:$()},{label:"Duplicate",leftIcon:"copy"},{label:"Delete",leftIcon:"delete",hasSeparator:!0},{label:"Rename",leftIcon:"edit"}],Re=(e,t)=>e.map(n=>({...n,...t,...n.items&&{items:Re(n.items,t)}})),T=(e,t)=>e.querySelector(`[data-item-id="${t}"]`),I=(e,t,n)=>T(e,t).querySelector(`[data-treeview-focusable="${n}"]`),z={args:{items:[{id:"home",labelText:"Accueil",icon:"home"},{id:"settings",labelText:"Paramètres",icon:"settings"}]}},Pe=e=>[{id:"root",labelText:"Root",icon:"folder",isOpen:!0,items:[{id:"first",labelText:"First (branch/T-shape)",icon:"folder",isOpen:!0,items:[{id:"first-1",labelText:"First-1 (branch)",icon:"folder",isOpen:!0},{id:"first-2",labelText:"First-2 (corner/L-shape)",icon:"folder",isOpen:!0,items:[{id:"first-2-a",labelText:"First-2-a (level 4)",icon:"folder"}]}]},{id:"middle",labelText:"Middle (branch/T-shape)",icon:"folder",isOpen:e,items:[{id:"middle-1",labelText:"Middle-1 (corner/L-shape)",icon:"folder"}]},{id:"last",labelText:"Last (corner/L-shape)",icon:"folder"}]}],j={args:{items:Pe(!0)}},X={args:{items:Oe,isCompact:!0}},J={args:{items:Pe(!1),selectedId:"first-2"}},Q={tags:["!autodocs"],args:{items:Pe(!1),selectedPath:"0-0-1"},play:async({canvasElement:e})=>{await d(T(e,"first-2")).toHaveAttribute("aria-selected","true")}},Z={args:{items:Oe,"onUpdate:selectedId":$()},play:async({args:e,canvasElement:t})=>{await p.click(I(t,"home","content")),await d(T(t,"home")).toHaveAttribute("aria-selected","true"),await p.click(I(t,"documents","content")),await d(T(t,"home")).toHaveAttribute("aria-selected","false"),await d(T(t,"documents")).toHaveAttribute("aria-selected","true"),await d(e["onUpdate:selectedId"]).toHaveBeenLastCalledWith("documents")}},q={args:{items:Re(M,{actionIcon:"more-horiz",actionMenuItems:Be})}},ee={tags:["!autodocs"],args:{...q.args},play:async({canvasElement:e})=>{const t=Ae(document.body),n=I(e,"documents","action");I(e,"documents","content").focus(),await p.keyboard(pe),await d(n).toHaveFocus(),await p.keyboard(B),await $e(()=>d(t.getByRole("menuitem",{name:"Edit"})).toHaveFocus()),await p.keyboard("{Enter}"),await d(Be[0].onClick).toHaveBeenCalledOnce(),await $e(()=>d(t.queryByRole("menu")).not.toBeInTheDocument()),await d(n).toHaveFocus(),await d(T(e,"documents")).toHaveAttribute("aria-selected","false")}},te={args:{items:Re(M,{actionIcon:"info-i"})}},ne={args:{items:[{id:"settings",labelText:"Label",icon:"settings",hasBadge:!0,actionIcon:"more-horiz",actionMenuItems:Be}]}},Ge=e=>[{id:`${e}-a`,labelText:`${e} A`,icon:"folder",isOpen:!0,items:[{id:`${e}-a1`,labelText:`${e} A1`,icon:"folder"},{id:`${e}-a2`,labelText:`${e} A2`,icon:"folder"}]},{id:`${e}-b`,labelText:`${e} B`,icon:"folder",items:[{id:`${e}-b1`,labelText:`${e} B1`,icon:"folder"}]}],ae={args:{items:[]},render:()=>({components:{Treeview:D},setup:()=>({left:Ge("left"),right:Ge("right")}),template:`
      <div style="min-width: 200px">
        <div style="display: flex; gap: 2rem; flex-wrap: wrap">
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Left tree</h3>
            <Treeview :items="left" />
          </div>
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Right tree</h3>
            <Treeview :items="right" />
          </div>
        </div>
      </div>
    `})},ve=[{id:"nesting-1",labelText:"Nesting 1 (check toggles all descendants)",isOpen:!0,items:[{id:"nesting-2a",labelText:"Nesting 2a",isOpen:!0,items:[{id:"nesting-3a",labelText:"Nesting 3a"},{id:"nesting-3b",labelText:"Nesting 3b"}]},{id:"nesting-2b",labelText:"Nesting 2b",isOpen:!0,items:[{id:"nesting-3c",labelText:"Nesting 3c"}]}]}];async function w(e,t){await p.click(I(e,t,"checkbox").querySelector("input"))}function _(e){return["nesting-1","nesting-2a","nesting-3a","nesting-3b","nesting-2b","nesting-3c"].map(t=>{const n=I(e,t,"checkbox"),a=n.querySelector("input"),i=n.getAttribute("aria-checked"),r=a.indeterminate?"mixed":String(a.checked);return i===r?{true:"x",mixed:"-",false:"."}[i]:"!"}).join("")}const ie={args:{items:ve,hasCheckbox:!0}},se={args:{items:ve,hasCheckbox:!0},play:async({canvasElement:e})=>{await w(e,"nesting-3b"),await d(_(e)).toBe("--.x.."),await w(e,"nesting-3c"),await d(_(e)).toBe("--.xxx")}},re={args:{items:ve,hasCheckbox:!0,"onUpdate:checkedIds":$()},play:async({args:e,canvasElement:t})=>{await w(t,"nesting-1"),await d(_(t)).toBe("xxxxxx"),await w(t,"nesting-1"),await d(_(t)).toBe("......"),await d(e["onUpdate:checkedIds"]).toHaveBeenLastCalledWith([]),await w(t,"nesting-3c"),await d(_(t)).toBe("-...xx"),await w(t,"nesting-3a"),await w(t,"nesting-3b"),await d(_(t)).toBe("xxxxxx")}},oe={args:{items:ve,hasCheckbox:!0},play:async({canvasElement:e})=>{await w(e,"nesting-2a"),await d(_(e)).toBe("-xxx.."),await w(e,"nesting-3a"),await w(e,"nesting-3b"),await d(_(e)).toBe("......")}},ke=$(),ce={args:{items:[{id:"folder",labelText:"Folder",icon:"folder",isOpen:!0,actionIcon:"info-i",onActionIconClick:ke,items:[{id:"subfolder",labelText:"Subfolder",icon:"folder",isOpen:!0,actionIcon:"info-i",hasBadge:!0,items:[{id:"file",labelText:"File",icon:"file-copy",actionIcon:"info-i"}]}]}],hasCheckbox:!0,onOpenChange:$()},render:e=>({components:{Treeview:D},setup:()=>({args:e}),template:`
      <div style="min-width: 200px">
        <div style="display: flex; gap: 1rem; min-width: 280px; flex-direction: column">
          <button>Before tree</button>
          <Treeview v-bind="args" />
          <button>After tree</button>
        </div>
      </div>
    `}),play:async({args:e,canvasElement:t})=>{const n=Ae(t),a=(r,s)=>d(I(t,r,s)).toHaveFocus(),i=async(r,s,v)=>{await p.keyboard(r),await a(s,v)};n.getByRole("button",{name:"Before tree"}).focus(),await p.tab(),await a("folder","content"),await i(xe,"subfolder","content"),await i(xe,"file","content"),await i(xe,"file","content"),await i(Fe,"subfolder","content"),await i(Fe,"folder","content"),await p.keyboard(B),await d(T(t,"folder")).toHaveAttribute("aria-selected","true"),await i(He,"folder","chevron"),await p.keyboard(B),await d(T(t,"folder")).toHaveAttribute("aria-expanded","false"),await d(e.onOpenChange).toHaveBeenCalledWith({id:"folder",open:!1}),await p.keyboard(B),await d(T(t,"folder")).toHaveAttribute("aria-expanded","true"),await i(He,"folder","checkbox"),await p.keyboard(B),await d(I(t,"folder","checkbox")).toHaveAttribute("aria-checked","true"),await p.keyboard(pe),await p.keyboard(pe),await i(pe,"folder","action"),ke.mockClear(),await p.keyboard(B),await d(ke).toHaveBeenCalledWith("folder"),await p.tab(),await d(n.getByRole("button",{name:"After tree"})).toHaveFocus(),await p.tab({shift:!0}),await a("folder","content")}},Ne="min-width: 420px; max-height: 520px; overflow: auto",de={args:{items:Sn,selectedId:Jt,hasCheckbox:!0,id:"treeview-disabled-items-scenario"},render:ge(Ne)},le={tags:["!autodocs"],args:{items:Fn,hasCheckbox:!0},render:ge(Ne)},ue={tags:["!autodocs"],args:{items:Ln},render:ge(Ne)},me={tags:["!autodocs"],args:{items:M},render:()=>({components:{Treeview:D},setup:()=>({items:Te(M),navigationData:Oe}),template:`
      <button @click="items = navigationData">Add an item</button>
      <Treeview :items="items" />
    `}),play:async({canvasElement:e})=>{const t=Ae(e).getByRole("button",{name:"Add an item"});await p.click(t),await p.tab(),await d(I(e,"home","content")).toHaveFocus()}};var Ye,Ue,Ve;z.parameters={...z.parameters,docs:{...(Ye=z.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  args: {
    items: [{
      id: "home",
      labelText: "Accueil",
      icon: "home"
    }, {
      id: "settings",
      labelText: "Paramètres",
      icon: "settings"
    }]
  }
}`,...(Ve=(Ue=z.parameters)==null?void 0:Ue.docs)==null?void 0:Ve.source}}};var ze,je,Xe;j.parameters={...j.parameters,docs:{...(ze=j.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    items: createConnectorLinesData(true)
  }
}`,...(Xe=(je=j.parameters)==null?void 0:je.docs)==null?void 0:Xe.source}}};var Je,Qe,Ze;X.parameters={...X.parameters,docs:{...(Je=X.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  args: {
    items: navigationData,
    isCompact: true
  }
}`,...(Ze=(Qe=X.parameters)==null?void 0:Qe.docs)==null?void 0:Ze.source}}};var et,tt,nt;J.parameters={...J.parameters,docs:{...(et=J.parameters)==null?void 0:et.docs,source:{originalSource:`{
  args: {
    items: createConnectorLinesData(false),
    selectedId: "first-2"
  }
}`,...(nt=(tt=J.parameters)==null?void 0:tt.docs)==null?void 0:nt.source}}};var at,it,st;Q.parameters={...Q.parameters,docs:{...(at=Q.parameters)==null?void 0:at.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: createConnectorLinesData(false),
    selectedPath: "0-0-1"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(getItem(canvasElement, "first-2")).toHaveAttribute("aria-selected", "true");
  }
}`,...(st=(it=Q.parameters)==null?void 0:it.docs)==null?void 0:st.source}}};var rt,ot,ct;Z.parameters={...Z.parameters,docs:{...(rt=Z.parameters)==null?void 0:rt.docs,source:{originalSource:`{
  args: {
    items: navigationData,
    "onUpdate:selectedId": fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    await userEvent.click(getPart(canvasElement, "home", "content"));
    await expect(getItem(canvasElement, "home")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(getPart(canvasElement, "documents", "content"));
    await expect(getItem(canvasElement, "home")).toHaveAttribute("aria-selected", "false");
    await expect(getItem(canvasElement, "documents")).toHaveAttribute("aria-selected", "true");
    await expect(args["onUpdate:selectedId"]).toHaveBeenLastCalledWith("documents");
  }
}`,...(ct=(ot=Z.parameters)==null?void 0:ot.docs)==null?void 0:ct.source}}};var dt,lt,ut;q.parameters={...q.parameters,docs:{...(dt=q.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  args: {
    items: withAction(documents, {
      actionIcon: "more-horiz",
      actionMenuItems
    })
  }
}`,...(ut=(lt=q.parameters)==null?void 0:lt.docs)==null?void 0:ut.source}}};var mt,pt,ht;ee.parameters={...ee.parameters,docs:{...(mt=ee.parameters)==null?void 0:mt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...ActionIconDropdown.args
  },
  play: async ({
    canvasElement
  }) => {
    const body = within(document.body);
    const actionButton = getPart(canvasElement, "documents", "action");
    getPart(canvasElement, "documents", "content").focus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await waitFor(() => expect(body.getByRole("menuitem", {
      name: "Edit"
    })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(actionMenuItems[0].onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(actionButton).toHaveFocus();
    await expect(getItem(canvasElement, "documents")).toHaveAttribute("aria-selected", "false");
  }
}`,...(ht=(pt=ee.parameters)==null?void 0:pt.docs)==null?void 0:ht.source}}};var bt,ft,gt;te.parameters={...te.parameters,docs:{...(bt=te.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  args: {
    items: withAction(documents, {
      actionIcon: "info-i"
    })
  }
}`,...(gt=(ft=te.parameters)==null?void 0:ft.docs)==null?void 0:gt.source}}};var vt,yt,wt;ne.parameters={...ne.parameters,docs:{...(vt=ne.parameters)==null?void 0:vt.docs,source:{originalSource:`{
  args: {
    items: [{
      id: "settings",
      labelText: "Label",
      icon: "settings",
      hasBadge: true,
      actionIcon: "more-horiz",
      actionMenuItems
    }]
  }
}`,...(wt=(yt=ne.parameters)==null?void 0:yt.docs)==null?void 0:wt.source}}};var xt,kt,Tt;ae.parameters={...ae.parameters,docs:{...(xt=ae.parameters)==null?void 0:xt.docs,source:{originalSource:`{
  args: {
    items: []
  },
  render: () => ({
    components: {
      Treeview
    },
    setup: () => ({
      left: createSelectionTree("left"),
      right: createSelectionTree("right")
    }),
    template: \`
      <div style="min-width: 200px">
        <div style="display: flex; gap: 2rem; flex-wrap: wrap">
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Left tree</h3>
            <Treeview :items="left" />
          </div>
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Right tree</h3>
            <Treeview :items="right" />
          </div>
        </div>
      </div>
    \`
  })
}`,...(Tt=(kt=ae.parameters)==null?void 0:kt.docs)==null?void 0:Tt.source}}};var It,Ct,Et;ie.parameters={...ie.parameters,docs:{...(It=ie.parameters)==null?void 0:It.docs,source:{originalSource:`{
  args: {
    items: checkboxData,
    hasCheckbox: true
  }
}`,...(Et=(Ct=ie.parameters)==null?void 0:Ct.docs)==null?void 0:Et.source}}};var St,_t,At;se.parameters={...se.parameters,docs:{...(St=se.parameters)==null?void 0:St.docs,source:{originalSource:`{
  args: {
    items: checkboxData,
    hasCheckbox: true
  },
  play: async ({
    canvasElement
  }) => {
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("--.x..");
    await clickCheckbox(canvasElement, "nesting-3c");
    await expect(getCheckboxStates(canvasElement)).toBe("--.xxx");
  }
}`,...(At=(_t=se.parameters)==null?void 0:_t.docs)==null?void 0:At.source}}};var Ot,Bt,Rt;re.parameters={...re.parameters,docs:{...(Ot=re.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
  args: {
    items: checkboxData,
    hasCheckbox: true,
    "onUpdate:checkedIds": fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    await clickCheckbox(canvasElement, "nesting-1");
    await expect(getCheckboxStates(canvasElement)).toBe("xxxxxx");
    await clickCheckbox(canvasElement, "nesting-1");
    await expect(getCheckboxStates(canvasElement)).toBe("......");
    await expect(args["onUpdate:checkedIds"]).toHaveBeenLastCalledWith([]);
    await clickCheckbox(canvasElement, "nesting-3c");
    await expect(getCheckboxStates(canvasElement)).toBe("-...xx");
    await clickCheckbox(canvasElement, "nesting-3a");
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("xxxxxx");
  }
}`,...(Rt=(Bt=re.parameters)==null?void 0:Bt.docs)==null?void 0:Rt.source}}};var Pt,Nt,Dt;oe.parameters={...oe.parameters,docs:{...(Pt=oe.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
  args: {
    items: checkboxData,
    hasCheckbox: true
  },
  play: async ({
    canvasElement
  }) => {
    await clickCheckbox(canvasElement, "nesting-2a");
    await expect(getCheckboxStates(canvasElement)).toBe("-xxx..");
    await clickCheckbox(canvasElement, "nesting-3a");
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("......");
  }
}`,...(Dt=(Nt=oe.parameters)==null?void 0:Nt.docs)==null?void 0:Dt.source}}};var Ft,Ht,Lt;ce.parameters={...ce.parameters,docs:{...(Ft=ce.parameters)==null?void 0:Ft.docs,source:{originalSource:`{
  args: {
    items: [{
      id: "folder",
      labelText: "Folder",
      icon: "folder",
      isOpen: true,
      actionIcon: "info-i",
      onActionIconClick: handleActionClick,
      items: [{
        id: "subfolder",
        labelText: "Subfolder",
        icon: "folder",
        isOpen: true,
        actionIcon: "info-i",
        hasBadge: true,
        items: [{
          id: "file",
          labelText: "File",
          icon: "file-copy",
          actionIcon: "info-i"
        }]
      }]
    }],
    hasCheckbox: true,
    onOpenChange: fn()
  },
  render: args => ({
    components: {
      Treeview
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="min-width: 200px">
        <div style="display: flex; gap: 1rem; min-width: 280px; flex-direction: column">
          <button>Before tree</button>
          <Treeview v-bind="args" />
          <button>After tree</button>
        </div>
      </div>
    \`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const expectFocus = (id: string, part: Parameters<typeof getPart>[2]) => expect(getPart(canvasElement, id, part)).toHaveFocus();
    const pressAndExpect = async (key: string, id: string, part: Parameters<typeof getPart>[2]) => {
      await userEvent.keyboard(key);
      await expectFocus(id, part);
    };
    canvas.getByRole("button", {
      name: "Before tree"
    }).focus();
    await userEvent.tab();
    await expectFocus("folder", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "subfolder", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "file", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "file", "content");
    await pressAndExpect(TESTING_UP_KEY, "subfolder", "content");
    await pressAndExpect(TESTING_UP_KEY, "folder", "content");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-selected", "true");
    await pressAndExpect(TESTING_ARROW_LEFT_KEY, "folder", "chevron");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-expanded", "false");
    await expect(args.onOpenChange).toHaveBeenCalledWith({
      id: "folder",
      open: false
    });
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-expanded", "true");
    await pressAndExpect(TESTING_ARROW_LEFT_KEY, "folder", "checkbox");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getPart(canvasElement, "folder", "checkbox")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await pressAndExpect(TESTING_ARROW_RIGHT_KEY, "folder", "action");
    handleActionClick.mockClear();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(handleActionClick).toHaveBeenCalledWith("folder");
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "After tree"
    })).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    await expectFocus("folder", "content");
  }
}`,...(Lt=(Ht=ce.parameters)==null?void 0:Ht.docs)==null?void 0:Lt.source}}};var qt,Kt,Mt;de.parameters={...de.parameters,docs:{...(qt=de.parameters)==null?void 0:qt.docs,source:{originalSource:`{
  args: {
    items: disabledItemsScenarioData,
    selectedId: disabledItemsScenarioSelectedId,
    hasCheckbox: true,
    id: "treeview-disabled-items-scenario"
  },
  render: renderTreeview(scrollableStyle)
}`,...(Mt=(Kt=de.parameters)==null?void 0:Kt.docs)==null?void 0:Mt.source}}};var Wt,$t,Gt;le.parameters={...le.parameters,docs:{...(Wt=le.parameters)==null?void 0:Wt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: largeExpansionScenarioData,
    hasCheckbox: true
  },
  render: renderTreeview(scrollableStyle)
}`,...(Gt=($t=le.parameters)==null?void 0:$t.docs)==null?void 0:Gt.source}}};var Yt,Ut,Vt;ue.parameters={...ue.parameters,docs:{...(Yt=ue.parameters)==null?void 0:Yt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: largeExpansionNestedScenarioData
  },
  render: renderTreeview(scrollableStyle)
}`,...(Vt=(Ut=ue.parameters)==null?void 0:Ut.docs)==null?void 0:Vt.source}}};var zt,jt,Xt;me.parameters={...me.parameters,docs:{...(zt=me.parameters)==null?void 0:zt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: documents
  },
  render: () => ({
    components: {
      Treeview
    },
    setup: () => ({
      items: ref(documents),
      navigationData
    }),
    template: \`
      <button @click="items = navigationData">Add an item</button>
      <Treeview :items="items" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Add an item"
    });
    await userEvent.click(button);
    await userEvent.tab();
    await expect(getPart(canvasElement, "home", "content")).toHaveFocus();
  }
}`,...(Xt=(jt=me.parameters)==null?void 0:jt.docs)==null?void 0:Xt.source}}};const Oa=["Default","NestedItems","Compact","PreselectedState","PreselectedPath","SelectionExclusive","ActionIconDropdown","ActionMenuInteraction","ActionIconCustomBehavior","WithBadge","SelectionIndependence","CheckboxNesting","CheckboxIndeterminate","CheckboxCascadeChecked","CheckboxCascadeUnchecked","KeyboardNavigation","DisabledItemsScenario","LargeExpansionOverlap","LargeExpansionNestedOverlap","ItemsUpdate"];export{te as ActionIconCustomBehavior,q as ActionIconDropdown,ee as ActionMenuInteraction,re as CheckboxCascadeChecked,oe as CheckboxCascadeUnchecked,se as CheckboxIndeterminate,ie as CheckboxNesting,X as Compact,z as Default,de as DisabledItemsScenario,me as ItemsUpdate,ce as KeyboardNavigation,ue as LargeExpansionNestedOverlap,le as LargeExpansionOverlap,j as NestedItems,Q as PreselectedPath,J as PreselectedState,Z as SelectionExclusive,ae as SelectionIndependence,ne as WithBadge,Oa as __namedExportsOrder,Aa as default};
