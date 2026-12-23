import{d as te,u as oe,c,n as r,b as s,t as T,f as p,a as G,F as re,s as se,i as ie,l as de,o as i,e as le,p as ce}from"./iframe-BSBRVPVE.js";import{_ as ue}from"./Checkbox-CZit-umI.js";import"./preload-helper-Dp1pzeXC.js";import"./keyboard.constants-CQQ7178-.js";import"./useContainerAttrs-N38ygdxd.js";import"./Icon-oAHrElHH.js";const pe="_checkboxGroupContainer_t393r_1",me="_groupTitle_t393r_12",ge="_checkboxGroupSubheader_t393r_45",he="_groupHelpText_t393r_45",fe="_errorMessage_t393r_57",be="_checkboxGroup_t393r_1",d={checkboxGroupContainer:pe,groupTitle:me,checkboxGroupSubheader:ge,groupHelpText:he,errorMessage:fe,checkboxGroup:be},ye=["disabled","aria-describedby"],ke=["data-visible","data-error","data-disabled","data-read-only"],xe=["data-error","data-disabled","data-read-only"],ve=["data-direction"],v=te({__name:"CheckboxGroup",props:ie({items:{},direction:{default:"vertical"},showItemsLabel:{type:Boolean,default:!0},groupTitle:{},showGroupTitle:{type:Boolean},groupHelpText:{},showHelpText:{type:Boolean},errorMessage:{},error:{type:Boolean},disabled:{type:Boolean},readOnly:{type:Boolean}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const a=oe(e,"modelValue"),u=`checkbox-group-${de()}`,l=`${u}-error`;function ne(w,C){a.value=e.items.filter(t=>t===w?C:a.value.includes(t))}return(w,C)=>e.disabled&&e.error?p("",!0):(i(),c("fieldset",{key:0,class:r(s(d).checkboxGroupContainer),disabled:e.disabled,"aria-describedby":e.error&&e.errorMessage?l:void 0},[e.groupTitle?(i(),c("legend",{key:0,class:r(s(d).groupTitle),"data-visible":e.showGroupTitle,"data-error":e.error,"data-disabled":e.disabled,"data-read-only":e.readOnly},T(e.groupTitle),11,ke)):p("",!0),G("div",{class:r(s(d).checkboxGroupSubheader),"data-error":e.error,"data-disabled":e.disabled,"data-read-only":e.readOnly},[e.groupHelpText&&e.showHelpText?(i(),c("p",{key:0,class:r(s(d).groupHelpText)},T(e.groupHelpText),3)):p("",!0),e.errorMessage&&e.error?(i(),c("p",{key:1,id:l,class:r(s(d).errorMessage)},T(e.errorMessage),3)):p("",!0)],10,xe),G("div",{class:r(s(d).checkboxGroup),"data-direction":e.direction},[(i(!0),c(re,null,se(e.items,(t,B)=>(i(),le(ue,{id:`${u}-${B}`,key:`${t}-${B}`,"label-text":e.showItemsLabel?t:void 0,"aria-label":e.showItemsLabel?void 0:t,checked:a.value.includes(t),"is-disabled":e.disabled,"is-error":e.error,"is-read-only":e.readOnly,"onUpdate:checked":ae=>ne(t,!!ae)},null,8,["id","label-text","aria-label","checked","is-disabled","is-error","is-read-only","onUpdate:checked"]))),128))],10,ve)],10,ye))}});v.__docgenInfo={exportName:"default",displayName:"CheckboxGroup",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!0,type:"string[]",declarations:[],schema:{kind:"array",type:"string[]"}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']},default:'"vertical"'},{name:"showItemsLabel",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"groupTitle",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"showGroupTitle",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"groupHelpText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"showHelpText",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"error",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"modelValue",global:!1,description:"Labels of the checked items, in the order of the items.",tags:[],required:!1,type:"string[] | undefined",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]},default:"[]"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: string[]]",signature:'(event: "update:modelValue", value: string[]): void',declarations:[],schema:[{kind:"array",type:"string[]"}]}],slots:[],exposed:[{name:"error",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"errorMessage",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"items",type:"string[]",description:"",declarations:[],schema:{kind:"array",type:"string[]"}},{name:"direction",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"showItemsLabel",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"groupHelpText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"groupTitle",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"showGroupTitle",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showHelpText",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"modelValue",type:"string[] | undefined",description:"Labels of the checked items, in the order of the items.",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/checkboxGroup/CheckboxGroup.vue"};const{expect:o,fn:Te,userEvent:O}=__STORYBOOK_MODULE_TEST__,Ie={title:"Composants/CheckboxGroup",component:v,tags:["autodocs"],argTypes:{items:{control:"object",description:"Labels of the checkboxes"},direction:{control:"select",options:["horizontal","vertical"]},showItemsLabel:{control:"boolean"},groupTitle:{control:"text"},showGroupTitle:{control:"boolean"},groupHelpText:{control:"text"},showHelpText:{control:"boolean"},errorMessage:{control:"text"},error:{control:"boolean"},disabled:{control:"boolean"},readOnly:{control:"boolean"}},args:{"onUpdate:modelValue":Te()}},n={args:{items:["Option 1","Option 2","Option 3"],showItemsLabel:!0,groupTitle:"Checkbox Group Title",showGroupTitle:!0,groupHelpText:"This is a help text for the checkbox group.",showHelpText:!0,errorMessage:"This is an error message. Please select an option.",error:!1,disabled:!1,readOnly:!1},play:async({canvas:e,args:a})=>{const u=e.getByRole("group",{name:"Checkbox Group Title"});o(u.querySelector("[data-direction]")).toHaveAttribute("data-direction","vertical");const l=e.getByRole("checkbox",{name:"Option 1"});await O.click(l),o(l).toBeChecked(),o(a["onUpdate:modelValue"]).toHaveBeenCalledWith(["Option 1"])}},m={tags:["!autodocs"],args:{...n.args},render:e=>({components:{CheckboxGroup:v},setup:()=>({args:e,checkedItems:ce(["Option 3"])}),template:`
      <CheckboxGroup v-bind="args" v-model="checkedItems" />
      <p data-testid="model">{{ checkedItems.join(", ") }}</p>
    `}),play:async({canvas:e})=>{const a=e.getByTestId("model");o(e.getByRole("checkbox",{name:"Option 3"})).toBeChecked(),await O.click(e.getByRole("checkbox",{name:"Option 1"})),o(a).toHaveTextContent("Option 1, Option 3"),await O.click(e.getByRole("checkbox",{name:"Option 3"})),o(a).toHaveTextContent(/^Option 1$/)}},g={args:{...n.args,disabled:!0}},h={args:{...n.args,showItemsLabel:!1},play:async({canvas:e})=>{o(e.getByRole("checkbox",{name:"Option 1"})).toBeInTheDocument()}},f={args:{...n.args,error:!0},play:async({canvas:e})=>{o(e.getByRole("group")).toHaveAccessibleDescription("This is an error message. Please select an option.")}},b={args:{...n.args,readOnly:!0}},y={args:{...n.args,direction:"horizontal"}},k={args:{...n.args,direction:"vertical"}},x={args:{...n.args,direction:"vertical",items:["Option 1 with a very long label that should wrap to the next line","Option 2 with a very long label that should wrap to the next line","Option 3 with a very long label that should wrap to the next line"]},render:e=>({components:{CheckboxGroup:v},setup:()=>({args:e}),template:'<div style="width: 300px"><CheckboxGroup v-bind="args" /></div>'})};var H,I,D;n.parameters={...n.parameters,docs:{...(H=n.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    items: ["Option 1", "Option 2", "Option 3"],
    showItemsLabel: true,
    groupTitle: "Checkbox Group Title",
    showGroupTitle: true,
    groupHelpText: "This is a help text for the checkbox group.",
    showHelpText: true,
    errorMessage: "This is an error message. Please select an option.",
    error: false,
    disabled: false,
    readOnly: false
  },
  play: async ({
    canvas,
    args
  }) => {
    const group = canvas.getByRole("group", {
      name: "Checkbox Group Title"
    });
    expect(group.querySelector("[data-direction]")).toHaveAttribute("data-direction", "vertical");
    const checkbox = canvas.getByRole("checkbox", {
      name: "Option 1"
    });
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(["Option 1"]);
  }
}`,...(D=(I=n.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var L,R,q;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      CheckboxGroup
    },
    setup: () => ({
      args,
      checkedItems: ref(["Option 3"])
    }),
    template: \`
      <CheckboxGroup v-bind="args" v-model="checkedItems" />
      <p data-testid="model">{{ checkedItems.join(", ") }}</p>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const model = canvas.getByTestId("model");
    expect(canvas.getByRole("checkbox", {
      name: "Option 3"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("checkbox", {
      name: "Option 1"
    }));
    expect(model).toHaveTextContent("Option 1, Option 3");
    await userEvent.click(canvas.getByRole("checkbox", {
      name: "Option 3"
    }));
    expect(model).toHaveTextContent(/^Option 1$/);
  }
}`,...(q=(R=m.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var M,V,S;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(S=(V=g.parameters)==null?void 0:V.docs)==null?void 0:S.source}}};var E,$,z;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showItemsLabel: false
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("checkbox", {
      name: "Option 1"
    })).toBeInTheDocument();
  }
}`,...(z=($=h.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var P,N,U;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("group")).toHaveAccessibleDescription("This is an error message. Please select an option.");
  }
}`,...(U=(N=f.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var A,W,j;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    readOnly: true
  }
}`,...(j=(W=b.parameters)==null?void 0:W.docs)==null?void 0:j.source}}};var F,K,Y;y.parameters={...y.parameters,docs:{...(F=y.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "horizontal"
  }
}`,...(Y=(K=y.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var J,Q,X;k.parameters={...k.parameters,docs:{...(J=k.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical"
  }
}`,...(X=(Q=k.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,_,ee;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical",
    items: ["Option 1 with a very long label that should wrap to the next line", "Option 2 with a very long label that should wrap to the next line", "Option 3 with a very long label that should wrap to the next line"]
  },
  render: args => ({
    components: {
      CheckboxGroup
    },
    setup: () => ({
      args
    }),
    template: \`<div style="width: 300px"><CheckboxGroup v-bind="args" /></div>\`
  })
}`,...(ee=(_=x.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};const De=["Default","Model","Disabled","WithoutVisibleItemLabels","Error","ReadOnly","Horizontal","Vertical","VerticalLongLabel"];export{n as Default,g as Disabled,f as Error,y as Horizontal,m as Model,b as ReadOnly,k as Vertical,x as VerticalLongLabel,h as WithoutVisibleItemLabels,De as __namedExportsOrder,Ie as default};
