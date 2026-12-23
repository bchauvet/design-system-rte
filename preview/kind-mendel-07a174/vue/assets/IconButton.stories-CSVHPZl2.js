import{a as sa,T as ca}from"./keyboard-test.constants-CjCB-RJa.js";import{e as la,f as da}from"./testing.utils-DWJWtQDP.js";import{R as pa,T as ua}from"./Icon-oAHrElHH.js";import{_ as u}from"./IconButton-DdqRVi46.js";import{d as ga,c as s,a as r,F as b,s as m,b as l,o as i,t as S,e as ba,f as ma,h as ya}from"./iframe-BSBRVPVE.js";import{B as E,a as va,b as Ba,c as ha,e as fa}from"./button-figma-variant-grid-bS-Z2GlJ.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";const Ia={class:"button-figma-variant-grid"},_a={class:"button-figma-variant-grid__size-block"},xa={class:"button-figma-variant-grid__table"},Ta={class:"button-figma-variant-grid__row-label",scope:"row"},ka={class:"button-figma-variant-grid__size-block button-figma-variant-grid__reversed"},Sa={class:"button-figma-variant-grid__table"},Ea={class:"button-figma-variant-grid__row-label",scope:"row"},Ca={class:"button-figma-variant-grid__cell"},C="settings",ia=ga({__name:"IconButtonVariantGrid",setup(a){function n(o){return o.charAt(0).toUpperCase()+o.slice(1)}return(o,g)=>(i(),s("div",Ia,[r("section",_a,[r("table",xa,[r("thead",null,[r("tr",null,[g[0]||(g[0]=r("th",{scope:"col"},null,-1)),(i(!0),s(b,null,m(l(E),e=>(i(),s("th",{key:e.key,class:"button-figma-variant-grid__section-title",scope:"col"},S(e.title),1))),128))])]),r("tbody",null,[(i(!0),s(b,null,m(l(va),e=>(i(),s("tr",{key:e},[r("th",Ta,S(n(e)),1),(i(!0),s(b,null,m(l(E),d=>(i(),s("td",{key:d.key,class:"button-figma-variant-grid__cell"},[l(ha)(d,e)?(i(),ba(u,{key:0,size:l(fa),appearance:d.appearance,hierarchy:e,"is-critical":d.isCritical,name:C,"icon-appearance":"outlined","aria-label":`${d.title} ${n(e)}`},null,8,["size","appearance","hierarchy","is-critical","aria-label"])):ma("",!0)]))),128))]))),128))])])]),r("section",ka,[g[1]||(g[1]=r("h2",{class:"button-figma-variant-grid__size-title"},"Reverse",-1)),r("table",Sa,[r("tbody",null,[(i(!0),s(b,null,m(l(Ba),e=>(i(),s("tr",{key:e.rowLabel},[r("th",Ea,S(e.rowLabel),1),r("td",Ca,[ya(u,{size:e.size,appearance:e.appearance,hierarchy:e.hierarchy,"is-critical":e.isCritical,"is-reversed":"",name:C,"icon-appearance":"outlined","aria-label":e.rowLabel},null,8,["size","appearance","hierarchy","is-critical","aria-label"])])]))),128))])])])]))}});ia.__docgenInfo={exportName:"default",displayName:"IconButtonVariantGrid",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButton/stories/IconButtonVariantGrid.vue"};const{expect:c,fn:Ra,userEvent:T}=__STORYBOOK_MODULE_TEST__,R=[...Object.keys(pa),...Object.keys(ua)].sort((a,n)=>a.localeCompare(n)),k=a=>n=>({components:{IconButton:u},setup:()=>({args:n}),template:a}),Ka={title:"Composants/IconButton",component:u,tags:["autodocs"],argTypes:{name:{control:"select",options:R,description:"Nom de l’icône à afficher"},appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},iconAppearance:{control:"select",options:["outlined","filled"],description:"Apparence de l’icône (togglable)"},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean",description:"Utiliser un espacement compact"},disabled:{control:"boolean"},badgeContent:{control:"select",options:["number","icon","empty"],description:"Type de contenu du badge"},badgeIcon:{control:"select",options:R,description:"Nom de l’icône à afficher sur le badge"},badgeCount:{control:"number",description:"Nombre à afficher dans le badge"},badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type de badge"}},args:{onClick:Ra()},render:a=>({components:{IconButton:u},setup:()=>({args:a}),template:'<IconButton aria-label="Ouvrir les paramètres" v-bind="args" />'})},t={args:{name:"settings",size:"m",iconAppearance:"outlined",disabled:!1,compactSpacing:!1},play:async({canvas:a,args:n})=>{const o=a.getByRole("button",{name:"Ouvrir les paramètres"});c(o.querySelector("svg")).toHaveAttribute("aria-hidden","true"),await T.click(o),c(n.onClick).toHaveBeenCalledTimes(1),o.blur()}},y={args:{...t.args},render:k(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" hierarchy="primary" aria-label="Primary" />
      <IconButton v-bind="args" hierarchy="secondary" aria-label="Secondary" />
      <IconButton v-bind="args" hierarchy="text" aria-label="Text" />
      <IconButton v-bind="args" hierarchy="transparent" aria-label="Transparent" />
      <IconButton v-bind="args" hierarchy="primary" is-critical aria-label="Danger" />
      <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral" />
      <div style="background-color: var(--background-inverse)">
        <IconButton v-bind="args" hierarchy="transparent" is-reversed aria-label="Reverse" />
      </div>
    </div>
  `)},v={args:{name:"settings"},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>({components:{IconButtonVariantGrid:ia},template:"<IconButtonVariantGrid />"})},B={args:{...t.args},render:k(`
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" aria-label="Brand primary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="secondary" aria-label="Brand secondary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="text" aria-label="Brand text" />
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" aria-label="Brand transparent" />
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" is-critical aria-label="Critical" />
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="neutral" hierarchy="primary" aria-label="Neutral primary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="secondary" aria-label="Neutral secondary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="text" aria-label="Neutral text" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral transparent" />
      </div>
      <div style="background: var(--background-inverse); display: inline-flex; padding: 8px">
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" is-reversed aria-label="Reversed" />
      </div>
    </div>
  `)},h={args:{...t.args},render:k(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" icon-appearance="outlined" aria-label="Outlined" />
      <IconButton v-bind="args" icon-appearance="filled" aria-label="Filled" />
    </div>
  `)},p={args:{...t.args},render:k(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" size="s" aria-label="Petit bouton" />
      <IconButton v-bind="args" size="m" aria-label="Bouton moyen" />
      <IconButton v-bind="args" size="l" aria-label="Grand bouton" />
    </div>
  `),play:async({canvas:a})=>{c(a.getAllByRole("button").map(({clientHeight:n})=>n)).toEqual([24,32,40])}},f={args:{...t.args,compactSpacing:!0},render:p.render,play:async({canvas:a})=>{c(a.getAllByRole("button").map(({clientHeight:n})=>n)).toEqual([16,20,24])}},I={args:{...t.args,badgeContent:"number",badgeCount:1,badgeType:"brand"},play:async({canvas:a})=>{c(a.getByTestId("badge")).toHaveTextContent("1"),c(a.getByRole("button",{name:"Ouvrir les paramètres"})).toBeVisible()}},_={tags:["!autodocs"],args:{name:"not-an-icon"},beforeEach:la('IconButton: Invalid icon name "not-an-icon"'),play:async({canvas:a})=>{c(a.queryByRole("button")).not.toBeInTheDocument()}},x={args:{...t.args},play:async({canvas:a,args:n})=>{const o=a.getByRole("button");await da(),await T.tab(),c(o).toHaveFocus(),await T.keyboard(sa),await T.keyboard(ca),c(n.onClick).toHaveBeenCalledTimes(2),o.blur()}};var N,w,A;t.parameters={...t.parameters,docs:{...(N=t.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    name: "settings",
    size: "m",
    iconAppearance: "outlined",
    disabled: false,
    compactSpacing: false
  },
  play: async ({
    canvas,
    args
  }) => {
    const iconButton = canvas.getByRole("button", {
      name: "Ouvrir les paramètres"
    });
    expect(iconButton.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(iconButton);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    iconButton.blur();
  }
}`,...(A=(w=t.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var z,G,O;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" hierarchy="primary" aria-label="Primary" />
      <IconButton v-bind="args" hierarchy="secondary" aria-label="Secondary" />
      <IconButton v-bind="args" hierarchy="text" aria-label="Text" />
      <IconButton v-bind="args" hierarchy="transparent" aria-label="Transparent" />
      <IconButton v-bind="args" hierarchy="primary" is-critical aria-label="Danger" />
      <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral" />
      <div style="background-color: var(--background-inverse)">
        <IconButton v-bind="args" hierarchy="transparent" is-reversed aria-label="Reverse" />
      </div>
    </div>
  \`)
}`,...(O=(G=y.parameters)==null?void 0:G.docs)==null?void 0:O.source}}};var D,V,H;v.parameters={...v.parameters,docs:{...(D=v.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    name: "settings"
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen"
  },
  render: () => ({
    components: {
      IconButtonVariantGrid
    },
    template: \`<IconButtonVariantGrid />\`
  })
}`,...(H=(V=v.parameters)==null?void 0:V.docs)==null?void 0:H.source}}};var q,F,P;B.parameters={...B.parameters,docs:{...(q=B.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" aria-label="Brand primary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="secondary" aria-label="Brand secondary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="text" aria-label="Brand text" />
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" aria-label="Brand transparent" />
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" is-critical aria-label="Critical" />
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="neutral" hierarchy="primary" aria-label="Neutral primary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="secondary" aria-label="Neutral secondary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="text" aria-label="Neutral text" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral transparent" />
      </div>
      <div style="background: var(--background-inverse); display: inline-flex; padding: 8px">
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" is-reversed aria-label="Reversed" />
      </div>
    </div>
  \`)
}`,...(P=(F=B.parameters)==null?void 0:F.docs)==null?void 0:P.source}}};var K,L,M;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" icon-appearance="outlined" aria-label="Outlined" />
      <IconButton v-bind="args" icon-appearance="filled" aria-label="Filled" />
    </div>
  \`)
}`,...(M=(L=h.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};var U,W,Y;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" size="s" aria-label="Petit bouton" />
      <IconButton v-bind="args" size="m" aria-label="Bouton moyen" />
      <IconButton v-bind="args" size="l" aria-label="Grand bouton" />
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getAllByRole("button").map(({
      clientHeight
    }) => clientHeight)).toEqual([24, 32, 40]);
  }
}`,...(Y=(W=p.parameters)==null?void 0:W.docs)==null?void 0:Y.source}}};var $,j,Z;f.parameters={...f.parameters,docs:{...($=f.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: Sizing.render,
  play: async ({
    canvas
  }) => {
    expect(canvas.getAllByRole("button").map(({
      clientHeight
    }) => clientHeight)).toEqual([16, 20, 24]);
  }
}`,...(Z=(j=f.parameters)==null?void 0:j.docs)==null?void 0:Z.source}}};var J,Q,X;I.parameters={...I.parameters,docs:{...(J=I.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    badgeContent: "number",
    badgeCount: 1,
    badgeType: "brand"
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByTestId("badge")).toHaveTextContent("1");
    expect(canvas.getByRole("button", {
      name: "Ouvrir les paramètres"
    })).toBeVisible();
  }
}`,...(X=(Q=I.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var aa,ea,na;_.parameters={..._.parameters,docs:{...(aa=_.parameters)==null?void 0:aa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    name: "not-an-icon"
  },
  beforeEach: expectLogWarn('IconButton: Invalid icon name "not-an-icon"'),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  }
}`,...(na=(ea=_.parameters)==null?void 0:ea.docs)==null?void 0:na.source}}};var ra,ta,oa;x.parameters={...x.parameters,docs:{...(ra=x.parameters)==null?void 0:ra.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  play: async ({
    canvas,
    args
  }) => {
    const button = canvas.getByRole("button");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args.onClick).toHaveBeenCalledTimes(2);
    button.blur();
  }
}`,...(oa=(ta=x.parameters)==null?void 0:ta.docs)==null?void 0:oa.source}}};const La=["Default","Variants","FigmaVariantGrid","ButtonAppearance","IconAppearances","Sizing","CompactSizing","WithBadge","InvalidIcon","KeyboardInteraction"];export{B as ButtonAppearance,f as CompactSizing,t as Default,v as FigmaVariantGrid,h as IconAppearances,_ as InvalidIcon,x as KeyboardInteraction,p as Sizing,y as Variants,I as WithBadge,La as __namedExportsOrder,Ka as default};
