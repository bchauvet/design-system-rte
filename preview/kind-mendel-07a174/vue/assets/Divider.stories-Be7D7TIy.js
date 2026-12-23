import{d as O,h as p,g as m,u as v,o as h}from"./iframe-DxZWB-QX.js";import"./preload-helper-Dp1pzeXC.js";const $="_horizontal_1wa9l_1",N="_vertical_1wa9l_29",u={horizontal:$,vertical:N},H=["data-thickness","data-appearance","data-end-point"],I=["data-thickness","data-appearance","data-end-point"],l=O({__name:"Divider",props:{orientation:{default:"horizontal"},thickness:{default:"light"},appearance:{default:"neutral"},endPoint:{default:"round"}},setup(e){return(r,V)=>e.orientation==="horizontal"?(h(),p("hr",{key:0,class:m(v(u).horizontal),"data-thickness":e.thickness,"data-appearance":e.appearance,"data-end-point":e.endPoint},null,10,H)):(h(),p("div",{key:1,role:"separator","aria-orientation":"vertical",class:m(v(u).vertical),"data-thickness":e.thickness,"data-appearance":e.appearance,"data-end-point":e.endPoint},null,10,I))}});l.__docgenInfo={exportName:"default",displayName:"Divider",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"DividerAppearance",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"brand"','"neutral"','"inverse"']},default:'"neutral"'},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:"Direction",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']},default:'"horizontal"'},{name:"thickness",global:!1,description:"",tags:[],required:!1,type:"DividerThickness",declarations:[],schema:{kind:"enum",type:"DividerThickness",schema:['"bold"','"medium"','"light"']},default:'"light"'},{name:"endPoint",global:!1,description:"",tags:[],required:!1,type:"DividerEndPoint",declarations:[],schema:{kind:"enum",type:"DividerEndPoint",schema:['"square"','"round"']},default:'"round"'}],events:[],slots:[],exposed:[{name:"appearance",type:"DividerAppearance",description:"",declarations:[],schema:{kind:"enum",type:"DividerAppearance",schema:['"brand"','"neutral"','"inverse"']}},{name:"orientation",type:"Direction",description:"",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"thickness",type:"DividerThickness",description:"",declarations:[],schema:{kind:"enum",type:"DividerThickness",schema:['"bold"','"medium"','"light"']}},{name:"endPoint",type:"DividerEndPoint",description:"",declarations:[],schema:{kind:"enum",type:"DividerEndPoint",schema:['"square"','"round"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/divider/Divider.vue"};const{expect:A}=__STORYBOOK_MODULE_TEST__,F={title:"Composants/Divider/Divider",component:l,tags:["autodocs"],parameters:{layout:"centered"},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],description:"Orientation of the divider"},thickness:{control:"select",options:["light","medium","bold"],description:"Thickness of the divider"},appearance:{control:"select",options:["neutral","inverse","brand"],description:"Color of the divider"},endPoint:{control:"select",options:["round","square"],description:"End point style of the divider"}}},a=e=>r=>({components:{Divider:l},setup:()=>({args:r}),template:e}),c="display: flex; flex-direction: column; gap: 20px; justify-content: space-between",n={args:{orientation:"horizontal",thickness:"light",appearance:"neutral"},render:a('<div style="height: 100px; width: 500px"><Divider v-bind="args" /></div>'),play:async({canvas:e})=>{A(e.getByRole("separator").tagName).toBe("HR")}},i={args:{orientation:"horizontal",thickness:"light",appearance:"brand"},render:n.render},t={args:{orientation:"vertical",thickness:"light",appearance:"neutral"},render:a(`
    <div style="${c}; width: 250px">
      <Divider orientation="horizontal" />
      <div style="height: 100px; margin: 0 auto"><Divider v-bind="args" /></div>
    </div>
  `),play:async({canvas:e})=>{const[,r]=e.getAllByRole("separator");A(r).toHaveAttribute("aria-orientation","vertical")}},s={args:{orientation:"horizontal",appearance:"neutral"},render:a(`
    <div style="${c}; width: 500px">
      <Divider v-bind="args" thickness="light" />
      <Divider v-bind="args" thickness="medium" />
      <Divider v-bind="args" thickness="bold" />
    </div>
  `)},o={args:{orientation:"horizontal",appearance:"neutral",endPoint:"square"},render:a(`
    <div style="${c}; width: 500px"><Divider v-bind="args" thickness="bold" /></div>
  `)},d={args:{orientation:"horizontal",appearance:"inverse"},render:a(`
    <div style="background-color: var(--background-brand-pressed); width: 500px; padding: 20px">
      <div style="${c}; width: 100%">
        <Divider v-bind="args" thickness="light" />
        <Divider v-bind="args" thickness="medium" />
        <Divider v-bind="args" thickness="bold" />
      </div>
    </div>
  `)};var g,y,k;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    thickness: "light",
    appearance: "neutral"
  },
  render: renderTemplate(\`<div style="height: 100px; width: 500px"><Divider v-bind="args" /></div>\`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("separator").tagName).toBe("HR");
  }
}`,...(k=(y=n.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var b,f,D;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    thickness: "light",
    appearance: "brand"
  },
  render: Default.render
}`,...(D=(f=i.parameters)==null?void 0:f.docs)==null?void 0:D.source}}};var x,z,w;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    orientation: "vertical",
    thickness: "light",
    appearance: "neutral"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}; width: 250px">
      <Divider orientation="horizontal" />
      <div style="height: 100px; margin: 0 auto"><Divider v-bind="args" /></div>
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    const [, verticalDivider] = canvas.getAllByRole("separator");
    expect(verticalDivider).toHaveAttribute("aria-orientation", "vertical");
  }
}`,...(w=(z=t.parameters)==null?void 0:z.docs)==null?void 0:w.source}}};var q,S,P;s.parameters={...s.parameters,docs:{...(q=s.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    appearance: "neutral"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}; width: 500px">
      <Divider v-bind="args" thickness="light" />
      <Divider v-bind="args" thickness="medium" />
      <Divider v-bind="args" thickness="bold" />
    </div>
  \`)
}`,...(P=(S=s.parameters)==null?void 0:S.docs)==null?void 0:P.source}}};var _,T,B;o.parameters={...o.parameters,docs:{...(_=o.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    appearance: "neutral",
    endPoint: "square"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}; width: 500px"><Divider v-bind="args" thickness="bold" /></div>
  \`)
}`,...(B=(T=o.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var E,R,C;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    appearance: "inverse"
  },
  render: renderTemplate(\`
    <div style="background-color: var(--background-brand-pressed); width: 500px; padding: 20px">
      <div style="\${columnStyle}; width: 100%">
        <Divider v-bind="args" thickness="light" />
        <Divider v-bind="args" thickness="medium" />
        <Divider v-bind="args" thickness="bold" />
      </div>
    </div>
  \`)
}`,...(C=(R=d.parameters)==null?void 0:R.docs)==null?void 0:C.source}}};const L=["Default","Brand","Vertical","Sizes","SquaredEnd","InverseColor"];export{i as Brand,n as Default,d as InverseColor,s as Sizes,o as SquaredEnd,t as Vertical,L as __namedExportsOrder,F as default};
