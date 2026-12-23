import{T as ft,a as at}from"./keyboard-test.constants-CjCB-RJa.js";import{d as ot,o as w,e as bt,M as yt,a as ht,n as it,b as st,h as lt,p as b,w as vt,A as X,c as q,F as Z,s as It,f as _,j as f,g as kt}from"./iframe-BSBRVPVE.js";import{a as $}from"./log-handlers-Hz0GUguM.js";import{_ as wt}from"./Icon-oAHrElHH.js";import{_ as Bt}from"./Tooltip-Bk2RiaUI.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";const St=e=>e.id??e.name,Ct=e=>{if(e.length<2)return"The component requires at least 2 icon buttons.";if(e.some(n=>n.trim().length===0))return"Icon button IDs must not be empty.";if(new Set(e).size!==e.length)return"Icon button IDs must be unique."},qt=({ids:e,selectedIds:n,selectionMode:t})=>{if(new Set(n).size!==n.length)return"Selected IDs must be unique.";if(n.some(a=>!e.includes(a)))return"Selected IDs must belong to the icon button group.";if(t==="single-strict"&&n.length!==1)return"In single-strict mode, exactly one icon button must be selected.";if(t==="single"&&n.length>1)return"In single mode, at most one icon button must be selected."},Rt=({isControlled:e,selectionMode:n,controlledSelection:t})=>e&&(n==="multiple"?!Array.isArray(t):t!==null&&typeof t!="string")?n==="multiple"?"In multiple mode, selectedIds must be an array.":"In single modes, selectedId must be a string or null.":void 0,Dt=({ids:e,selectedIds:n,selectionMode:t})=>{const a=e.filter(o=>n.includes(o));return t==="multiple"?a:a.length>0?a.slice(0,1):t==="single-strict"?e.slice(0,1):[]},Et=({ids:e,selectedIds:n,clickedId:t,selectionMode:a})=>e.includes(t)?a==="single-strict"?[t]:a==="single"?n.includes(t)?[]:[t]:e.filter(o=>o===t?!n.includes(o):n.includes(o)):[...n],Pt=({isCurrentAndLastActive:e,isDisabled:n,appearance:t})=>n?"var(--border-disabled)":e?"var(--background-default)":t==="neutral"?"var(--border-divider)":"var(--border-brand-default)",Gt=({orientation:e="horizontal",...n})=>{const t=e==="vertical";return{boxSizing:"border-box",zIndex:1,alignSelf:"stretch",backgroundColor:Pt(n),height:t?"1px":"auto",width:t?"auto":"1px"}},rt={"rte-icon-button-group":"_rte-icon-button-group_dpytw_1","rte-icon-button-group__item":"_rte-icon-button-group__item_dpytw_33"},Mt=["data-compact-spacing","data-first","data-last","data-orientation","aria-label","aria-pressed","disabled","data-active","data-appearance","data-is-all-disabled"],dt=ot({__name:"IconButtonGroupItem",props:{name:{},label:{},appearance:{},orientation:{},tooltipPosition:{},isActive:{type:Boolean},isFirst:{type:Boolean},isLast:{type:Boolean},isCompact:{type:Boolean},isDisabled:{type:Boolean},isGroupDisabled:{type:Boolean}},emits:["click"],setup(e,{emit:n}){const t=n;return(a,o)=>(w(),bt(Bt,{label:e.label,"should-focus-trigger":!1,"prevent-opening":e.isDisabled,position:e.tooltipPosition},{default:yt(()=>[ht("button",{class:it(st(rt)["rte-icon-button-group__item"]),type:"button","data-compact-spacing":e.isCompact,"data-first":e.isFirst,"data-last":e.isLast,"data-orientation":e.orientation,"aria-label":e.label,"aria-pressed":e.isActive,disabled:e.isDisabled,"data-active":e.isActive,"data-appearance":e.appearance,"data-is-all-disabled":e.isGroupDisabled,onClick:o[0]||(o[0]=d=>t("click"))},[lt(wt,{name:e.name,size:e.isCompact?20:24,appearance:e.isActive?"filled":"outlined"},null,8,["name","size","appearance"])],10,Mt)]),_:1},8,["label","prevent-opening","position"]))}});dt.__docgenInfo={exportName:"default",displayName:"IconButtonGroupItem",type:1,props:[{name:"name",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:'"neutral" | "brand"',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"orientation",global:!1,description:"",tags:[],required:!0,type:'"horizontal" | "vertical"',declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}},{name:"tooltipPosition",global:!1,description:"",tags:[],required:!0,type:"Position | undefined",declarations:[],schema:{kind:"enum",type:"Position | undefined",schema:["undefined",'"top"','"auto"','"bottom"','"left"','"right"']}},{name:"isActive",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isFirst",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isLast",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isGroupDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"orientation",type:'"horizontal" | "vertical"',description:"",declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}},{name:"appearance",type:'"neutral" | "brand"',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"name",type:"string",description:"",declarations:[],schema:"string"},{name:"isActive",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isDisabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"tooltipPosition",type:"Position | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Position | undefined",schema:["undefined",'"top"','"auto"','"bottom"','"left"','"right"']}},{name:"isLast",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isFirst",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isGroupDisabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonGroup/iconButtonGroupItem/IconButtonGroupItem.vue"};const xt=["data-is-disabled","data-orientation","data-compact-spacing","data-appearance","aria-label"],y=ot({__name:"IconButtonGroup",props:{iconButtons:{},selectionMode:{},selectedId:{},defaultSelectedId:{},selectedIds:{},defaultSelectedIds:{},isDisabled:{type:Boolean},orientation:{default:"horizontal"},tooltipPosition:{default:"top"},isCompact:{type:Boolean},appearance:{default:"brand"},ariaLabel:{}},emits:["update:selectedId","update:selectedIds"],setup(e,{emit:n}){const t=n,a=f(()=>e.selectionMode==="multiple"),o=f(()=>e.iconButtons.map(St)),d=f(()=>a.value?e.selectedIds:e.selectedId),m=f(()=>a.value?e.defaultSelectedIds:e.defaultSelectedId),p=f(()=>d.value!==void 0);function h(l){return l==null?[]:typeof l=="string"?[l]:l}const W=b(h(m.value)),Q=f(()=>Dt({ids:o.value,selectedIds:W.value,selectionMode:e.selectionMode}));vt([o,()=>e.selectionMode],()=>{p.value||(W.value=Q.value)},{immediate:!0});const k=f(()=>p.value?h(d.value):Q.value),F=f(()=>Ct(o.value)??Rt({isControlled:p.value,selectionMode:e.selectionMode,controlledSelection:d.value})??qt({ids:o.value,selectedIds:k.value,selectionMode:e.selectionMode}));X(()=>{p.value&&m.value!==void 0&&$("IconButtonGroup",a.value?"Use selectedIds or defaultSelectedIds, not both. selectedIds takes precedence.":"Use selectedId or defaultSelectedId, not both. selectedId takes precedence.")}),X(()=>{var l;F.value?$("IconButtonGroup",F.value):(l=e.ariaLabel)!=null&&l.trim()||$("IconButtonGroup","Missing required aria-label for accessibility.")});const mt=f(()=>e.orientation==="vertical"&&e.tooltipPosition==="auto"?"left":e.tooltipPosition);function O(l){return k.value.includes(o.value[l])}function pt(l){return Gt({isCurrentAndLastActive:O(l)&&O(l+1),isDisabled:e.isDisabled,appearance:e.appearance,orientation:e.orientation})}function gt(l){const I=Et({ids:o.value,selectedIds:k.value,clickedId:l,selectionMode:e.selectionMode});I.length===k.value.length&&I.every(g=>k.value.includes(g))||(p.value||(W.value=I),a.value?t("update:selectedIds",I):t("update:selectedId",I[0]??null))}return(l,I)=>F.value?_("",!0):(w(),q("div",{key:0,class:it(st(rt)["rte-icon-button-group"]),role:"group","data-is-disabled":e.isDisabled,"data-orientation":e.orientation,"data-compact-spacing":e.isCompact,"data-appearance":e.appearance,"aria-label":e.ariaLabel},[(w(!0),q(Z,null,It(e.iconButtons,(C,g)=>(w(),q(Z,{key:o.value[g]},[lt(dt,{name:C.name,label:C.label,appearance:e.appearance,orientation:e.orientation,"tooltip-position":mt.value,"is-active":O(g),"is-first":g===0,"is-last":g===e.iconButtons.length-1,"is-compact":e.isCompact,"is-disabled":C.isDisabled||e.isDisabled,"is-group-disabled":e.isDisabled,onClick:zt=>gt(o.value[g])},null,8,["name","label","appearance","orientation","tooltip-position","is-active","is-first","is-last","is-compact","is-disabled","is-group-disabled","onClick"]),g<e.iconButtons.length-1?(w(),q("div",{key:0,style:kt(pt(g))},null,4)):_("",!0)],64))),128))],10,xt))}});y.__docgenInfo={exportName:"default",displayName:"IconButtonGroup",type:1,props:[{name:"iconButtons",global:!1,description:"",tags:[],required:!0,type:"IconButtonItem[]",declarations:[],schema:{kind:"array",type:"IconButtonItem[]"}},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:"IconButtonGroupSelectionMode",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}},{name:"selectedId",global:!1,description:"Selected button in the single modes, to bind with `v-model:selected-id`.",tags:[],required:!1,type:"string | null | undefined",declarations:[],schema:{kind:"enum",type:"string | null | undefined",schema:["undefined","null","string"]}},{name:"defaultSelectedId",global:!1,description:"",tags:[],required:!1,type:"string | null | undefined",declarations:[],schema:{kind:"enum",type:"string | null | undefined",schema:["undefined","null","string"]}},{name:"selectedIds",global:!1,description:"Selected buttons in the multiple mode, to bind with `v-model:selected-ids`.",tags:[],required:!1,type:"readonly string[] | undefined",declarations:[],schema:{kind:"enum",type:"readonly string[] | undefined",schema:["undefined",{kind:"array",type:"readonly string[]"}]}},{name:"defaultSelectedIds",global:!1,description:"",tags:[],required:!1,type:"readonly string[] | undefined",declarations:[],schema:{kind:"enum",type:"readonly string[] | undefined",schema:["undefined",{kind:"array",type:"readonly string[]"}]}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:'"horizontal" | "vertical" | undefined',declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical" | undefined',schema:["undefined",'"horizontal"','"vertical"']},default:'"horizontal"'},{name:"tooltipPosition",global:!1,description:"",tags:[],required:!1,type:"Position | undefined",declarations:[],schema:{kind:"enum",type:"Position | undefined",schema:["undefined",'"top"','"auto"','"bottom"','"left"','"right"']},default:'"top"'},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:'"neutral" | "brand" | undefined',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']},default:'"brand"'},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedId",description:"",tags:[],type:"[selectedId: string | null]",signature:'(event: "update:selectedId", selectedId: string | null): void',declarations:[],schema:[{kind:"enum",type:"string | null",schema:["null","string"]}]},{name:"update:selectedIds",description:"",tags:[],type:"[selectedIds: string[]]",signature:'(event: "update:selectedIds", selectedIds: string[]): void',declarations:[],schema:[{kind:"array",type:"string[]"}]}],slots:[],exposed:[{name:"orientation",type:'"horizontal" | "vertical" | undefined',description:"",declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical" | undefined',schema:["undefined",'"horizontal"','"vertical"']}},{name:"appearance",type:'"neutral" | "brand" | undefined',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"selectedId",type:"string | null | undefined",description:"Selected button in the single modes, to bind with `v-model:selected-id`.",declarations:[],schema:{kind:"enum",type:"string | null | undefined",schema:["undefined","null","string"]}},{name:"iconButtons",type:"IconButtonItem[]",description:"",declarations:[],schema:{kind:"array",type:"IconButtonItem[]"}},{name:"selectionMode",type:"IconButtonGroupSelectionMode",description:"",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}},{name:"defaultSelectedId",type:"string | null | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | null | undefined",schema:["undefined","null","string"]}},{name:"selectedIds",type:"readonly string[] | undefined",description:"Selected buttons in the multiple mode, to bind with `v-model:selected-ids`.",declarations:[],schema:{kind:"enum",type:"readonly string[] | undefined",schema:["undefined",{kind:"array",type:"readonly string[]"}]}},{name:"defaultSelectedIds",type:"readonly string[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"readonly string[] | undefined",schema:["undefined",{kind:"array",type:"readonly string[]"}]}},{name:"isDisabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"tooltipPosition",type:"Position | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Position | undefined",schema:["undefined",'"top"','"auto"','"bottom"','"left"','"right"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonGroup/IconButtonGroup.vue"};const{expect:i,fn:Y,userEvent:s,within:u}=__STORYBOOK_MODULE_TEST__,Yt={title:"Composants/IconButtonGroup/IconButtonGroup",component:y,tags:["autodocs"],argTypes:{selectionMode:{control:{type:"radio"},options:["single","single-strict","multiple"]},isDisabled:{control:{type:"boolean"}},isCompact:{control:{type:"boolean"}},appearance:{control:{type:"radio"},options:["brand","neutral"]}}},ct=[{name:"format-align-left",label:"Align Left"},{name:"format-align-center",label:"Align Center"},{name:"format-align-right",label:"Align Right"},{name:"format-align-justify",label:"Align Justify"}],At=[{name:"visibility-show",label:"Read only"},{name:"edit",label:"Edit"}],S=[{name:"mic",label:"Microphone"},{name:"volume-up",label:"Volume"},{name:"video-camera",label:"Video Camera"}],c=e=>u(u(e).getByRole("group")).queryAllByRole("button",{pressed:!0}).map(n=>n.getAttribute("aria-label")),r={args:{iconButtons:At,selectionMode:"single",isDisabled:!1,isCompact:!1,appearance:"brand",ariaLabel:"Icon selection",defaultSelectedId:"visibility-show","onUpdate:selectedId":Y(),"onUpdate:selectedIds":Y()}},v={args:{...r.args,iconButtons:ct,selectionMode:"single-strict",defaultSelectedId:"format-align-left"}},B={args:{...r.args,iconButtons:S,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["mic"]}},R={args:{...r.args,isDisabled:!0},play:async({canvasElement:e,args:n})=>{for(const t of u(e).getAllByRole("button"))await i(t).toBeDisabled(),await s.click(t);await i(n["onUpdate:selectedId"]).not.toHaveBeenCalled()}},j=(e,n)=>({args:{...v.args,iconButtons:ct.map((t,a)=>({...t,isDisabled:a%2===1})),...e},play:async({canvasElement:t})=>{const a=u(t);await i(a.getByRole("button",{name:"Align Center"})).toBeDisabled(),a.getByRole("button",{name:"Align Left"}).focus(),await s.tab(),await i(a.getByRole("button",{name:"Align Right"})).toHaveFocus(),await s.keyboard(at),await i(c(t)).toEqual(n)}}),D=j({selectionMode:"single"},["Align Right"]),E=j({},["Align Right"]),P=j({selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["format-align-left"]},["Align Left","Align Right"]),G={args:{...r.args,orientation:"vertical",tooltipPosition:"left"}},M={args:{...r.args,appearance:"neutral"}},x={args:{...r.args,isCompact:!0}},A={args:{...v.args},render:e=>({components:{IconButtonGroup:y},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        <template v-for="orientation in ['horizontal', 'vertical']" :key="orientation">
          <div v-for="isCompact in [false, true]" :key="isCompact" style="display: flex; height: 240px">
            <IconButtonGroup
              v-bind="args"
              :orientation="orientation"
              :is-compact="isCompact"
              :aria-label="orientation + (isCompact ? ' compact' : ' standard')"
            />
          </div>
        </template>
      </div>
    `}),play:async({canvasElement:e})=>{const n=u(e);for(const t of["horizontal","vertical"])for(const[a,o]of[["standard",40],["compact",32]]){const d=n.getByRole("group",{name:`${t} ${a}`}),{width:m,height:p}=d.getBoundingClientRect(),h=o*4+3;await i([m,p]).toEqual(t==="horizontal"?[h,o]:[o,h])}}};async function J(e,n){const t=console.warn,a=Y();console.warn=a;try{await e(),await i(a).toHaveBeenCalledWith(`[IconButtonGroup] ${n}`)}finally{console.warn=t}}const z={tags:["!autodocs"],args:{...r.args},render:e=>({components:{IconButtonGroup:y},setup:()=>({args:e,ariaLabel:b(e.ariaLabel)}),template:`
      <button type="button" @click="ariaLabel = undefined">Remove group label</button>
      <IconButtonGroup v-bind="args" :aria-label="ariaLabel" />
    `}),play:async({canvasElement:e})=>{const n=u(e);await J(()=>s.click(n.getByRole("button",{name:"Remove group label"})),"Missing required aria-label for accessibility."),await i(n.getByRole("group")).not.toHaveAttribute("aria-label")}},L={tags:["!autodocs"],args:{...v.args},play:async({canvasElement:e})=>{const n=u(e).getAllByRole("button");n[0].focus(),await s.tab(),await i(n[1]).toHaveFocus(),await s.keyboard(ft),await i(c(e)).toEqual(["Align Center"]),await s.keyboard(at),await i(c(e)).toEqual(["Align Center"])}},ut=e=>({tags:["!autodocs"],args:{...r.args,defaultSelectedId:void 0,iconButtons:S},render:n=>({components:{IconButtonGroup:y},setup:()=>{const t=b("mic"),a=b(["mic"]);return{args:n,selectedId:t,selectedIds:a,getProps:d=>{const m=e?["selectedId","selectedIds"]:["defaultSelectedId","defaultSelectedIds"];return d==="multiple"?{[m[1]]:a.value}:{[m[0]]:t.value}},isControlled:e}},template:`
      <IconButtonGroup
        v-for="mode in ['single', 'single-strict', 'multiple']"
        :key="mode"
        v-bind="{ ...args, ...getProps(mode) }"
        :selection-mode="mode"
        :aria-label="mode"
        @update:selected-id="(id) => isControlled && (selectedId = id)"
        @update:selected-ids="(ids) => isControlled && (selectedIds = ids)"
      />
    `}),play:async({canvasElement:n,args:t})=>{const a=d=>u(u(n).getByRole("group",{name:d})).getAllByRole("button"),o=async(d,m)=>{const p=a(d).map(h=>h.getAttribute("aria-pressed")==="true");await i(p).toEqual(m)};await s.click(a("single")[0]),await o("single",[!1,!1,!1]),await i(t["onUpdate:selectedId"]).toHaveBeenLastCalledWith(null),await s.click(a("single")[1]),await o("single",[!1,!0,!1]),await i(t["onUpdate:selectedId"]).toHaveBeenLastCalledWith("volume-up"),await s.click(a("single-strict")[2]),await s.click(a("single-strict")[2]),await o("single-strict",[!1,!1,!0]),await i(t["onUpdate:selectedId"]).toHaveBeenCalledTimes(3),await s.click(a("multiple")[2]),await o("multiple",[!0,!1,!0]),await i(t["onUpdate:selectedIds"]).toHaveBeenLastCalledWith(["mic","video-camera"]),await s.click(a("multiple")[0]),await o("multiple",[!1,!1,!0])}}),U={args:{...r.args,defaultSelectedId:void 0,selectedId:"visibility-show"},render:e=>({components:{IconButtonGroup:y},setup:()=>({args:e,selectedId:b(e.selectedId)}),template:'<IconButtonGroup v-bind="args" v-model:selected-id="selectedId" />'})},V={args:{...r.args}},T=ut(!0),N=ut(!1),H={tags:["!autodocs"],args:{...B.args},render:e=>({components:{IconButtonGroup:y},setup:()=>({args:e,buttons:b(S),mode:b("multiple"),mediaButtons:S}),template:`
      <IconButtonGroup v-bind="args" :icon-buttons="buttons" :selection-mode="mode" />
      <button type="button" @click="buttons = [...buttons].reverse()">Reverse items</button>
      <button type="button" @click="buttons = buttons.slice(1)">Remove first</button>
      <button type="button" @click="buttons = []">Clear items</button>
      <button type="button" @click="buttons = mediaButtons">Restore items</button>
      <button type="button" @click="mode = 'single-strict'">Use strict mode</button>
    `}),play:async({canvasElement:e,args:n})=>{const t=u(e),a=o=>s.click(t.getByRole("button",{name:o}));await a("Volume"),await i(c(e)).toEqual(["Microphone","Volume"]),await a("Reverse items"),await i(c(e)).toEqual(["Volume","Microphone"]),await a("Restore items"),await a("Remove first"),await i(c(e)).toEqual(["Volume"]),await a("Restore items"),await i(c(e)).toEqual(["Volume"]),await J(()=>a("Clear items"),"The component requires at least 2 icon buttons."),await i(t.queryByRole("group")).not.toBeInTheDocument(),await a("Restore items"),await i(c(e)).toEqual([]),await a("Use strict mode"),await i(c(e)).toEqual(["Microphone"]),await i(n["onUpdate:selectedIds"]).toHaveBeenCalledOnce()}},K={tags:["!autodocs"],args:{...r.args,iconButtons:S,defaultSelectedId:void 0,selectedId:"mic"},render:e=>({components:{IconButtonGroup:y},setup:()=>({args:e,selectedId:b("mic")}),template:`
      <IconButtonGroup v-bind="args" :selected-id="selectedId" />
      <button type="button" @click="selectedId = 'volume-up'">Select volume</button>
      <button type="button" @click="selectedId = 'unknown'">Select unknown</button>
    `}),play:async({canvasElement:e,args:n})=>{const t=u(e);await s.click(t.getByRole("button",{name:"Volume"})),await i(n["onUpdate:selectedId"]).toHaveBeenCalledWith("volume-up"),await i(c(e)).toEqual(["Microphone"]),await s.click(t.getByRole("button",{name:"Select volume"})),await i(c(e)).toEqual(["Volume"]),await J(()=>s.click(t.getByRole("button",{name:"Select unknown"})),"Selected IDs must belong to the icon button group."),await i(t.queryByRole("group")).not.toBeInTheDocument()}};var ee,te,ne;r.parameters={...r.parameters,docs:{...(ee=r.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    iconButtons: viewButtons,
    selectionMode: "single",
    isDisabled: false,
    isCompact: false,
    appearance: "brand",
    ariaLabel: "Icon selection",
    defaultSelectedId: "visibility-show",
    "onUpdate:selectedId": fn(),
    "onUpdate:selectedIds": fn()
  }
}`,...(ne=(te=r.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var ae,oe,ie;v.parameters={...v.parameters,docs:{...(ae=v.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: alignButtons,
    selectionMode: "single-strict",
    defaultSelectedId: "format-align-left"
  }
}`,...(ie=(oe=v.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var se,le,re;B.parameters={...B.parameters,docs:{...(se=B.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: mediaButtons,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["mic"]
  }
}`,...(re=(le=B.parameters)==null?void 0:le.docs)==null?void 0:re.source}}};var de,ce,ue;R.parameters={...R.parameters,docs:{...(de=R.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    for (const button of within(canvasElement).getAllByRole("button")) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
    }
    await expect(args["onUpdate:selectedId"]).not.toHaveBeenCalled();
  }
}`,...(ue=(ce=R.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var me,pe,ge;D.parameters={...D.parameters,docs:{...(me=D.parameters)==null?void 0:me.docs,source:{originalSource:`getPartiallyDisabledStory({
  selectionMode: "single"
}, ["Align Right"])`,...(ge=(pe=D.parameters)==null?void 0:pe.docs)==null?void 0:ge.source}}};var fe,be,ye;E.parameters={...E.parameters,docs:{...(fe=E.parameters)==null?void 0:fe.docs,source:{originalSource:'getPartiallyDisabledStory({}, ["Align Right"])',...(ye=(be=E.parameters)==null?void 0:be.docs)==null?void 0:ye.source}}};var he,ve,Ie;P.parameters={...P.parameters,docs:{...(he=P.parameters)==null?void 0:he.docs,source:{originalSource:`getPartiallyDisabledStory({
  selectionMode: "multiple",
  defaultSelectedId: undefined,
  defaultSelectedIds: ["format-align-left"]
}, ["Align Left", "Align Right"])`,...(Ie=(ve=P.parameters)==null?void 0:ve.docs)==null?void 0:Ie.source}}};var ke,we,Be;G.parameters={...G.parameters,docs:{...(ke=G.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: "vertical",
    tooltipPosition: "left"
  }
}`,...(Be=(we=G.parameters)==null?void 0:we.docs)==null?void 0:Be.source}}};var Se,Ce,qe;M.parameters={...M.parameters,docs:{...(Se=M.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  }
}`,...(qe=(Ce=M.parameters)==null?void 0:Ce.docs)==null?void 0:qe.source}}};var Re,De,Ee;x.parameters={...x.parameters,docs:{...(Re=x.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(Ee=(De=x.parameters)==null?void 0:De.docs)==null?void 0:Ee.source}}};var Pe,Ge,Me;A.parameters={...A.parameters,docs:{...(Pe=A.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    ...SingleStrict.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        <template v-for="orientation in ['horizontal', 'vertical']" :key="orientation">
          <div v-for="isCompact in [false, true]" :key="isCompact" style="display: flex; height: 240px">
            <IconButtonGroup
              v-bind="args"
              :orientation="orientation"
              :is-compact="isCompact"
              :aria-label="orientation + (isCompact ? ' compact' : ' standard')"
            />
          </div>
        </template>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const orientation of ["horizontal", "vertical"]) {
      for (const [variant, itemSize] of [["standard", 40] as const, ["compact", 32] as const]) {
        const group = canvas.getByRole("group", {
          name: \`\${orientation} \${variant}\`
        });
        const {
          width,
          height
        } = group.getBoundingClientRect();
        const length = itemSize * 4 + 3;
        await expect([width, height]).toEqual(orientation === "horizontal" ? [length, itemSize] : [itemSize, length]);
      }
    }
  }
}`,...(Me=(Ge=A.parameters)==null?void 0:Ge.docs)==null?void 0:Me.source}}};var xe,Ae,ze;z.parameters={...z.parameters,docs:{...(xe=z.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      ariaLabel: ref(args.ariaLabel)
    }),
    template: \`
      <button type="button" @click="ariaLabel = undefined">Remove group label</button>
      <IconButtonGroup v-bind="args" :aria-label="ariaLabel" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expectWarningDuring(() => userEvent.click(canvas.getByRole("button", {
      name: "Remove group label"
    })), "Missing required aria-label for accessibility.");
    await expect(canvas.getByRole("group")).not.toHaveAttribute("aria-label");
  }
}`,...(ze=(Ae=z.parameters)==null?void 0:Ae.docs)==null?void 0:ze.source}}};var Le,Ue,Ve;L.parameters={...L.parameters,docs:{...(Le=L.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...SingleStrict.args
  },
  play: async ({
    canvasElement
  }) => {
    const buttons = within(canvasElement).getAllByRole("button");
    buttons[0].focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
  }
}`,...(Ve=(Ue=L.parameters)==null?void 0:Ue.docs)==null?void 0:Ve.source}}};var Te,Ne,He;U.parameters={...U.parameters,docs:{...(Te=U.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    defaultSelectedId: undefined,
    selectedId: "visibility-show"
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      selectedId: ref(args.selectedId)
    }),
    template: \`<IconButtonGroup v-bind="args" v-model:selected-id="selectedId" />\`
  })
}`,...(He=(Ne=U.parameters)==null?void 0:Ne.docs)==null?void 0:He.source}}};var Ke,We,Fe;V.parameters={...V.parameters,docs:{...(Ke=V.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  args: {
    ...Default.args
  }
}`,...(Fe=(We=V.parameters)==null?void 0:We.docs)==null?void 0:Fe.source}}};var Oe,$e,Ye;T.parameters={...T.parameters,docs:{...(Oe=T.parameters)==null?void 0:Oe.docs,source:{originalSource:"getSelectionStory(true)",...(Ye=($e=T.parameters)==null?void 0:$e.docs)==null?void 0:Ye.source}}};var je,Je,Qe;N.parameters={...N.parameters,docs:{...(je=N.parameters)==null?void 0:je.docs,source:{originalSource:"getSelectionStory(false)",...(Qe=(Je=N.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Xe,Ze,_e;H.parameters={...H.parameters,docs:{...(Xe=H.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Multiple.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      buttons: ref(mediaButtons),
      mode: ref("multiple"),
      mediaButtons
    }),
    template: \`
      <IconButtonGroup v-bind="args" :icon-buttons="buttons" :selection-mode="mode" />
      <button type="button" @click="buttons = [...buttons].reverse()">Reverse items</button>
      <button type="button" @click="buttons = buttons.slice(1)">Remove first</button>
      <button type="button" @click="buttons = []">Clear items</button>
      <button type="button" @click="buttons = mediaButtons">Restore items</button>
      <button type="button" @click="mode = 'single-strict'">Use strict mode</button>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const click = (name: string) => userEvent.click(canvas.getByRole("button", {
      name
    }));
    await click("Volume");
    await expect(getPressed(canvasElement)).toEqual(["Microphone", "Volume"]);
    await click("Reverse items");
    await expect(getPressed(canvasElement)).toEqual(["Volume", "Microphone"]);
    await click("Restore items");
    await click("Remove first");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await expectWarningDuring(() => click("Clear items"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual([]);
    await click("Use strict mode");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);
    await expect(args["onUpdate:selectedIds"]).toHaveBeenCalledOnce();
  }
}`,...(_e=(Ze=H.parameters)==null?void 0:Ze.docs)==null?void 0:_e.source}}};var et,tt,nt;K.parameters={...K.parameters,docs:{...(et=K.parameters)==null?void 0:et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    iconButtons: mediaButtons,
    defaultSelectedId: undefined,
    selectedId: "mic"
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      selectedId: ref<string | null>("mic")
    }),
    template: \`
      <IconButtonGroup v-bind="args" :selected-id="selectedId" />
      <button type="button" @click="selectedId = 'volume-up'">Select volume</button>
      <button type="button" @click="selectedId = 'unknown'">Select unknown</button>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    // The parent does not follow the event: nothing changes.
    await userEvent.click(canvas.getByRole("button", {
      name: "Volume"
    }));
    await expect(args["onUpdate:selectedId"]).toHaveBeenCalledWith("volume-up");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);
    await userEvent.click(canvas.getByRole("button", {
      name: "Select volume"
    }));
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await expectWarningDuring(() => userEvent.click(canvas.getByRole("button", {
      name: "Select unknown"
    })), "Selected IDs must belong to the icon button group.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
  }
}`,...(nt=(tt=K.parameters)==null?void 0:tt.docs)==null?void 0:nt.source}}};const jt=["Default","SingleStrict","Multiple","Disabled","PartiallyDisabled","PartiallyDisabledSingleStrict","PartiallyDisabledMultiple","Vertical","Neutral","Compact","LayoutVariants","MissingGroupLabel","KeyboardInteraction","Controlled","Uncontrolled","ControlledKeyboardInteraction","UncontrolledKeyboardInteraction","ListUpdates","ControlledUpdates"];export{x as Compact,U as Controlled,T as ControlledKeyboardInteraction,K as ControlledUpdates,r as Default,R as Disabled,L as KeyboardInteraction,A as LayoutVariants,H as ListUpdates,z as MissingGroupLabel,B as Multiple,M as Neutral,D as PartiallyDisabled,P as PartiallyDisabledMultiple,E as PartiallyDisabledSingleStrict,v as SingleStrict,V as Uncontrolled,N as UncontrolledKeyboardInteraction,G as Vertical,jt as __namedExportsOrder,Yt as default};
