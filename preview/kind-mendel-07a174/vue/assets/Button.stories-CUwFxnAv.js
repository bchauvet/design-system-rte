import{_ as _e,f as ze}from"./Badge-Bz5HvOlH.js";import{_ as G,R as Ae,T as He}from"./Icon-CBaHbhAx.js";import{d as Ie,c as H,n as qe,g as Pe,a as Fe,u as De,b as O,o as l,w as Le,e as i,m as Ge,f as o,h as F,i as D,t as q,j as u,F as f,k,l as Oe}from"./iframe-BNmAEvck.js";import"./preload-helper-Dp1pzeXC.js";const Me=" ",Ve="Enter",Ke=`{${Me}}`,$e=`{${Ve}}`,C={appearance:"brand",hierarchy:"primary",isCritical:!1,isReversed:!1};function xe(e){const{appearance:a,hierarchy:c,isCritical:n,isReversed:s}=e;return{appearance:a??C.appearance,hierarchy:c??C.hierarchy,isCritical:n??C.isCritical,isReversed:s??C.isReversed}}xe.__docgenInfo={exportName:"resolveButtonStyle",displayName:"resolveButtonStyle",type:2,props:[{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"ButtonAppearance",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"brand"','"neutral"']}},{name:"hierarchy",global:!1,description:"",tags:[],required:!1,type:"ButtonHierarchy",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy",schema:['"primary"','"secondary"','"text"','"transparent"']}},{name:"isCritical",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isReversed",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/button/common/button-style.utils.ts"};const M={s:16,m:20,l:24},Ue={s:"m",m:"m",l:"l"},We="_button_pmp2y_1",Ye="_label_pmp2y_227",T={button:We,label:Ye},je=["type","disabled","data-size","data-appearance","data-hierarchy","data-critical","data-reversed"],Ze=["data-size"],h=Ie({inheritAttrs:!1,__name:"Button",props:{type:{default:"button"},label:{},appearance:{},hierarchy:{},isCritical:{type:Boolean},isReversed:{type:Boolean},size:{default:"m"},disabled:{type:Boolean},iconPosition:{default:"left"},icon:{},iconAppearance:{},badgeCount:{},badgeContent:{},badgeIcon:{},badgeType:{}},emits:["click"],setup(e,{expose:a,emit:c}){const n=c,s=De("element");a({element:s});const t=(v,{slots:y})=>{var B;return(B=y.default)==null?void 0:B.call(y)},p=O(()=>xe({appearance:e.appearance,hierarchy:e.hierarchy,isCritical:e.isCritical,isReversed:e.isReversed})),L=O(()=>{const v=e.badgeContent==="number"&&!!e.badgeCount&&e.badgeCount>0,y=e.badgeContent==="icon"&&!!e.badgeIcon;return!v&&!y?null:{badgeType:e.badgeType,size:Ue[e.size],content:e.size==="s"?"empty":e.badgeContent,count:e.badgeCount,icon:e.badgeIcon}});return(v,y)=>(l(),H(Fe(L.value?_e:t),qe(Pe(L.value)),{default:Le(()=>[i("button",Ge({ref_key:"element",ref:s,type:e.type,disabled:e.disabled,class:o(T).button,"data-size":e.size,"data-appearance":p.value.appearance,"data-hierarchy":p.value.hierarchy,"data-critical":String(p.value.isCritical),"data-reversed":String(p.value.isReversed)},v.$attrs,{onClick:y[0]||(y[0]=B=>n("click",B))}),[e.icon&&e.iconPosition==="left"?(l(),H(G,{key:0,name:e.icon,size:o(M)[e.size],class:F(o(T).icon),appearance:e.iconAppearance},null,8,["name","size","class","appearance"])):D("",!0),i("span",{"data-size":e.size,class:F(o(T).label)},q(e.label),11,Ze),e.icon&&e.iconPosition==="right"?(l(),H(G,{key:1,name:e.icon,size:o(M)[e.size],class:F(o(T).icon),appearance:e.iconAppearance},null,8,["name","size","class","appearance"])):D("",!0)],16,je)]),_:1},16))}});h.__docgenInfo={exportName:"default",displayName:"Button",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"ButtonType",declarations:[],schema:{kind:"enum",type:"ButtonType",schema:['"reset"','"submit"','"button"']},default:'"button"'},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"ButtonAppearance",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"brand"','"neutral"']}},{name:"hierarchy",global:!1,description:"",tags:[],required:!1,type:"ButtonHierarchy",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy",schema:['"primary"','"secondary"','"text"','"transparent"']}},{name:"isCritical",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isReversed",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"size",global:!1,description:"",tags:[],required:!1,type:"ButtonSize",declarations:[],schema:{kind:"enum",type:"ButtonSize",schema:['"s"','"m"','"l"']},default:'"m"'},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconPosition",global:!1,description:"",tags:[],required:!1,type:"ButtonIconPosition",declarations:[],schema:{kind:"enum",type:"ButtonIconPosition",schema:['"left"','"right"']},default:'"left"'},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"iconAppearance",global:!1,description:"",tags:[],required:!1,type:"ButtonIconAppearance",declarations:[],schema:{kind:"enum",type:"ButtonIconAppearance",schema:['"outlined"','"filled"']}},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"brand"','"neutral"','"indicator"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[event: MouseEvent]",signature:'(event: "click", event: MouseEvent): void',declarations:[],schema:[{kind:"object",type:"MouseEvent"}]}],slots:[],exposed:[{name:"type",type:"ButtonType",description:"",declarations:[],schema:{kind:"enum",type:"ButtonType",schema:['"reset"','"submit"','"button"']}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"appearance",type:"ButtonAppearance",description:"",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"brand"','"neutral"']}},{name:"hierarchy",type:"ButtonHierarchy",description:"",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy",schema:['"primary"','"secondary"','"text"','"transparent"']}},{name:"isCritical",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isReversed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"size",type:"ButtonSize",description:"",declarations:[],schema:{kind:"enum",type:"ButtonSize",schema:['"s"','"m"','"l"']}},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconPosition",type:"ButtonIconPosition",description:"",declarations:[],schema:{kind:"enum",type:"ButtonIconPosition",schema:['"left"','"right"']}},{name:"icon",type:"string",description:"",declarations:[],schema:"string"},{name:"iconAppearance",type:"ButtonIconAppearance",description:"",declarations:[],schema:{kind:"enum",type:"ButtonIconAppearance",schema:['"outlined"','"filled"']}},{name:"badgeCount",type:"number",description:"",declarations:[],schema:"number"},{name:"badgeContent",type:"BadgeContent",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string",description:"",declarations:[],schema:"string"},{name:"badgeType",type:"BadgeType",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"brand"','"neutral"','"indicator"']}},{name:"element",type:"HTMLButtonElement",description:"",declarations:[],schema:{kind:"object",type:"HTMLButtonElement"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/button/Button.vue"};const P="m",Je=["primary","secondary","text","transparent"],V={s:"Label Small",m:"Label Medium",l:"Label Large"},K=[{key:"brand",title:"Brand",appearance:"brand",isCritical:!1},{key:"brand-critical",title:"Critical",appearance:"brand",isCritical:!0,hierarchies:["primary"]},{key:"neutral",title:"Neutral",appearance:"neutral",isCritical:!1}],Qe=[{size:P,appearance:"brand",hierarchy:"transparent",isCritical:!1,rowLabel:"Reversed"},{size:P,appearance:"neutral",hierarchy:"primary",isCritical:!1,rowLabel:"Neutral reversed"}];function Ne(e,a){return e.hierarchies?e.hierarchies.includes(a):!0}Ne.__docgenInfo={exportName:"buttonFigmaSectionSupportsHierarchy",displayName:"buttonFigmaSectionSupportsHierarchy",type:2,props:[{name:"key",global:!0,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"title",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:"ButtonAppearance",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"brand"','"neutral"']}},{name:"isCritical",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hierarchies",global:!1,description:"",tags:[],required:!1,type:"readonly ButtonHierarchy[]",declarations:[],schema:{kind:"array",type:"readonly ButtonHierarchy[]"}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/button/stories/button-figma-variant-grid.constants.ts"};const Xe={class:"button-figma-variant-grid"},ea={class:"button-figma-variant-grid__size-block"},aa={class:"button-figma-variant-grid__table"},na={class:"button-figma-variant-grid__row-label",scope:"row"},ta={class:"button-figma-variant-grid__size-block button-figma-variant-grid__reversed"},ra={class:"button-figma-variant-grid__table"},sa={class:"button-figma-variant-grid__row-label",scope:"row"},ia={class:"button-figma-variant-grid__cell"},we=Ie({__name:"ButtonVariantGrid",setup(e){const a=V[P];function c(n){return n.charAt(0).toUpperCase()+n.slice(1)}return(n,s)=>(l(),u("div",Xe,[i("section",ea,[i("table",aa,[i("thead",null,[i("tr",null,[s[0]||(s[0]=i("th",{scope:"col"},null,-1)),(l(!0),u(f,null,k(o(K),t=>(l(),u("th",{key:t.key,class:"button-figma-variant-grid__section-title",scope:"col"},q(t.title),1))),128))])]),i("tbody",null,[(l(!0),u(f,null,k(o(Je),t=>(l(),u("tr",{key:t},[i("th",na,q(c(t)),1),(l(!0),u(f,null,k(o(K),p=>(l(),u("td",{key:p.key,class:"button-figma-variant-grid__cell"},[o(Ne)(p,t)?(l(),H(h,{key:0,size:o(P),appearance:p.appearance,hierarchy:t,"is-critical":p.isCritical,label:o(a)},null,8,["size","appearance","hierarchy","is-critical","label"])):D("",!0)]))),128))]))),128))])])]),i("section",ta,[s[1]||(s[1]=i("h2",{class:"button-figma-variant-grid__size-title"},"Reverse",-1)),i("table",ra,[i("tbody",null,[(l(!0),u(f,null,k(o(Qe),t=>(l(),u("tr",{key:t.rowLabel},[i("th",sa,q(t.rowLabel),1),i("td",ia,[Oe(h,{size:t.size,appearance:t.appearance,hierarchy:t.hierarchy,"is-critical":t.isCritical,"is-reversed":"",label:o(V)[t.size]},null,8,["size","appearance","hierarchy","is-critical","label"])])]))),128))])])])]))}});we.__docgenInfo={exportName:"default",displayName:"ButtonVariantGrid",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/button/stories/ButtonVariantGrid.vue"};const{expect:r,fn:Re,userEvent:g,waitFor:oa}=__STORYBOOK_MODULE_TEST__,$=[...Object.keys(Ae),...Object.keys(He)].sort((e,a)=>e.localeCompare(a)),Ee={display:"flex",flexWrap:"wrap",gap:"8px",alignItems:"center"},ca={...Ee,background:"var(--background-inverse)",padding:"16px",borderRadius:"8px"},b=e=>a=>({components:{Button:h},setup:()=>({args:a,rowStyle:Ee,inverseSurfaceStyle:ca}),template:e}),ma={title:"Composants/Button/Button",component:h,tags:["autodocs"],argTypes:{appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},size:{control:"select",options:["s","m","l"]},iconPosition:{control:"select",options:["left","right"]},disabled:{control:"boolean"},badgeContent:{control:"select",options:["number","icon","empty"],description:"Type de contenu du badge"},badgeIcon:{control:"select",options:$,description:"Nom de l’icône à afficher sur le badge"},badgeCount:{control:"number",description:"Nombre à afficher dans le badge"},badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type de badge"},icon:{control:"select",options:$,description:"Nom de l’icône à afficher sur le bouton"},iconAppearance:{control:"select",options:["filled","outlined"],description:"Apparence de l’icône du bouton"}},args:{onClick:Re()}},m=Re(),d={args:{appearance:"brand",hierarchy:"primary",label:"Button",onClick:m},play:async({canvas:e})=>{m.mockClear();const a=e.getByRole("button",{name:"Button"});await g.click(a),r(m).toHaveBeenCalledTimes(1),a.blur()}},S={args:{...d.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" size="s" label="Small" data-testid="small-button" />
      <Button v-bind="args" label="Medium" data-testid="medium-button" />
      <Button v-bind="args" size="l" label="Large" data-testid="large-button" />
    </div>
  `),play:async({canvas:e})=>{r(e.getByTestId("small-button").clientHeight).toBe(24),r(e.getByTestId("medium-button").clientHeight).toBe(32),r(e.getByTestId("large-button").clientHeight).toBe(40)}},I={args:{...d.args,icon:"add-circle",label:"Button with Icon"},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" icon-position="left" icon-appearance="filled" />
      <Button v-bind="args" icon-position="right" icon-appearance="outlined" />
    </div>
  `),play:async({canvas:e})=>{var n,s;const[a,c]=e.getAllByRole("button",{name:"Button with Icon"});r((n=a.firstElementChild)==null?void 0:n.tagName).toBe("svg"),r((s=c.lastElementChild)==null?void 0:s.tagName).toBe("svg")}},x={args:{label:"Button"},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>({components:{ButtonVariantGrid:we},template:"<ButtonVariantGrid />"})},N={args:{...d.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
      <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
      <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
      <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
    </div>
  `)},w={args:{...d.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
      <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
      <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
      <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
    </div>
  `)},R={args:{...d.args,disabled:!0},render:b(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <div :style="rowStyle">
        <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
        <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
        <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
        <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      </div>
      <div :style="rowStyle">
        <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
        <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
        <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
        <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
      </div>
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  `),play:async({canvas:e})=>{m.mockClear();const a=e.getAllByRole("button");for(const c of a)r(c).toBeDisabled();await g.click(a[0]),r(m).not.toHaveBeenCalled()}},E={args:{...d.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed S" size="s" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed M" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed L" size="l" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  `)},_={args:{...d.args,label:"Button with Badge",badgeContent:"number",badgeCount:5,badgeType:"indicator"},render:b('<Button v-bind="args" class="custom-class" data-testid="button" />'),play:async({canvas:e})=>{m.mockClear();const a=e.getByTestId("button");r(e.getByTestId("badge")).toHaveTextContent("5"),r(a.tagName).toBe("BUTTON"),r(a).toHaveClass("custom-class"),await g.click(a),r(m).toHaveBeenCalledTimes(1),a.blur()}},z={tags:["!autodocs"],args:{...d.args,icon:"add-circle",iconPosition:"left"},render:b(`
    <div style="display: flex; flex-direction: column; gap: 24px; padding: 8px">
      <div v-for="appearance in ['filled', 'outlined']" :key="appearance" style="display: flex; gap: 24px">
        <Button v-bind="args" :icon-appearance="appearance" :label="appearance" :data-testid="appearance" />
        <Button
          v-bind="args"
          :icon-appearance="appearance"
          :label="appearance + ' + badge'"
          :data-testid="appearance + '-badge'"
          badge-content="number"
          :badge-count="3"
          badge-type="indicator"
        />
      </div>
    </div>
  `),play:async({canvas:e,step:a})=>{const c=n=>{var s;return(s=e.getByTestId(n).querySelector("svg"))==null?void 0:s.innerHTML};for(const n of["filled","outlined"])await a(`${n} icon is the same with and without badge`,async()=>{await oa(()=>r(c(n)).toBeTruthy()),r(c(`${n}-badge`)).toBe(c(n))})}},A={tags:["!autodocs"],args:{...d.args},play:async({canvas:e})=>{m.mockClear(),await ze();const a=e.getByRole("button",{name:"Button"});await g.tab(),r(a).toHaveFocus(),await g.keyboard($e),await g.keyboard(Ke),r(m).toHaveBeenCalledTimes(2),a.blur()}};var U,W,Y;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    appearance: "brand",
    hierarchy: "primary",
    label: "Button",
    onClick: mockFn
  },
  play: async ({
    canvas
  }) => {
    mockFn.mockClear();
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalledTimes(1);
    button.blur();
  }
}`,...(Y=(W=d.parameters)==null?void 0:W.docs)==null?void 0:Y.source}}};var j,Z,J;S.parameters={...S.parameters,docs:{...(j=S.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div :style="rowStyle">
      <Button v-bind="args" size="s" label="Small" data-testid="small-button" />
      <Button v-bind="args" label="Medium" data-testid="medium-button" />
      <Button v-bind="args" size="l" label="Large" data-testid="large-button" />
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByTestId("small-button").clientHeight).toBe(24);
    expect(canvas.getByTestId("medium-button").clientHeight).toBe(32);
    expect(canvas.getByTestId("large-button").clientHeight).toBe(40);
  }
}`,...(J=(Z=S.parameters)==null?void 0:Z.docs)==null?void 0:J.source}}};var Q,X,ee;I.parameters={...I.parameters,docs:{...(Q=I.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    icon: "add-circle",
    label: "Button with Icon"
  },
  render: renderTemplate(\`
    <div :style="rowStyle">
      <Button v-bind="args" icon-position="left" icon-appearance="filled" />
      <Button v-bind="args" icon-position="right" icon-appearance="outlined" />
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    const [leftIconButton, rightIconButton] = canvas.getAllByRole("button", {
      name: "Button with Icon"
    });
    expect(leftIconButton.firstElementChild?.tagName).toBe("svg");
    expect(rightIconButton.lastElementChild?.tagName).toBe("svg");
  }
}`,...(ee=(X=I.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var ae,ne,te;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    label: "Button"
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen"
  },
  render: () => ({
    components: {
      ButtonVariantGrid
    },
    template: \`<ButtonVariantGrid />\`
  })
}`,...(te=(ne=x.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var re,se,ie;N.parameters={...N.parameters,docs:{...(re=N.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
      <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
      <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
      <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
    </div>
  \`)
}`,...(ie=(se=N.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};var oe,ce,le;w.parameters={...w.parameters,docs:{...(oe=w.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
      <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
      <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
      <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
    </div>
  \`)
}`,...(le=(ce=w.parameters)==null?void 0:ce.docs)==null?void 0:le.source}}};var de,pe,ue;R.parameters={...R.parameters,docs:{...(de=R.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <div :style="rowStyle">
        <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
        <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
        <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
        <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      </div>
      <div :style="rowStyle">
        <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
        <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
        <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
        <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
      </div>
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    mockFn.mockClear();
    const buttons = canvas.getAllByRole("button");
    for (const button of buttons) {
      expect(button).toBeDisabled();
    }
    await userEvent.click(buttons[0]);
    expect(mockFn).not.toHaveBeenCalled();
  }
}`,...(ue=(pe=R.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};var me,ye,be;E.parameters={...E.parameters,docs:{...(me=E.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed S" size="s" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed M" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed L" size="l" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  \`)
}`,...(be=(ye=E.parameters)==null?void 0:ye.docs)==null?void 0:be.source}}};var ge,he,ve;_.parameters={..._.parameters,docs:{...(ge=_.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    label: "Button with Badge",
    badgeContent: "number",
    badgeCount: 5,
    badgeType: "indicator"
  },
  render: renderTemplate(\`<Button v-bind="args" class="custom-class" data-testid="button" />\`),
  play: async ({
    canvas
  }) => {
    mockFn.mockClear();
    const button = canvas.getByTestId("button");
    expect(canvas.getByTestId("badge")).toHaveTextContent("5");
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveClass("custom-class");
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalledTimes(1);
    button.blur();
  }
}`,...(ve=(he=_.parameters)==null?void 0:he.docs)==null?void 0:ve.source}}};var Be,fe,ke;z.parameters={...z.parameters,docs:{...(Be=z.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    icon: "add-circle",
    iconPosition: "left"
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 24px; padding: 8px">
      <div v-for="appearance in ['filled', 'outlined']" :key="appearance" style="display: flex; gap: 24px">
        <Button v-bind="args" :icon-appearance="appearance" :label="appearance" :data-testid="appearance" />
        <Button
          v-bind="args"
          :icon-appearance="appearance"
          :label="appearance + ' + badge'"
          :data-testid="appearance + '-badge'"
          badge-content="number"
          :badge-count="3"
          badge-type="indicator"
        />
      </div>
    </div>
  \`),
  play: async ({
    canvas,
    step
  }) => {
    const getIcon = (testId: string) => canvas.getByTestId(testId).querySelector("svg")?.innerHTML;
    for (const appearance of ["filled", "outlined"]) {
      await step(\`\${appearance} icon is the same with and without badge\`, async () => {
        await waitFor(() => expect(getIcon(appearance)).toBeTruthy());
        expect(getIcon(\`\${appearance}-badge\`)).toBe(getIcon(appearance));
      });
    }
  }
}`,...(ke=(fe=z.parameters)==null?void 0:fe.docs)==null?void 0:ke.source}}};var Ce,Te,Se;A.parameters={...A.parameters,docs:{...(Ce=A.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    mockFn.mockClear();
    await focusElementBeforeComponent();
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(mockFn).toHaveBeenCalledTimes(2);
    button.blur();
  }
}`,...(Se=(Te=A.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};const ya=["Default","Sizing","WithIcon","FigmaVariantGrid","BrandHierarchies","NeutralHierarchies","Disabled","CriticalAndReversed","WithBadge","IconAppearanceWithBadge","KeyboardInteraction"];export{N as BrandHierarchies,E as CriticalAndReversed,d as Default,R as Disabled,x as FigmaVariantGrid,z as IconAppearanceWithBadge,A as KeyboardInteraction,w as NeutralHierarchies,S as Sizing,_ as WithBadge,I as WithIcon,ya as __namedExportsOrder,ma as default};
