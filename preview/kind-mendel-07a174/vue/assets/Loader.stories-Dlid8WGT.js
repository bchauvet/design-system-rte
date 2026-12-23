import{_ as D}from"./Loader-CWmP6kgw.js";import"./iframe-BycyvtMk.js";import"./preload-helper-Dp1pzeXC.js";const{expect:r}=__STORYBOOK_MODULE_TEST__,O={title:"Composants/Loader/Loader",component:D,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["brand","reverse"],description:"appearance of the Loader"},size:{control:"select",options:["small","medium","large"],description:"size of the Loader"},labelPosition:{control:"select",options:["right","under"],description:"position of the label"},label:{control:"text",description:"label of the Loader"}}},p=a=>n=>({components:{Loader:D},setup:()=>({args:n}),template:a}),e={args:{appearance:"brand",size:"medium",labelPosition:"right",label:"Chargement..."},play:async({canvas:a,canvasElement:n})=>{const t=a.getByRole("status");r(t).toHaveTextContent("Chargement...");const s=n.querySelector("svg");r(s).toHaveAttribute("aria-labelledby",t.id),r(s).not.toHaveAttribute("aria-hidden")}},o={args:{label:void 0}},l={args:{...e.args},render:p(`
    <div style="display: flex; flex-direction: column; gap: 24px">
      <Loader v-bind="args" appearance="brand" />
      <div style="background: #1f2937; padding: 16px"><Loader v-bind="args" appearance="reverse" /></div>
    </div>
  `)},d={tags:["!autodocs"],render:p(`
    <div style="background: #1f2937; padding: 16px">
      <Loader appearance="brand" aria-label="Brand loader" />
      <Loader appearance="reverse" aria-label="Reverse loader" />
    </div>
  `),play:async({canvas:a,canvasElement:n})=>{r(a.getByLabelText("Brand loader")).toBeInTheDocument(),r(a.getByLabelText("Reverse loader")).toBeInTheDocument();const[t,s]=n.querySelectorAll("clipPath");r(t.id).not.toBe(s.id)}},i={args:{...e.args},render:p(`
    <div style="display: flex; gap: 48px">
      <Loader v-bind="args" label-position="right" />
      <Loader v-bind="args" label-position="under" />
    </div>
  `)},c={args:{...e.args},render:p(`
    <div style="display: flex; align-items: center; gap: 32px">
      <Loader v-bind="args" size="small" label="Small" />
      <Loader v-bind="args" size="medium" label="Medium" />
      <Loader v-bind="args" size="large" label="Large" />
    </div>
  `)};var g,m,b;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    appearance: "brand",
    size: "medium",
    labelPosition: "right",
    label: "Chargement..."
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    const label = canvas.getByRole("status");
    expect(label).toHaveTextContent("Chargement...");
    const ring = canvasElement.querySelector("svg");
    expect(ring).toHaveAttribute("aria-labelledby", label.id);
    expect(ring).not.toHaveAttribute("aria-hidden");
  }
}`,...(b=(m=e.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var u,v,y;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: undefined
  }
}`,...(y=(v=o.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var L,x,h;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 24px">
      <Loader v-bind="args" appearance="brand" />
      <div style="background: #1f2937; padding: 16px"><Loader v-bind="args" appearance="reverse" /></div>
    </div>
  \`)
}`,...(h=(x=l.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var f,T,B;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  render: renderTemplate(\`
    <div style="background: #1f2937; padding: 16px">
      <Loader appearance="brand" aria-label="Brand loader" />
      <Loader appearance="reverse" aria-label="Reverse loader" />
    </div>
  \`),
  play: async ({
    canvas,
    canvasElement
  }) => {
    expect(canvas.getByLabelText("Brand loader")).toBeInTheDocument();
    expect(canvas.getByLabelText("Reverse loader")).toBeInTheDocument();
    const [firstClipPath, secondClipPath] = canvasElement.querySelectorAll("clipPath");
    expect(firstClipPath.id).not.toBe(secondClipPath.id);
  }
}`,...(B=(T=d.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var S,C,P;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 48px">
      <Loader v-bind="args" label-position="right" />
      <Loader v-bind="args" label-position="under" />
    </div>
  \`)
}`,...(P=(C=i.parameters)==null?void 0:C.docs)==null?void 0:P.source}}};var z,_,A;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; align-items: center; gap: 32px">
      <Loader v-bind="args" size="small" label="Small" />
      <Loader v-bind="args" size="medium" label="Medium" />
      <Loader v-bind="args" size="large" label="Large" />
    </div>
  \`)
}`,...(A=(_=c.parameters)==null?void 0:_.docs)==null?void 0:A.source}}};const k=["Default","WithoutLabel","Appearance","AccessibleNameWithoutLabel","LabelPosition","Size"];export{d as AccessibleNameWithoutLabel,l as Appearance,e as Default,i as LabelPosition,c as Size,o as WithoutLabel,k as __namedExportsOrder,O as default};
