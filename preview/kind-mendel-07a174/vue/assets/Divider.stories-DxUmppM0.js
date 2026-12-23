import{_ as B}from"./Divider-CAhFghEk.js";import"./iframe-BSBRVPVE.js";import"./preload-helper-Dp1pzeXC.js";const{expect:$}=__STORYBOOK_MODULE_TEST__,q={title:"Composants/Divider/Divider",component:B,tags:["autodocs"],parameters:{layout:"centered"},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],description:"Orientation of the divider"},thickness:{control:"select",options:["light","medium","bold"],description:"Thickness of the divider"},appearance:{control:"select",options:["neutral","inverse","brand"],description:"Color of the divider"},endPoint:{control:"select",options:["round","square"],description:"End point style of the divider"}}},n=e=>c=>({components:{Divider:B},setup:()=>({args:c}),template:e}),d="display: flex; flex-direction: column; gap: 20px; justify-content: space-between",r={args:{orientation:"horizontal",thickness:"light",appearance:"neutral"},render:n('<div style="height: 100px; width: 500px"><Divider v-bind="args" /></div>'),play:async({canvas:e})=>{$(e.getByRole("separator").tagName).toBe("HR")}},i={args:{orientation:"horizontal",thickness:"light",appearance:"brand"},render:r.render},a={args:{orientation:"vertical",thickness:"light",appearance:"neutral"},render:n(`
    <div style="${d}; width: 250px">
      <Divider orientation="horizontal" />
      <div style="height: 100px; margin: 0 auto"><Divider v-bind="args" /></div>
    </div>
  `),play:async({canvas:e})=>{const[,c]=e.getAllByRole("separator");$(c).toHaveAttribute("aria-orientation","vertical")}},t={args:{orientation:"horizontal",appearance:"neutral"},render:n(`
    <div style="${d}; width: 500px">
      <Divider v-bind="args" thickness="light" />
      <Divider v-bind="args" thickness="medium" />
      <Divider v-bind="args" thickness="bold" />
    </div>
  `)},s={args:{orientation:"horizontal",appearance:"neutral",endPoint:"square"},render:n(`
    <div style="${d}; width: 500px"><Divider v-bind="args" thickness="bold" /></div>
  `)},o={args:{orientation:"horizontal",appearance:"inverse"},render:n(`
    <div style="background-color: var(--background-brand-pressed); width: 500px; padding: 20px">
      <div style="${d}; width: 100%">
        <Divider v-bind="args" thickness="light" />
        <Divider v-bind="args" thickness="medium" />
        <Divider v-bind="args" thickness="bold" />
      </div>
    </div>
  `)};var l,p,v;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(v=(p=r.parameters)==null?void 0:p.docs)==null?void 0:v.source}}};var h,g,m;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    thickness: "light",
    appearance: "brand"
  },
  render: Default.render
}`,...(m=(g=i.parameters)==null?void 0:g.docs)==null?void 0:m.source}}};var u,b,y;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var D,k,x;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(x=(k=t.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var S,z,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    appearance: "neutral",
    endPoint: "square"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}; width: 500px"><Divider v-bind="args" thickness="bold" /></div>
  \`)
}`,...(f=(z=s.parameters)==null?void 0:z.docs)==null?void 0:f.source}}};var w,T,_;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(_=(T=o.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};const A=["Default","Brand","Vertical","Sizes","SquaredEnd","InverseColor"];export{i as Brand,r as Default,o as InverseColor,t as Sizes,s as SquaredEnd,a as Vertical,A as __namedExportsOrder,q as default};
