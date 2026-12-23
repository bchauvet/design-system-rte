import{p as V}from"./iframe-BSBRVPVE.js";import{f as q}from"./testing.utils-DWJWtQDP.js";import{_ as d}from"./Textarea-o1AmJbaA.js";import"./preload-helper-Dp1pzeXC.js";import"./useContainerAttrs-N38ygdxd.js";import"./AssistiveText-DTtrauv3.js";import"./Icon-oAHrElHH.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";const{expect:a,fn:M,userEvent:o}=__STORYBOOK_MODULE_TEST__,Z={title:"Composants/Textarea/Textarea",tags:["autodocs"],component:d,argTypes:{value:{control:"text"},label:{control:"text"},labelPosition:{control:"select",options:["top","side"],description:"Position of the label relative to the textarea"},disabled:{control:"boolean"},assistiveTextAppearance:{control:"select",options:["description","error","success","link"],description:"Appearance of the assistive text"},assistiveTextLink:{control:"text",description:"Link for the assistive text when appearance is 'link'"},required:{control:"boolean",description:"Whether the textarea is required"},showLabelRequirement:{control:"boolean",description:"Whether to show the requirement indicator in the label"},maxLength:{control:"number",description:"Maximum number of characters allowed in the textarea"},showCounter:{control:"boolean",description:"Whether to display the character count"},readOnly:{control:"boolean",description:"Whether the textarea is read-only"},placeholder:{control:"text"}},args:{disabled:!1,"onUpdate:value":M()},render:e=>({components:{Textarea:d},setup:()=>({args:e}),template:'<Textarea v-bind="args" rows="3" />'})},r={args:{id:"my-textarea",label:"Label",labelId:"LabelId",assistiveTextLabel:"Assistive text for the textarea",required:!1,showLabelRequirement:!1,readOnly:!1,placeholder:"Enter text here"},play:async({canvas:e})=>{const t=e.getByRole("textbox",{name:"Label"});a(t).toHaveAttribute("rows","3"),a(t).toHaveAccessibleDescription("Assistive text for the textarea")}},s={tags:["!autodocs"],args:{...r.args},render:e=>({components:{Textarea:d},setup:()=>({args:e,value:V("Initial")}),template:`
      <Textarea v-bind="args" v-model:value="value" />
      <button @click="value = 'From the parent'">Set from the parent</button>
      <p data-testid="model">{{ value }}</p>
    `}),play:async({canvas:e})=>{const t=e.getByRole("textbox");await o.type(t," text"),a(e.getByTestId("model")).toHaveTextContent("Initial text"),await o.click(e.getByRole("button")),a(t).toHaveValue("From the parent")}},l={tags:["!autodocs"],args:{...r.args,maxLength:10,showCounter:!0},play:async({canvas:e,args:t})=>{const n=e.getByRole("textbox");await o.type(n,"Hello World"),a(t["onUpdate:value"]).toHaveBeenCalledTimes(10),a(n).toHaveValue("Hello Worl"),a(e.getByText("10/10")).toBeVisible()}},c={args:{...r.args,maxLength:100,assistiveTextLabel:"Error message",assistiveTextAppearance:"error"}},i={tags:["!autodocs"],args:{...r.args,errorMessage:"Error message"},render:e=>({components:{Textarea:d},setup:()=>({args:e}),template:'<Textarea v-bind="args" aria-invalid="true" />'}),play:async({canvas:e})=>{const t=e.getByRole("textbox");a(t).toHaveAccessibleDescription("Error message"),a(t).toHaveAttribute("data-assistive-text-appearance","error")}},p={tags:["!autodocs"],args:{...r.args,readOnly:!0,value:"This is a read-only textarea."},play:async({canvas:e,args:t})=>{const n=e.getByRole("textbox");await q(),await o.tab(),a(n).toHaveFocus(),await o.type(n,"Hello World"),a(t["onUpdate:value"]).not.toHaveBeenCalled(),a(n).toHaveValue(t.value)}},u={tags:["!autodocs"],args:{...r.args,disabled:!0},play:async({canvas:e})=>{const t=e.getByRole("textbox");await o.tab(),a(t).not.toHaveFocus(),a(t).not.toHaveAttribute("placeholder")}},x={tags:["!autodocs"],args:{...r.args},play:async({canvas:e})=>{const t=e.getByRole("textbox");await q(),await o.tab(),a(t).toHaveFocus(),t.blur()}};var m,g,v;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    id: "my-textarea",
    label: "Label",
    labelId: "LabelId",
    assistiveTextLabel: "Assistive text for the textarea",
    required: false,
    showLabelRequirement: false,
    readOnly: false,
    placeholder: "Enter text here"
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox", {
      name: "Label"
    });
    expect(textarea).toHaveAttribute("rows", "3");
    expect(textarea).toHaveAccessibleDescription("Assistive text for the textarea");
  }
}`,...(v=(g=r.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var b,y,h;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Textarea
    },
    setup: () => ({
      args,
      value: ref("Initial")
    }),
    template: \`
      <Textarea v-bind="args" v-model:value="value" />
      <button @click="value = 'From the parent'">Set from the parent</button>
      <p data-testid="model">{{ value }}</p>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, " text");
    expect(canvas.getByTestId("model")).toHaveTextContent("Initial text");
    await userEvent.click(canvas.getByRole("button"));
    expect(textarea).toHaveValue("From the parent");
  }
}`,...(h=(y=s.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};var f,H,T;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 10,
    showCounter: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).toHaveBeenCalledTimes(10);
    expect(textarea).toHaveValue("Hello Worl");
    expect(canvas.getByText("10/10")).toBeVisible();
  }
}`,...(T=(H=l.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var w,B,E;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    maxLength: 100,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error"
  }
}`,...(E=(B=c.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var R,L,A;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    errorMessage: "Error message"
  },
  render: args => ({
    components: {
      Textarea
    },
    setup: () => ({
      args
    }),
    template: \`<Textarea v-bind="args" aria-invalid="true" />\`
  }),
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    expect(textarea).toHaveAccessibleDescription("Error message");
    expect(textarea).toHaveAttribute("data-assistive-text-appearance", "error");
  }
}`,...(A=(L=i.parameters)==null?void 0:L.docs)==null?void 0:A.source}}};var C,D,I;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    readOnly: true,
    value: "This is a read-only textarea."
  },
  play: async ({
    canvas,
    args
  }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).not.toHaveBeenCalled();
    expect(textarea).toHaveValue(args.value);
  }
}`,...(I=(D=p.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var O,S,_;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.tab();
    expect(textarea).not.toHaveFocus();
    expect(textarea).not.toHaveAttribute("placeholder");
  }
}`,...(_=(S=u.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var F,W,k;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    textarea.blur();
  }
}`,...(k=(W=x.parameters)==null?void 0:W.docs)==null?void 0:k.source}}};const $=["Default","Model","CharacterCount","Error","AriaInvalid","ReadOnly","Disabled","KeyboardInteraction"];export{i as AriaInvalid,l as CharacterCount,r as Default,u as Disabled,c as Error,x as KeyboardInteraction,s as Model,p as ReadOnly,$ as __namedExportsOrder,Z as default};
