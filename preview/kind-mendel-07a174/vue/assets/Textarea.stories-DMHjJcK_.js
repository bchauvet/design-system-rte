import{d as me,x as pe,v as be,z as ge,i as re,q as ye,o as u,h as I,f as m,c as B,b as y,g as p,u as o,t as E,m as P,y as xe,e as i}from"./iframe-DxZWB-QX.js";import{f as oe}from"./testing.utils-DSRoPoQN.js";import{u as he}from"./useContainerAttrs-Dr5Wlyyl.js";import{_ as ve}from"./AssistiveText-2_zjSH0U.js";import{_ as O}from"./Label-CHqqf1j0.js";import"./preload-helper-Dp1pzeXC.js";import"./Icon-CK8aN8m3.js";import"./Link-DXpn6vMt.js";import"./RequiredIndicator-5awKaBWe.js";const fe="_container_1yynl_1",Te="_textarea_1yynl_43",qe="_label_1yynl_142",c={container:fe,"top-position-container":"_top-position-container_1yynl_9","header-container":"_header-container_1yynl_30","textarea-container":"_textarea-container_1yynl_43",textarea:Te,"assistive-text-link":"_assistive-text-link_1yynl_108","assistive-text":"_assistive-text_1yynl_108","character-counter":"_character-counter_1yynl_131",label:qe},we=["data-label-position"],ke=["data-label-position"],Le=["data-label-position"],Be=["data-label-position"],Ae=["id","data-resizeable","data-assistive-text-appearance","aria-labelledby","aria-describedby","maxlength","value","placeholder","disabled","readonly","required"],b=me({inheritAttrs:!1,__name:"Textarea",props:xe({id:{},maxLength:{},disabled:{type:Boolean},readOnly:{type:Boolean},placeholder:{},ariaLabelledby:{},label:{},labelId:{},labelPosition:{default:"top"},required:{type:Boolean},showLabelRequirement:{type:Boolean},width:{default:"350px"},resizeable:{type:Boolean,default:!0},showCounter:{type:Boolean},defaultValue:{},assistiveTextLabel:{},errorMessage:{},assistiveTextAppearance:{default:"description"},assistiveTextLink:{}},{value:{},valueModifiers:{}}),emits:["update:value"],setup(e,{expose:a}){const n=pe(e,"value"),{containerAttrs:le,inputAttrs:A}=he(),k=be("element");a({element:k});const ie=`textarea-${ge()}`,g=i(()=>e.id??ie),H=i(()=>`${g.value}-assistive-text`),R=i(()=>[!0,"true"].includes(A.value["aria-invalid"])),L=i(()=>R.value&&e.errorMessage||e.assistiveTextLabel),C=i(()=>R.value?"error":e.assistiveTextAppearance),ce=i(()=>e.showCounter&&!!e.maxLength),d=re(n.value??e.defaultValue??"");ye(n,r=>{r!==void 0&&(d.value=r)});function de(r){d.value=r.target.value,n.value=d.value}function ue(){var r;(r=k.value)==null||r.scrollTo({top:0})}return(r,Re)=>(u(),I("div",P(o(le),{style:{width:typeof e.width=="number"?`${e.width}px`:e.width}}),[m("div",{class:p(o(c).container),"data-label-position":e.labelPosition},[e.label&&e.labelPosition==="side"?(u(),B(O,{key:0,id:e.labelId,"html-for":g.value,required:e.required,label:e.label,"show-label-requirement":e.showLabelRequirement},null,8,["id","html-for","required","label","show-label-requirement"])):y("",!0),m("div",{class:p(o(c)["top-position-container"]),"data-label-position":e.labelPosition},[m("div",{class:p(o(c)["header-container"]),"data-label-position":e.labelPosition},[e.label&&e.labelPosition==="top"?(u(),B(O,{key:0,id:e.labelId,"html-for":g.value,required:e.required,label:e.label,"show-label-requirement":e.showLabelRequirement},null,8,["id","html-for","required","label","show-label-requirement"])):y("",!0),ce.value?(u(),I("span",{key:1,class:p(o(c)["character-counter"])},E(d.value.length)+"/"+E(e.maxLength),3)):y("",!0)],10,Le),m("div",{class:p(o(c)["textarea-container"]),"data-label-position":e.labelPosition},[m("textarea",P({id:g.value,ref_key:"element",ref:k,class:o(c).textarea,"data-resizeable":e.resizeable,"data-assistive-text-appearance":C.value,"aria-labelledby":e.labelId||e.ariaLabelledby,"aria-describedby":L.value?H.value:void 0,maxlength:e.maxLength,value:d.value,placeholder:e.disabled||e.readOnly?void 0:e.placeholder,disabled:e.disabled,readonly:e.readOnly,required:e.required},o(A),{onInput:de,onBlur:ue}),null,16,Ae),L.value?(u(),B(ve,{key:0,id:H.value,label:L.value,appearance:C.value,"show-icon":"",href:e.assistiveTextLink},null,8,["id","label","appearance","href"])):y("",!0)],10,Be)],10,ke)],10,we)],16))}});b.__docgenInfo={exportName:"default",displayName:"Textarea",type:1,props:[{name:"value",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"labelPosition",global:!1,description:"",tags:[],required:!1,type:"TextareaLabelPosition",declarations:[],schema:{kind:"enum",type:"TextareaLabelPosition",schema:['"top"','"side"']},default:'"top"'},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"labelId",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"assistiveTextLink",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"placeholder",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string | number",declarations:[],schema:{kind:"enum",type:"string | number",schema:["string","number"]},default:'"350px"'},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"assistiveTextLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"defaultValue",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"ariaLabelledby",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"showCounter",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"maxLength",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"resizeable",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"assistiveTextAppearance",global:!1,description:"",tags:[],required:!1,type:"TextareaAssistiveTextAppearance",declarations:[],schema:{kind:"enum",type:"TextareaAssistiveTextAppearance",schema:['"error"','"link"','"description"','"success"']},default:'"description"'}],events:[{name:"update:value",description:"",tags:[],type:"[value: string]",signature:'(event: "update:value", value: string): void',declarations:[],schema:["string"]}],slots:[],exposed:[{name:"value",type:"string",description:"",declarations:[],schema:"string"},{name:"required",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"labelPosition",type:"TextareaLabelPosition",description:"",declarations:[],schema:{kind:"enum",type:"TextareaLabelPosition",schema:['"top"','"side"']}},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"labelId",type:"string",description:"",declarations:[],schema:"string"},{name:"assistiveTextLink",type:"string",description:"",declarations:[],schema:"string"},{name:"placeholder",type:"string",description:"",declarations:[],schema:"string"},{name:"width",type:"string | number",description:"",declarations:[],schema:{kind:"enum",type:"string | number",schema:["string","number"]}},{name:"showLabelRequirement",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"assistiveTextLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"errorMessage",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"defaultValue",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabelledby",type:"string",description:"",declarations:[],schema:"string"},{name:"showCounter",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"maxLength",type:"number",description:"",declarations:[],schema:"number"},{name:"resizeable",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"assistiveTextAppearance",type:"TextareaAssistiveTextAppearance",description:"",declarations:[],schema:{kind:"enum",type:"TextareaAssistiveTextAppearance",schema:['"error"','"link"','"description"','"success"']}},{name:"element",type:"HTMLTextAreaElement",description:"",declarations:[],schema:{kind:"object",type:"HTMLTextAreaElement"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/textarea/Textarea.vue"};const{expect:t,fn:He,userEvent:l}=__STORYBOOK_MODULE_TEST__,Fe={title:"Composants/Textarea/Textarea",tags:["autodocs"],component:b,argTypes:{value:{control:"text"},label:{control:"text"},labelPosition:{control:"select",options:["top","side"],description:"Position of the label relative to the textarea"},disabled:{control:"boolean"},assistiveTextAppearance:{control:"select",options:["description","error","success","link"],description:"Appearance of the assistive text"},assistiveTextLink:{control:"text",description:"Link for the assistive text when appearance is 'link'"},required:{control:"boolean",description:"Whether the textarea is required"},showLabelRequirement:{control:"boolean",description:"Whether to show the requirement indicator in the label"},maxLength:{control:"number",description:"Maximum number of characters allowed in the textarea"},showCounter:{control:"boolean",description:"Whether to display the character count"},readOnly:{control:"boolean",description:"Whether the textarea is read-only"},placeholder:{control:"text"}},args:{disabled:!1,"onUpdate:value":He()},render:e=>({components:{Textarea:b},setup:()=>({args:e}),template:'<Textarea v-bind="args" rows="3" />'})},s={args:{id:"my-textarea",label:"Label",labelId:"LabelId",assistiveTextLabel:"Assistive text for the textarea",required:!1,showLabelRequirement:!1,readOnly:!1,placeholder:"Enter text here"},play:async({canvas:e})=>{const a=e.getByRole("textbox",{name:"Label"});t(a).toHaveAttribute("rows","3"),t(a).toHaveAccessibleDescription("Assistive text for the textarea")}},x={tags:["!autodocs"],args:{...s.args},render:e=>({components:{Textarea:b},setup:()=>({args:e,value:re("Initial")}),template:`
      <Textarea v-bind="args" v-model:value="value" />
      <button @click="value = 'From the parent'">Set from the parent</button>
      <p data-testid="model">{{ value }}</p>
    `}),play:async({canvas:e})=>{const a=e.getByRole("textbox");await l.type(a," text"),t(e.getByTestId("model")).toHaveTextContent("Initial text"),await l.click(e.getByRole("button")),t(a).toHaveValue("From the parent")}},h={tags:["!autodocs"],args:{...s.args,maxLength:10,showCounter:!0},play:async({canvas:e,args:a})=>{const n=e.getByRole("textbox");await l.type(n,"Hello World"),t(a["onUpdate:value"]).toHaveBeenCalledTimes(10),t(n).toHaveValue("Hello Worl"),t(e.getByText("10/10")).toBeVisible()}},v={args:{...s.args,maxLength:100,assistiveTextLabel:"Error message",assistiveTextAppearance:"error"}},f={tags:["!autodocs"],args:{...s.args,errorMessage:"Error message"},render:e=>({components:{Textarea:b},setup:()=>({args:e}),template:'<Textarea v-bind="args" aria-invalid="true" />'}),play:async({canvas:e})=>{const a=e.getByRole("textbox");t(a).toHaveAccessibleDescription("Error message"),t(a).toHaveAttribute("data-assistive-text-appearance","error")}},T={tags:["!autodocs"],args:{...s.args,readOnly:!0,value:"This is a read-only textarea."},play:async({canvas:e,args:a})=>{const n=e.getByRole("textbox");await oe(),await l.tab(),t(n).toHaveFocus(),await l.type(n,"Hello World"),t(a["onUpdate:value"]).not.toHaveBeenCalled(),t(n).toHaveValue(a.value)}},q={tags:["!autodocs"],args:{...s.args,disabled:!0},play:async({canvas:e})=>{const a=e.getByRole("textbox");await l.tab(),t(a).not.toHaveFocus(),t(a).not.toHaveAttribute("placeholder")}},w={tags:["!autodocs"],args:{...s.args},play:async({canvas:e})=>{const a=e.getByRole("textbox");await oe(),await l.tab(),t(a).toHaveFocus(),a.blur()}};var D,V,M;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    id: "my-textarea",
    label: "Label",
    labelId: "LabelId",
    assistiveTextLabel: "Assistive text for the textarea",
    required: false,
    showLabelRequirement: false,
    readOnly: false,
    placeholder: "Enter text here"
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox", {
      name: "Label"
    });
    expect(textarea).toHaveAttribute("rows", "3");
    expect(textarea).toHaveAccessibleDescription("Assistive text for the textarea");
  }
}`,...(M=(V=s.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var S,F,W;x.parameters={...x.parameters,docs:{...(S=x.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Textarea
    },
    setup: () => ({
      args,
      value: ref("Initial")
    }),
    template: \`
      <Textarea v-bind="args" v-model:value="value" />
      <button @click="value = 'From the parent'">Set from the parent</button>
      <p data-testid="model">{{ value }}</p>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, " text");
    expect(canvas.getByTestId("model")).toHaveTextContent("Initial text");
    await userEvent.click(canvas.getByRole("button"));
    expect(textarea).toHaveValue("From the parent");
  }
}`,...(W=(F=x.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var z,N,U;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 10,
    showCounter: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).toHaveBeenCalledTimes(10);
    expect(textarea).toHaveValue("Hello Worl");
    expect(canvas.getByText("10/10")).toBeVisible();
  }
}`,...(U=(N=h.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var K,$,j;v.parameters={...v.parameters,docs:{...(K=v.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    maxLength: 100,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error"
  }
}`,...(j=($=v.parameters)==null?void 0:$.docs)==null?void 0:j.source}}};var Y,G,J;f.parameters={...f.parameters,docs:{...(Y=f.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    errorMessage: "Error message"
  },
  render: args => ({
    components: {
      Textarea
    },
    setup: () => ({
      args
    }),
    template: \`<Textarea v-bind="args" aria-invalid="true" />\`
  }),
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    expect(textarea).toHaveAccessibleDescription("Error message");
    expect(textarea).toHaveAttribute("data-assistive-text-appearance", "error");
  }
}`,...(J=(G=f.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,X,Z;T.parameters={...T.parameters,docs:{...(Q=T.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    readOnly: true,
    value: "This is a read-only textarea."
  },
  play: async ({
    canvas,
    args
  }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).not.toHaveBeenCalled();
    expect(textarea).toHaveValue(args.value);
  }
}`,...(Z=(X=T.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var _,ee,ae;q.parameters={...q.parameters,docs:{...(_=q.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.tab();
    expect(textarea).not.toHaveFocus();
    expect(textarea).not.toHaveAttribute("placeholder");
  }
}`,...(ae=(ee=q.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,se,ne;w.parameters={...w.parameters,docs:{...(te=w.parameters)==null?void 0:te.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    textarea.blur();
  }
}`,...(ne=(se=w.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};const We=["Default","Model","CharacterCount","Error","AriaInvalid","ReadOnly","Disabled","KeyboardInteraction"];export{f as AriaInvalid,h as CharacterCount,s as Default,q as Disabled,v as Error,w as KeyboardInteraction,x as Model,T as ReadOnly,We as __namedExportsOrder,Fe as default};
