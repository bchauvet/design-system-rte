import{_ as le,R as ce,a as ue,b as pe}from"./RadioButton-Un4H5uKh.js";import{p as ge}from"./iframe-BycyvtMk.js";import{a as R}from"./testing.utils-DWJWtQDP.js";import"./log-handlers-Dec9J-2e.js";import"./useContainerAttrs-DF0JyMzm.js";import"./AssistiveText-BLLnrInZ.js";import"./Icon-CpCh9Xrb.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-K3kUQ_IE.js";import"./link.constants-BsLDjXXg.js";const{expect:a,fn:ve,userEvent:B}=__STORYBOOK_MODULE_TEST__,fe={title:"Composants/RadioButton",component:le,tags:["autodocs"],argTypes:{labelText:{control:"text"},groupName:{control:"text"},isDisabled:{control:"boolean"},isError:{control:"boolean"},isReadOnly:{control:"boolean"},errorText:{control:"text"},descriptionText:{control:"text"}},args:{onChange:ve()}},de=e=>r=>({components:{RadioButton:le},setup:()=>({args:r,selectedValue:ge("a")}),template:e}),o={args:{labelText:"Radio Button",value:"radio-button",groupName:"radio-group",isDisabled:!1,isError:!1,isReadOnly:!1},play:async({canvas:e,args:r})=>{const n=e.getByRole("radio",{name:"Radio Button"});await B.click(n),a(n).toBeChecked(),a(r.onChange).toHaveBeenCalledTimes(1)}},t={args:{...o.args,labelText:"Livraison standard",value:"standard-delivery",groupName:"assistive-text-radio-group",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",errorText:""},play:async({canvas:e})=>{a(e.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible(),a(e.getByRole("radio",{name:"Livraison standard"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}},i={args:{...o.args,groupName:"states-radio-group"},render:de(`
    <div style="display: flex; gap: 8px">
      <RadioButton v-bind="args" label-text="Disabled" value="disabled-radio-button" is-disabled />
      <RadioButton v-bind="args" label-text="Error" value="error-radio-button" is-error />
      <RadioButton v-bind="args" label-text="Read Only" value="readonly-radio-button" is-read-only />
      <RadioButton v-bind="args" label-text="Initially Checked" value="initial-checked-radio-button" is-checked />
    </div>
  `)},l={tags:["!autodocs"],args:{...o.args},render:de(`
    <RadioButton
      v-for="value in ['a', 'b']"
      :key="value"
      group-name="controlled"
      :label-text="value"
      :value="value"
      :is-checked="selectedValue === value"
      @change="selectedValue = value"
    />
    <RadioButton group-name="refused" label-text="refused" value="refused" :is-checked="false" />
    <RadioButton group-name="controlled" label-text="read only" value="c" is-read-only :is-checked="false" />
  `),play:async({canvas:e})=>{const r=n=>e.getByRole("radio",{name:n});await B.click(r("b")),a(r("b")).toBeChecked(),a(r("a")).not.toBeChecked(),await B.click(r("refused")),a(r("refused")).not.toBeChecked(),r("read only").click(),a(r("read only")).not.toBeChecked(),a(r("b")).toBeChecked()}},d={args:{...o.args,labelText:"Disabled",groupName:"disabled-radio-group",isDisabled:!0}},c={args:{...t.args,isDisabled:!0},play:async({canvas:e})=>{a(e.getByRole("radio",{name:"Livraison standard"})).toBeDisabled(),a(e.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement).toHaveAttribute("data-disabled","true")}},u={args:{...o.args,labelText:"Read Only",groupName:"readonly-radio-group",isReadOnly:!0}},s={args:{...t.args,labelText:"Error",value:"error-radio-button",groupName:"error-radio-group",isError:!0,errorText:"Sélectionnez une option valide."},play:async({canvas:e})=>{a(e.getByText("Sélectionnez une option valide.")).toBeVisible(),a(e.getByRole("radio",{name:"Error"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.")}},p={tags:["!autodocs"],args:{...t.args,errorText:"Sélectionnez une option valide."},play:async({canvas:e})=>{a(e.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument(),a(e.getByRole("radio")).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}},g={tags:["!autodocs"],args:{...s.args,isDisabled:!0},beforeEach:()=>R(ce),play:async({canvas:e})=>{a(e.queryByRole("radio")).not.toBeInTheDocument()}},v={tags:["!autodocs"],args:{...s.args,isReadOnly:!0},beforeEach:()=>R(ue),play:async({canvas:e})=>{a(e.queryByRole("radio")).not.toBeInTheDocument()}},m={args:{...o.args,labelText:"Initially Checked",groupName:"initial-checked-radio-group",isChecked:!0},play:async({canvas:e})=>{a(e.getByRole("radio",{name:"Initially Checked"})).toBeChecked()}},y={tags:["!autodocs"],args:{...o.args,labelText:"",groupName:"hidden-label-radio-group"},beforeEach:()=>R(pe),play:async({canvas:e})=>{a(e.queryByRole("radio")).not.toBeInTheDocument()}},b={tags:["!autodocs"],args:{...o.args,labelText:"",ariaLabel:"Radio Button",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",groupName:"hidden-label-aria-only-radio-group"},play:async({canvas:e})=>{a(e.getByRole("radio",{name:"Radio Button"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}};var x,T,h;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    labelText: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    isDisabled: false,
    isError: false,
    isReadOnly: false
  },
  play: async ({
    canvas,
    args
  }) => {
    const radioButton = canvas.getByRole("radio", {
      name: "Radio Button"
    });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
    expect(args.onChange).toHaveBeenCalledTimes(1);
  }
}`,...(h=(T=o.parameters)==null?void 0:T.docs)==null?void 0:h.source}}};var D,E,f;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "Livraison standard",
    value: "standard-delivery",
    groupName: "assistive-text-radio-group",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    errorText: ""
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(f=(E=t.parameters)==null?void 0:E.docs)==null?void 0:f.source}}};var k,L,O;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "states-radio-group"
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px">
      <RadioButton v-bind="args" label-text="Disabled" value="disabled-radio-button" is-disabled />
      <RadioButton v-bind="args" label-text="Error" value="error-radio-button" is-error />
      <RadioButton v-bind="args" label-text="Read Only" value="readonly-radio-button" is-read-only />
      <RadioButton v-bind="args" label-text="Initially Checked" value="initial-checked-radio-button" is-checked />
    </div>
  \`)
}`,...(O=(L=i.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var A,_,S;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <RadioButton
      v-for="value in ['a', 'b']"
      :key="value"
      group-name="controlled"
      :label-text="value"
      :value="value"
      :is-checked="selectedValue === value"
      @change="selectedValue = value"
    />
    <RadioButton group-name="refused" label-text="refused" value="refused" :is-checked="false" />
    <RadioButton group-name="controlled" label-text="read only" value="c" is-read-only :is-checked="false" />
  \`),
  play: async ({
    canvas
  }) => {
    const getRadio = (name: string) => canvas.getByRole<HTMLInputElement>("radio", {
      name
    });
    await userEvent.click(getRadio("b"));
    expect(getRadio("b")).toBeChecked();
    expect(getRadio("a")).not.toBeChecked();
    await userEvent.click(getRadio("refused"));
    expect(getRadio("refused")).not.toBeChecked();
    getRadio("read only").click();
    expect(getRadio("read only")).not.toBeChecked();
    expect(getRadio("b")).toBeChecked();
  }
}`,...(S=(_=l.parameters)==null?void 0:_.docs)==null?void 0:S.source}}};var C,N,I;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "Disabled",
    groupName: "disabled-radio-group",
    isDisabled: true
  }
}`,...(I=(N=d.parameters)==null?void 0:N.docs)==null?void 0:I.source}}};var H,j,z;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...WithAssistiveText.args,
    isDisabled: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toBeDisabled();
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement).toHaveAttribute("data-disabled", "true");
  }
}`,...(z=(j=c.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var V,W,q;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "Read Only",
    groupName: "readonly-radio-group",
    isReadOnly: true
  }
}`,...(q=(W=u.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};var U,w,M;s.parameters={...s.parameters,docs:{...(U=s.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...WithAssistiveText.args,
    labelText: "Error",
    value: "error-radio-button",
    groupName: "error-radio-group",
    isError: true,
    errorText: "Sélectionnez une option valide."
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    expect(canvas.getByRole("radio", {
      name: "Error"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.");
  }
}`,...(M=(w=s.parameters)==null?void 0:w.docs)==null?void 0:M.source}}};var Y,G,K;p.parameters={...p.parameters,docs:{...(Y=p.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    errorText: "Sélectionnez une option valide."
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument();
    expect(canvas.getByRole("radio")).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(K=(G=p.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var F,J,P;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isDisabled: true
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_DISABLED_AND_ERROR),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(P=(J=g.parameters)==null?void 0:J.docs)==null?void 0:P.source}}};var Q,X,Z;v.parameters={...v.parameters,docs:{...(Q=v.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isReadOnly: true
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_READ_ONLY_AND_ERROR),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(Z=(X=v.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var $,ee,ae;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "Initially Checked",
    groupName: "initial-checked-radio-group",
    isChecked: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("radio", {
      name: "Initially Checked"
    })).toBeChecked();
  }
}`,...(ae=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var re,oe,te;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    groupName: "hidden-label-radio-group"
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(te=(oe=y.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var se,ne,ie;b.parameters={...b.parameters,docs:{...(se=b.parameters)==null?void 0:se.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    ariaLabel: "Radio Button",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    groupName: "hidden-label-aria-only-radio-group"
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("radio", {
      name: "Radio Button"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(ie=(ne=b.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};const ke=["Default","WithAssistiveText","States","Controlled","Disabled","DisabledWithAssistiveText","ReadOnly","Error","InactiveErrorText","DisabledAndError","ReadOnlyAndError","InitialChecked","HiddenLabel","HiddenLabelWithAriaLabelOnly"];export{l as Controlled,o as Default,d as Disabled,g as DisabledAndError,c as DisabledWithAssistiveText,s as Error,y as HiddenLabel,b as HiddenLabelWithAriaLabelOnly,p as InactiveErrorText,m as InitialChecked,u as ReadOnly,v as ReadOnlyAndError,i as States,t as WithAssistiveText,ke as __namedExportsOrder,fe as default};
