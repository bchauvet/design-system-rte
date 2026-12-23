import{a as y,b as se,T as le}from"./keyboard-test.constants-uz_ZSndn.js";import{d as ce,c as x,n as p,b as c,a as A,h as w,f as V,t as re,B as oe,j as S,k as pe,l as de,o as I,p as C}from"./iframe-BzjVDEQi.js";import{_ as ue}from"./Button-1_LBpRwP.js";import{_ as me}from"./TextInput-B5gmTULD.js";import{S as N,E as L,B as ge,D as ye}from"./keyboard.constants-bGIT2NeH.js";import{_ as T}from"./Icon-PTWFZpg_.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-iQ1rMxdk.js";import"./Badge-C_QfhGJP.js";import"./BaseTextInput-D_pH3z7b.js";import"./useContainerAttrs-DbXhzB3L.js";import"./AssistiveText-Bp6bqWE0.js";import"./Link-Bx-tkivR.js";import"./IconButton-DTm3GYsc.js";import"./IconButton.module-B9c4b2fx.js";import"./Label-d1bC8Vs-.js";import"./RequiredIndicator-DwDxZ1CN.js";const be={single:"radio",multi:"checkbox",input:"option"},he="_chip_wgis5_1",r={chip:he,"chip-label":"_chip-label_wgis5_104","chip-icon-container":"_chip-icon-container_wgis5_128","chip-icon":"_chip-icon_wgis5_128","chip-icon--visible":"_chip-icon--visible_wgis5_148","chip-close-button":"_chip-close-button_wgis5_153","chip-close-button--icon":"_chip-close-button--icon_wgis5_213"},ve=["id","role","data-selected","data-disabled","data-compact-spacing","data-type","data-appearance","tabindex","aria-checked","aria-disabled"],fe=["aria-hidden"],ke=["aria-hidden"],Ee=["data-type"],Ce=["id","disabled","aria-label","value","data-appearance"],b=ce({__name:"Chip",props:{id:{},label:{},appearance:{default:"brand"},selected:{type:Boolean},disabled:{type:Boolean},type:{default:"single"},compactSpacing:{type:Boolean}},emits:["click","close"],setup(a,{emit:e}){const t=e,o=[N,L,ge,ye],l=`chip-${de()}`,u=S(()=>a.id??l),h=S(()=>a.type!=="input"&&a.selected),H=pe("deleteButton");function K(s){a.disabled||t("click",s)}function R(s){return s.target===s.currentTarget&&o.includes(s.key)}function te(s){R(s)&&s.preventDefault()}function ie(s){var g;R(s)&&([N,L].includes(s.key)?K(s):(g=H.value)==null||g.click())}return(s,g)=>(I(),x("span",{id:u.value,role:c(be)[a.type],class:p(c(r).chip),"data-selected":h.value,"data-disabled":a.disabled,"data-compact-spacing":a.compactSpacing,"data-type":a.type,"data-appearance":a.appearance,tabindex:a.type==="input"?-1:0,"aria-checked":h.value,"aria-disabled":a.disabled,onClick:K,onKeydown:te,onKeyup:ie},[a.type==="multi"?(I(),x("span",{key:0,class:p(c(r)["chip-icon-container"])},[A("span",{class:p([c(r)["chip-icon"],{[c(r)["chip-icon--visible"]]:a.selected}]),"aria-hidden":!a.selected},[w(T,{name:"check-circle",appearance:"filled",size:16})],10,fe),A("span",{class:p([c(r)["chip-icon"],{[c(r)["chip-icon--visible"]]:!a.selected}]),"aria-hidden":a.selected},[w(T,{name:"radio-button-empty",size:16})],10,ke)],2)):V("",!0),A("span",{class:p(c(r)["chip-label"]),"data-type":a.type},re(a.label),11,Ee),a.type==="input"?(I(),x("button",{key:1,id:`${u.value}-delete-button`,ref_key:"deleteButton",ref:H,type:"button",class:p(c(r)["chip-close-button"]),disabled:a.disabled,"aria-label":`Supprimer ${a.label}`,value:a.label,"data-appearance":a.appearance,onClick:g[0]||(g[0]=oe(ne=>t("close",ne),["stop"]))},[w(T,{class:p(c(r)["chip-close-button--icon"]),name:"close"},null,8,["class"])],10,Ce)):V("",!0)],42,ve))}});b.__docgenInfo={exportName:"default",displayName:"Chip",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"type",global:!1,description:"",tags:[],required:!1,type:"ChipType",declarations:[],schema:{kind:"enum",type:"ChipType",schema:['"input"','"single"','"multi"']},default:'"single"'},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"ChipAppearance",declarations:[],schema:{kind:"enum",type:"ChipAppearance",schema:['"brand"','"neutral"']},default:'"brand"'},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"selected",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[event: MouseEvent | KeyboardEvent]",signature:'(event: "click", event: MouseEvent | KeyboardEvent): void',declarations:[],schema:[{kind:"enum",type:"MouseEvent | KeyboardEvent",schema:[{kind:"object",type:"MouseEvent"},{kind:"object",type:"KeyboardEvent"}]}]},{name:"close",description:"",tags:[],type:"[event: MouseEvent]",signature:'(event: "close", event: MouseEvent): void',declarations:[],schema:[{kind:"object",type:"MouseEvent"}]}],slots:[],exposed:[{name:"type",type:"ChipType",description:"",declarations:[],schema:{kind:"enum",type:"ChipType",schema:['"input"','"single"','"multi"']}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"ChipAppearance",description:"",declarations:[],schema:{kind:"enum",type:"ChipAppearance",schema:['"brand"','"neutral"']}},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"selected",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/chip/Chip.vue"};const{expect:i,fn:Y,userEvent:n,within:_}=__STORYBOOK_MODULE_TEST__,Pe={title:"Composants/Chip/Chip",component:b,tags:["autodocs"],argTypes:{label:{control:"text",description:"Label of the chip"},disabled:{control:"boolean"},compactSpacing:{control:"boolean",description:"Whether the chip should be compact"},type:{control:"select",options:["single","multi","input"],description:"Type of the chip"},appearance:{control:"select",options:["brand","neutral"],description:"Appearance of the chip"}},args:{onClick:Y(),onClose:Y()}},B=[{id:"option-1",label:"Option 1"},{id:"option-2",label:"Option 2"},{id:"option-3",label:"Option 3"}],d={args:{id:"chip-1",label:"Label",selected:!1,disabled:!1,compactSpacing:!1}},v={args:{label:"Disabled",disabled:!0},play:async({canvas:a,args:e})=>{const t=a.getByRole("radio");i(t).toHaveAttribute("aria-disabled","true"),t.focus(),await n.keyboard(y),t.click(),i(e.onClick).not.toHaveBeenCalled(),t.blur()}},f={args:{...d.args},render:a=>({components:{Chip:b},setup:()=>{const e=C(null),t=l=>{e.value=e.value===l?null:l},o=S(()=>{var l;return((l=B.find(({id:u})=>u===e.value))==null?void 0:l.label)??"Aucune"});return{args:a,options:B,selectedId:e,selectedLabel:o,toggle:t}},template:`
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
    `}),play:async({canvas:a})=>{const e=_(a.getByTestId("chip-group-brand")).getAllByRole("radio");await n.click(e[0]),i(e[0]).toHaveAttribute("aria-checked","true"),await n.click(e[1]),i(e[1]).toHaveAttribute("aria-checked","true"),i(e[0]).toHaveAttribute("aria-checked","false"),await n.tab(),i(e[2]).toHaveFocus(),await n.keyboard(y),i(e[2]).toHaveAttribute("aria-checked","true"),await n.keyboard(le),i(e[2]).toHaveAttribute("aria-checked","false")}},k={args:{...d.args},render:a=>({components:{Chip:b},setup:()=>{const e=C([]);return{args:a,options:B,selectedIds:e,toggle:o=>{e.value=e.value.includes(o)?e.value.filter(l=>l!==o):[...e.value,o]}}},template:`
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
    `}),play:async({canvas:a})=>{const e=a.getAllByRole("checkbox");await n.click(e[0]),await n.click(e[1]),i(e[0]).toHaveAttribute("aria-checked","true"),i(e[1]).toHaveAttribute("aria-checked","true"),await n.click(e[1]),i(e[1]).toHaveAttribute("aria-checked","false"),await n.tab(),i(e[2]).toHaveFocus(),await n.keyboard(y),i(e[2]).toHaveAttribute("aria-checked","true")}},m={args:{...d.args,type:"input"},render:a=>({components:{Button:ue,Chip:b,TextInput:me},setup:()=>{const e=C(""),t=C(["Chip 1","Chip 2"]);return{args:a,inputValue:e,values:t,addValue:()=>{e.value&&!t.value.includes(e.value)&&(t.value.push(e.value),e.value="")},removeValue:u=>{t.value=t.value.filter(h=>h!==u)}}},template:`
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
    `})},E={tags:["!autodocs"],args:{...m.args},render:m.render,play:async({canvas:a,args:e})=>{const t=()=>_(a.getByRole("listbox",{name:"Chips list brand"})).queryAllByRole("option");await n.type(a.getByRole("textbox"),"New Chip"),await n.keyboard(y),i(t()).toHaveLength(3),await n.click(_(t()[0]).getByRole("button",{name:"Supprimer Chip 1"})),i(t()).toHaveLength(2),t()[0].focus(),await n.tab(),await n.keyboard(y),i(t()).toHaveLength(1),t()[0].focus(),await n.keyboard(se),i(t()).toHaveLength(0),i(e.onClick).not.toHaveBeenCalled()}};var q,D,P;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    id: "chip-1",
    label: "Label",
    selected: false,
    disabled: false,
    compactSpacing: false
  }
}`,...(P=(D=d.parameters)==null?void 0:D.docs)==null?void 0:P.source}}};var M,O,G;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(G=(O=v.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};var j,$,F;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(F=($=f.parameters)==null?void 0:$.docs)==null?void 0:F.source}}};var z,U,W;k.parameters={...k.parameters,docs:{...(z=k.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(W=(U=k.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var J,Q,X;m.parameters={...m.parameters,docs:{...(J=m.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(X=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;E.parameters={...E.parameters,docs:{...(Z=E.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(ae=(ee=E.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};const Me=["Default","Disabled","SingleSelect","MultiSelect","Input","InputInteraction"];export{d as Default,v as Disabled,m as Input,E as InputInteraction,k as MultiSelect,f as SingleSelect,Me as __namedExportsOrder,Pe as default};
