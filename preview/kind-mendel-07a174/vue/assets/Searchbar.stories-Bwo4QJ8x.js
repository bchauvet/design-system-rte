import{_ as f,D as re}from"./Searchbar-BYPzWHhW.js";import{b as se,a as T}from"./keyboard-test.constants-CjCB-RJa.js";import{p as l,v as ie,j as ce}from"./iframe-BSBRVPVE.js";import{_ as pe}from"./Dropdown-BZBPiP94.js";import{_ as le}from"./DropdownItem-Bo9jPQ9a.js";import"./useContainerAttrs-N38ygdxd.js";import"./IconButton-DdqRVi46.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";import"./BaseTextInput-CSWCJBHi.js";import"./keyboard.constants-CQQ7178-.js";import"./AssistiveText-DTtrauv3.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./Checkbox-CZit-umI.js";const{expect:a,fn:x,userEvent:o,waitFor:ne,within:p}=__STORYBOOK_MODULE_TEST__,Ve={title:"Composants/Searchbar/Searchbar",component:f,tags:["autodocs"],argTypes:{id:{control:"text"},appearance:{control:"select",options:["primary","secondary"]},compactSpacing:{control:"boolean"},showResetButton:{control:"boolean"},assistiveText:{control:"text"},value:{control:"text"},disabled:{control:"boolean"},label:{control:"text"}},args:{"onUpdate:value":x(),onSearch:x(),onClear:x()}},oe=e=>({components:{Searchbar:f},setup:()=>({args:e}),template:`
    <div style="display: flex; flex-direction: column; gap: 16px; width: fit-content">
      <Searchbar v-bind="args" id="searchbar-primary" appearance="primary" />
      <Searchbar v-bind="args" id="searchbar-secondary" appearance="secondary" />
    </div>
  `}),r={args:{id:"searchbar-default",appearance:"primary",showResetButton:!0,assistiveText:"Texte assistif",label:"Rechercher",value:"",disabled:!1},play:async({canvas:e})=>{a(e.getByRole("search")).toBeVisible(),a(e.getByRole("textbox",{name:"Rechercher"})).toHaveAccessibleDescription("Texte assistif")}},u={args:{...r.args},render:oe},d={args:{...r.args,compactSpacing:!0},render:oe},m={args:{...r.args,value:"Texte recherché"}},h={args:{...r.args,disabled:!0},play:async({canvas:e})=>{a(e.getByRole("textbox")).toHaveAttribute("placeholder","Recherche indisponible"),a(e.getByRole("button",{name:"Rechercher"})).toBeDisabled()}},g={tags:["!autodocs"],args:{...r.args},render:e=>({components:{Searchbar:f},setup:()=>({args:e,value:l("")}),template:'<Searchbar v-bind="args" v-model:value="value" /><p data-testid="model">{{ value }}</p>'}),play:async({canvas:e,args:n})=>{const t=e.getByRole("textbox");await o.type(t,"Luciole{Enter}"),a(e.getByTestId("model")).toHaveTextContent("Luciole"),a(n.onSearch).toHaveBeenLastCalledWith("Luciole"),await o.click(e.getByRole("button",{name:"Rechercher"})),a(n.onSearch).toHaveBeenCalledTimes(2),await o.click(e.getByRole("button",{name:"Effacer"})),a(t).toHaveValue(""),a(n.onClear).toHaveBeenCalledTimes(1)}},v={tags:["!autodocs"],args:{...r.args},play:async({canvas:e,canvasElement:n})=>{const t=()=>n.querySelector("[data-highlighted='true']")!==null;await o.click(e.getByRole("textbox")),a(t()).toBe(!0),await o.tab(),a(e.getByRole("button",{name:"Rechercher"})).toHaveFocus(),a(t()).toBe(!0),await o.tab(),a(t()).toBe(!1)}},R=({allOptions:e,minLength:n})=>t=>({components:{Dropdown:pe,DropdownItem:le,Searchbar:f},setup:()=>{const s=l(""),c=l(!1),B=ce(()=>s.value.length<n?[]:n===0?e:e.filter(i=>i.toLowerCase().includes(s.value.toLowerCase()))),S=l(),E=l();return ie(()=>{var i;E.value=`${(i=S.value)==null?void 0:i.offsetWidth}px`}),{args:t,query:s,isOpen:c,options:B,wrapper:S,width:E,update:i=>{s.value=i,c.value=B.value.length>0},open:()=>{c.value=B.value.length>0},select:i=>{s.value=i},DROPDOWN_OFFSET:re}},template:`
      <div ref="wrapper" style="width: fit-content">
        <Dropdown
          v-model:is-open="isOpen"
          :dropdown-id="args.id + '-dropdown'"
          :offset="DROPDOWN_OFFSET"
          :autofocus="false"
          :style="{ width }"
        >
          <template #trigger>
            <Searchbar v-bind="args" :value="query" @focus="open" @update:value="update" />
          </template>
          <DropdownItem v-for="option in options" :key="option" :label="option" @click="select(option)" />
        </Dropdown>
      </div>
    `}),y={args:{...r.args,id:"searchbar-with-dropdown",assistiveText:"Select a filter option before typing"},render:R({allOptions:["option1","option2","option3"],minLength:0}),play:async({canvasElement:e})=>{const n=p(e).getByRole("textbox");await o.click(n);const t=await p(document.body).findByRole("menu");await a(n).toHaveFocus(),await o.click(p(t).getByRole("menuitem",{name:"option2"})),await a(n).toHaveValue("option2"),await ne(()=>a(t).not.toBeInTheDocument())}},b={args:{...r.args,id:"searchbar-filtered"},render:R({allOptions:["Apple","Apple2","Banana","Banana2","Cherry","Date","Elderberry","Fig","Grape","Honeydew","Kiwi","Lemon"],minLength:3})},w={args:{id:"searchbar-keyboard-navigation",appearance:"primary",assistiveText:"Type at least 3 characters to filter options",onSearch:x()},render:R({allOptions:["Apple","Apple2"],minLength:3}),play:async({args:e,canvasElement:n})=>{const t=p(n).getByRole("textbox");await o.type(t,"app");const s=await p(document.body).findByRole("menu"),c=p(s).getAllByRole("menuitem");await a(t).toHaveFocus(),await o.tab(),await a(c[0]).toHaveFocus(),await o.keyboard(se),await a(c[1]).toHaveFocus(),await o.keyboard(T),await a(t).toHaveValue("Apple2"),await ne(()=>a(s).not.toBeInTheDocument()),await o.type(t,T),await a(e.onSearch).toHaveBeenCalledWith("Apple2")}};var D,H,_;r.parameters={...r.parameters,docs:{...(D=r.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    id: "searchbar-default",
    appearance: "primary",
    showResetButton: true,
    assistiveText: "Texte assistif",
    label: "Rechercher",
    value: "",
    disabled: false
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("search")).toBeVisible();
    expect(canvas.getByRole("textbox", {
      name: "Rechercher"
    })).toHaveAccessibleDescription("Texte assistif");
  }
}`,...(_=(H=r.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var F,A,O;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderBothAppearances
}`,...(O=(A=u.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var W,C,k;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: renderBothAppearances
}`,...(k=(C=d.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var L,N,I;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: "Texte recherché"
  }
}`,...(I=(N=m.parameters)==null?void 0:N.docs)==null?void 0:I.source}}};var K,V,G;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("textbox")).toHaveAttribute("placeholder", "Recherche indisponible");
    expect(canvas.getByRole("button", {
      name: "Rechercher"
    })).toBeDisabled();
  }
}`,...(G=(V=h.parameters)==null?void 0:V.docs)==null?void 0:G.source}}};var Y,q,$;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Searchbar
    },
    setup: () => ({
      args,
      value: ref("")
    }),
    template: \`<Searchbar v-bind="args" v-model:value="value" /><p data-testid="model">{{ value }}</p>\`
  }),
  play: async ({
    canvas,
    args
  }) => {
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "Luciole{Enter}");
    expect(canvas.getByTestId("model")).toHaveTextContent("Luciole");
    expect(args.onSearch).toHaveBeenLastCalledWith("Luciole");
    await userEvent.click(canvas.getByRole("button", {
      name: "Rechercher"
    }));
    expect(args.onSearch).toHaveBeenCalledTimes(2);
    await userEvent.click(canvas.getByRole("button", {
      name: "Effacer"
    }));
    expect(input).toHaveValue("");
    expect(args.onClear).toHaveBeenCalledTimes(1);
  }
}`,...($=(q=g.parameters)==null?void 0:q.docs)==null?void 0:$.source}}};var M,P,U;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    const isHighlighted = () => canvasElement.querySelector("[data-highlighted='true']") !== null;
    await userEvent.click(canvas.getByRole("textbox"));
    expect(isHighlighted()).toBe(true);
    await userEvent.tab();
    expect(canvas.getByRole("button", {
      name: "Rechercher"
    })).toHaveFocus();
    expect(isHighlighted()).toBe(true);
    await userEvent.tab();
    expect(isHighlighted()).toBe(false);
  }
}`,...(U=(P=v.parameters)==null?void 0:P.docs)==null?void 0:U.source}}};var j,z,J;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "searchbar-with-dropdown",
    assistiveText: "Select a filter option before typing"
  },
  render: renderWithDropdown({
    allOptions: ["option1", "option2", "option3"],
    minLength: 0
  }),
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole("textbox");
    await userEvent.click(input);
    const menu = await within(document.body).findByRole("menu");
    await expect(input).toHaveFocus();
    await userEvent.click(within(menu).getByRole("menuitem", {
      name: "option2"
    }));
    await expect(input).toHaveValue("option2");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
  }
}`,...(J=(z=y.parameters)==null?void 0:z.docs)==null?void 0:J.source}}};var Q,X,Z;b.parameters={...b.parameters,docs:{...(Q=b.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "searchbar-filtered"
  },
  render: renderWithDropdown({
    allOptions: ["Apple", "Apple2", "Banana", "Banana2", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew", "Kiwi", "Lemon"],
    minLength: 3
  })
}`,...(Z=(X=b.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ae,te;w.parameters={...w.parameters,docs:{...(ee=w.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    id: "searchbar-keyboard-navigation",
    appearance: "primary",
    assistiveText: "Type at least 3 characters to filter options",
    onSearch: fn()
  },
  render: renderWithDropdown({
    allOptions: ["Apple", "Apple2"],
    minLength: 3
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole("textbox");
    await userEvent.type(input, "app");
    const menu = await within(document.body).findByRole("menu");
    const items = within(menu).getAllByRole("menuitem");
    await expect(input).toHaveFocus();
    await userEvent.tab();
    await expect(items[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(input).toHaveValue("Apple2");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await userEvent.type(input, TESTING_ENTER_KEY);
    await expect(args.onSearch).toHaveBeenCalledWith("Apple2");
  }
}`,...(te=(ae=w.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};const Ge=["Default","Appearances","CompactSpacing","WithFilledValue","Disabled","SearchAndClear","FocusWithin","WithDropdown","WithFilteredOptions","KeyboardNavigationWithFilteredOptions"];export{u as Appearances,d as CompactSpacing,r as Default,h as Disabled,v as FocusWithin,w as KeyboardNavigationWithFilteredOptions,g as SearchAndClear,y as WithDropdown,m as WithFilledValue,b as WithFilteredOptions,Ge as __namedExportsOrder,Ve as default};
