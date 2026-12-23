import{d as we,a as W}from"./keyboard-test.constants-uz_ZSndn.js";import{d as Be,u as xe,j as v,c as Re,a as Se,h as L,G as Te,s as Ee,m as N,b as y,n as _,i as q,k as Ae,p as u,o as ke,g as De,z as He}from"./iframe-BzjVDEQi.js";import{_ as Ce,a as Fe}from"./DropdownItem-DVx3fqBX.js";import{u as Ie}from"./useContainerAttrs-DbXhzB3L.js";import{_ as Oe}from"./IconButton-DTm3GYsc.js";import{_ as We}from"./BaseTextInput-D_pH3z7b.js";import"./keyboard.constants-bGIT2NeH.js";import"./preload-helper-Dp1pzeXC.js";import"./Badge-C_QfhGJP.js";import"./Icon-PTWFZpg_.js";import"./Checkbox-BXxG1Fcs.js";import"./Divider-lFIaxaRZ.js";import"./Link-Bx-tkivR.js";import"./useFloatingPosition-BjSamYAs.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-jJlEZ6zD.js";import"./Overlay-BkCGRLFx.js";import"./button-badge-iQ1rMxdk.js";import"./IconButton.module-B9c4b2fx.js";import"./AssistiveText-Bp6bqWE0.js";import"./Label-d1bC8Vs-.js";import"./RequiredIndicator-DwDxZ1CN.js";const Le=10,Ne="8px",_e="44px",qe="24px",V="4px",Ve={primary:{showSearchButton:!0,showLeftIcon:!1},secondary:{showSearchButton:!1,showLeftIcon:!0}},Ke="_searchbarContainer_1oiy0_1",Ge="_textInputWrapper_1oiy0_6",Pe="_searchButton_1oiy0_23",C={searchbarContainer:Ke,textInputWrapper:Ge,searchButton:Pe},$e=["data-appearance","data-compact-spacing"],Me=["data-disabled","data-compact-spacing"],b=Be({inheritAttrs:!1,__name:"Searchbar",props:q({width:{},id:{},appearance:{default:"primary"},compactSpacing:{type:Boolean},label:{default:"Rechercher"},disabled:{type:Boolean},showResetButton:{type:Boolean,default:!0},assistiveText:{}},{value:{},valueModifiers:{}}),emits:q(["search","clear"],["update:value"]),setup(e,{expose:n,emit:t}){const s=xe(e,"value"),l=t,{containerAttrs:h,inputAttrs:f}=Ie(),g=Ae("baseTextInput");n({element:v(()=>{var p;return((p=g.value)==null?void 0:p.element)??null})});const w=v(()=>Ve[e.appearance]),I=v(()=>w.value.showLeftIcon?void 0:{paddingLeft:Ne}),O=v(()=>({width:_e,borderRadius:`0 ${V} ${V} 0`,height:e.compactSpacing?qe:void 0})),o=u(!1);function fe(p){!p.currentTarget.contains(p.relatedTarget)&&(o.value=!1)}return(p,c)=>(ke(),Re("div",N(y(h),{class:y(C).searchbarContainer,role:"search","data-appearance":e.appearance,"data-compact-spacing":e.compactSpacing}),[Se("div",{class:_(y(C).textInputWrapper),"data-disabled":e.disabled,"data-compact-spacing":e.compactSpacing,onFocusin:c[4]||(c[4]=d=>o.value=!0),onFocusout:fe},[L(We,N({id:e.id,ref_key:"baseTextInput",ref:g,value:s.value,"onUpdate:value":c[1]||(c[1]=d=>s.value=d),"aria-label":e.label},y(f),{width:e.width,disabled:e.disabled,placeholder:e.disabled?"Recherche indisponible":e.label,"left-icon":w.value.showLeftIcon?"search":void 0,"right-icon-action":e.showResetButton?"clean":void 0,"assistive-text-label":e.assistiveText,"compact-spacing":e.compactSpacing,"input-style":I.value,highlighted:o.value,onRightIconClick:c[2]||(c[2]=d=>l("clear")),onEnterKeyDown:c[3]||(c[3]=d=>l("search",d))}),Te({_:2},[w.value.showSearchButton?{name:"right",fn:Ee(()=>[L(Oe,{name:"search",size:"m",hierarchy:"primary","icon-appearance":"filled",disabled:e.disabled,"aria-label":e.label,class:_(y(C).searchButton),"compact-spacing":e.compactSpacing,style:De(O.value),onClick:c[0]||(c[0]=d=>l("search",s.value??""))},null,8,["disabled","aria-label","class","compact-spacing","style"])]),key:"0"}:void 0]),1040,["id","value","aria-label","width","disabled","placeholder","left-icon","right-icon-action","assistive-text-label","compact-spacing","input-style","highlighted"])],42,Me)],16,$e))}});b.__docgenInfo={exportName:"default",displayName:"Searchbar",type:1,props:[{name:"value",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"SearchBarAppearance",declarations:[],schema:{kind:"enum",type:"SearchBarAppearance",schema:['"primary"','"secondary"']},default:'"primary"'},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"Rechercher"'},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"showResetButton",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"assistiveText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:value",description:"",tags:[],type:"[value: string]",signature:'(event: "update:value", value: string): void',declarations:[],schema:["string"]},{name:"clear",description:"",tags:[],type:"[]",signature:'(event: "clear"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"value",type:"string",description:"",declarations:[],schema:"string"},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"SearchBarAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SearchBarAppearance",schema:['"primary"','"secondary"']}},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"width",type:"string",description:"",declarations:[],schema:"string"},{name:"showResetButton",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"assistiveText",type:"string",description:"",declarations:[],schema:"string"},{name:"element",type:"HTMLInputElement",description:"",declarations:[],schema:{kind:"object",type:"HTMLInputElement"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/searchbar/Searchbar.vue"};const{expect:a,fn:H,userEvent:r,waitFor:ve,within:m}=__STORYBOOK_MODULE_TEST__,ha={title:"Composants/Searchbar/Searchbar",component:b,tags:["autodocs"],argTypes:{id:{control:"text"},appearance:{control:"select",options:["primary","secondary"]},compactSpacing:{control:"boolean"},showResetButton:{control:"boolean"},assistiveText:{control:"text"},value:{control:"text"},disabled:{control:"boolean"},label:{control:"text"}},args:{"onUpdate:value":H(),onSearch:H(),onClear:H()}},be=e=>({components:{Searchbar:b},setup:()=>({args:e}),template:`
    <div style="display: flex; flex-direction: column; gap: 16px; width: fit-content">
      <Searchbar v-bind="args" id="searchbar-primary" appearance="primary" />
      <Searchbar v-bind="args" id="searchbar-secondary" appearance="secondary" />
    </div>
  `}),i={args:{id:"searchbar-default",appearance:"primary",showResetButton:!0,assistiveText:"Texte assistif",label:"Rechercher",value:"",disabled:!1},play:async({canvas:e})=>{a(e.getByRole("search")).toBeVisible(),a(e.getByRole("textbox",{name:"Rechercher"})).toHaveAccessibleDescription("Texte assistif")}},B={args:{...i.args},render:be},x={args:{...i.args,compactSpacing:!0},render:be},R={args:{...i.args,value:"Texte recherché"}},S={args:{...i.args,disabled:!0},play:async({canvas:e})=>{a(e.getByRole("textbox")).toHaveAttribute("placeholder","Recherche indisponible"),a(e.getByRole("button",{name:"Rechercher"})).toBeDisabled()}},T={tags:["!autodocs"],args:{...i.args},render:e=>({components:{Searchbar:b},setup:()=>({args:e,value:u("")}),template:'<Searchbar v-bind="args" v-model:value="value" /><p data-testid="model">{{ value }}</p>'}),play:async({canvas:e,args:n})=>{const t=e.getByRole("textbox");await r.type(t,"Luciole{Enter}"),a(e.getByTestId("model")).toHaveTextContent("Luciole"),a(n.onSearch).toHaveBeenLastCalledWith("Luciole"),await r.click(e.getByRole("button",{name:"Rechercher"})),a(n.onSearch).toHaveBeenCalledTimes(2),await r.click(e.getByRole("button",{name:"Effacer"})),a(t).toHaveValue(""),a(n.onClear).toHaveBeenCalledTimes(1)}},E={tags:["!autodocs"],args:{...i.args},play:async({canvas:e,canvasElement:n})=>{const t=()=>n.querySelector("[data-highlighted='true']")!==null;await r.click(e.getByRole("textbox")),a(t()).toBe(!0),await r.tab(),a(e.getByRole("button",{name:"Rechercher"})).toHaveFocus(),a(t()).toBe(!0),await r.tab(),a(t()).toBe(!1)}},F=({allOptions:e,minLength:n})=>t=>({components:{Dropdown:Fe,DropdownItem:Ce,Searchbar:b},setup:()=>{const s=u(""),l=u(!1),h=v(()=>s.value.length<n?[]:n===0?e:e.filter(o=>o.toLowerCase().includes(s.value.toLowerCase()))),f=u(),g=u();return He(()=>{var o;g.value=`${(o=f.value)==null?void 0:o.offsetWidth}px`}),{args:t,query:s,isOpen:l,options:h,wrapper:f,width:g,update:o=>{s.value=o,l.value=h.value.length>0},open:()=>{l.value=h.value.length>0},select:o=>{s.value=o},DROPDOWN_OFFSET:Le}},template:`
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
    `}),A={args:{...i.args,id:"searchbar-with-dropdown",assistiveText:"Select a filter option before typing"},render:F({allOptions:["option1","option2","option3"],minLength:0}),play:async({canvasElement:e})=>{const n=m(e).getByRole("textbox");await r.click(n);const t=await m(document.body).findByRole("menu");await a(n).toHaveFocus(),await r.click(m(t).getByRole("menuitem",{name:"option2"})),await a(n).toHaveValue("option2"),await ve(()=>a(t).not.toBeInTheDocument())}},k={args:{...i.args,id:"searchbar-filtered"},render:F({allOptions:["Apple","Apple2","Banana","Banana2","Cherry","Date","Elderberry","Fig","Grape","Honeydew","Kiwi","Lemon"],minLength:3})},D={args:{id:"searchbar-keyboard-navigation",appearance:"primary",assistiveText:"Type at least 3 characters to filter options",onSearch:H()},render:F({allOptions:["Apple","Apple2"],minLength:3}),play:async({args:e,canvasElement:n})=>{const t=m(n).getByRole("textbox");await r.type(t,"app");const s=await m(document.body).findByRole("menu"),l=m(s).getAllByRole("menuitem");await a(t).toHaveFocus(),await r.tab(),await a(l[0]).toHaveFocus(),await r.keyboard(we),await a(l[1]).toHaveFocus(),await r.keyboard(W),await a(t).toHaveValue("Apple2"),await ve(()=>a(s).not.toBeInTheDocument()),await r.type(t,W),await a(e.onSearch).toHaveBeenCalledWith("Apple2")}};var K,G,P;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(P=(G=i.parameters)==null?void 0:G.docs)==null?void 0:P.source}}};var $,M,U;B.parameters={...B.parameters,docs:{...($=B.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderBothAppearances
}`,...(U=(M=B.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var Y,z,j;x.parameters={...x.parameters,docs:{...(Y=x.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: renderBothAppearances
}`,...(j=(z=x.parameters)==null?void 0:z.docs)==null?void 0:j.source}}};var J,Q,X;R.parameters={...R.parameters,docs:{...(J=R.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: "Texte recherché"
  }
}`,...(X=(Q=R.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;S.parameters={...S.parameters,docs:{...(Z=S.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(ae=(ee=S.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,ne,re;T.parameters={...T.parameters,docs:{...(te=T.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(re=(ne=T.parameters)==null?void 0:ne.docs)==null?void 0:re.source}}};var se,oe,ie;E.parameters={...E.parameters,docs:{...(se=E.parameters)==null?void 0:se.docs,source:{originalSource:`{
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
}`,...(ie=(oe=E.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var ce,le,pe;A.parameters={...A.parameters,docs:{...(ce=A.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(pe=(le=A.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};var de,ue,me;k.parameters={...k.parameters,docs:{...(de=k.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "searchbar-filtered"
  },
  render: renderWithDropdown({
    allOptions: ["Apple", "Apple2", "Banana", "Banana2", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew", "Kiwi", "Lemon"],
    minLength: 3
  })
}`,...(me=(ue=k.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var he,ge,ye;D.parameters={...D.parameters,docs:{...(he=D.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(ye=(ge=D.parameters)==null?void 0:ge.docs)==null?void 0:ye.source}}};const ga=["Default","Appearances","CompactSpacing","WithFilledValue","Disabled","SearchAndClear","FocusWithin","WithDropdown","WithFilteredOptions","KeyboardNavigationWithFilteredOptions"];export{B as Appearances,x as CompactSpacing,i as Default,S as Disabled,E as FocusWithin,D as KeyboardNavigationWithFilteredOptions,T as SearchAndClear,A as WithDropdown,R as WithFilledValue,k as WithFilteredOptions,ga as __namedExportsOrder,ha as default};
