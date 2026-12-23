import{T as ce}from"./keyboard-test.constants-BIaIZTXG.js";import{d as de,x as be,h as k,f as l,m as q,u as c,g as i,k as A,t as w,b as O,y as he,e as b,z as ue,A as ke,o as m,i as I}from"./iframe-BgqHdDaF.js";import{f as oe}from"./testing.utils-DSRoPoQN.js";import{S as me}from"./keyboard.constants-DvoXqA8G.js";import{u as pe}from"./useContainerAttrs-Bp0Qx973.js";import{_ as S}from"./Icon-BTJbCSEh.js";import"./preload-helper-Dp1pzeXC.js";const o={"rte-checkbox-container":"_rte-checkbox-container_ki3gb_1","rte-checkbox":"_rte-checkbox_ki3gb_1","rte-checkbox-background":"_rte-checkbox-background_ki3gb_48","rte-checkbox-outer":"_rte-checkbox-outer_ki3gb_48","rte-checkbox-inner":"_rte-checkbox-inner_ki3gb_55","rte-checkbox-text-container":"_rte-checkbox-text-container_ki3gb_76","rte-checkbox-description":"_rte-checkbox-description_ki3gb_77","rte-checkbox-icons":"_rte-checkbox-icons_ki3gb_96","rte-checkbox-icon-selected":"_rte-checkbox-icon-selected_ki3gb_119","rte-checkbox-icon-indeterminated":"_rte-checkbox-icon-indeterminated_ki3gb_122","rte-checkbox-error":"_rte-checkbox-error_ki3gb_188"},xe=["data-show-label","data-disabled","data-read-only","data-error"],ge=["id","checked","indeterminate","disabled","data-read-only","data-error","aria-invalid","aria-describedby"],ye=["data-disabled","data-read-only","data-error"],fe=["data-disabled"],ve=["for"],Be=["id"],Ce=["id"],C=de({inheritAttrs:!1,__name:"Checkbox",props:he({id:{},defaultChecked:{type:Boolean},labelText:{},descriptionText:{},isError:{type:Boolean},errorText:{},isReadOnly:{type:Boolean},isDisabled:{type:Boolean},indeterminate:{type:Boolean}},{checked:{type:Boolean,default:void 0},checkedModifiers:{}}),emits:["update:checked"],setup(e){const a=be(e,"checked"),n=b(()=>a.value??e.defaultChecked),{containerAttrs:E,inputAttrs:T}=pe(),se=`checkbox-${ke()}`,h=b(()=>e.id??se),R=b(()=>e.labelText&&e.descriptionText?`${h.value}-description`:void 0),D=b(()=>e.labelText&&e.isError&&e.errorText?`${h.value}-error`:void 0),re=b(()=>[R.value,D.value].filter(Boolean).join(" ")||void 0);function ie(d){e.isReadOnly&&d.key===me&&d.preventDefault()}async function le(d){const u=d.target;e.isReadOnly||(a.value=u.checked,await ue()),u.checked=n.value,u.indeterminate=e.indeterminate}return(d,u)=>(m(),k("div",q(c(E),{class:c(o)["rte-checkbox-container"],"data-show-label":!!e.labelText,"data-disabled":e.isDisabled,"data-read-only":e.isReadOnly,"data-error":e.isError}),[l("input",q({id:h.value,type:"checkbox",class:c(o)["rte-checkbox"],checked:n.value,indeterminate:e.indeterminate,disabled:e.isDisabled,"data-read-only":e.isReadOnly,"data-error":e.isError,"aria-invalid":e.isError||void 0,"aria-describedby":re.value},c(T),{onKeydown:ie,onChange:le}),null,16,ge),l("div",{class:i(c(o)["rte-checkbox-background"]),"data-disabled":e.isDisabled,"data-read-only":e.isReadOnly,"data-error":e.isError},[l("div",{class:i(c(o)["rte-checkbox-outer"])},null,2),l("div",{class:i(c(o)["rte-checkbox-inner"])},null,2),l("div",{class:i([c(o)["rte-checkbox-icon-selected"],c(o)["rte-checkbox-icons"]])},[A(S,{name:"check-small",size:16})],2),l("div",{class:i([c(o)["rte-checkbox-icon-indeterminated"],c(o)["rte-checkbox-icons"]])},[A(S,{name:"check-indeterminate",size:16})],2)],10,ye),e.labelText?(m(),k("div",{key:0,class:i(c(o)["rte-checkbox-text-container"]),"data-disabled":e.isDisabled},[l("label",{for:h.value},w(e.labelText),9,ve),R.value?(m(),k("p",{key:0,id:R.value,class:i(c(o)["rte-checkbox-description"])},w(e.descriptionText),11,Be)):O("",!0),D.value?(m(),k("p",{key:1,id:D.value,class:i(c(o)["rte-checkbox-error"])},w(e.errorText),11,Ce)):O("",!0)],10,fe)):O("",!0)],16,xe))}});C.__docgenInfo={exportName:"default",displayName:"Checkbox",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"checked",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"undefined"},{name:"defaultChecked",global:!1,description:"Initial state when `v-model:checked` is not used.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"labelText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"descriptionText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorText",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"isReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"indeterminate",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[{name:"update:checked",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:checked", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]}],slots:[],exposed:[{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"checked",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"defaultChecked",type:"boolean",description:"Initial state when `v-model:checked` is not used.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"labelText",type:"string",description:"",declarations:[],schema:"string"},{name:"descriptionText",type:"string",description:"",declarations:[],schema:"string"},{name:"isError",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorText",type:"string",description:"",declarations:[],schema:"string"},{name:"isReadOnly",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isDisabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"indeterminate",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/checkbox/Checkbox.vue"};const{expect:t,fn:Ee,userEvent:r}=__STORYBOOK_MODULE_TEST__,Ie={title:"Composants/Checkbox/Checkbox",component:C,tags:["autodocs"],argTypes:{labelText:{control:"text"},descriptionText:{control:"text"},isError:{control:"boolean"},isDisabled:{control:"boolean"},indeterminate:{control:"boolean"},errorText:{control:"text"},isReadOnly:{control:"boolean"}},args:{"onUpdate:checked":Ee()}},s={args:{id:"my-checkbox",labelText:"Label",descriptionText:"Description",isDisabled:!1,isReadOnly:!1,indeterminate:!1,errorText:""},play:async({canvas:e,args:a})=>{const n=e.getByRole("checkbox",{name:"Label"}),{width:E,height:T}=n.getBoundingClientRect();t(E).toBeGreaterThanOrEqual(24),t(T).toBeGreaterThanOrEqual(24),t(n).toHaveAccessibleDescription("Description"),await r.click(n),t(n).toBeChecked(),t(a["onUpdate:checked"]).toHaveBeenCalledWith(!0),n.blur()}},p={tags:["!autodocs"],args:{...s.args},render:e=>({components:{Checkbox:C},setup:()=>({args:e,checked:I(!1),refused:I(!1)}),template:`
      <Checkbox v-bind="args" id="bound" v-model:checked="checked" label-text="Bound" />
      <button @click="checked = !checked">Toggle from the parent</button>
      <Checkbox id="refused" :checked="refused" label-text="Refused" @update:checked="() => {}" />
    `}),play:async({canvas:e})=>{const a=e.getByRole("checkbox",{name:"Bound"});await r.click(a),t(a).toBeChecked(),await r.click(e.getByRole("button",{name:"Toggle from the parent"})),t(a).not.toBeChecked();const n=e.getByRole("checkbox",{name:"Refused"});await r.click(n),t(n).not.toBeChecked()}},x={args:{...s.args,labelText:""},render:e=>({components:{Checkbox:C},setup:()=>({args:e}),template:'<Checkbox v-bind="args" aria-label="Accessible checkbox label" class="custom-class" data-testid="input" />'}),play:async({canvas:e,canvasElement:a})=>{const n=e.getByRole("checkbox",{name:"Accessible checkbox label"});t(n).toBe(e.getByTestId("input")),t(n).not.toHaveAttribute("aria-describedby"),t(a.querySelector(".custom-class")).toContainElement(n)}},g={args:{...s.args,isDisabled:!0},play:async({canvas:e})=>{const a=e.getByRole("checkbox");t(a).toBeDisabled(),await r.click(a),t(a).not.toBeChecked()}},y={args:{...s.args,indeterminate:!0},play:async({canvas:e})=>{t(e.getByRole("checkbox")).toBePartiallyChecked()}},f={args:{...s.args,isReadOnly:!0,defaultChecked:!0},play:async({canvas:e,args:a})=>{await oe();const n=e.getByRole("checkbox");await r.tab(),t(n).toHaveFocus(),await r.keyboard(ce),n.click(),t(n).toBeChecked(),t(a["onUpdate:checked"]).not.toHaveBeenCalled(),n.blur()}},v={args:{...s.args,isError:!0,errorText:"Error message"},play:async({canvas:e})=>{const a=e.getByRole("checkbox");t(a).toBeInvalid(),t(a).toHaveAccessibleDescription("Description Error message")}},B={tags:["!autodocs"],args:{...s.args},play:async({canvas:e})=>{await oe();const a=e.getByRole("checkbox");await r.tab(),t(a).toHaveFocus(),await r.keyboard(ce),t(a).toBeChecked(),a.blur()}};var _,H,K;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    id: "my-checkbox",
    labelText: "Label",
    descriptionText: "Description",
    isDisabled: false,
    isReadOnly: false,
    indeterminate: false,
    errorText: ""
  },
  play: async ({
    canvas,
    args
  }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Label"
    });
    const {
      width,
      height
    } = checkbox.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(24);
    expect(height).toBeGreaterThanOrEqual(24);
    expect(checkbox).toHaveAccessibleDescription("Description");
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(true);
    checkbox.blur();
  }
}`,...(K=(H=s.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var P,N,L;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Checkbox
    },
    setup: () => ({
      args,
      checked: ref(false),
      refused: ref(false)
    }),
    template: \`
      <Checkbox v-bind="args" id="bound" v-model:checked="checked" label-text="Bound" />
      <button @click="checked = !checked">Toggle from the parent</button>
      <Checkbox id="refused" :checked="refused" label-text="Refused" @update:checked="() => {}" />
    \`
  }),
  play: async ({
    canvas
  }) => {
    const boundCheckbox = canvas.getByRole("checkbox", {
      name: "Bound"
    });
    await userEvent.click(boundCheckbox);
    expect(boundCheckbox).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle from the parent"
    }));
    expect(boundCheckbox).not.toBeChecked();
    const refusedCheckbox = canvas.getByRole("checkbox", {
      name: "Refused"
    });
    await userEvent.click(refusedCheckbox);
    expect(refusedCheckbox).not.toBeChecked();
  }
}`,...(L=(N=p.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var G,M,U;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: ""
  },
  render: args => ({
    components: {
      Checkbox
    },
    setup: () => ({
      args
    }),
    template: \`<Checkbox v-bind="args" aria-label="Accessible checkbox label" class="custom-class" data-testid="input" />\`
  }),
  play: async ({
    canvas,
    canvasElement
  }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Accessible checkbox label"
    });
    expect(checkbox).toBe(canvas.getByTestId("input"));
    expect(checkbox).not.toHaveAttribute("aria-describedby");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(checkbox);
  }
}`,...(U=(M=x.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var F,V,Y;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  },
  play: async ({
    canvas
  }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  }
}`,...(Y=(V=g.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var z,W,$;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    indeterminate: true
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("checkbox")).toBePartiallyChecked();
  }
}`,...($=(W=y.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var j,J,Q;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isReadOnly: true,
    defaultChecked: true
  },
  play: async ({
    canvas,
    args
  }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole<HTMLInputElement>("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    checkbox.click();
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    checkbox.blur();
  }
}`,...(Q=(J=f.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;v.parameters={...v.parameters,docs:{...(X=v.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message"
  },
  play: async ({
    canvas
  }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeInvalid();
    expect(checkbox).toHaveAccessibleDescription("Description Error message");
  }
}`,...(ee=(Z=v.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,ne;B.parameters={...B.parameters,docs:{...(ae=B.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvas
  }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  }
}`,...(ne=(te=B.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};const Se=["Default","Model","WithAriaLabel","Disabled","Indeterminated","ReadOnly","Error","KeyboardInteractions"];export{s as Default,g as Disabled,v as Error,y as Indeterminated,B as KeyboardInteractions,p as Model,f as ReadOnly,x as WithAriaLabel,Se as __namedExportsOrder,Ie as default};
