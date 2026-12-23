import{S as B}from"./keyboard.constants-CQQ7178-.js";import{p as Ie}from"./iframe-BSBRVPVE.js";import{f as Te}from"./testing.utils-DWJWtQDP.js";import{R as fe,T as we}from"./Icon-oAHrElHH.js";import{_ as he}from"./TextInput-73corLu0.js";import"./preload-helper-Dp1pzeXC.js";import"./BaseTextInput-CSWCJBHi.js";import"./useContainerAttrs-N38ygdxd.js";import"./AssistiveText-DTtrauv3.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./IconButton-DdqRVi46.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";const{expect:t,fn:w,userEvent:r}=__STORYBOOK_MODULE_TEST__,Be=Object.keys(fe),Se=Object.keys(we),Ye={title:"Composants/TextInput/TextInput",component:he,tags:["autodocs"],argTypes:{value:{control:"text"},label:{control:"text"},labelPosition:{control:{type:"radio"},options:["top","side"]},required:{control:"boolean"},showCounter:{control:"boolean"},maxLength:{control:"number"},leftIcon:{control:"select",options:["",...Be,...Se].sort((e,a)=>e.localeCompare(a)),description:"Nom de l’icône à afficher"},rightIconAction:{control:{type:"select"},options:[void 0,"clean","visibilityOn","visibilityOff"]},showLabelRequirement:{control:"boolean"},assistiveAppearance:{control:{type:"select"},options:["description","error","success","link"]},showAssistiveIcon:{control:"boolean"},assistiveTextLabel:{control:"text"},disabled:{control:"boolean"},error:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},compactSpacing:{control:"boolean"}},args:{"onUpdate:value":w(),onRightIconClick:w(),onEnterKeyDown:w()}},i="display: flex; flex-direction: column; gap: 32px; font-family: 'Nunito Sans'",o=e=>a=>({components:{TextInput:he},setup:()=>({args:a,value:Ie("Initial")}),template:e}),n={args:{label:"Label",labelPosition:"top",required:!1,disabled:!1,showCounter:!1,showLabelRequirement:!1,assistiveAppearance:"description",showAssistiveIcon:!1,error:!1,readOnly:!1,maxLength:150,placeholder:"Ajouter du texte",compactSpacing:!1},play:async({canvas:e})=>{t(e.getByRole("textbox",{name:"Label"})).toHaveAttribute("placeholder","Ajouter du texte")}},c={tags:["!autodocs"],args:{...n.args},render:o(`
    <TextInput v-bind="args" v-model:value="value" name="field" class="custom-class" />
    <button @click="value = 'From the parent'">Set from the parent</button>
    <p data-testid="model">{{ value }}</p>
  `),play:async({canvas:e,canvasElement:a})=>{const s=e.getByRole("textbox");t(s).toHaveValue("Initial"),t(s).toHaveAttribute("name","field"),t(a.querySelector(".custom-class")).toContainElement(s),await r.type(s," text"),t(e.getByTestId("model")).toHaveTextContent("Initial text"),await r.click(e.getByRole("button",{name:"Set from the parent"})),t(s).toHaveValue("From the parent")}},p={args:{...n.args,compactSpacing:!0}},l={tags:["!autodocs"],args:{...n.args,maxLength:15,showCounter:!0}},d={tags:["!autodocs"],args:{...l.args},play:async({canvas:e})=>{const a=e.getByRole("textbox");await r.type(a,"Lorem ipsum dolor sit amet"),t(a).toHaveValue("Lorem ipsum dol"),t(e.getByTestId("input-counter")).toHaveTextContent("15/15")}},u={args:{...n.args,error:!0,assistiveAppearance:"error",showAssistiveIcon:!0,assistiveTextLabel:"Error message"},play:async({canvas:e})=>{const a=e.getByRole("textbox");t(a).toBeInvalid(),t(a).toHaveAccessibleDescription("Error message")}},v={args:{...n.args},render:o(`
    <div style="${i}">
      <TextInput v-bind="args" label="Enabled" />
      <TextInput v-bind="args" label="Disabled" disabled />
      <TextInput v-bind="args" label="Read only" value="Read only text" right-icon-action="clean" read-only />
      <TextInput v-bind="args" label="Error" assistive-text-label="Error message" assistive-appearance="error" error />
    </div>
  `),play:async({canvas:e})=>{t(e.getByRole("textbox",{name:"Disabled"})).not.toHaveAttribute("placeholder"),t(e.queryByTestId("right-icon")).not.toBeInTheDocument()}},b={args:{...n.args},render:o(`
    <div style="${i}">
      <div>
        <h3>Default width (300px)</h3>
        <TextInput v-bind="args" label="Default" />
      </div>
      <div>
        <h3>20px width (truncated to min-width 48px)</h3>
        <TextInput v-bind="args" label="20px" width="20px" />
      </div>
      <div>
        <h3>100% width</h3>
        <TextInput v-bind="args" label="100%" width="100%" />
      </div>
    </div>
  `)},g={args:{...n.args},render:o(`
    <div style="${i}">
      <TextInput v-bind="args" label="Top" label-position="top" />
      <TextInput v-bind="args" label="Side" label-position="side" />
    </div>
  `)},m={args:{...n.args},render:o(`
    <div style="${i}">
      <div>
        <h3>Required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required show-label-requirement />
      </div>
      <div>
        <h3>Required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required />
      </div>
      <div>
        <h3>Not required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" show-label-requirement />
      </div>
      <div>
        <h3>Not required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" />
      </div>
    </div>
  `),play:async({canvas:e})=>{const a=e.getAllByRole("textbox");t(a[0]).toBeRequired(),t(a[2]).not.toBeRequired()}},x={args:{...n.args,assistiveTextLabel:"Assistive text"},render:o(`
    <div style="${i}">
      <TextInput v-bind="args" label="Description" assistive-appearance="description" />
      <TextInput v-bind="args" label="Error" assistive-appearance="error" error />
      <TextInput v-bind="args" label="Success" assistive-appearance="success" />
      <TextInput v-bind="args" label="Link" assistive-appearance="link" />
      <TextInput v-bind="args" label="Error + icon" assistive-appearance="error" show-assistive-icon error />
      <TextInput v-bind="args" label="Success + icon" assistive-appearance="success" show-assistive-icon />
    </div>
  `)},y={args:{...n.args,leftIcon:"search"},render:o(`
    <div style="${i}">
      <TextInput v-bind="args" label="Search icon" />
      <TextInput v-bind="args" label="Search icon + error" error />
    </div>
  `),play:async({canvas:e})=>{t(e.getByTestId("left-icon search")).toBeVisible(),t(e.getByTestId("left-icon error")).toBeVisible(),await r.click(e.getByTestId("left-icon search")),t(e.getByRole("textbox",{name:"Search icon"})).toHaveFocus()}},h={tags:["!autodocs"],args:{...n.args,rightIconAction:"clean"},play:async({canvas:e,args:a})=>{const s=e.getByRole("textbox");t(e.queryByRole("button")).not.toBeInTheDocument(),await r.type(s,"Hello"),await r.tab(),t(e.getByRole("button",{name:"Effacer"})).toHaveFocus(),await r.keyboard(B),t(s).toHaveValue(""),t(a["onUpdate:value"]).toHaveBeenLastCalledWith(""),t(a.onRightIconClick).toHaveBeenCalledTimes(1),t(e.queryByRole("button")).not.toBeInTheDocument()}},I={tags:["!autodocs"],args:{...n.args},play:async({canvas:e})=>{await Te(),await r.tab(),t(e.getByRole("textbox")).toHaveFocus()}},T={tags:["!autodocs"],args:{...n.args},play:async({canvas:e,args:a})=>{await r.type(e.getByRole("textbox"),"Hello{Enter}"),t(a.onEnterKeyDown).toHaveBeenCalledWith("Hello")}},f={tags:["!autodocs"],args:{...n.args,rightIconAction:"visibilityOff"},play:async({canvas:e})=>{const a=e.getByLabelText("Label");await r.type(a,"Hello"),await r.tab(),t(a).toHaveAttribute("type","text"),await r.keyboard(B),t(a).toHaveAttribute("type","password"),t(e.getByRole("button",{name:"Afficher le texte"})).toHaveFocus(),await r.keyboard(B),t(a).toHaveAttribute("type","text")}};var S,R,E;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: "Label",
    labelPosition: "top",
    required: false,
    disabled: false,
    showCounter: false,
    showLabelRequirement: false,
    assistiveAppearance: "description",
    showAssistiveIcon: false,
    error: false,
    readOnly: false,
    maxLength: 150,
    placeholder: "Ajouter du texte",
    compactSpacing: false
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("textbox", {
      name: "Label"
    })).toHaveAttribute("placeholder", "Ajouter du texte");
  }
}`,...(E=(R=n.parameters)==null?void 0:R.docs)==null?void 0:E.source}}};var H,A,q;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <TextInput v-bind="args" v-model:value="value" name="field" class="custom-class" />
    <button @click="value = 'From the parent'">Set from the parent</button>
    <p data-testid="model">{{ value }}</p>
  \`),
  play: async ({
    canvas,
    canvasElement
  }) => {
    const input = canvas.getByRole("textbox");
    expect(input).toHaveValue("Initial");
    expect(input).toHaveAttribute("name", "field");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(input);
    await userEvent.type(input, " text");
    expect(canvas.getByTestId("model")).toHaveTextContent("Initial text");
    await userEvent.click(canvas.getByRole("button", {
      name: "Set from the parent"
    }));
    expect(input).toHaveValue("From the parent");
  }
}`,...(q=(A=c.parameters)==null?void 0:A.docs)==null?void 0:q.source}}};var C,L,D;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  }
}`,...(D=(L=p.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var k,_,K;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 15,
    showCounter: true
  }
}`,...(K=(_=l.parameters)==null?void 0:_.docs)==null?void 0:K.source}}};var O,V,F;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...CharacterCount.args
  },
  play: async ({
    canvas
  }) => {
    const textInput = canvas.getByRole("textbox");
    await userEvent.type(textInput, "Lorem ipsum dolor sit amet");
    expect(textInput).toHaveValue("Lorem ipsum dol");
    expect(canvas.getByTestId("input-counter")).toHaveTextContent("15/15");
  }
}`,...(F=(V=d.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var $,P,j;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true,
    assistiveAppearance: "error",
    showAssistiveIcon: true,
    assistiveTextLabel: "Error message"
  },
  play: async ({
    canvas
  }) => {
    const textInput = canvas.getByRole("textbox");
    expect(textInput).toBeInvalid();
    expect(textInput).toHaveAccessibleDescription("Error message");
  }
}`,...(j=(P=u.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var N,Y,U;v.parameters={...v.parameters,docs:{...(N=v.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <TextInput v-bind="args" label="Enabled" />
      <TextInput v-bind="args" label="Disabled" disabled />
      <TextInput v-bind="args" label="Read only" value="Read only text" right-icon-action="clean" read-only />
      <TextInput v-bind="args" label="Error" assistive-text-label="Error message" assistive-appearance="error" error />
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("textbox", {
      name: "Disabled"
    })).not.toHaveAttribute("placeholder");
    expect(canvas.queryByTestId("right-icon")).not.toBeInTheDocument();
  }
}`,...(U=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:U.source}}};var W,M,z;b.parameters={...b.parameters,docs:{...(W=b.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <div>
        <h3>Default width (300px)</h3>
        <TextInput v-bind="args" label="Default" />
      </div>
      <div>
        <h3>20px width (truncated to min-width 48px)</h3>
        <TextInput v-bind="args" label="20px" width="20px" />
      </div>
      <div>
        <h3>100% width</h3>
        <TextInput v-bind="args" label="100%" width="100%" />
      </div>
    </div>
  \`)
}`,...(z=(M=b.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};var G,J,Q;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <TextInput v-bind="args" label="Top" label-position="top" />
      <TextInput v-bind="args" label="Side" label-position="side" />
    </div>
  \`)
}`,...(Q=(J=g.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <div>
        <h3>Required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required show-label-requirement />
      </div>
      <div>
        <h3>Required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required />
      </div>
      <div>
        <h3>Not required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" show-label-requirement />
      </div>
      <div>
        <h3>Not required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" />
      </div>
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    const fields = canvas.getAllByRole("textbox");
    expect(fields[0]).toBeRequired();
    expect(fields[2]).not.toBeRequired();
  }
}`,...(ee=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,ae,ne;x.parameters={...x.parameters,docs:{...(te=x.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    assistiveTextLabel: "Assistive text"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <TextInput v-bind="args" label="Description" assistive-appearance="description" />
      <TextInput v-bind="args" label="Error" assistive-appearance="error" error />
      <TextInput v-bind="args" label="Success" assistive-appearance="success" />
      <TextInput v-bind="args" label="Link" assistive-appearance="link" />
      <TextInput v-bind="args" label="Error + icon" assistive-appearance="error" show-assistive-icon error />
      <TextInput v-bind="args" label="Success + icon" assistive-appearance="success" show-assistive-icon />
    </div>
  \`)
}`,...(ne=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var re,se,oe;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leftIcon: "search"
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <TextInput v-bind="args" label="Search icon" />
      <TextInput v-bind="args" label="Search icon + error" error />
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByTestId("left-icon search")).toBeVisible();
    expect(canvas.getByTestId("left-icon error")).toBeVisible();
    await userEvent.click(canvas.getByTestId("left-icon search"));
    expect(canvas.getByRole("textbox", {
      name: "Search icon"
    })).toHaveFocus();
  }
}`,...(oe=(se=y.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,le,ce;h.parameters={...h.parameters,docs:{...(ie=h.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "clean"
  },
  play: async ({
    canvas,
    args
  }) => {
    const textInput = canvas.getByRole("textbox");
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await userEvent.type(textInput, "Hello");
    await userEvent.tab();
    expect(canvas.getByRole("button", {
      name: "Effacer"
    })).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveValue("");
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith("");
    expect(args.onRightIconClick).toHaveBeenCalledTimes(1);
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  }
}`,...(ce=(le=h.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var pe,de,ue;I.parameters={...I.parameters,docs:{...(pe=I.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(canvas.getByRole("textbox")).toHaveFocus();
  }
}`,...(ue=(de=I.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};var ve,be,ge;T.parameters={...T.parameters,docs:{...(ve=T.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas,
    args
  }) => {
    await userEvent.type(canvas.getByRole("textbox"), "Hello{Enter}");
    expect(args.onEnterKeyDown).toHaveBeenCalledWith("Hello");
  }
}`,...(ge=(be=T.parameters)==null?void 0:be.docs)==null?void 0:ge.source}}};var me,xe,ye;f.parameters={...f.parameters,docs:{...(me=f.parameters)==null?void 0:me.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "visibilityOff"
  },
  play: async ({
    canvas
  }) => {
    const textInput = canvas.getByLabelText("Label");
    await userEvent.type(textInput, "Hello");
    await userEvent.tab();
    expect(textInput).toHaveAttribute("type", "text");
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "password");
    expect(canvas.getByRole("button", {
      name: "Afficher le texte"
    })).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "text");
  }
}`,...(ye=(xe=f.parameters)==null?void 0:xe.docs)==null?void 0:ye.source}}};const Ue=["Default","Model","CompactSpacing","CharacterCount","CharacterCountTest","Error","InteractionStates","Sizes","LabelPosition","RequiredIndicator","AssistiveText","LeftIcon","RightIconClean","KeyboardInteraction","EnterKeyDown","KeyboardRightIconVisibility"];export{x as AssistiveText,l as CharacterCount,d as CharacterCountTest,p as CompactSpacing,n as Default,T as EnterKeyDown,u as Error,v as InteractionStates,I as KeyboardInteraction,f as KeyboardRightIconVisibility,g as LabelPosition,y as LeftIcon,c as Model,m as RequiredIndicator,h as RightIconClean,b as Sizes,Ue as __namedExportsOrder,Ye as default};
