import{a as c,d as G,T as O}from"./keyboard-test.constants-CjCB-RJa.js";import{p as g,j}from"./iframe-BycyvtMk.js";import{_ as F}from"./Button-BdvZHfbF.js";import{_ as P}from"./TextInput-DdC-6W7S.js";import{_ as b}from"./Chip-CeyGOLwG.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-BqjF-dmT.js";import"./Badge-BLaheDos.js";import"./Icon-CpCh9Xrb.js";import"./button-badge-Ddovu7m1.js";import"./BaseTextInput-DoW3zE2T.js";import"./useContainerAttrs-DF0JyMzm.js";import"./AssistiveText-BLLnrInZ.js";import"./Link-K3kUQ_IE.js";import"./link.constants-BsLDjXXg.js";import"./IconButton-BVdD1FV5.js";import"./IconButton.module-B9c4b2fx.js";import"./Label-AMQ-zuSJ.js";import"./RequiredIndicator-BugMhy7V.js";const{expect:t,fn:f,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__,oe={title:"Composants/Chip/Chip",component:b,tags:["autodocs"],argTypes:{label:{control:"text",description:"Label of the chip"},disabled:{control:"boolean"},compactSpacing:{control:"boolean",description:"Whether the chip should be compact"},type:{control:"select",options:["single","multi","input"],description:"Type of the chip"},appearance:{control:"select",options:["brand","neutral"],description:"Appearance of the chip"}},args:{onClick:f(),onClose:f()}},y=[{id:"option-1",label:"Option 1"},{id:"option-2",label:"Option 2"},{id:"option-3",label:"Option 3"}],r={args:{id:"chip-1",label:"Label",selected:!1,disabled:!1,compactSpacing:!1}},o={args:{label:"Disabled",disabled:!0},play:async({canvas:l,args:e})=>{const a=l.getByRole("radio");t(a).toHaveAttribute("aria-disabled","true"),a.focus(),await i.keyboard(c),a.click(),t(e.onClick).not.toHaveBeenCalled(),a.blur()}},d={args:{...r.args},render:l=>({components:{Chip:b},setup:()=>{const e=g(null),a=s=>{e.value=e.value===s?null:s},n=j(()=>{var s;return((s=y.find(({id:m})=>m===e.value))==null?void 0:s.label)??"Aucune"});return{args:l,options:y,selectedId:e,selectedLabel:n,toggle:a}},template:`
      <p style="font-family: Arial, sans-serif; margin-top: 20px">Chip sélectionnée: {{ selectedLabel }}</p>
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="radiogroup" :data-testid="'chip-group-' + appearance">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedId === id"
              type="single"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    `}),play:async({canvas:l})=>{const e=h(l.getByTestId("chip-group-brand")).getAllByRole("radio");await i.click(e[0]),t(e[0]).toHaveAttribute("aria-checked","true"),await i.click(e[1]),t(e[1]).toHaveAttribute("aria-checked","true"),t(e[0]).toHaveAttribute("aria-checked","false"),await i.tab(),t(e[2]).toHaveFocus(),await i.keyboard(c),t(e[2]).toHaveAttribute("aria-checked","true"),await i.keyboard(O),t(e[2]).toHaveAttribute("aria-checked","false")}},u={args:{...r.args},render:l=>({components:{Chip:b},setup:()=>{const e=g([]);return{args:l,options:y,selectedIds:e,toggle:n=>{e.value=e.value.includes(n)?e.value.filter(s=>s!==n):[...e.value,n]}}},template:`
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="group">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedIds.includes(id)"
              type="multi"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    `}),play:async({canvas:l})=>{const e=l.getAllByRole("checkbox");await i.click(e[0]),await i.click(e[1]),t(e[0]).toHaveAttribute("aria-checked","true"),t(e[1]).toHaveAttribute("aria-checked","true"),await i.click(e[1]),t(e[1]).toHaveAttribute("aria-checked","false"),await i.tab(),t(e[2]).toHaveFocus(),await i.keyboard(c),t(e[2]).toHaveAttribute("aria-checked","true")}},p={args:{...r.args,type:"input"},render:l=>({components:{Button:F,Chip:b,TextInput:P},setup:()=>{const e=g(""),a=g(["Chip 1","Chip 2"]);return{args:l,inputValue:e,values:a,addValue:()=>{e.value&&!a.value.includes(e.value)&&(a.value.push(e.value),e.value="")},removeValue:m=>{a.value=a.value.filter(D=>D!==m)}}},template:`
      <div style="display: flex; flex-direction: column; gap: 10px">
        <form style="display: flex; gap: 10px; align-items: end" @submit.prevent="addValue">
          <TextInput v-model:value="inputValue" label="Ajouter un chip" />
          <Button label="Ajouter" type="submit" />
        </form>
        <div
          v-for="appearance in ['brand', 'neutral']"
          :key="appearance"
          style="display: flex; gap: 10px"
          role="listbox"
          :aria-label="'Chips list ' + appearance"
        >
          <Chip
            v-for="value in values"
            :key="value"
            :label="value"
            type="input"
            :appearance="appearance"
            :disabled="args.disabled"
            @click="args.onClick"
            @close="removeValue(value)"
          />
        </div>
      </div>
    `})},v={tags:["!autodocs"],args:{...p.args},render:p.render,play:async({canvas:l,args:e})=>{const a=()=>h(l.getByRole("listbox",{name:"Chips list brand"})).queryAllByRole("option");await i.type(l.getByRole("textbox"),"New Chip"),await i.keyboard(c),t(a()).toHaveLength(3),await i.click(h(a()[0]).getByRole("button",{name:"Supprimer Chip 1"})),t(a()).toHaveLength(2),a()[0].focus(),await i.tab(),await i.keyboard(c),t(a()).toHaveLength(1),a()[0].focus(),await i.keyboard(G),t(a()).toHaveLength(0),t(e.onClick).not.toHaveBeenCalled()}};var k,x,E;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    id: "chip-1",
    label: "Label",
    selected: false,
    disabled: false,
    compactSpacing: false
  }
}`,...(E=(x=r.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var C,A,I;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: "Disabled",
    disabled: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const chip = canvas.getByRole("radio");
    expect(chip).toHaveAttribute("aria-disabled", "true");
    chip.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    chip.click();
    expect(args.onClick).not.toHaveBeenCalled();
    chip.blur();
  }
}`,...(I=(A=o.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var w,T,S;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Chip
    },
    setup: () => {
      const selectedId = ref<string | null>(null);
      const toggle = (id: string) => {
        selectedId.value = selectedId.value === id ? null : id;
      };
      const selectedLabel = computed(() => options.find(({
        id
      }) => id === selectedId.value)?.label ?? "Aucune");
      return {
        args,
        options,
        selectedId,
        selectedLabel,
        toggle
      };
    },
    template: \`
      <p style="font-family: Arial, sans-serif; margin-top: 20px">Chip sélectionnée: {{ selectedLabel }}</p>
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="radiogroup" :data-testid="'chip-group-' + appearance">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedId === id"
              type="single"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const chips = within(canvas.getByTestId("chip-group-brand")).getAllByRole("radio");
    await userEvent.click(chips[0]);
    expect(chips[0]).toHaveAttribute("aria-checked", "true");
    await userEvent.click(chips[1]);
    expect(chips[1]).toHaveAttribute("aria-checked", "true");
    expect(chips[0]).toHaveAttribute("aria-checked", "false");
    await userEvent.tab();
    expect(chips[2]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "false");
  }
}`,...(S=(T=d.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var _,H,B;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Chip
    },
    setup: () => {
      const selectedIds = ref<string[]>([]);
      const toggle = (id: string) => {
        selectedIds.value = selectedIds.value.includes(id) ? selectedIds.value.filter(selectedId => selectedId !== id) : [...selectedIds.value, id];
      };
      return {
        args,
        options,
        selectedIds,
        toggle
      };
    },
    template: \`
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="group">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedIds.includes(id)"
              type="multi"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const chips = canvas.getAllByRole("checkbox");
    await userEvent.click(chips[0]);
    await userEvent.click(chips[1]);
    expect(chips[0]).toHaveAttribute("aria-checked", "true");
    expect(chips[1]).toHaveAttribute("aria-checked", "true");
    await userEvent.click(chips[1]);
    expect(chips[1]).toHaveAttribute("aria-checked", "false");
    await userEvent.tab();
    expect(chips[2]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "true");
  }
}`,...(B=(H=u.parameters)==null?void 0:H.docs)==null?void 0:B.source}}};var V,R,N;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "input"
  },
  render: args => ({
    components: {
      Button,
      Chip,
      TextInput
    },
    setup: () => {
      const inputValue = ref("");
      const values = ref(["Chip 1", "Chip 2"]);
      const addValue = () => {
        if (inputValue.value && !values.value.includes(inputValue.value)) {
          values.value.push(inputValue.value);
          inputValue.value = "";
        }
      };
      const removeValue = (value: string) => {
        values.value = values.value.filter(currentValue => currentValue !== value);
      };
      return {
        args,
        inputValue,
        values,
        addValue,
        removeValue
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 10px">
        <form style="display: flex; gap: 10px; align-items: end" @submit.prevent="addValue">
          <TextInput v-model:value="inputValue" label="Ajouter un chip" />
          <Button label="Ajouter" type="submit" />
        </form>
        <div
          v-for="appearance in ['brand', 'neutral']"
          :key="appearance"
          style="display: flex; gap: 10px"
          role="listbox"
          :aria-label="'Chips list ' + appearance"
        >
          <Chip
            v-for="value in values"
            :key="value"
            :label="value"
            type="input"
            :appearance="appearance"
            :disabled="args.disabled"
            @click="args.onClick"
            @close="removeValue(value)"
          />
        </div>
      </div>
    \`
  })
}`,...(N=(R=p.parameters)==null?void 0:R.docs)==null?void 0:N.source}}};var L,K,Y;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Input.args
  },
  render: Input.render,
  play: async ({
    canvas,
    args
  }) => {
    const getChips = () => within(canvas.getByRole("listbox", {
      name: "Chips list brand"
    })).queryAllByRole("option");
    await userEvent.type(canvas.getByRole("textbox"), "New Chip");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(getChips()).toHaveLength(3);
    await userEvent.click(within(getChips()[0]).getByRole("button", {
      name: "Supprimer Chip 1"
    }));
    expect(getChips()).toHaveLength(2);
    getChips()[0].focus();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(getChips()).toHaveLength(1);
    getChips()[0].focus();
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    expect(getChips()).toHaveLength(0);
    expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...(Y=(K=v.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};const de=["Default","Disabled","SingleSelect","MultiSelect","Input","InputInteraction"];export{r as Default,o as Disabled,p as Input,v as InputInteraction,u as MultiSelect,d as SingleSelect,de as __namedExportsOrder,oe as default};
