import{a as me,T as ve}from"./keyboard-test.constants-CjCB-RJa.js";import{f as he}from"./testing.utils-DWJWtQDP.js";import{R as Be,T as fe}from"./Icon-oAHrElHH.js";import{_ as N}from"./Button-CTGapXRt.js";import{d as _e,c as d,a as s,F as m,s as v,b as u,o as l,t as w,e as Te,f as Se,h as xe}from"./iframe-BSBRVPVE.js";import{B as E,a as ke,b as Ie,c as Ce,d as R,e as H}from"./button-figma-variant-grid-bS-Z2GlJ.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";const Ne={class:"button-figma-variant-grid"},we={class:"button-figma-variant-grid__size-block"},Ee={class:"button-figma-variant-grid__table"},Re={class:"button-figma-variant-grid__row-label",scope:"row"},He={class:"button-figma-variant-grid__size-block button-figma-variant-grid__reversed"},Fe={class:"button-figma-variant-grid__table"},De={class:"button-figma-variant-grid__row-label",scope:"row"},Ge={class:"button-figma-variant-grid__cell"},be=_e({__name:"ButtonVariantGrid",setup(a){const e=R[H];function c(r){return r.charAt(0).toUpperCase()+r.slice(1)}return(r,i)=>(l(),d("div",Ne,[s("section",we,[s("table",Ee,[s("thead",null,[s("tr",null,[i[0]||(i[0]=s("th",{scope:"col"},null,-1)),(l(!0),d(m,null,v(u(E),t=>(l(),d("th",{key:t.key,class:"button-figma-variant-grid__section-title",scope:"col"},w(t.title),1))),128))])]),s("tbody",null,[(l(!0),d(m,null,v(u(ke),t=>(l(),d("tr",{key:t},[s("th",Re,w(c(t)),1),(l(!0),d(m,null,v(u(E),y=>(l(),d("td",{key:y.key,class:"button-figma-variant-grid__cell"},[u(Ce)(y,t)?(l(),Te(N,{key:0,size:u(H),appearance:y.appearance,hierarchy:t,"is-critical":y.isCritical,label:u(e)},null,8,["size","appearance","hierarchy","is-critical","label"])):Se("",!0)]))),128))]))),128))])])]),s("section",He,[i[1]||(i[1]=s("h2",{class:"button-figma-variant-grid__size-title"},"Reverse",-1)),s("table",Fe,[s("tbody",null,[(l(!0),d(m,null,v(u(Ie),t=>(l(),d("tr",{key:t.rowLabel},[s("th",De,w(t.rowLabel),1),s("td",Ge,[xe(N,{size:t.size,appearance:t.appearance,hierarchy:t.hierarchy,"is-critical":t.isCritical,"is-reversed":"",label:u(R)[t.size]},null,8,["size","appearance","hierarchy","is-critical","label"])])]))),128))])])])]))}});be.__docgenInfo={exportName:"default",displayName:"ButtonVariantGrid",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/button/stories/ButtonVariantGrid.vue"};const{expect:n,fn:ge,userEvent:g,waitFor:ze}=__STORYBOOK_MODULE_TEST__,F=[...Object.keys(Be),...Object.keys(fe)].sort((a,e)=>a.localeCompare(e)),ye={display:"flex",flexWrap:"wrap",gap:"8px",alignItems:"center"},Ae={...ye,background:"var(--background-inverse)",padding:"16px",borderRadius:"8px"},b=a=>e=>({components:{Button:N},setup:()=>({args:e,rowStyle:ye,inverseSurfaceStyle:Ae}),template:a}),je={title:"Composants/Button/Button",component:N,tags:["autodocs"],argTypes:{appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},size:{control:"select",options:["s","m","l"]},iconPosition:{control:"select",options:["left","right"]},disabled:{control:"boolean"},badgeContent:{control:"select",options:["number","icon","empty"],description:"Type de contenu du badge"},badgeIcon:{control:"select",options:F,description:"Nom de l’icône à afficher sur le badge"},badgeCount:{control:"number",description:"Nombre à afficher dans le badge"},badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type de badge"},icon:{control:"select",options:F,description:"Nom de l’icône à afficher sur le bouton"},iconAppearance:{control:"select",options:["filled","outlined"],description:"Apparence de l’icône du bouton"}},args:{onClick:ge()}},p=ge(),o={args:{appearance:"brand",hierarchy:"primary",label:"Button",onClick:p},play:async({canvas:a})=>{p.mockClear();const e=a.getByRole("button",{name:"Button"});await g.click(e),n(p).toHaveBeenCalledTimes(1),e.blur()}},h={args:{...o.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" size="s" label="Small" data-testid="small-button" />
      <Button v-bind="args" label="Medium" data-testid="medium-button" />
      <Button v-bind="args" size="l" label="Large" data-testid="large-button" />
    </div>
  `),play:async({canvas:a})=>{n(a.getByTestId("small-button").clientHeight).toBe(24),n(a.getByTestId("medium-button").clientHeight).toBe(32),n(a.getByTestId("large-button").clientHeight).toBe(40)}},B={args:{...o.args,icon:"add-circle",label:"Button with Icon"},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" icon-position="left" icon-appearance="filled" />
      <Button v-bind="args" icon-position="right" icon-appearance="outlined" />
    </div>
  `),play:async({canvas:a})=>{var r,i;const[e,c]=a.getAllByRole("button",{name:"Button with Icon"});n((r=e.firstElementChild)==null?void 0:r.tagName).toBe("svg"),n((i=c.lastElementChild)==null?void 0:i.tagName).toBe("svg")}},f={args:{label:"Button"},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>({components:{ButtonVariantGrid:be},template:"<ButtonVariantGrid />"})},_={args:{...o.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
      <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
      <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
      <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
    </div>
  `)},T={args:{...o.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
      <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
      <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
      <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
    </div>
  `)},S={args:{...o.args,disabled:!0},render:b(`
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
  `),play:async({canvas:a})=>{p.mockClear();const e=a.getAllByRole("button");for(const c of e)n(c).toBeDisabled();await g.click(e[0]),n(p).not.toHaveBeenCalled()}},x={args:{...o.args},render:b(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed S" size="s" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed M" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed L" size="l" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  `)},k={args:{...o.args,label:"Button with Badge",badgeContent:"number",badgeCount:5,badgeType:"indicator"},render:b('<Button v-bind="args" class="custom-class" data-testid="button" />'),play:async({canvas:a})=>{p.mockClear();const e=a.getByTestId("button");n(a.getByTestId("badge")).toHaveTextContent("5"),n(e.tagName).toBe("BUTTON"),n(e).toHaveClass("custom-class"),await g.click(e),n(p).toHaveBeenCalledTimes(1),e.blur()}},I={tags:["!autodocs"],args:{...o.args,icon:"add-circle",iconPosition:"left"},render:b(`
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
  `),play:async({canvas:a,step:e})=>{const c=r=>{var i;return(i=a.getByTestId(r).querySelector("svg"))==null?void 0:i.innerHTML};for(const r of["filled","outlined"])await e(`${r} icon is the same with and without badge`,async()=>{await ze(()=>n(c(r)).toBeTruthy()),n(c(`${r}-badge`)).toBe(c(r))})}},C={tags:["!autodocs"],args:{...o.args},play:async({canvas:a})=>{p.mockClear(),await he();const e=a.getByRole("button",{name:"Button"});await g.tab(),n(e).toHaveFocus(),await g.keyboard(me),await g.keyboard(ve),n(p).toHaveBeenCalledTimes(2),e.blur()}};var D,G,z;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(z=(G=o.parameters)==null?void 0:G.docs)==null?void 0:z.source}}};var A,O,V;h.parameters={...h.parameters,docs:{...(A=h.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(V=(O=h.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var L,M,P;B.parameters={...B.parameters,docs:{...(L=B.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(P=(M=B.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var K,U,q;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(q=(U=f.parameters)==null?void 0:U.docs)==null?void 0:q.source}}};var W,Y,$;_.parameters={..._.parameters,docs:{...(W=_.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...($=(Y=_.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};var j,Z,J;T.parameters={...T.parameters,docs:{...(j=T.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(J=(Z=T.parameters)==null?void 0:Z.docs)==null?void 0:J.source}}};var Q,X,ee;S.parameters={...S.parameters,docs:{...(Q=S.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(ee=(X=S.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var ae,ne,te;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(te=(ne=x.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var re,se,oe;k.parameters={...k.parameters,docs:{...(re=k.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(oe=(se=k.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,le,ce;I.parameters={...I.parameters,docs:{...(ie=I.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(ce=(le=I.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,pe,ue;C.parameters={...C.parameters,docs:{...(de=C.parameters)==null?void 0:de.docs,source:{originalSource:`{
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
}`,...(ue=(pe=C.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};const Ze=["Default","Sizing","WithIcon","FigmaVariantGrid","BrandHierarchies","NeutralHierarchies","Disabled","CriticalAndReversed","WithBadge","IconAppearanceWithBadge","KeyboardInteraction"];export{_ as BrandHierarchies,x as CriticalAndReversed,o as Default,S as Disabled,f as FigmaVariantGrid,I as IconAppearanceWithBadge,C as KeyboardInteraction,T as NeutralHierarchies,h as Sizing,k as WithBadge,B as WithIcon,Ze as __namedExportsOrder,je as default};
