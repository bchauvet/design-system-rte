import{d as se,u as ie,A as le,c,a as g,n as r,b as n,t as k,f as m,h as de,F as ce,s as ue,i as pe,k as ge,l as me,o as l,e as ye,C as be,p as he}from"./iframe-BycyvtMk.js";import{e as fe}from"./testing.utils-DWJWtQDP.js";import{_ as Be}from"./RadioButton-Un4H5uKh.js";import{_ as ve}from"./RequiredIndicator-BugMhy7V.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-Dec9J-2e.js";import"./useContainerAttrs-DF0JyMzm.js";import"./AssistiveText-BLLnrInZ.js";import"./Icon-CpCh9Xrb.js";import"./Link-K3kUQ_IE.js";import"./link.constants-BsLDjXXg.js";const xe="_radioButtonGroupContainer_1su8i_1",Te="_radioButtonGroupFieldset_1su8i_8",Re="_groupTitle_1su8i_26",ke="_groupHelpText_1su8i_40",Oe="_errorMessage_1su8i_52",we="_radioButtonGroup_1su8i_1",s={radioButtonGroupContainer:xe,radioButtonGroupFieldset:Te,"rte-radioButtonGroupTitleContainer":"_rte-radioButtonGroupTitleContainer_1su8i_19",groupTitle:Re,groupHelpText:ke,errorMessage:Oe,radioButtonGroup:we},qe=["data-error","data-disabled","data-read-only","aria-describedby"],Ge=["data-show-label-requirement"],Ee=["data-direction"],p=se({__name:"RadioButtonGroup",props:pe({groupName:{},items:{},direction:{default:"horizontal"},showItemsLabel:{type:Boolean,default:!0},groupTitleText:{},groupHelpText:{},errorText:{},isError:{type:Boolean},disabled:{type:Boolean},isReadOnly:{type:Boolean},required:{type:Boolean},showLabelRequirement:{type:Boolean}},{selectedValue:{},selectedValueModifiers:{}}),emits:["update:selectedValue"],setup(e){const i=ie(e,"selectedValue"),d=ge("fieldset"),w=`radio-button-group-${me()}-error`;le(()=>{e.disabled&&e.isError&&console.warn("RadioButtonGroup cannot be both disabled and in an error state. Please choose one state or the other.")});async function re(q){var R;i.value=q,await be(),(R=d.value)==null||R.querySelectorAll("input[type='radio']").forEach(o=>{o.checked=o.value===i.value})}return(q,R)=>e.disabled&&e.isError?m("",!0):(l(),c("div",{key:0,class:r(n(s).radioButtonGroupContainer)},[g("fieldset",{ref_key:"fieldset",ref:d,class:r(n(s).radioButtonGroupFieldset),"data-error":e.isError,"data-disabled":e.disabled,"data-read-only":e.isReadOnly,"aria-describedby":e.isError&&e.errorText?w:void 0},[g("div",{class:r(n(s).radioButtonGroupHeader)},[g("div",{class:r(n(s)["rte-radioButtonGroupTitleContainer"]),"data-show-label-requirement":e.showLabelRequirement},[e.groupTitleText?(l(),c("legend",{key:0,class:r(n(s).groupTitle)},k(e.groupTitleText),3)):m("",!0),de(ve,{required:e.required,"show-label-requirement":e.showLabelRequirement},null,8,["required","show-label-requirement"])],10,Ge),e.groupHelpText?(l(),c("p",{key:0,class:r(n(s).groupHelpText)},k(e.groupHelpText),3)):m("",!0),e.errorText&&e.isError?(l(),c("p",{key:1,id:w,class:r(n(s).errorMessage)},k(e.errorText),3)):m("",!0)],2),g("div",{class:r(n(s).radioButtonGroup),"data-direction":e.direction},[(l(!0),c(ce,null,ue(e.items,(o,ne)=>(l(),ye(Be,{key:o.value+ne,"label-text":e.showItemsLabel?o.labelText??o.label:void 0,value:o.value,"group-name":e.groupName,"is-disabled":e.disabled,"is-error":e.isError,"is-read-only":e.isReadOnly,"is-checked":i.value===o.value,"aria-label":o.ariaLabel,"aria-labelledby":o.ariaLabelledBy,onChange:Ce=>re(o.value)},null,8,["label-text","value","group-name","is-disabled","is-error","is-read-only","is-checked","aria-label","aria-labelledby","onChange"]))),128))],10,Ee)],10,qe)],2))}});p.__docgenInfo={exportName:"default",displayName:"RadioButtonGroup",type:1,props:[{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"isReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"items",global:!1,description:"",tags:[],required:!0,type:"{ label?: string; labelText?: string; value: string; ariaLabel?: string; ariaLabelledBy?: string; }[]",declarations:[],schema:{kind:"array",type:"{ label?: string; labelText?: string; value: string; ariaLabel?: string; ariaLabelledBy?: string; }[]"}},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']},default:'"horizontal"'},{name:"showItemsLabel",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"groupHelpText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"groupName",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"groupTitleText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"selectedValue",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedValue",description:"",tags:[],type:"[value: string]",signature:'(event: "update:selectedValue", value: string): void',declarations:[],schema:["string"]}],slots:[],exposed:[{name:"required",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isError",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorText",type:"string",description:"",declarations:[],schema:"string"},{name:"isReadOnly",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showLabelRequirement",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"items",type:"{ label?: string; labelText?: string; value: string; ariaLabel?: string; ariaLabelledBy?: string; }[]",description:"",declarations:[],schema:{kind:"array",type:"{ label?: string; labelText?: string; value: string; ariaLabel?: string; ariaLabelledBy?: string; }[]"}},{name:"direction",type:"Direction",description:"",declarations:[],schema:{kind:"enum",type:"Direction",schema:['"horizontal"','"vertical"']}},{name:"showItemsLabel",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"groupHelpText",type:"string",description:"",declarations:[],schema:"string"},{name:"selectedValue",type:"string",description:"",declarations:[],schema:"string"},{name:"groupName",type:"string",description:"",declarations:[],schema:"string"},{name:"groupTitleText",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/radioButtonGroup/RadioButtonGroup.vue"};const{expect:t,fn:Ve,userEvent:O}=__STORYBOOK_MODULE_TEST__,Ue={title:"Composants/RadioButtonGroup",component:p,tags:["autodocs"],argTypes:{groupName:{control:"text"},items:{control:"object"},direction:{control:"select",options:["horizontal","vertical"]},showItemsLabel:{control:"boolean"},groupTitleText:{control:"text"},groupHelpText:{control:"text"},errorText:{control:"text"},isError:{control:"boolean"},disabled:{control:"boolean"},isReadOnly:{control:"boolean"}},args:{"onUpdate:selectedValue":Ve()}},a={args:{groupName:"radio-group",items:[{labelText:"Option 1",value:"option1"},{labelText:"Option 2",value:"option2"},{labelText:"Option 3",value:"option3"}],direction:"horizontal",showItemsLabel:!0,groupTitleText:"Radio Button Group Title",groupHelpText:"This is a help text for the radio button group.",errorText:"This is an error message. Please select an option.",isError:!1,disabled:!1,isReadOnly:!1},play:async({canvas:e,args:i})=>{t(e.getByText("Radio Button Group Title").tagName).toBe("LEGEND");const d=e.getByRole("radio",{name:"Option 1"});await O.click(d),t(d).toBeChecked(),t(i["onUpdate:selectedValue"]).toHaveBeenCalledWith("option1")}},y={args:{...a.args,groupName:"disabled-radio-group",disabled:!0}},u={args:{...a.args,groupName:"error-radio-group",isError:!0},play:async({canvasElement:e})=>{t(e.querySelector("fieldset")).toHaveAccessibleDescription("This is an error message. Please select an option.")}},b={tags:["!autodocs"],args:{...u.args,disabled:!0},beforeEach:fe("RadioButtonGroup cannot be both disabled and in an error state"),play:async({canvas:e})=>{t(e.queryByRole("radio")).not.toBeInTheDocument()}},h={args:{...a.args,groupName:"readonly-radio-group",isReadOnly:!0,selectedValue:"option2"},play:async({canvas:e,args:i})=>{e.getByRole("radio",{name:"Option 1"}).click(),t(e.getByRole("radio",{name:"Option 2"})).toBeChecked(),t(i["onUpdate:selectedValue"]).not.toHaveBeenCalled()}},f={args:{...a.args},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e}),template:`
      <div style="display: flex; gap: 8px">
        <RadioButtonGroup v-bind="args" direction="horizontal" group-name="horizontal" />
        <RadioButtonGroup v-bind="args" direction="vertical" group-name="vertical" />
      </div>
    `})},B={args:{...a.args},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e,selectedValue:he("option2")}),template:`
      <RadioButtonGroup v-bind="args" v-model:selected-value="selectedValue" />
      <p>Selected Value: {{ selectedValue }}</p>
    `}),play:async({canvas:e})=>{t(e.getByRole("radio",{name:"Option 2"})).toBeChecked(),await O.click(e.getByRole("radio",{name:"Option 3"})),t(e.getByRole("radio",{name:"Option 3"})).toBeChecked(),t(e.getByText("Selected Value: option3")).toBeVisible()}},v={tags:["!autodocs"],args:{...a.args,selectedValue:"option2"},play:async({canvas:e})=>{await O.click(e.getByRole("radio",{name:"Option 1"})),t(e.getByRole("radio",{name:"Option 1"})).not.toBeChecked(),t(e.getByRole("radio",{name:"Option 2"})).toBeChecked()}},x={args:{...a.args,direction:"vertical",items:[{labelText:"Option 1 with a very long label that should wrap to the next line",value:"option1"},{labelText:"Option 2 with a very long label that should wrap to the next line",value:"option2"},{labelText:"Option 3 with a very long label that should wrap to the next line",value:"option3"}]},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e}),template:'<div style="width: 300px"><RadioButtonGroup v-bind="args" /></div>'})},T={args:{...a.args,groupName:"with-required-radio-group",required:!0,showLabelRequirement:!0}};var G,E,V;a.parameters={...a.parameters,docs:{...(G=a.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    groupName: "radio-group",
    items: [{
      labelText: "Option 1",
      value: "option1"
    }, {
      labelText: "Option 2",
      value: "option2"
    }, {
      labelText: "Option 3",
      value: "option3"
    }],
    direction: "horizontal",
    showItemsLabel: true,
    groupTitleText: "Radio Button Group Title",
    groupHelpText: "This is a help text for the radio button group.",
    errorText: "This is an error message. Please select an option.",
    isError: false,
    disabled: false,
    isReadOnly: false
  },
  play: async ({
    canvas,
    args
  }) => {
    expect(canvas.getByText("Radio Button Group Title").tagName).toBe("LEGEND");
    const radioButton = canvas.getByRole("radio", {
      name: "Option 1"
    });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
    expect(args["onUpdate:selectedValue"]).toHaveBeenCalledWith("option1");
  }
}`,...(V=(E=a.parameters)==null?void 0:E.docs)==null?void 0:V.source}}};var C,L,D;y.parameters={...y.parameters,docs:{...(C=y.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    disabled: true
  }
}`,...(D=(L=y.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var N,S,H;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "error-radio-group",
    isError: true
  },
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector("fieldset")).toHaveAccessibleDescription("This is an error message. Please select an option.");
  }
}`,...(H=(S=u.parameters)==null?void 0:S.docs)==null?void 0:H.source}}};var I,z,M;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    disabled: true
  },
  beforeEach: expectLogWarn("RadioButtonGroup cannot be both disabled and in an error state"),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(M=(z=b.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var P,F,A;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true,
    selectedValue: "option2"
  },
  play: async ({
    canvas,
    args
  }) => {
    canvas.getByRole<HTMLInputElement>("radio", {
      name: "Option 1"
    }).click();
    expect(canvas.getByRole("radio", {
      name: "Option 2"
    })).toBeChecked();
    expect(args["onUpdate:selectedValue"]).not.toHaveBeenCalled();
  }
}`,...(A=(F=h.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var U,W,$;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      RadioButtonGroup
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <RadioButtonGroup v-bind="args" direction="horizontal" group-name="horizontal" />
        <RadioButtonGroup v-bind="args" direction="vertical" group-name="vertical" />
      </div>
    \`
  })
}`,...($=(W=f.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var K,j,Y;B.parameters={...B.parameters,docs:{...(K=B.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      RadioButtonGroup
    },
    setup: () => ({
      args,
      selectedValue: ref("option2")
    }),
    template: \`
      <RadioButtonGroup v-bind="args" v-model:selected-value="selectedValue" />
      <p>Selected Value: {{ selectedValue }}</p>
    \`
  }),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("radio", {
      name: "Option 2"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", {
      name: "Option 3"
    }));
    expect(canvas.getByRole("radio", {
      name: "Option 3"
    })).toBeChecked();
    expect(canvas.getByText("Selected Value: option3")).toBeVisible();
  }
}`,...(Y=(j=B.parameters)==null?void 0:j.docs)==null?void 0:Y.source}}};var J,Q,X;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    selectedValue: "option2"
  },
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole("radio", {
      name: "Option 1"
    }));
    expect(canvas.getByRole("radio", {
      name: "Option 1"
    })).not.toBeChecked();
    expect(canvas.getByRole("radio", {
      name: "Option 2"
    })).toBeChecked();
  }
}`,...(X=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,_,ee;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical",
    items: [{
      labelText: "Option 1 with a very long label that should wrap to the next line",
      value: "option1"
    }, {
      labelText: "Option 2 with a very long label that should wrap to the next line",
      value: "option2"
    }, {
      labelText: "Option 3 with a very long label that should wrap to the next line",
      value: "option3"
    }]
  },
  render: args => ({
    components: {
      RadioButtonGroup
    },
    setup: () => ({
      args
    }),
    template: \`<div style="width: 300px"><RadioButtonGroup v-bind="args" /></div>\`
  })
}`,...(ee=(_=x.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};var ae,te,oe;T.parameters={...T.parameters,docs:{...(ae=T.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true
  }
}`,...(oe=(te=T.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};const We=["Default","Disabled","Error","DisabledAndError","ReadOnly","Directions","InitialValueSelected","RefusedChange","VerticalLongLabel","WithRequired"];export{a as Default,f as Directions,y as Disabled,b as DisabledAndError,u as Error,B as InitialValueSelected,h as ReadOnly,v as RefusedChange,x as VerticalLongLabel,T as WithRequired,We as __namedExportsOrder,Ue as default};
