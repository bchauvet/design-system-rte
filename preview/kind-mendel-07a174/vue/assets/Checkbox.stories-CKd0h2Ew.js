import{T as U}from"./keyboard-test.constants-CjCB-RJa.js";import{p as u}from"./iframe-BSBRVPVE.js";import{f as P}from"./testing.utils-DWJWtQDP.js";import{_ as k}from"./Checkbox-CZit-umI.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./useContainerAttrs-N38ygdxd.js";import"./Icon-oAHrElHH.js";const{expect:c,fn:W,userEvent:o}=__STORYBOOK_MODULE_TEST__,Z={title:"Composants/Checkbox/Checkbox",component:k,tags:["autodocs"],argTypes:{labelText:{control:"text"},descriptionText:{control:"text"},isError:{control:"boolean"},isDisabled:{control:"boolean"},indeterminate:{control:"boolean"},errorText:{control:"text"},isReadOnly:{control:"boolean"}},args:{"onUpdate:checked":W()}},n={args:{id:"my-checkbox",labelText:"Label",descriptionText:"Description",isDisabled:!1,isReadOnly:!1,indeterminate:!1,errorText:""},play:async({canvas:e,args:a})=>{const t=e.getByRole("checkbox",{name:"Label"}),{width:F,height:M}=t.getBoundingClientRect();c(F).toBeGreaterThanOrEqual(24),c(M).toBeGreaterThanOrEqual(24),c(t).toHaveAccessibleDescription("Description"),await o.click(t),c(t).toBeChecked(),c(a["onUpdate:checked"]).toHaveBeenCalledWith(!0),t.blur()}},s={tags:["!autodocs"],args:{...n.args},render:e=>({components:{Checkbox:k},setup:()=>({args:e,checked:u(!1),refused:u(!1)}),template:`
      <Checkbox v-bind="args" id="bound" v-model:checked="checked" label-text="Bound" />
      <button @click="checked = !checked">Toggle from the parent</button>
      <Checkbox id="refused" :checked="refused" label-text="Refused" @update:checked="() => {}" />
    `}),play:async({canvas:e})=>{const a=e.getByRole("checkbox",{name:"Bound"});await o.click(a),c(a).toBeChecked(),await o.click(e.getByRole("button",{name:"Toggle from the parent"})),c(a).not.toBeChecked();const t=e.getByRole("checkbox",{name:"Refused"});await o.click(t),c(t).not.toBeChecked()}},r={args:{...n.args,labelText:""},render:e=>({components:{Checkbox:k},setup:()=>({args:e}),template:'<Checkbox v-bind="args" aria-label="Accessible checkbox label" class="custom-class" data-testid="input" />'}),play:async({canvas:e,canvasElement:a})=>{const t=e.getByRole("checkbox",{name:"Accessible checkbox label"});c(t).toBe(e.getByTestId("input")),c(t).not.toHaveAttribute("aria-describedby"),c(a.querySelector(".custom-class")).toContainElement(t)}},l={args:{...n.args,isDisabled:!0},play:async({canvas:e})=>{const a=e.getByRole("checkbox");c(a).toBeDisabled(),await o.click(a),c(a).not.toBeChecked()}},i={args:{...n.args,indeterminate:!0},play:async({canvas:e})=>{c(e.getByRole("checkbox")).toBePartiallyChecked()}},d={args:{...n.args,isReadOnly:!0,defaultChecked:!0},play:async({canvas:e,args:a})=>{await P();const t=e.getByRole("checkbox");await o.tab(),c(t).toHaveFocus(),await o.keyboard(U),t.click(),c(t).toBeChecked(),c(a["onUpdate:checked"]).not.toHaveBeenCalled(),t.blur()}},b={args:{...n.args,isError:!0,errorText:"Error message"},play:async({canvas:e})=>{const a=e.getByRole("checkbox");c(a).toBeInvalid(),c(a).toHaveAccessibleDescription("Description Error message")}},h={tags:["!autodocs"],args:{...n.args},play:async({canvas:e})=>{await P();const a=e.getByRole("checkbox");await o.tab(),c(a).toHaveFocus(),await o.keyboard(U),c(a).toBeChecked(),a.blur()}};var p,x,m;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    id: "my-checkbox",
    labelText: "Label",
    descriptionText: "Description",
    isDisabled: false,
    isReadOnly: false,
    indeterminate: false,
    errorText: ""
  },
  play: async ({
    canvas,
    args
  }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Label"
    });
    const {
      width,
      height
    } = checkbox.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(24);
    expect(height).toBeGreaterThanOrEqual(24);
    expect(checkbox).toHaveAccessibleDescription("Description");
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(true);
    checkbox.blur();
  }
}`,...(m=(x=n.parameters)==null?void 0:x.docs)==null?void 0:m.source}}};var g,y,B;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Checkbox
    },
    setup: () => ({
      args,
      checked: ref(false),
      refused: ref(false)
    }),
    template: \`
      <Checkbox v-bind="args" id="bound" v-model:checked="checked" label-text="Bound" />
      <button @click="checked = !checked">Toggle from the parent</button>
      <Checkbox id="refused" :checked="refused" label-text="Refused" @update:checked="() => {}" />
    \`
  }),
  play: async ({
    canvas
  }) => {
    const boundCheckbox = canvas.getByRole("checkbox", {
      name: "Bound"
    });
    await userEvent.click(boundCheckbox);
    expect(boundCheckbox).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle from the parent"
    }));
    expect(boundCheckbox).not.toBeChecked();
    const refusedCheckbox = canvas.getByRole("checkbox", {
      name: "Refused"
    });
    await userEvent.click(refusedCheckbox);
    expect(refusedCheckbox).not.toBeChecked();
  }
}`,...(B=(y=s.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};var f,C,v;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: ""
  },
  render: args => ({
    components: {
      Checkbox
    },
    setup: () => ({
      args
    }),
    template: \`<Checkbox v-bind="args" aria-label="Accessible checkbox label" class="custom-class" data-testid="input" />\`
  }),
  play: async ({
    canvas,
    canvasElement
  }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Accessible checkbox label"
    });
    expect(checkbox).toBe(canvas.getByTestId("input"));
    expect(checkbox).not.toHaveAttribute("aria-describedby");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(checkbox);
  }
}`,...(v=(C=r.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var E,T,R;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  },
  play: async ({
    canvas
  }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  }
}`,...(R=(T=l.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var D,w,S;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    indeterminate: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("checkbox")).toBePartiallyChecked();
  }
}`,...(S=(w=i.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var _,O,A;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isReadOnly: true,
    defaultChecked: true
  },
  play: async ({
    canvas,
    args
  }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole<HTMLInputElement>("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    checkbox.click();
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    checkbox.blur();
  }
}`,...(A=(O=d.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var H,I,L;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message"
  },
  play: async ({
    canvas
  }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeInvalid();
    expect(checkbox).toHaveAccessibleDescription("Description Error message");
  }
}`,...(L=(I=b.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var G,q,K;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  }
}`,...(K=(q=h.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};const $=["Default","Model","WithAriaLabel","Disabled","Indeterminated","ReadOnly","Error","KeyboardInteractions"];export{n as Default,l as Disabled,b as Error,i as Indeterminated,h as KeyboardInteractions,s as Model,d as ReadOnly,r as WithAriaLabel,$ as __namedExportsOrder,Z as default};
