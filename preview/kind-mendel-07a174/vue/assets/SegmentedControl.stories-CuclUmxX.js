import{f as Ke,T as ze,a as We,g as G}from"./keyboard-test.constants-CjCB-RJa.js";import{d as Le,o as m,c as D,n as p,b as c,a as W,e as H,f as P,t as Pe,j as N,u as Ve,v as Ye,g as Ge,F as $e,s as je,i as Me,p as h,k as _e,m as Ue}from"./iframe-BSBRVPVE.js";import{e as Je}from"./testing.utils-DWJWtQDP.js";import{S as Qe,E as Xe,A as $,b as j}from"./keyboard.constants-CQQ7178-.js";import{u as Ze,t as en}from"./useSelectedIndicator-B0EnJmkM.js";import{_ as nn,s as an}from"./Badge-zPrvGY8W.js";import{g as tn}from"./accessibility.utils-CQrSvvLg.js";import{_ as M}from"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";function sn(e,n){return n===2?e===0?"left":"right":e===0?"left":e===n-1?"right":"middle"}function on({segmentId:e,selectedSegmentId:n,focusedSegmentId:a,fallbackTabStopSegmentId:t}){const l=a??n??t;return l&&l===e?0:-1}function dn(e,n){const a=e<n.length-1?e+1:0;n[a].focus()}function rn(e,n){const a=e>0?e-1:n.length-1;n[a].focus()}function cn(e){if(e.length<=1||e.length>3)return console.warn("SegmentedControl: 'options' should have 2 or 3 items."),!1;const n=e.filter(t=>t.icon).length;if(n>0&&n<e.length)return console.warn("SegmentedControl: All options must either have an icon or none."),!1;const a=e.find(t=>!t.labelText&&!t.icon);return a?(console.warn(`SegmentedControl: segment "${a.id}" must define labelText or icon.`),!1):!0}const ln="_segment_1mjo4_1",f={"segmented-control":"_segmented-control_1mjo4_1","segment-selected-indicator":"_segment-selected-indicator_1mjo4_16","segment-container":"_segment-container_1mjo4_36","segment-label":"_segment-label_1mjo4_66",segment:ln,"segment-content":"_segment-content_1mjo4_72","selected-icon":"_selected-icon_1mjo4_76"},un=["data-position","data-appearance","data-compact-spacing"],mn=["id","aria-checked","aria-label","data-segment-type","data-selected","data-compact-spacing","tabindex"],Fe=Le({__name:"Segment",props:{tabIndex:{},id:{},position:{},labelText:{},icon:{},ariaLabel:{},isSelected:{type:Boolean},appearance:{},isCompact:{type:Boolean},showBadge:{type:Boolean},badgeCount:{},badgeContent:{},badgeIcon:{},badgeType:{},badgeSize:{}},emits:["click","focus"],setup(e,{emit:n}){const a=n,t=N(()=>e.isCompact?20:24),l=N(()=>an({showBadge:!!e.showBadge,badgeContent:e.badgeContent,badgeCount:e.badgeCount,badgeIcon:e.badgeIcon})),u=N(()=>tn({id:e.id,ariaLabel:e.ariaLabel,labelText:e.labelText,icon:e.icon,showBadge:e.showBadge,badgeCount:e.badgeCount,badgeContent:e.badgeContent,badgeIcon:e.badgeIcon}));return(b,y)=>(m(),D("div",{class:p(c(f)["segment-container"]),"data-position":e.position,"data-appearance":e.appearance,"data-compact-spacing":e.isCompact},[W("div",{id:e.id,role:"radio","aria-checked":e.isSelected,"aria-label":u.value,class:p(c(f).segment),"data-segment-type":e.icon?"icon":"label","data-selected":e.isSelected,"data-compact-spacing":e.isCompact,tabindex:e.tabIndex,onClick:y[0]||(y[0]=S=>a("click")),onFocus:y[1]||(y[1]=S=>a("focus"))},[e.isSelected?(m(),H(M,{key:0,name:"check-small",appearance:"filled",size:t.value,class:p(c(f)["selected-icon"]),"data-compact-spacing":e.isCompact},null,8,["size","class","data-compact-spacing"])):P("",!0),W("div",{class:p(c(f)["segment-content"])},[e.icon?(m(),H(M,{key:0,name:e.icon,appearance:e.isSelected?"filled":"outlined",size:t.value},null,8,["name","appearance","size"])):(m(),D("span",{key:1,class:p(c(f)["segment-label"])},Pe(e.labelText),3))],2),l.value?(m(),H(nn,{key:1,count:e.badgeCount,content:e.badgeContent,icon:e.badgeIcon,"badge-type":e.badgeType,size:e.badgeSize},null,8,["count","content","icon","badge-type","size"])):P("",!0)],42,mn)],10,un))}});Fe.__docgenInfo={exportName:"default",displayName:"Segment",type:1,props:[{name:"tabIndex",global:!1,description:"",tags:[],required:!0,type:"0 | -1",declarations:[],schema:{kind:"enum",type:"0 | -1",schema:["0","-1"]}},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"position",global:!1,description:"",tags:[],required:!0,type:'"left" | "right" | "middle"',declarations:[],schema:{kind:"enum",type:'"left" | "right" | "middle"',schema:['"left"','"right"','"middle"']}},{name:"labelText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isSelected",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:'"neutral" | "brand" | undefined',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showBadge",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent | undefined",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']}},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType | undefined",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']}},{name:"badgeSize",global:!1,description:"",tags:[],required:!1,type:"BadgeSize | undefined",declarations:[],schema:{kind:"enum",type:"BadgeSize | undefined",schema:["undefined",'"s"','"m"','"l"','"xs"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]},{name:"focus",description:"",tags:[],type:"[]",signature:'(event: "focus"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"appearance",type:'"neutral" | "brand" | undefined',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']}},{name:"showBadge",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"badgeSize",type:"BadgeSize | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeSize | undefined",schema:["undefined",'"s"','"m"','"l"','"xs"']}},{name:"icon",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeCount",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",type:"BadgeContent | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",type:"BadgeType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"position",type:'"left" | "right" | "middle"',description:"",declarations:[],schema:{kind:"enum",type:'"left" | "right" | "middle"',schema:['"left"','"right"','"middle"']}},{name:"labelText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isSelected",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"tabIndex",type:"0 | -1",description:"",declarations:[],schema:{kind:"enum",type:"0 | -1",schema:["0","-1"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/segmentedControl/Segment.vue"};const gn=["data-compact-spacing","data-number-of-segments"],pn=["data-compact-spacing","data-initial-animation-disabled"],v=Le({__name:"SegmentedControl",props:Me({options:{},appearance:{default:"brand"},isCompact:{type:Boolean}},{selectedSegment:{},selectedSegmentModifiers:{}}),emits:["update:selectedSegment"],setup(e){const n=Ve(e,"selectedSegment"),a=N(()=>cn(e.options)),t=_e("container"),{indicator:l}=Ze(t,()=>n.value,()=>"center"),u=h(!0);Ye(()=>{requestAnimationFrame(()=>{u.value=!1})});const b=h(null);function y(i){var g;(g=t.value)!=null&&g.contains(i.relatedTarget)||(b.value=null)}function S(i){i!==n.value&&(n.value=i)}function Ne(i){var C;const g=Array.from(((C=t.value)==null?void 0:C.querySelectorAll("[role='radio']"))??[]),d=g.indexOf(i.target);d===-1||![Qe,Xe,$,j].includes(i.key)||(i.preventDefault(),i.key===j?dn(d,g):i.key===$?rn(d,g):S(e.options[d].id))}return(i,g)=>a.value?(m(),D("div",{key:0,ref_key:"container",ref:t,role:"radiogroup",class:p(c(f)["segmented-control"]),"data-compact-spacing":e.isCompact,"data-number-of-segments":e.options.length,onFocusout:y,onKeydown:Ne},[W("span",{class:p(c(f)["segment-selected-indicator"]),"data-compact-spacing":e.isCompact,"data-initial-animation-disabled":u.value,style:Ge(c(en)(c(l)))},null,14,pn),(m(!0),D($e,null,je(e.options,(d,C)=>(m(),H(Fe,Ue({key:d.id},{ref_for:!0},d,{position:c(sn)(C,e.options.length),"is-selected":d.id===n.value,appearance:e.appearance,"is-compact":e.isCompact,"tab-index":c(on)({segmentId:d.id,selectedSegmentId:n.value,focusedSegmentId:b.value,fallbackTabStopSegmentId:e.options[0].id}),onClick:De=>S(d.id),onFocus:De=>b.value=d.id}),null,16,["position","is-selected","appearance","is-compact","tab-index","onClick","onFocus"]))),128))],42,gn)):P("",!0)}});v.__docgenInfo={exportName:"default",displayName:"SegmentedControl",type:1,props:[{name:"appearance",global:!1,description:"",tags:[],required:!1,type:'"neutral" | "brand" | undefined',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']},default:'"brand"'},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"options",global:!1,description:"",tags:[],required:!0,type:"SegmentOptions<string>[]",declarations:[],schema:{kind:"array",type:"SegmentOptions<string>[]"}},{name:"selectedSegment",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedSegment",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:selectedSegment", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]}],slots:[],exposed:[{name:"appearance",type:'"neutral" | "brand" | undefined',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand" | undefined',schema:["undefined",'"neutral"','"brand"']}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"options",type:"SegmentOptions<string>[]",description:"",declarations:[],schema:{kind:"array",type:"SegmentOptions<string>[]"}},{name:"selectedSegment",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/segmentedControl/SegmentedControl.vue"};const{expect:o,fn,userEvent:r,within:K}=__STORYBOOK_MODULE_TEST__,xn={title:"Composants/SegmentedControl/SegmentedControl",component:v,tags:["autodocs"],argTypes:{options:{control:{type:"object"}},appearance:{control:"select",options:["brand","neutral"]},isCompact:{control:"boolean"}}},V=[{labelText:"Option 1",id:"option1"},{labelText:"Option 2",id:"option2"},{labelText:"Option 3",id:"option3"}],k=(e="420px")=>n=>({components:{SegmentedControl:v},setup:()=>({args:n,selected:h(n.options[0].id)}),template:`
      <div style="width: ${e}">
        <SegmentedControl v-bind="args" v-model:selected-segment="selected" aria-label="Affichage" />
      </div>
    `}),He=e=>({components:{SegmentedControl:v},setup:()=>({args:e,selected:h("option1")}),template:`
    <div style="width: 420px; display: flex; gap: 20px; flex-direction: column">
      <SegmentedControl v-bind="args" v-model:selected-segment="selected" />
      <SegmentedControl v-bind="args" v-model:selected-segment="selected" appearance="neutral" />
    </div>
  `}),s={args:{options:V,appearance:"brand",isCompact:!1},render:k()},w={args:{...s.args,options:[{labelText:"Jour",id:"day"},{labelText:"Semaine en cours",id:"current-week"},{labelText:"Historique des consommations",id:"consumption-history"}]},render:k()},T={tags:["!autodocs"],args:{...s.args,"onUpdate:selectedSegment":fn()},render:e=>({components:{SegmentedControl:v},setup:()=>({args:e,selected:h("option1")}),template:`
      <div style="display: flex; flex-direction: column; gap: 8px; width: 420px">
        <button type="button">Before control</button>
        <SegmentedControl v-bind="args" v-model:selected-segment="selected" />
        <button type="button">After control</button>
      </div>
    `}),play:async({args:e,canvasElement:n})=>{const a=K(n),t=a.getByRole("button",{name:"Before control"}),[l,u,b]=a.getAllByRole("radio");t.focus(),await r.tab(),await o(l).toHaveFocus(),await r.tab(),await o(a.getByRole("button",{name:"After control"})).toHaveFocus(),await r.tab({shift:!0}),await o(l).toHaveFocus(),await r.keyboard(Ke),await o(u).toHaveFocus(),await o(u).toHaveAttribute("aria-checked","false"),await r.keyboard(ze),await o(u).toHaveAttribute("aria-checked","true"),await r.keyboard(We),await o(e["onUpdate:selectedSegment"]).toHaveBeenCalledOnce(),await r.keyboard(G),await r.keyboard(G),await o(b).toHaveFocus(),t.focus(),await r.tab(),await o(u).toHaveFocus()}},x={tags:["!autodocs"],args:s.args,render:s.render,play:async({canvasElement:e})=>{const n=K(e).getAllByRole("radio");await r.click(n[2]),await o(n[2]).toHaveFocus(),await r.tab(),await o(e).not.toContainElement(document.activeElement)}},E={args:{...s.args},render:He},B={args:{...s.args,isCompact:!0},render:He},A={args:{...s.args,options:V.slice(0,2)},render:k()},I={args:{...s.args,options:[{id:"agenda",icon:"view-agenda",labelText:"Vue agenda"},{id:"column",icon:"view-column",labelText:"Vue colonne"},{id:"grid",icon:"view-grid",labelText:"Vue grille"}]},render:k()},z=(e,n)=>({args:{...s.args,options:[{labelText:"Option 1",id:"option1",...e.icon&&{icon:"view-agenda"}},{id:"option2",showBadge:!0,badgeType:"indicator",...e}]},render:k("380px"),play:async({canvasElement:a})=>{await o(K(a).getAllByRole("radio")[1]).toHaveAttribute("aria-label",n)}}),Y={badgeContent:"number",badgeCount:5},O=z({labelText:"Option 2",...Y},"Option 2, 5"),R=z({labelText:"Option 2",ariaLabel:"3 nouvelles alertes",...Y},"3 nouvelles alertes"),q=z({labelText:"Alertes",badgeContent:"empty"},"Alertes. Notification"),L={...z({icon:"view-column",ariaLabel:"Colonnes",...Y},"Colonnes. Notifications, 5"),tags:["!autodocs"]},F={tags:["!autodocs"],args:{...s.args,options:V.slice(0,1)},beforeEach:Je("SegmentedControl: 'options' should have 2 or 3 items."),play:async({canvasElement:e})=>{await o(K(e).queryByRole("radiogroup")).not.toBeInTheDocument()}};var _,U,J;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    options: defaultOptions,
    appearance: "brand",
    isCompact: false
  },
  render: renderControl()
}`,...(J=(U=s.parameters)==null?void 0:U.docs)==null?void 0:J.source}}};var Q,X,Z;w.parameters={...w.parameters,docs:{...(Q=w.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    options: [{
      labelText: "Jour",
      id: "day"
    }, {
      labelText: "Semaine en cours",
      id: "current-week"
    }, {
      labelText: "Historique des consommations",
      id: "consumption-history"
    }]
  },
  render: renderControl()
}`,...(Z=(X=w.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ne,ae;T.parameters={...T.parameters,docs:{...(ee=T.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    "onUpdate:selectedSegment": fn()
  },
  render: args => ({
    components: {
      SegmentedControl
    },
    setup: () => ({
      args,
      selected: ref("option1")
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px; width: 420px">
        <button type="button">Before control</button>
        <SegmentedControl v-bind="args" v-model:selected-segment="selected" />
        <button type="button">After control</button>
      </div>
    \`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const beforeControl = canvas.getByRole("button", {
      name: "Before control"
    });
    const [first, second, third] = canvas.getAllByRole("radio");
    beforeControl.focus();
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "After control"
    })).toHaveFocus();

    // The arrow keys move the focus, Space and Enter select.
    await userEvent.tab({
      shift: true
    });
    await expect(first).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(second).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(args["onUpdate:selectedSegment"]).toHaveBeenCalledOnce();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await expect(third).toHaveFocus();

    // The selected segment is the one that receives the focus from outside.
    beforeControl.focus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
  }
}`,...(ae=(ne=T.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var te,se,oe;x.parameters={...x.parameters,docs:{...(te=x.parameters)==null?void 0:te.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: Default.args,
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const segments = within(canvasElement).getAllByRole("radio");
    await userEvent.click(segments[2]);
    await expect(segments[2]).toHaveFocus();
    await userEvent.tab();
    await expect(canvasElement).not.toContainElement(document.activeElement as HTMLElement);
  }
}`,...(oe=(se=x.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,de,re;E.parameters={...E.parameters,docs:{...(ie=E.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderAppearances
}`,...(re=(de=E.parameters)==null?void 0:de.docs)==null?void 0:re.source}}};var ce,le,ue;B.parameters={...B.parameters,docs:{...(ce=B.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  },
  render: renderAppearances
}`,...(ue=(le=B.parameters)==null?void 0:le.docs)==null?void 0:ue.source}}};var me,ge,pe;A.parameters={...A.parameters,docs:{...(me=A.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    options: defaultOptions.slice(0, 2)
  },
  render: renderControl()
}`,...(pe=(ge=A.parameters)==null?void 0:ge.docs)==null?void 0:pe.source}}};var fe,be,ye;I.parameters={...I.parameters,docs:{...(fe=I.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    options: [{
      id: "agenda",
      icon: "view-agenda",
      labelText: "Vue agenda"
    }, {
      id: "column",
      icon: "view-column",
      labelText: "Vue colonne"
    }, {
      id: "grid",
      icon: "view-grid",
      labelText: "Vue grille"
    }]
  },
  render: renderControl()
}`,...(ye=(be=I.parameters)==null?void 0:be.docs)==null?void 0:ye.source}}};var he,ve,ke;O.parameters={...O.parameters,docs:{...(he=O.parameters)==null?void 0:he.docs,source:{originalSource:`getBadgeStory({
  labelText: "Option 2",
  ...numberBadge
}, "Option 2, 5")`,...(ke=(ve=O.parameters)==null?void 0:ve.docs)==null?void 0:ke.source}}};var Se,Ce,we;R.parameters={...R.parameters,docs:{...(Se=R.parameters)==null?void 0:Se.docs,source:{originalSource:`getBadgeStory({
  labelText: "Option 2",
  ariaLabel: "3 nouvelles alertes",
  ...numberBadge
}, "3 nouvelles alertes")`,...(we=(Ce=R.parameters)==null?void 0:Ce.docs)==null?void 0:we.source}}};var Te,xe,Ee;q.parameters={...q.parameters,docs:{...(Te=q.parameters)==null?void 0:Te.docs,source:{originalSource:`getBadgeStory({
  labelText: "Alertes",
  badgeContent: "empty"
}, "Alertes. Notification")`,...(Ee=(xe=q.parameters)==null?void 0:xe.docs)==null?void 0:Ee.source}}};var Be,Ae,Ie;L.parameters={...L.parameters,docs:{...(Be=L.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  ...getBadgeStory({
    icon: "view-column",
    ariaLabel: "Colonnes",
    ...numberBadge
  }, "Colonnes. Notifications, 5"),
  tags: ["!autodocs"]
}`,...(Ie=(Ae=L.parameters)==null?void 0:Ae.docs)==null?void 0:Ie.source}}};var Oe,Re,qe;F.parameters={...F.parameters,docs:{...(Oe=F.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    options: defaultOptions.slice(0, 1)
  },
  beforeEach: expectLogWarn("SegmentedControl: 'options' should have 2 or 3 items."),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("radiogroup")).not.toBeInTheDocument();
  }
}`,...(qe=(Re=F.parameters)==null?void 0:Re.docs)==null?void 0:qe.source}}};const En=["Default","DifferentLabelTextLengths","KeyboardInteraction","TabExitEndOfPage","Appearance","CompactSpacing","TwoOptions","Icons","WithBadge","WithBadgeCustomAriaLabel","WithBadgeEmptyDefaultAriaLabel","IconOnlyWithBadge","InvalidOptions"];export{E as Appearance,B as CompactSpacing,s as Default,w as DifferentLabelTextLengths,L as IconOnlyWithBadge,I as Icons,F as InvalidOptions,T as KeyboardInteraction,x as TabExitEndOfPage,A as TwoOptions,O as WithBadge,R as WithBadgeCustomAriaLabel,q as WithBadgeEmptyDefaultAriaLabel,En as __namedExportsOrder,xn as default};
