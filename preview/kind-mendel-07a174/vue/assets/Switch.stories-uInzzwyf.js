import{S as E,E as re}from"./keyboard.constants-DvoXqA8G.js";import{d as ie,x as de,w as he,h as A,f as R,m as q,u as s,c as me,b as g,g as O,t as pe,y as ue,e as k,z as be,v as ye,A as we,o as v,i as fe}from"./iframe-BgqHdDaF.js";import{f as ae,a as ge}from"./testing.utils-DSRoPoQN.js";import{l as ke}from"./log-handlers-BY3bfY5U.js";import{u as ve}from"./useContainerAttrs-Bp0Qx973.js";import{_ as Ee}from"./Icon-BTJbCSEh.js";import"./preload-helper-Dp1pzeXC.js";const Se=24,Ce=40,te="Switch requires a label, an aria-labelledby, or an aria-label to provide an accessible name.",r={"switch-container":"_switch-container_8qu71_1","switch-icon-check":"_switch-icon-check_8qu71_7",switch:"_switch_8qu71_1","switch-label":"_switch-label_8qu71_120"},Be=["data-appearance","data-disabled","data-read-only","data-checked"],xe=["id","checked","disabled","readonly","aria-label","aria-labelledby","aria-readonly"],Ae=["data-checked"],Re=["for"],S=ie({inheritAttrs:!1,__name:"Switch",props:ue({id:{},disabled:{type:Boolean},readOnly:{type:Boolean},ariaLabel:{},ariaLabelledby:{},appearance:{default:"brand"},showIcon:{type:Boolean,default:!0},label:{},defaultChecked:{type:Boolean}},{checked:{type:Boolean,default:void 0},checkedModifiers:{}}),emits:["update:checked"],setup(e){const t=de(e,"checked"),a=k(()=>t.value??e.defaultChecked),{containerAttrs:f,inputAttrs:ne}=ve(),se=ye("input"),ce=`switch-${we()}`,C=k(()=>e.id??ce),B=k(()=>!!e.label||!!e.ariaLabel||!!e.ariaLabelledby);he(()=>{B.value||ke("Switch",te)});async function le(o){const l=o.target;e.readOnly||(t.value=l.checked,await be()),l.checked=a.value}function oe(o){var x;if(e.readOnly||e.disabled){o.preventDefault();return}const l=o.target;l.tagName!=="INPUT"&&l.tagName!=="LABEL"&&((x=se.value)==null||x.click())}return(o,l)=>B.value?(v(),A("div",q({key:0},s(f),{class:s(r)["switch-container"],"data-appearance":e.appearance,"data-disabled":e.disabled,"data-read-only":e.readOnly,"data-checked":a.value,onClick:oe}),[R("input",q({id:C.value,ref:"input",type:"checkbox",role:"switch",class:s(r).switch,checked:a.value,disabled:e.disabled,readonly:e.readOnly,style:{minHeight:`${s(Se)}px`,minWidth:`${s(Ce)}px`},"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-readonly":e.readOnly},s(ne),{onChange:le}),null,16,xe),R("div",{class:O(s(r)["switch-icon-check"]),"data-checked":a.value},[e.showIcon?(v(),me(Ee,{key:0,name:a.value?"check":"close",size:16},null,8,["name"])):g("",!0)],10,Ae),e.label?(v(),A("label",{key:0,for:C.value,class:O(s(r)["switch-label"])},pe(e.label),11,Re)):g("",!0)],16,Be)):g("",!0)}});S.__docgenInfo={exportName:"default",displayName:"Switch",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"checked",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"undefined"},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"SwitchAppearance",declarations:[],schema:{kind:"enum",type:"SwitchAppearance",schema:['"brand"','"neutral"']},default:'"brand"'},{name:"showIcon",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"defaultChecked",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabelledby",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"}],events:[{name:"update:checked",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:checked", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]}],slots:[],exposed:[{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"checked",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"SwitchAppearance",description:"",declarations:[],schema:{kind:"enum",type:"SwitchAppearance",schema:['"brand"','"neutral"']}},{name:"showIcon",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"defaultChecked",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"readOnly",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabelledby",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/switch/Switch.vue"};const{expect:n,fn:qe,userEvent:c}=__STORYBOOK_MODULE_TEST__,De={title:"Composants/Switch/Switch",component:S,tags:["autodocs"],argTypes:{label:{control:"text",description:"Label for the switch"},appearance:{control:"select",options:["brand","neutral"],description:"Appearance of the switch"},showIcon:{control:"boolean",description:"Whether to show the icon"},disabled:{control:"boolean",description:"Whether the switch is disabled"},readOnly:{control:"boolean",description:"Whether the switch is read-only"},checked:{control:"boolean",description:"Checked state (controlled)"},defaultChecked:{control:"boolean",description:"Default checked state (uncontrolled)"}},args:{"onUpdate:checked":qe()}},w=e=>t=>({components:{Switch:S},setup:()=>({args:t,checked:fe(!1)}),template:e}),i={args:{label:"Label",disabled:!1,readOnly:!1,appearance:"brand",showIcon:!0},render:w('<Switch v-bind="args" v-model:checked="checked" />'),play:async({canvas:e})=>{const t=e.getByRole("switch",{name:"Label"});await ae(),await c.tab(),n(t).toHaveFocus(),await c.keyboard(E),n(t).toBeChecked(),await c.keyboard(E),n(t).not.toBeChecked(),await c.keyboard(re),n(t).not.toBeChecked(),t.blur()}},d={render:w(`
    <div style="display: flex; gap: 16px">
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
  `)},h={render:w(`
    <div style="display: flex; gap: 16px">
      <Switch label="Avec label et icône" show-icon />
      <Switch label="Sans icône" :show-icon="false" />
    </div>
  `)},m={args:{label:"Uncontrolled Switch",defaultChecked:!0},play:async({canvas:e,canvasElement:t,args:a})=>{const f=e.getByRole("switch");n(f).toBeChecked(),t.querySelector("input + [data-checked]").click(),n(a["onUpdate:checked"]).toHaveBeenCalledWith(!1)}},p={tags:["!autodocs"],render:w('<Switch aria-label="Accessible switch" class="custom-class" name="field" />'),play:async({canvas:e,canvasElement:t})=>{const a=e.getByRole("switch",{name:"Accessible switch"});n(a).toHaveAttribute("name","field"),n(t.querySelector(".custom-class")).toContainElement(a)}},u={tags:["!autodocs"],beforeEach:ge(te),play:async({canvas:e})=>{n(e.queryByRole("switch")).not.toBeInTheDocument()}},b={args:{label:"Disabled Switch",disabled:!0}},y={args:{label:"Read-Only Switch",readOnly:!0},play:async({canvas:e,args:t})=>{const a=e.getByRole("switch");n(a).toHaveAttribute("aria-readonly","true"),n(a).not.toBeDisabled(),await ae(),await c.tab(),n(a).toHaveFocus(),await c.keyboard(E),n(a).not.toBeChecked(),await c.click(a),n(a).not.toBeChecked(),n(t["onUpdate:checked"]).not.toHaveBeenCalled(),a.blur()}};var I,L,N;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: "Label",
    disabled: false,
    readOnly: false,
    appearance: "brand",
    showIcon: true
  },
  render: renderTemplate(\`<Switch v-bind="args" v-model:checked="checked" />\`),
  play: async ({
    canvas
  }) => {
    const switchElement = canvas.getByRole("switch", {
      name: "Label"
    });
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).toBeChecked();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();
    await userEvent.keyboard(ENTER_KEY);
    expect(switchElement).not.toBeChecked();
    switchElement.blur();
  }
}`,...(N=(L=i.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var T,H,_;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: renderTemplate(\`
    <div style="display: flex; gap: 16px">
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
  \`)
}`,...(_=(H=d.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var D,U,W;h.parameters={...h.parameters,docs:{...(D=h.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: renderTemplate(\`
    <div style="display: flex; gap: 16px">
      <Switch label="Avec label et icône" show-icon />
      <Switch label="Sans icône" :show-icon="false" />
    </div>
  \`)
}`,...(W=(U=h.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var P,K,M;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: "Uncontrolled Switch",
    defaultChecked: true
  },
  play: async ({
    canvas,
    canvasElement,
    args
  }) => {
    const switchElement = canvas.getByRole("switch");
    expect(switchElement).toBeChecked();

    // The visible thumb is next to the native input.
    canvasElement.querySelector<HTMLElement>("input + [data-checked]")!.click();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(false);
  }
}`,...(M=(K=m.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var Y,V,F;p.parameters={...p.parameters,docs:{...(Y=p.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  render: renderTemplate(\`<Switch aria-label="Accessible switch" class="custom-class" name="field" />\`),
  play: async ({
    canvas,
    canvasElement
  }) => {
    const switchElement = canvas.getByRole("switch", {
      name: "Accessible switch"
    });
    expect(switchElement).toHaveAttribute("name", "field");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(switchElement);
  }
}`,...(F=(V=p.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var $,z,G;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  beforeEach: acceptLogError(SWITCH_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("switch")).not.toBeInTheDocument();
  }
}`,...(G=(z=u.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var j,J,Q;b.parameters={...b.parameters,docs:{...(j=b.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: "Disabled Switch",
    disabled: true
  }
}`,...(Q=(J=b.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    label: "Read-Only Switch",
    readOnly: true
  },
  play: async ({
    canvas,
    args
  }) => {
    const switchElement = canvas.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-readonly", "true");
    expect(switchElement).not.toBeDisabled();
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();
    await userEvent.click(switchElement);
    expect(switchElement).not.toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    switchElement.blur();
  }
}`,...(ee=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};const Ue=["Default","Appearances","IconVisibility","Uncontrolled","AccessibleName","WithoutAccessibleName","Disabled","ReadOnly"];export{p as AccessibleName,d as Appearances,i as Default,b as Disabled,h as IconVisibility,y as ReadOnly,m as Uncontrolled,u as WithoutAccessibleName,Ue as __namedExportsOrder,De as default};
