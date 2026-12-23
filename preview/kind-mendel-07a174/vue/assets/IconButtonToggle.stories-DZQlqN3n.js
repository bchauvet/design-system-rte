import{a as A,T as M}from"./keyboard-test.constants-CjCB-RJa.js";import{d as D,u as N,e as K,i as g,j as O,o as P,p as F}from"./iframe-BycyvtMk.js";import{f as G}from"./testing.utils-DWJWtQDP.js";import{T as L}from"./Icon-CpCh9Xrb.js";import{_ as U}from"./IconButton-BVdD1FV5.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-BqjF-dmT.js";import"./Badge-BLaheDos.js";import"./button-badge-Ddovu7m1.js";import"./IconButton.module-B9c4b2fx.js";const c=D({__name:"IconButtonToggle",props:g({type:{},defaultSelected:{type:Boolean},appearance:{},hierarchy:{},isCritical:{type:Boolean},isReversed:{type:Boolean},size:{},compactSpacing:{type:Boolean},disabled:{type:Boolean},name:{},badgeCount:{},badgeContent:{},badgeIcon:{},badgeType:{}},{selected:{type:Boolean,default:void 0},selectedModifiers:{}}),emits:g(["click"],["update:selected"]),setup(e,{emit:a}){const n=a,i=N(e,"selected"),u=O(()=>i.value??e.defaultSelected);function R(m){m.preventDefault(),i.value=!u.value,n("click",m)}return(m,Y)=>(P(),K(U,{name:e.name,type:e.type,size:e.size,appearance:e.appearance,hierarchy:e.hierarchy,"is-critical":e.isCritical,"is-reversed":e.isReversed,"icon-appearance":u.value?"filled":"outlined","compact-spacing":e.compactSpacing,disabled:e.disabled,"badge-content":e.badgeContent,"badge-count":e.badgeCount,"badge-icon":e.badgeIcon,"badge-type":e.badgeType,"aria-pressed":u.value,onClick:R},null,8,["name","type","size","appearance","hierarchy","is-critical","is-reversed","icon-appearance","compact-spacing","disabled","badge-content","badge-count","badge-icon","badge-type","aria-pressed"]))}});c.__docgenInfo={exportName:"default",displayName:"IconButtonToggle",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"ButtonType",declarations:[],schema:{kind:"enum",type:"ButtonType",schema:['"reset"','"submit"','"button"']}},{name:"name",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"size",global:!1,description:"",tags:[],required:!1,type:"ButtonSize",declarations:[],schema:{kind:"enum",type:"ButtonSize",schema:['"s"','"m"','"l"']}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"ButtonAppearance",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"neutral"','"brand"']}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hierarchy",global:!1,description:"",tags:[],required:!1,type:"ButtonHierarchy",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy",schema:['"primary"','"secondary"','"text"','"transparent"']}},{name:"isCritical",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isReversed",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']}},{name:"defaultSelected",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"selected",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"undefined"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[event: MouseEvent]",signature:'(event: "click", event: MouseEvent): void',declarations:[],schema:[{kind:"object",type:"MouseEvent"}]},{name:"update:selected",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:selected", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]}],slots:[],exposed:[{name:"name",type:"string",description:"",declarations:[],schema:"string"},{name:"type",type:"ButtonType",description:"",declarations:[],schema:{kind:"enum",type:"ButtonType",schema:['"reset"','"submit"','"button"']}},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"size",type:"ButtonSize",description:"",declarations:[],schema:{kind:"enum",type:"ButtonSize",schema:['"s"','"m"','"l"']}},{name:"appearance",type:"ButtonAppearance",description:"",declarations:[],schema:{kind:"enum",type:"ButtonAppearance",schema:['"neutral"','"brand"']}},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hierarchy",type:"ButtonHierarchy",description:"",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy",schema:['"primary"','"secondary"','"text"','"transparent"']}},{name:"isCritical",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isReversed",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"badgeCount",type:"number",description:"",declarations:[],schema:"number"},{name:"badgeContent",type:"BadgeContent",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent",schema:['"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string",description:"",declarations:[],schema:"string"},{name:"badgeType",type:"BadgeType",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType",schema:['"neutral"','"brand"','"indicator"']}},{name:"selected",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"defaultSelected",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonToggle/IconButtonToggle.vue"};const{expect:t,fn:y,userEvent:s,waitFor:b}=__STORYBOOK_MODULE_TEST__,te={title:"Composants/IconButtonToggle",id:"IconButtonToggle",component:c,tags:["autodocs"],argTypes:{name:{control:"select",options:Object.keys(L),description:"Nom de l’icône à afficher"},selected:{control:"boolean",description:"Indique si le bouton est sélectionné, à lier avec v-model:selected"},defaultSelected:{control:"boolean",description:"Indique si le bouton est sélectionné au départ, sans v-model:selected"},appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean",description:"Utiliser un espacement compact"},disabled:{control:"boolean"}},args:{onClick:y(),"onUpdate:selected":y()},render:e=>({components:{IconButtonToggle:c},setup:()=>({args:e}),template:'<IconButtonToggle v-bind="args" aria-label="icon button toggle aria label" />'})},o={args:{name:"settings",size:"m",disabled:!1,compactSpacing:!1,defaultSelected:!1},play:async({canvas:e,args:a})=>{const n=e.getByRole("button",{name:"icon button toggle aria label"});await b(()=>t(n.querySelector("path")).toBeInTheDocument());const i=n.innerHTML;t(n).toHaveAttribute("aria-pressed","false"),await s.click(n),t(a.onClick).toHaveBeenCalledTimes(1),t(a["onUpdate:selected"]).toHaveBeenCalledWith(!0),t(n).toHaveAttribute("aria-pressed","true"),await b(()=>{t(n.querySelector("path")).toBeInTheDocument(),t(n.innerHTML).not.toBe(i)}),n.blur()}},l={tags:["!autodocs"],args:{...o.args},render:e=>({components:{IconButtonToggle:c},setup:()=>({args:e,selected:F(!0)}),template:`
      <IconButtonToggle v-bind="args" v-model:selected="selected" aria-label="Toggle" />
      <button @click="selected = !selected">Toggle from the parent</button>
    `}),play:async({canvas:e})=>{const a=e.getByRole("button",{name:"Toggle"});t(a).toHaveAttribute("aria-pressed","true"),await s.click(e.getByRole("button",{name:"Toggle from the parent"})),t(a).toHaveAttribute("aria-pressed","false"),await s.click(a),t(a).toHaveAttribute("aria-pressed","true")}},r={args:{...o.args},render:e=>({components:{IconButtonToggle:c},setup:()=>({args:e}),template:`
      <div style="display: flex; gap: 8px">
        <IconButtonToggle v-bind="args" size="s" aria-label="Petit bouton" />
        <IconButtonToggle v-bind="args" size="m" aria-label="Bouton moyen" />
        <IconButtonToggle v-bind="args" size="l" aria-label="Grand bouton" />
      </div>
    `}),play:async({canvas:e})=>{t(e.getAllByRole("button").map(({clientHeight:a})=>a)).toEqual([24,32,40])}},d={args:{...o.args,compactSpacing:!0},render:r.render,play:async({canvas:e})=>{t(e.getAllByRole("button").map(({clientHeight:a})=>a)).toEqual([16,20,24])}},p={args:{...o.args},play:async({canvas:e,args:a})=>{const n=e.getByRole("button");await G(),await s.tab(),t(n).toHaveFocus(),await s.keyboard(A),await s.keyboard(M),t(a.onClick).toHaveBeenCalledTimes(2),n.blur()}};var f,h,B;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    name: "settings",
    size: "m",
    disabled: false,
    compactSpacing: false,
    defaultSelected: false
  },
  play: async ({
    canvas,
    args
  }) => {
    const iconButton = canvas.getByRole("button", {
      name: "icon button toggle aria label"
    });
    await waitFor(() => expect(iconButton.querySelector("path")).toBeInTheDocument());
    const outlinedIcon = iconButton.innerHTML;
    expect(iconButton).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(iconButton);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    expect(args["onUpdate:selected"]).toHaveBeenCalledWith(true);
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(iconButton.querySelector("path")).toBeInTheDocument();
      expect(iconButton.innerHTML).not.toBe(outlinedIcon);
    });
    iconButton.blur();
  }
}`,...(B=(h=o.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};var v,T,k;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      IconButtonToggle
    },
    setup: () => ({
      args,
      selected: ref(true)
    }),
    template: \`
      <IconButtonToggle v-bind="args" v-model:selected="selected" aria-label="Toggle" />
      <button @click="selected = !selected">Toggle from the parent</button>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const iconButton = canvas.getByRole("button", {
      name: "Toggle"
    });
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle from the parent"
    }));
    expect(iconButton).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(iconButton);
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
  }
}`,...(k=(T=l.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};var S,C,I;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      IconButtonToggle
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <IconButtonToggle v-bind="args" size="s" aria-label="Petit bouton" />
        <IconButtonToggle v-bind="args" size="m" aria-label="Bouton moyen" />
        <IconButtonToggle v-bind="args" size="l" aria-label="Grand bouton" />
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    expect(canvas.getAllByRole("button").map(({
      clientHeight
    }) => clientHeight)).toEqual([24, 32, 40]);
  }
}`,...(I=(C=r.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var E,q,H;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: Sizing.render,
  play: async ({
    canvas
  }) => {
    expect(canvas.getAllByRole("button").map(({
      clientHeight
    }) => clientHeight)).toEqual([16, 20, 24]);
  }
}`,...(H=(q=d.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};var x,w,z;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  play: async ({
    canvas,
    args
  }) => {
    const button = canvas.getByRole("button");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args.onClick).toHaveBeenCalledTimes(2);
    button.blur();
  }
}`,...(z=(w=p.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const ne=["Default","Model","Sizing","CompactSizing","KeyboardInteraction"];export{d as CompactSizing,o as Default,p as KeyboardInteraction,l as Model,r as Sizing,ne as __namedExportsOrder,te as default};
