import{_ as K,S as M}from"./Switch-D33RSVYa.js";import{S as u,E as F}from"./keyboard.constants-CQQ7178-.js";import{p as P}from"./iframe-DCMQJHlb.js";import{f as Y,a as G}from"./testing.utils-DWJWtQDP.js";import"./log-handlers-Dec9J-2e.js";import"./useContainerAttrs-OsCR78Vc.js";import"./Icon-BJYYSaog.js";import"./preload-helper-Dp1pzeXC.js";const{expect:e,fn:V,userEvent:c}=__STORYBOOK_MODULE_TEST__,te={title:"Composants/Switch/Switch",component:K,tags:["autodocs"],argTypes:{label:{control:"text",description:"Label for the switch"},appearance:{control:"select",options:["brand","neutral"],description:"Appearance of the switch"},showIcon:{control:"boolean",description:"Whether to show the icon"},disabled:{control:"boolean",description:"Whether the switch is disabled"},readOnly:{control:"boolean",description:"Whether the switch is read-only"},checked:{control:"boolean",description:"Checked state (controlled)"},defaultChecked:{control:"boolean",description:"Default checked state (uncontrolled)"}},args:{"onUpdate:checked":V()}},m=n=>t=>({components:{Switch:K},setup:()=>({args:t,checked:P(!1)}),template:n}),s={args:{label:"Label",disabled:!1,readOnly:!1,appearance:"brand",showIcon:!0},render:m('<Switch v-bind="args" v-model:checked="checked" />'),play:async({canvas:n})=>{const t=n.getByRole("switch",{name:"Label"});await Y(),await c.tab(),e(t).toHaveFocus(),await c.keyboard(u),e(t).toBeChecked(),await c.keyboard(u),e(t).not.toBeChecked(),await c.keyboard(F),e(t).not.toBeChecked(),t.blur()}},o={render:m(`
    <div style="display: flex; gap: 16px">
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
  `)},r={render:m(`
    <div style="display: flex; gap: 16px">
      <Switch label="Avec label et icône" show-icon />
      <Switch label="Sans icône" :show-icon="false" />
    </div>
  `)},l={args:{label:"Uncontrolled Switch",defaultChecked:!0},play:async({canvas:n,canvasElement:t,args:a})=>{const q=n.getByRole("switch");e(q).toBeChecked(),t.querySelector("input + [data-checked]").click(),e(a["onUpdate:checked"]).toHaveBeenCalledWith(!1)}},i={tags:["!autodocs"],render:m('<Switch aria-label="Accessible switch" class="custom-class" name="field" />'),play:async({canvas:n,canvasElement:t})=>{const a=n.getByRole("switch",{name:"Accessible switch"});e(a).toHaveAttribute("name","field"),e(t.querySelector(".custom-class")).toContainElement(a)}},d={tags:["!autodocs"],beforeEach:G(M),play:async({canvas:n})=>{e(n.queryByRole("switch")).not.toBeInTheDocument()}},p={args:{label:"Disabled Switch",disabled:!0}},h={args:{label:"Read-Only Switch",readOnly:!0},play:async({canvas:n,args:t})=>{const a=n.getByRole("switch");e(a).toHaveAttribute("aria-readonly","true"),e(a).not.toBeDisabled(),await Y(),await c.tab(),e(a).toHaveFocus(),await c.keyboard(u),e(a).not.toBeChecked(),await c.click(a),e(a).not.toBeChecked(),e(t["onUpdate:checked"]).not.toHaveBeenCalled(),a.blur()}};var w,b,E;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Label",
    disabled: false,
    readOnly: false,
    appearance: "brand",
    showIcon: true
  },
  render: renderTemplate(\`<Switch v-bind="args" v-model:checked="checked" />\`),
  play: async ({
    canvas
  }) => {
    const switchElement = canvas.getByRole("switch", {
      name: "Label"
    });
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).toBeChecked();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();
    await userEvent.keyboard(ENTER_KEY);
    expect(switchElement).not.toBeChecked();
    switchElement.blur();
  }
}`,...(E=(b=s.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};var y,S,v;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: renderTemplate(\`
    <div style="display: flex; gap: 16px">
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
  \`)
}`,...(v=(S=o.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var g,f,k;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: renderTemplate(\`
    <div style="display: flex; gap: 16px">
      <Switch label="Avec label et icône" show-icon />
      <Switch label="Sans icône" :show-icon="false" />
    </div>
  \`)
}`,...(k=(f=r.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var B,C,x;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: "Uncontrolled Switch",
    defaultChecked: true
  },
  play: async ({
    canvas,
    canvasElement,
    args
  }) => {
    const switchElement = canvas.getByRole("switch");
    expect(switchElement).toBeChecked();

    // The visible thumb is next to the native input.
    canvasElement.querySelector<HTMLElement>("input + [data-checked]")!.click();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(false);
  }
}`,...(x=(C=l.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var A,_,R;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  render: renderTemplate(\`<Switch aria-label="Accessible switch" class="custom-class" name="field" />\`),
  play: async ({
    canvas,
    canvasElement
  }) => {
    const switchElement = canvas.getByRole("switch", {
      name: "Accessible switch"
    });
    expect(switchElement).toHaveAttribute("name", "field");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(switchElement);
  }
}`,...(R=(_=i.parameters)==null?void 0:_.docs)==null?void 0:R.source}}};var T,O,H;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  beforeEach: acceptLogError(SWITCH_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("switch")).not.toBeInTheDocument();
  }
}`,...(H=(O=d.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var I,D,N;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: "Disabled Switch",
    disabled: true
  }
}`,...(N=(D=p.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var L,U,W;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: "Read-Only Switch",
    readOnly: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const switchElement = canvas.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-readonly", "true");
    expect(switchElement).not.toBeDisabled();
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();
    await userEvent.click(switchElement);
    expect(switchElement).not.toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    switchElement.blur();
  }
}`,...(W=(U=h.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};const ae=["Default","Appearances","IconVisibility","Uncontrolled","AccessibleName","WithoutAccessibleName","Disabled","ReadOnly"];export{i as AccessibleName,o as Appearances,s as Default,p as Disabled,r as IconVisibility,h as ReadOnly,l as Uncontrolled,d as WithoutAccessibleName,ae as __namedExportsOrder,te as default};
