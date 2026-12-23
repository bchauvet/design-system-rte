import{d as ie,u as se,A as de,c as u,a as m,n as r,b as o,t as k,f as g,h as le,F as ue,s as ce,i as pe,k as me,l as ge,o as d,e as fe,C as ye,p as be}from"./iframe-BSBRVPVE.js";import{e as he}from"./testing.utils-DWJWtQDP.js";import{_ as Be}from"./RadioButton-DXtedNEK.js";import{_ as ve}from"./RequiredIndicator-qWFTDhsA.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-Hz0GUguM.js";import"./useContainerAttrs-N38ygdxd.js";import"./AssistiveText-DTtrauv3.js";import"./Icon-oAHrElHH.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";const xe="_radioButtonGroupContainer_1su8i_1",Te="_radioButtonGroupFieldset_1su8i_8",Re="_groupTitle_1su8i_26",ke="_groupHelpText_1su8i_40",Oe="_errorMessage_1su8i_52",we="_radioButtonGroup_1su8i_1",i={radioButtonGroupContainer:xe,radioButtonGroupFieldset:Te,"rte-radioButtonGroupTitleContainer":"_rte-radioButtonGroupTitleContainer_1su8i_19",groupTitle:Re,groupHelpText:ke,errorMessage:Oe,radioButtonGroup:we},qe=["data-error","data-disabled","data-read-only","aria-describedby"],Ge=["data-show-label-requirement"],Ee=["data-direction"],p=ie({__name:"RadioButtonGroup",props:pe({groupName:{},items:{},direction:{default:"horizontal"},showItemsLabel:{type:Boolean,default:!0},groupTitleText:{},groupHelpText:{},errorText:{},isError:{type:Boolean},disabled:{type:Boolean},isReadOnly:{type:Boolean},required:{type:Boolean},showLabelRequirement:{type:Boolean}},{selectedValue:{},selectedValueModifiers:{}}),emits:["update:selectedValue"],setup(e){const s=se(e,"selectedValue"),l=me("fieldset"),w=`radio-button-group-${ge()}-error`;de(()=>{e.disabled&&e.isError&&console.warn("RadioButtonGroup cannot be both disabled and in an error state. Please choose one state or the other.")});async function re(q){var R;s.value=q,await ye(),(R=l.value)==null||R.querySelectorAll("input[type='radio']").forEach(t=>{t.checked=t.value===s.value})}return(q,R)=>e.disabled&&e.isError?g("",!0):(d(),u("div",{key:0,class:r(o(i).radioButtonGroupContainer)},[m("fieldset",{ref_key:"fieldset",ref:l,class:r(o(i).radioButtonGroupFieldset),"data-error":e.isError,"data-disabled":e.disabled,"data-read-only":e.isReadOnly,"aria-describedby":e.isError&&e.errorText?w:void 0},[m("div",{class:r(o(i).radioButtonGroupHeader)},[m("div",{class:r(o(i)["rte-radioButtonGroupTitleContainer"]),"data-show-label-requirement":e.showLabelRequirement},[e.groupTitleText?(d(),u("legend",{key:0,class:r(o(i).groupTitle)},k(e.groupTitleText),3)):g("",!0),le(ve,{required:e.required,"show-label-requirement":e.showLabelRequirement},null,8,["required","show-label-requirement"])],10,Ge),e.groupHelpText?(d(),u("p",{key:0,class:r(o(i).groupHelpText)},k(e.groupHelpText),3)):g("",!0),e.errorText&&e.isError?(d(),u("p",{key:1,id:w,class:r(o(i).errorMessage)},k(e.errorText),3)):g("",!0)],2),m("div",{class:r(o(i).radioButtonGroup),"data-direction":e.direction},[(d(!0),u(ue,null,ce(e.items,(t,oe)=>(d(),fe(Be,{key:t.value+oe,"label-text":e.showItemsLabel?t.labelText??t.label:void 0,value:t.value,"group-name":e.groupName,"is-disabled":e.disabled,"is-error":e.isError,"is-read-only":e.isReadOnly,"is-checked":s.value===t.value,"aria-label":t.ariaLabel,"aria-labelledby":t.ariaLabelledBy,onChange:Ce=>re(t.value)},null,8,["label-text","value","group-name","is-disabled","is-error","is-read-only","is-checked","aria-label","aria-labelledby","onChange"]))),128))],10,Ee)],10,qe)],2))}});p.__docgenInfo={exportName:"default",displayName:"RadioButtonGroup",type:1,props:[{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",global:!1,description:"",tags:[],required:!0,type:"{ label?: string | undefined; labelText?: string | undefined; value: string; ariaLabel?: string | undefined; ariaLabelledBy?: string | undefined; }[]",declarations:[],schema:{kind:"array",type:"{ label?: string | undefined; labelText?: string | undefined; value: string; ariaLabel?: string | undefined; ariaLabelledBy?: string | undefined; }[]"}},{name:"groupName",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"direction",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']},default:'"horizontal"'},{name:"showItemsLabel",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"groupTitleText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"groupHelpText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"selectedValue",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedValue",description:"",tags:[],type:"[value: string | undefined]",signature:'(event: "update:selectedValue", value: string | undefined): void',declarations:[],schema:[{kind:"enum",type:"string | undefined",schema:["undefined","string"]}]}],slots:[],exposed:[{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"required",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isError",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"items",type:"{ label?: string | undefined; labelText?: string | undefined; value: string; ariaLabel?: string | undefined; ariaLabelledBy?: string | undefined; }[]",description:"",declarations:[],schema:{kind:"array",type:"{ label?: string | undefined; labelText?: string | undefined; value: string; ariaLabel?: string | undefined; ariaLabelledBy?: string | undefined; }[]"}},{name:"selectedValue",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"groupName",type:"string",description:"",declarations:[],schema:"string"},{name:"direction",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"showItemsLabel",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"groupTitleText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"groupHelpText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isReadOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/radioButtonGroup/RadioButtonGroup.vue"};const{expect:a,fn:Ve,userEvent:O}=__STORYBOOK_MODULE_TEST__,Ue={title:"Composants/RadioButtonGroup",component:p,tags:["autodocs"],argTypes:{groupName:{control:"text"},items:{control:"object"},direction:{control:"select",options:["horizontal","vertical"]},showItemsLabel:{control:"boolean"},groupTitleText:{control:"text"},groupHelpText:{control:"text"},errorText:{control:"text"},isError:{control:"boolean"},disabled:{control:"boolean"},isReadOnly:{control:"boolean"}},args:{"onUpdate:selectedValue":Ve()}},n={args:{groupName:"radio-group",items:[{labelText:"Option 1",value:"option1"},{labelText:"Option 2",value:"option2"},{labelText:"Option 3",value:"option3"}],direction:"horizontal",showItemsLabel:!0,groupTitleText:"Radio Button Group Title",groupHelpText:"This is a help text for the radio button group.",errorText:"This is an error message. Please select an option.",isError:!1,disabled:!1,isReadOnly:!1},play:async({canvas:e,args:s})=>{a(e.getByText("Radio Button Group Title").tagName).toBe("LEGEND");const l=e.getByRole("radio",{name:"Option 1"});await O.click(l),a(l).toBeChecked(),a(s["onUpdate:selectedValue"]).toHaveBeenCalledWith("option1")}},f={args:{...n.args,groupName:"disabled-radio-group",disabled:!0}},c={args:{...n.args,groupName:"error-radio-group",isError:!0},play:async({canvasElement:e})=>{a(e.querySelector("fieldset")).toHaveAccessibleDescription("This is an error message. Please select an option.")}},y={tags:["!autodocs"],args:{...c.args,disabled:!0},beforeEach:he("RadioButtonGroup cannot be both disabled and in an error state"),play:async({canvas:e})=>{a(e.queryByRole("radio")).not.toBeInTheDocument()}},b={args:{...n.args,groupName:"readonly-radio-group",isReadOnly:!0,selectedValue:"option2"},play:async({canvas:e,args:s})=>{e.getByRole("radio",{name:"Option 1"}).click(),a(e.getByRole("radio",{name:"Option 2"})).toBeChecked(),a(s["onUpdate:selectedValue"]).not.toHaveBeenCalled()}},h={args:{...n.args},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e}),template:`
      <div style="display: flex; gap: 8px">
        <RadioButtonGroup v-bind="args" direction="horizontal" group-name="horizontal" />
        <RadioButtonGroup v-bind="args" direction="vertical" group-name="vertical" />
      </div>
    `})},B={args:{...n.args},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e,selectedValue:be("option2")}),template:`
      <RadioButtonGroup v-bind="args" v-model:selected-value="selectedValue" />
      <p>Selected Value: {{ selectedValue }}</p>
    `}),play:async({canvas:e})=>{a(e.getByRole("radio",{name:"Option 2"})).toBeChecked(),await O.click(e.getByRole("radio",{name:"Option 3"})),a(e.getByRole("radio",{name:"Option 3"})).toBeChecked(),a(e.getByText("Selected Value: option3")).toBeVisible()}},v={tags:["!autodocs"],args:{...n.args,selectedValue:"option2"},play:async({canvas:e})=>{await O.click(e.getByRole("radio",{name:"Option 1"})),a(e.getByRole("radio",{name:"Option 1"})).not.toBeChecked(),a(e.getByRole("radio",{name:"Option 2"})).toBeChecked()}},x={args:{...n.args,direction:"vertical",items:[{labelText:"Option 1 with a very long label that should wrap to the next line",value:"option1"},{labelText:"Option 2 with a very long label that should wrap to the next line",value:"option2"},{labelText:"Option 3 with a very long label that should wrap to the next line",value:"option3"}]},render:e=>({components:{RadioButtonGroup:p},setup:()=>({args:e}),template:'<div style="width: 300px"><RadioButtonGroup v-bind="args" /></div>'})},T={args:{...n.args,groupName:"with-required-radio-group",required:!0,showLabelRequirement:!0}};var G,E,V;n.parameters={...n.parameters,docs:{...(G=n.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(V=(E=n.parameters)==null?void 0:E.docs)==null?void 0:V.source}}};var C,L,D;f.parameters={...f.parameters,docs:{...(C=f.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    disabled: true
  }
}`,...(D=(L=f.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var N,S,H;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(H=(S=c.parameters)==null?void 0:S.docs)==null?void 0:H.source}}};var I,z,M;y.parameters={...y.parameters,docs:{...(I=y.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(M=(z=y.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var P,F,A;b.parameters={...b.parameters,docs:{...(P=b.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(A=(F=b.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var U,W,$;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...($=(W=h.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var K,j,Y;B.parameters={...B.parameters,docs:{...(K=B.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(ee=(_=x.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};var ne,ae,te;T.parameters={...T.parameters,docs:{...(ne=T.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true
  }
}`,...(te=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};const We=["Default","Disabled","Error","DisabledAndError","ReadOnly","Directions","InitialValueSelected","RefusedChange","VerticalLongLabel","WithRequired"];export{n as Default,h as Directions,f as Disabled,y as DisabledAndError,c as Error,B as InitialValueSelected,b as ReadOnly,v as RefusedChange,x as VerticalLongLabel,T as WithRequired,We as __namedExportsOrder,Ue as default};
