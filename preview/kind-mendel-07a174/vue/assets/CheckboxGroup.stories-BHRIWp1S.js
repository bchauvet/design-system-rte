import{d as oe,x as re,h as d,g as n,u as s,t as T,b as u,f as G,F as ne,j as se,y as le,z as ie,o as l,c as ce,i as de}from"./iframe-DxZWB-QX.js";import{_ as pe}from"./Checkbox-DNUTnaCL.js";import"./preload-helper-Dp1pzeXC.js";import"./keyboard.constants-uhFqmwnA.js";import"./useContainerAttrs-Dr5Wlyyl.js";import"./Icon-CK8aN8m3.js";const ue="_checkboxGroupContainer_t393r_1",me="_groupTitle_t393r_12",ge="_checkboxGroupSubheader_t393r_45",he="_groupHelpText_t393r_45",be="_errorMessage_t393r_57",ye="_checkboxGroup_t393r_1",i={checkboxGroupContainer:ue,groupTitle:me,checkboxGroupSubheader:ge,groupHelpText:he,errorMessage:be,checkboxGroup:ye},ke=["disabled","aria-describedby"],fe=["data-visible","data-error","data-disabled","data-read-only"],xe=["data-error","data-disabled","data-read-only"],ve=["data-direction"],v=oe({__name:"CheckboxGroup",props:le({items:{},direction:{default:"vertical"},showItemsLabel:{type:Boolean,default:!0},groupTitle:{},showGroupTitle:{type:Boolean},groupHelpText:{},showHelpText:{type:Boolean},errorMessage:{},error:{type:Boolean},disabled:{type:Boolean},readOnly:{type:Boolean}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=re(e,"modelValue"),p=`checkbox-group-${ie()}`,c=`${p}-error`;function ae(w,C){t.value=e.items.filter(o=>o===w?C:t.value.includes(o))}return(w,C)=>e.disabled&&e.error?u("",!0):(l(),d("fieldset",{key:0,class:n(s(i).checkboxGroupContainer),disabled:e.disabled,"aria-describedby":e.error&&e.errorMessage?c:void 0},[e.groupTitle?(l(),d("legend",{key:0,class:n(s(i).groupTitle),"data-visible":e.showGroupTitle,"data-error":e.error,"data-disabled":e.disabled,"data-read-only":e.readOnly},T(e.groupTitle),11,fe)):u("",!0),G("div",{class:n(s(i).checkboxGroupSubheader),"data-error":e.error,"data-disabled":e.disabled,"data-read-only":e.readOnly},[e.groupHelpText&&e.showHelpText?(l(),d("p",{key:0,class:n(s(i).groupHelpText)},T(e.groupHelpText),3)):u("",!0),e.errorMessage&&e.error?(l(),d("p",{key:1,id:c,class:n(s(i).errorMessage)},T(e.errorMessage),3)):u("",!0)],10,xe),G("div",{class:n(s(i).checkboxGroup),"data-direction":e.direction},[(l(!0),d(ne,null,se(e.items,(o,B)=>(l(),ce(pe,{id:`${p}-${B}`,key:`${o}-${B}`,"label-text":e.showItemsLabel?o:void 0,"aria-label":e.showItemsLabel?void 0:o,checked:t.value.includes(o),"is-disabled":e.disabled,"is-error":e.error,"is-read-only":e.readOnly,"onUpdate:checked":te=>ae(o,!!te)},null,8,["id","label-text","aria-label","checked","is-disabled","is-error","is-read-only","onUpdate:checked"]))),128))],10,ve)],10,ke))}});v.__docgenInfo={exportName:"default",displayName:"CheckboxGroup",type:1,props:[{name:"items",global:!1,description:"",tags:[],required:!0,type:"string[]",declarations:[],schema:{kind:"array",type:"string[]"}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']},default:'"vertical"'},{name:"showItemsLabel",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"groupTitle",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"showGroupTitle",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"groupHelpText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"showHelpText",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"error",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"modelValue",global:!1,description:"Labels of the checked items, in the order of the items.",tags:[],required:!1,type:"string[]",declarations:[],schema:{kind:"array",type:"string[]"},default:"[]"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: string[]]",signature:'(event: "update:modelValue", value: string[]): void',declarations:[],schema:[{kind:"array",type:"string[]"}]}],slots:[],exposed:[{name:"error",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorMessage",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"items",type:"string[]",description:"",declarations:[],schema:{kind:"array",type:"string[]"}},{name:"direction",type:"Direction",description:"",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"showItemsLabel",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"groupHelpText",type:"string",description:"",declarations:[],schema:"string"},{name:"groupTitle",type:"string",description:"",declarations:[],schema:"string"},{name:"showGroupTitle",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showHelpText",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"modelValue",type:"string[]",description:"Labels of the checked items, in the order of the items.",declarations:[],schema:{kind:"array",type:"string[]"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/checkboxGroup/CheckboxGroup.vue"};const{expect:r,fn:Te,userEvent:O}=__STORYBOOK_MODULE_TEST__,Ie={title:"Composants/CheckboxGroup",component:v,tags:["autodocs"],argTypes:{items:{control:"object",description:"Labels of the checkboxes"},direction:{control:"select",options:["horizontal","vertical"]},showItemsLabel:{control:"boolean"},groupTitle:{control:"text"},showGroupTitle:{control:"boolean"},groupHelpText:{control:"text"},showHelpText:{control:"boolean"},errorMessage:{control:"text"},error:{control:"boolean"},disabled:{control:"boolean"},readOnly:{control:"boolean"}},args:{"onUpdate:modelValue":Te()}},a={args:{items:["Option 1","Option 2","Option 3"],showItemsLabel:!0,groupTitle:"Checkbox Group Title",showGroupTitle:!0,groupHelpText:"This is a help text for the checkbox group.",showHelpText:!0,errorMessage:"This is an error message. Please select an option.",error:!1,disabled:!1,readOnly:!1},play:async({canvas:e,args:t})=>{const p=e.getByRole("group",{name:"Checkbox Group Title"});r(p.querySelector("[data-direction]")).toHaveAttribute("data-direction","vertical");const c=e.getByRole("checkbox",{name:"Option 1"});await O.click(c),r(c).toBeChecked(),r(t["onUpdate:modelValue"]).toHaveBeenCalledWith(["Option 1"])}},m={tags:["!autodocs"],args:{...a.args},render:e=>({components:{CheckboxGroup:v},setup:()=>({args:e,checkedItems:de(["Option 3"])}),template:`
      <CheckboxGroup v-bind="args" v-model="checkedItems" />
      <p data-testid="model">{{ checkedItems.join(", ") }}</p>
    `}),play:async({canvas:e})=>{const t=e.getByTestId("model");r(e.getByRole("checkbox",{name:"Option 3"})).toBeChecked(),await O.click(e.getByRole("checkbox",{name:"Option 1"})),r(t).toHaveTextContent("Option 1, Option 3"),await O.click(e.getByRole("checkbox",{name:"Option 3"})),r(t).toHaveTextContent(/^Option 1$/)}},g={args:{...a.args,disabled:!0}},h={args:{...a.args,showItemsLabel:!1},play:async({canvas:e})=>{r(e.getByRole("checkbox",{name:"Option 1"})).toBeInTheDocument()}},b={args:{...a.args,error:!0},play:async({canvas:e})=>{r(e.getByRole("group")).toHaveAccessibleDescription("This is an error message. Please select an option.")}},y={args:{...a.args,readOnly:!0}},k={args:{...a.args,direction:"horizontal"}},f={args:{...a.args,direction:"vertical"}},x={args:{...a.args,direction:"vertical",items:["Option 1 with a very long label that should wrap to the next line","Option 2 with a very long label that should wrap to the next line","Option 3 with a very long label that should wrap to the next line"]},render:e=>({components:{CheckboxGroup:v},setup:()=>({args:e}),template:'<div style="width: 300px"><CheckboxGroup v-bind="args" /></div>'})};var H,I,D;a.parameters={...a.parameters,docs:{...(H=a.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(D=(I=a.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var L,R,q;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(S=(V=g.parameters)==null?void 0:V.docs)==null?void 0:S.source}}};var E,z,$;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...($=(z=h.parameters)==null?void 0:z.docs)==null?void 0:$.source}}};var P,N,U;b.parameters={...b.parameters,docs:{...(P=b.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("group")).toHaveAccessibleDescription("This is an error message. Please select an option.");
  }
}`,...(U=(N=b.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var j,A,W;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    readOnly: true
  }
}`,...(W=(A=y.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var F,K,Y;k.parameters={...k.parameters,docs:{...(F=k.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "horizontal"
  }
}`,...(Y=(K=k.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var J,Q,X;f.parameters={...f.parameters,docs:{...(J=f.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical"
  }
}`,...(X=(Q=f.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,_,ee;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(ee=(_=x.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};const De=["Default","Model","Disabled","WithoutVisibleItemLabels","Error","ReadOnly","Horizontal","Vertical","VerticalLongLabel"];export{a as Default,g as Disabled,b as Error,k as Horizontal,m as Model,y as ReadOnly,f as Vertical,x as VerticalLongLabel,h as WithoutVisibleItemLabels,De as __namedExportsOrder,Ie as default};
