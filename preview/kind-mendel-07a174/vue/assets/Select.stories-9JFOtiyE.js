import{a as R,b as Te,e as Be}from"./keyboard-test.constants-CjCB-RJa.js";import{p as Se}from"./iframe-BSBRVPVE.js";import{e as Re,f as He}from"./testing.utils-DWJWtQDP.js";import{_ as d}from"./Select-DxX8q00V.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./Badge-zPrvGY8W.js";import"./Icon-oAHrElHH.js";import"./AssistiveText-DTtrauv3.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./Chip-DnDljTyN.js";import"./Dropdown-BZBPiP94.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./DropdownItem-Bo9jPQ9a.js";import"./Checkbox-CZit-umI.js";import"./useContainerAttrs-N38ygdxd.js";import"./IconButton-DdqRVi46.js";import"./common-button.constants-_H72tDHq.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";const{expect:t,fn:Ae,userEvent:n,waitFor:H,within:o}=__STORYBOOK_MODULE_TEST__,at={title:"Composants/Select/Select",component:d,tags:["autodocs"],argTypes:{id:{control:"text"},label:{control:"text"},labelPosition:{control:{type:"select"},options:["top","side"]},showLabel:{control:"boolean"},isError:{control:"boolean"},assistiveAppearance:{control:{type:"select"},options:["description","error","success","link"]},showAssistiveIcon:{control:"boolean"},assistiveTextLabel:{control:"text"},showLabelRequirement:{control:"boolean"},required:{control:"boolean"},options:{control:"object"},disabled:{control:"boolean"},readonly:{control:"boolean"},showResetButton:{control:"boolean"},multiple:{control:"boolean"},withSelectAll:{control:"boolean"},optionToDisplay:{control:{type:"select"},options:["first-selected","last-selected","highest-selected"]},compactSpacing:{control:"boolean"},placeholder:{control:"text"},variant:{control:{type:"select"},options:["default","visibly-selected"]},maxHeight:{control:{type:"number"}}}},l=a=>({components:{Select:d},setup:()=>({args:a,value:Se(a.value)}),template:`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Select v-bind="args" v-model:value="value" />
      <span style="font-family: Arial">Selected value : {{ value?.toString() || "No value" }}</span>
    </div>
  `}),s={args:{id:"select1",label:"Choisir une option",showLabel:!0,isError:!1,assistiveAppearance:"description",showAssistiveIcon:!1,assistiveTextLabel:"This is a description for the select component.",options:[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"option-3",label:"Option 3"}],value:"option-2",disabled:!1,readonly:!1,showResetButton:!1,withSelectAll:!1,optionToDisplay:"first-selected",compactSpacing:!1,placeholder:"Select an option",required:!1},render:l},c={...s.args,value:""},u={args:{...s.args,value:void 0},render:a=>({components:{Select:d},setup:()=>({args:a}),template:`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" id="select-error" is-error />
        <Select v-bind="args" id="select-readonly" readonly value="option-2" />
        <Select v-bind="args" id="select-disabled" disabled />
      </div>
    `})},m={args:{...s.args,value:void 0,labelPosition:"side"},play:async({canvasElement:a})=>{const e=o(a).getByRole("combobox",{name:"Choisir une option"});await n.click(e);const i=await o(document.body).findByRole("menu"),r=i.closest("[data-dropdown-id]");await t(r==null?void 0:r.offsetWidth).toBe(e.offsetWidth),await n.keyboard(Be),await H(()=>t(i).not.toBeInTheDocument()),await t(e).toHaveFocus()}},v={args:{...s.args,showResetButton:!0,onClear:Ae()},play:async({args:a,canvasElement:e})=>{const r=o(e).getByRole("combobox");await n.click(o(r).getByRole("button",{name:"Effacer la sélection",hidden:!0})),await t(r).toHaveTextContent("Select an option"),await t(r).toHaveAttribute("aria-expanded","false"),await t(r).toHaveFocus(),await t(a.onClear).toHaveBeenCalledOnce()},render:l},b={args:{...s.args,value:void 0,maxHeight:300},render:a=>({components:{Select:d},setup:()=>({args:a}),template:`
      <Select v-bind="args">
        <template #header><div>Filtres</div></template>
        <template #footer><button type="button">Confirmer</button></template>
      </Select>
    `})},y={args:{...c,isError:!0},render:l,play:async({canvasElement:a})=>{const e=o(a).getByRole("combobox");await t(e).toHaveAttribute("aria-invalid","true"),await t(e).toHaveAccessibleDescription("This is a description for the select component.")}},Ee=async({canvasElement:a})=>{const e=o(a).getByRole("combobox");await n.tab(),await t(e).not.toHaveFocus(),await n.click(e),await t(e).toHaveAttribute("aria-expanded","false")},g={args:{...s.args,value:"option-1",readonly:!0},render:l,play:Ee},w={args:{...c,disabled:!0},render:l,play:Ee},f={args:{...c,compactSpacing:!0},render:l},h={args:{...c,variant:"visibly-selected"},render:l},p={args:{...s.args,value:["option-2","option-1"],multiple:!0,withSelectAll:!0},render:l},x={tags:["!autodocs"],args:{...p.args},render:l,play:async({canvasElement:a})=>{const e=o(a),i=e.getByRole("combobox");await n.click(o(i).getByRole("button",{name:"Supprimer Option 2",hidden:!0})),await t(e.getByText("Selected value : option-1")).toBeInTheDocument(),await t(i).toHaveAttribute("aria-expanded","false"),await n.click(i);const r=await o(document.body).findAllByRole("menuitemcheckbox");await t(r[0]).toHaveAttribute("aria-checked","mixed"),await n.click(r[0]),await t(e.getByText("Selected value : option-1,option-2,option-3")).toBeInTheDocument(),await n.click(r[1]),await t(e.getByText("Selected value : option-2,option-3")).toBeInTheDocument(),await t(i).toHaveAttribute("aria-expanded","true")}},S={args:{...c},render:a=>({components:{Select:d},setup:()=>({args:a,value:Se("")}),template:`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" v-model:value="value">
          <template #body>
            <div style="padding: 16px; font-family: Arial">This is a custom body for the select component.</div>
            <button v-for="option in args.options" :key="option.value" @click="value = option.value">
              Select {{ option.label }}
            </button>
          </template>
        </Select>
        <span style="font-family: Arial">Selected value : {{ value || "No value" }}</span>
      </div>
    `})},E={tags:["!autodocs"],args:{...c,showResetButton:!0},render:l,play:async({canvasElement:a})=>{const e=o(a).getByRole("combobox"),i=o(document.body);He(),await n.tab(),await t(e).toHaveFocus(),await n.keyboard(R),await H(()=>t(i.getByRole("menuitem",{name:"Option 1"})).toHaveFocus()),await n.keyboard(Te),await n.keyboard(R),await t(e).toHaveTextContent("Option 2"),await t(e).toHaveFocus(),await H(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await n.tab(),await n.keyboard(R),await t(e).toHaveTextContent("Select an option"),await t(e).toHaveAttribute("aria-expanded","false"),await t(e).toHaveFocus()}},T={args:{...s.args,value:void 0,defaultValue:"option-3"},play:async({canvasElement:a})=>{const e=o(a).getByRole("combobox");await t(e).toHaveTextContent("Option 3"),await n.click(e),await n.click(await o(document.body).findByRole("menuitem",{name:"Option 1"})),await t(e).toHaveTextContent("Option 1")}},B={tags:["!autodocs"],args:{...s.args,multiple:!0},beforeEach:Re("Value type does not match the 'multiple' prop."),play:async({canvasElement:a})=>{await t(o(a).queryByRole("combobox")).not.toBeInTheDocument()}};var A,k,D;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    id: "select1",
    label: "Choisir une option",
    showLabel: true,
    isError: false,
    assistiveAppearance: "description",
    showAssistiveIcon: false,
    assistiveTextLabel: "This is a description for the select component.",
    options: [{
      value: "option-1",
      label: "Option 1"
    }, {
      value: "option-2",
      label: "Option 2"
    }, {
      value: "option-3",
      label: "Option 3"
    }],
    value: "option-2",
    disabled: false,
    readonly: false,
    showResetButton: false,
    withSelectAll: false,
    optionToDisplay: "first-selected",
    compactSpacing: false,
    placeholder: "Select an option",
    required: false
  },
  render: renderWithValue
}`,...(D=(k=s.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var C,I,O;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined
  },
  render: args => ({
    components: {
      Select
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" id="select-error" is-error />
        <Select v-bind="args" id="select-readonly" readonly value="option-2" />
        <Select v-bind="args" id="select-disabled" disabled />
      </div>
    \`
  })
}`,...(O=(I=u.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var _,F,V;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined,
    labelPosition: "side"
  },
  play: async ({
    canvasElement
  }) => {
    const select = within(canvasElement).getByRole("combobox", {
      name: "Choisir une option"
    });
    await userEvent.click(select);
    const menu = await within(document.body).findByRole("menu");
    const dropdown = menu.closest<HTMLElement>("[data-dropdown-id]");
    await expect(dropdown?.offsetWidth).toBe(select.offsetWidth);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(select).toHaveFocus();
  }
}`,...(V=(F=m.parameters)==null?void 0:F.docs)==null?void 0:V.source}}};var N,W,L;v.parameters={...v.parameters,docs:{...(N=v.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showResetButton: true,
    onClear: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const select = canvas.getByRole("combobox");
    await userEvent.click(within(select).getByRole("button", {
      name: "Effacer la sélection",
      hidden: true
    }));
    await expect(select).toHaveTextContent("Select an option");
    await expect(select).toHaveAttribute("aria-expanded", "false");
    await expect(select).toHaveFocus();
    await expect(args.onClear).toHaveBeenCalledOnce();
  },
  render: renderWithValue
}`,...(L=(W=v.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var K,Y,q;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined,
    maxHeight: 300
  },
  render: args => ({
    components: {
      Select
    },
    setup: () => ({
      args
    }),
    template: \`
      <Select v-bind="args">
        <template #header><div>Filtres</div></template>
        <template #footer><button type="button">Confirmer</button></template>
      </Select>
    \`
  })
}`,...(q=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:q.source}}};var G,M,P;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...emptyArgs,
    isError: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const select = within(canvasElement).getByRole("combobox");
    await expect(select).toHaveAttribute("aria-invalid", "true");
    await expect(select).toHaveAccessibleDescription("This is a description for the select component.");
  }
}`,...(P=(M=y.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var U,j,z;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: "option-1",
    readonly: true
  },
  render: renderWithValue,
  play: expectNotReachable
}`,...(z=(j=g.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var J,Q,X;w.parameters={...w.parameters,docs:{...(J=w.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...emptyArgs,
    disabled: true
  },
  render: renderWithValue,
  play: expectNotReachable
}`,...(X=(Q=w.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,$,ee;f.parameters={...f.parameters,docs:{...(Z=f.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...emptyArgs,
    compactSpacing: true
  },
  render: renderWithValue
}`,...(ee=($=f.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};var te,ae,ne;h.parameters={...h.parameters,docs:{...(te=h.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    ...emptyArgs,
    variant: "visibly-selected"
  },
  render: renderWithValue
}`,...(ne=(ae=h.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var oe,se,re;p.parameters={...p.parameters,docs:{...(oe=p.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: ["option-2", "option-1"],
    multiple: true,
    withSelectAll: true
  },
  render: renderWithValue
}`,...(re=(se=p.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var ie,le,ce;x.parameters={...x.parameters,docs:{...(ie=x.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Multiple.args
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const select = canvas.getByRole("combobox");
    await userEvent.click(within(select).getByRole("button", {
      name: "Supprimer Option 2",
      hidden: true
    }));
    await expect(canvas.getByText("Selected value : option-1")).toBeInTheDocument();
    await expect(select).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(select);
    const items = await within(document.body).findAllByRole("menuitemcheckbox");
    await expect(items[0]).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(items[0]);
    await expect(canvas.getByText("Selected value : option-1,option-2,option-3")).toBeInTheDocument();
    await userEvent.click(items[1]);
    await expect(canvas.getByText("Selected value : option-2,option-3")).toBeInTheDocument();
    await expect(select).toHaveAttribute("aria-expanded", "true");
  }
}`,...(ce=(le=x.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var pe,de,ue;S.parameters={...S.parameters,docs:{...(pe=S.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  args: {
    ...emptyArgs
  },
  render: args => ({
    components: {
      Select
    },
    setup: () => ({
      args,
      value: ref("")
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" v-model:value="value">
          <template #body>
            <div style="padding: 16px; font-family: Arial">This is a custom body for the select component.</div>
            <button v-for="option in args.options" :key="option.value" @click="value = option.value">
              Select {{ option.label }}
            </button>
          </template>
        </Select>
        <span style="font-family: Arial">Selected value : {{ value || "No value" }}</span>
      </div>
    \`
  })
}`,...(ue=(de=S.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};var me,ve,be;E.parameters={...E.parameters,docs:{...(me=E.parameters)==null?void 0:me.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...emptyArgs,
    showResetButton: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const select = within(canvasElement).getByRole("combobox");
    const body = within(document.body);
    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(select).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(body.getByRole("menuitem", {
      name: "Option 1"
    })).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(select).toHaveTextContent("Option 2");
    await expect(select).toHaveFocus();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());

    // The button inside has its own keys.
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(select).toHaveTextContent("Select an option");
    await expect(select).toHaveAttribute("aria-expanded", "false");
    await expect(select).toHaveFocus();
  }
}`,...(be=(ve=E.parameters)==null?void 0:ve.docs)==null?void 0:be.source}}};var ye,ge,we;T.parameters={...T.parameters,docs:{...(ye=T.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined,
    defaultValue: "option-3"
  },
  play: async ({
    canvasElement
  }) => {
    const select = within(canvasElement).getByRole("combobox");
    await expect(select).toHaveTextContent("Option 3");
    await userEvent.click(select);
    await userEvent.click(await within(document.body).findByRole("menuitem", {
      name: "Option 1"
    }));
    await expect(select).toHaveTextContent("Option 1");
  }
}`,...(we=(ge=T.parameters)==null?void 0:ge.docs)==null?void 0:we.source}}};var fe,he,xe;B.parameters={...B.parameters,docs:{...(fe=B.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    multiple: true
  },
  beforeEach: expectLogWarn("Value type does not match the 'multiple' prop."),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("combobox")).not.toBeInTheDocument();
  }
}`,...(xe=(he=B.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};const nt=["Default","States","LabelSide","ResetButton","HeaderFooter","Error","ReadOnly","Disabled","CompactSpacing","VisiblySelected","Multiple","MultipleInteraction","CustomSelectBody","KeyboardInteraction","UncontrolledDefaultValue","InvalidValue"];export{f as CompactSpacing,S as CustomSelectBody,s as Default,w as Disabled,y as Error,b as HeaderFooter,B as InvalidValue,E as KeyboardInteraction,m as LabelSide,p as Multiple,x as MultipleInteraction,g as ReadOnly,v as ResetButton,u as States,T as UncontrolledDefaultValue,h as VisiblySelected,nt as __namedExportsOrder,at as default};
