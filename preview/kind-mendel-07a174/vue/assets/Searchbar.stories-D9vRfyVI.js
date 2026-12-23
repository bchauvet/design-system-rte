import{d as se,x as re,e as d,h as oe,f as ce,k as T,E as ie,a as le,m as C,u as l,g as k,y as A,v as de,i as Q,o as pe,n as ue}from"./iframe-DxZWB-QX.js";import{u as me}from"./useContainerAttrs-Dr5Wlyyl.js";import{_ as ge}from"./IconButton-m4yJQCEI.js";import{_ as he}from"./BaseTextInput-CWE-W_AR.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-iQ1rMxdk.js";import"./Badge-Be7PjLdt.js";import"./Icon-CK8aN8m3.js";import"./keyboard.constants-uhFqmwnA.js";import"./AssistiveText-2_zjSH0U.js";import"./Link-DXpn6vMt.js";import"./Label-CHqqf1j0.js";import"./RequiredIndicator-5awKaBWe.js";const ye="8px",be="44px",ve="24px",E="4px",fe={primary:{showSearchButton:!0,showLeftIcon:!1},secondary:{showSearchButton:!1,showLeftIcon:!0}},xe="_searchbarContainer_1oiy0_1",Be="_textInputWrapper_1oiy0_6",Re="_searchButton_1oiy0_23",R={searchbarContainer:xe,textInputWrapper:Be,searchButton:Re},Se=["data-appearance","data-compact-spacing"],we=["data-disabled","data-compact-spacing"],b=se({inheritAttrs:!1,__name:"Searchbar",props:A({width:{},id:{},appearance:{default:"primary"},compactSpacing:{type:Boolean},label:{default:"Rechercher"},disabled:{type:Boolean},showResetButton:{type:Boolean,default:!0},assistiveText:{}},{value:{},valueModifiers:{}}),emits:A(["search","clear"],["update:value"]),setup(e,{expose:r,emit:s}){const v=re(e,"value"),f=s,{containerAttrs:Z,inputAttrs:ee}=me(),w=de("baseTextInput");r({element:d(()=>{var o;return((o=w.value)==null?void 0:o.element)??null})});const x=d(()=>fe[e.appearance]),ae=d(()=>x.value.showLeftIcon?void 0:{paddingLeft:ye}),te=d(()=>({width:be,borderRadius:`0 ${E} ${E} 0`,height:e.compactSpacing?ve:void 0})),B=Q(!1);function ne(o){!o.currentTarget.contains(o.relatedTarget)&&(B.value=!1)}return(o,t)=>(pe(),oe("div",C(l(Z),{class:l(R).searchbarContainer,role:"search","data-appearance":e.appearance,"data-compact-spacing":e.compactSpacing}),[ce("div",{class:k(l(R).textInputWrapper),"data-disabled":e.disabled,"data-compact-spacing":e.compactSpacing,onFocusin:t[4]||(t[4]=c=>B.value=!0),onFocusout:ne},[T(he,C({id:e.id,ref_key:"baseTextInput",ref:w,value:v.value,"onUpdate:value":t[1]||(t[1]=c=>v.value=c),"aria-label":e.label},l(ee),{width:e.width,disabled:e.disabled,placeholder:e.disabled?"Recherche indisponible":e.label,"left-icon":x.value.showLeftIcon?"search":void 0,"right-icon-action":e.showResetButton?"clean":void 0,"assistive-text-label":e.assistiveText,"compact-spacing":e.compactSpacing,"input-style":ae.value,highlighted:B.value,onRightIconClick:t[2]||(t[2]=c=>f("clear")),onEnterKeyDown:t[3]||(t[3]=c=>f("search",c))}),ie({_:2},[x.value.showSearchButton?{name:"right",fn:le(()=>[T(ge,{name:"search",size:"m",hierarchy:"primary","icon-appearance":"filled",disabled:e.disabled,"aria-label":e.label,class:k(l(R).searchButton),"compact-spacing":e.compactSpacing,style:ue(te.value),onClick:t[0]||(t[0]=c=>f("search",v.value??""))},null,8,["disabled","aria-label","class","compact-spacing","style"])]),key:"0"}:void 0]),1040,["id","value","aria-label","width","disabled","placeholder","left-icon","right-icon-action","assistive-text-label","compact-spacing","input-style","highlighted"])],42,we)],16,Se))}});b.__docgenInfo={exportName:"default",displayName:"Searchbar",type:1,props:[{name:"value",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"Rechercher"'},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"SearchBarAppearance",declarations:[],schema:{kind:"enum",type:"SearchBarAppearance",schema:['"primary"','"secondary"']},default:'"primary"'},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showResetButton",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"assistiveText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"}],events:[{name:"search",description:"",tags:[],type:"[value: string]",signature:'(event: "search", value: string): void',declarations:[],schema:["string"]},{name:"update:value",description:"",tags:[],type:"[value: string]",signature:'(event: "update:value", value: string): void',declarations:[],schema:["string"]},{name:"clear",description:"",tags:[],type:"[]",signature:'(event: "clear"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"value",type:"string",description:"",declarations:[],schema:"string"},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"appearance",type:"SearchBarAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SearchBarAppearance",schema:['"primary"','"secondary"']}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"width",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showResetButton",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"assistiveText",type:"string",description:"",declarations:[],schema:"string"},{name:"element",type:"HTMLInputElement",description:"",declarations:[],schema:{kind:"object",type:"HTMLInputElement"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/searchbar/Searchbar.vue"};const{expect:a,fn:S,userEvent:i}=__STORYBOOK_MODULE_TEST__,Ne={title:"Composants/Searchbar/Searchbar",component:b,tags:["autodocs"],argTypes:{id:{control:"text"},appearance:{control:"select",options:["primary","secondary"]},compactSpacing:{control:"boolean"},showResetButton:{control:"boolean"},assistiveText:{control:"text"},value:{control:"text"},disabled:{control:"boolean"},label:{control:"text"}},args:{"onUpdate:value":S(),onSearch:S(),onClear:S()}},X=e=>({components:{Searchbar:b},setup:()=>({args:e}),template:`
    <div style="display: flex; flex-direction: column; gap: 16px; width: fit-content">
      <Searchbar v-bind="args" id="searchbar-primary" appearance="primary" />
      <Searchbar v-bind="args" id="searchbar-secondary" appearance="secondary" />
    </div>
  `}),n={args:{id:"searchbar-default",appearance:"primary",showResetButton:!0,assistiveText:"Texte assistif",label:"Rechercher",value:"",disabled:!1},play:async({canvas:e})=>{a(e.getByRole("search")).toBeVisible(),a(e.getByRole("textbox",{name:"Rechercher"})).toHaveAccessibleDescription("Texte assistif")}},p={args:{...n.args},render:X},u={args:{...n.args,compactSpacing:!0},render:X},m={args:{...n.args,value:"Texte recherché"}},g={args:{...n.args,disabled:!0},play:async({canvas:e})=>{a(e.getByRole("textbox")).toHaveAttribute("placeholder","Recherche indisponible"),a(e.getByRole("button",{name:"Rechercher"})).toBeDisabled()}},h={tags:["!autodocs"],args:{...n.args},render:e=>({components:{Searchbar:b},setup:()=>({args:e,value:Q("")}),template:'<Searchbar v-bind="args" v-model:value="value" /><p data-testid="model">{{ value }}</p>'}),play:async({canvas:e,args:r})=>{const s=e.getByRole("textbox");await i.type(s,"Luciole{Enter}"),a(e.getByTestId("model")).toHaveTextContent("Luciole"),a(r.onSearch).toHaveBeenLastCalledWith("Luciole"),await i.click(e.getByRole("button",{name:"Rechercher"})),a(r.onSearch).toHaveBeenCalledTimes(2),await i.click(e.getByRole("button",{name:"Effacer"})),a(s).toHaveValue(""),a(r.onClear).toHaveBeenCalledTimes(1)}},y={tags:["!autodocs"],args:{...n.args},play:async({canvas:e,canvasElement:r})=>{const s=()=>r.querySelector("[data-highlighted='true']")!==null;await i.click(e.getByRole("textbox")),a(s()).toBe(!0),await i.tab(),a(e.getByRole("button",{name:"Rechercher"})).toHaveFocus(),a(s()).toBe(!0),await i.tab(),a(s()).toBe(!1)}};var H,I,D;n.parameters={...n.parameters,docs:{...(H=n.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(D=(I=n.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var L,q,F;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderBothAppearances
}`,...(F=(q=p.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var O,W,N;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: renderBothAppearances
}`,...(N=(W=u.parameters)==null?void 0:W.docs)==null?void 0:N.source}}};var V,P,M;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: "Texte recherché"
  }
}`,...(M=(P=m.parameters)==null?void 0:P.docs)==null?void 0:M.source}}};var $,U,K;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(K=(U=g.parameters)==null?void 0:U.docs)==null?void 0:K.source}}};var z,G,_;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(_=(G=h.parameters)==null?void 0:G.docs)==null?void 0:_.source}}};var j,Y,J;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(J=(Y=y.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};const Ve=["Default","Appearances","CompactSpacing","WithFilledValue","Disabled","SearchAndClear","FocusWithin"];export{p as Appearances,u as CompactSpacing,n as Default,g as Disabled,y as FocusWithin,h as SearchAndClear,m as WithFilledValue,Ve as __namedExportsOrder,Ne as default};
