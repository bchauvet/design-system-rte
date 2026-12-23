import{a as A,T as M}from"./keyboard-test.constants-CjCB-RJa.js";import{d as D,u as N,e as K,i as g,j as O,o as P,p as F}from"./iframe-BSBRVPVE.js";import{f as G}from"./testing.utils-DWJWtQDP.js";import{T as L}from"./Icon-oAHrElHH.js";import{_ as U}from"./IconButton-DdqRVi46.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";const d=D({__name:"IconButtonToggle",props:g({type:{},defaultSelected:{type:Boolean},appearance:{},hierarchy:{},isCritical:{type:Boolean},isReversed:{type:Boolean},size:{},compactSpacing:{type:Boolean},disabled:{type:Boolean},name:{},badgeCount:{},badgeContent:{},badgeIcon:{},badgeType:{}},{selected:{type:Boolean,default:void 0},selectedModifiers:{}}),emits:g(["click"],["update:selected"]),setup(e,{emit:n}){const t=n,r=N(e,"selected"),p=O(()=>r.value??e.defaultSelected);function R(m){m.preventDefault(),r.value=!p.value,t("click",m)}return(m,Y)=>(P(),K(U,{name:e.name,type:e.type,size:e.size,appearance:e.appearance,hierarchy:e.hierarchy,"is-critical":e.isCritical,"is-reversed":e.isReversed,"icon-appearance":p.value?"filled":"outlined","compact-spacing":e.compactSpacing,disabled:e.disabled,"badge-content":e.badgeContent,"badge-count":e.badgeCount,"badge-icon":e.badgeIcon,"badge-type":e.badgeType,"aria-pressed":p.value,onClick:R},null,8,["name","type","size","appearance","hierarchy","is-critical","is-reversed","icon-appearance","compact-spacing","disabled","badge-content","badge-count","badge-icon","badge-type","aria-pressed"]))}});d.__docgenInfo={exportName:"default",displayName:"IconButtonToggle",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"ButtonType | undefined",declarations:[],schema:{kind:"enum",type:"ButtonType | undefined",schema:["undefined",'"reset"','"submit"','"button"']}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"ButtonAppearance | undefined",declarations:[],schema:{kind:"enum",type:"ButtonAppearance | undefined",schema:["undefined",'"neutral"','"brand"']}},{name:"hierarchy",global:!1,description:"",tags:[],required:!1,type:"ButtonHierarchy | undefined",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy | undefined",schema:["undefined",'"text"','"primary"','"secondary"','"transparent"']}},{name:"isCritical",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isReversed",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"size",global:!1,description:"",tags:[],required:!1,type:"ButtonSize | undefined",declarations:[],schema:{kind:"enum",type:"ButtonSize | undefined",schema:["undefined",'"s"','"m"','"l"']}},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"badgeCount",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",global:!1,description:"",tags:[],required:!1,type:"BadgeContent | undefined",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']}},{name:"badgeIcon",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",global:!1,description:"",tags:[],required:!1,type:"BadgeType | undefined",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"name",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"defaultSelected",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"selected",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"undefined"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[event: MouseEvent]",signature:'(event: "click", event: MouseEvent): void',declarations:[],schema:[{kind:"object",type:"MouseEvent"}]},{name:"update:selected",description:"",tags:[],type:"[value: boolean | undefined]",signature:'(event: "update:selected", value: boolean | undefined): void',declarations:[],schema:[{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}]}],slots:[],exposed:[{name:"appearance",type:"ButtonAppearance | undefined",description:"",declarations:[],schema:{kind:"enum",type:"ButtonAppearance | undefined",schema:["undefined",'"neutral"','"brand"']}},{name:"hierarchy",type:"ButtonHierarchy | undefined",description:"",declarations:[],schema:{kind:"enum",type:"ButtonHierarchy | undefined",schema:["undefined",'"text"','"primary"','"secondary"','"transparent"']}},{name:"isCritical",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isReversed",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"size",type:"ButtonSize | undefined",description:"",declarations:[],schema:{kind:"enum",type:"ButtonSize | undefined",schema:["undefined",'"s"','"m"','"l"']}},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"badgeCount",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"badgeContent",type:"BadgeContent | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeContent | undefined",schema:["undefined",'"number"','"icon"','"empty"']}},{name:"badgeIcon",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"badgeType",type:"BadgeType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BadgeType | undefined",schema:["undefined",'"neutral"','"brand"','"indicator"']}},{name:"type",type:"ButtonType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"ButtonType | undefined",schema:["undefined",'"reset"','"submit"','"button"']}},{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"selected",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"name",type:"string",description:"",declarations:[],schema:"string"},{name:"defaultSelected",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonToggle/IconButtonToggle.vue"};const{expect:a,fn:f,userEvent:i,waitFor:y}=__STORYBOOK_MODULE_TEST__,ae={title:"Composants/IconButtonToggle",id:"IconButtonToggle",component:d,tags:["autodocs"],argTypes:{name:{control:"select",options:Object.keys(L),description:"Nom de l’icône à afficher"},selected:{control:"boolean",description:"Indique si le bouton est sélectionné, à lier avec v-model:selected"},defaultSelected:{control:"boolean",description:"Indique si le bouton est sélectionné au départ, sans v-model:selected"},appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean",description:"Utiliser un espacement compact"},disabled:{control:"boolean"}},args:{onClick:f(),"onUpdate:selected":f()},render:e=>({components:{IconButtonToggle:d},setup:()=>({args:e}),template:'<IconButtonToggle v-bind="args" aria-label="icon button toggle aria label" />'})},o={args:{name:"settings",size:"m",disabled:!1,compactSpacing:!1,defaultSelected:!1},play:async({canvas:e,args:n})=>{const t=e.getByRole("button",{name:"icon button toggle aria label"});await y(()=>a(t.querySelector("path")).toBeInTheDocument());const r=t.innerHTML;a(t).toHaveAttribute("aria-pressed","false"),await i.click(t),a(n.onClick).toHaveBeenCalledTimes(1),a(n["onUpdate:selected"]).toHaveBeenCalledWith(!0),a(t).toHaveAttribute("aria-pressed","true"),await y(()=>{a(t.querySelector("path")).toBeInTheDocument(),a(t.innerHTML).not.toBe(r)}),t.blur()}},c={tags:["!autodocs"],args:{...o.args},render:e=>({components:{IconButtonToggle:d},setup:()=>({args:e,selected:F(!0)}),template:`
      <IconButtonToggle v-bind="args" v-model:selected="selected" aria-label="Toggle" />
      <button @click="selected = !selected">Toggle from the parent</button>
    `}),play:async({canvas:e})=>{const n=e.getByRole("button",{name:"Toggle"});a(n).toHaveAttribute("aria-pressed","true"),await i.click(e.getByRole("button",{name:"Toggle from the parent"})),a(n).toHaveAttribute("aria-pressed","false"),await i.click(n),a(n).toHaveAttribute("aria-pressed","true")}},s={args:{...o.args},render:e=>({components:{IconButtonToggle:d},setup:()=>({args:e}),template:`
      <div style="display: flex; gap: 8px">
        <IconButtonToggle v-bind="args" size="s" aria-label="Petit bouton" />
        <IconButtonToggle v-bind="args" size="m" aria-label="Bouton moyen" />
        <IconButtonToggle v-bind="args" size="l" aria-label="Grand bouton" />
      </div>
    `}),play:async({canvas:e})=>{a(e.getAllByRole("button").map(({clientHeight:n})=>n)).toEqual([24,32,40])}},l={args:{...o.args,compactSpacing:!0},render:s.render,play:async({canvas:e})=>{a(e.getAllByRole("button").map(({clientHeight:n})=>n)).toEqual([16,20,24])}},u={args:{...o.args},play:async({canvas:e,args:n})=>{const t=e.getByRole("button");await G(),await i.tab(),a(t).toHaveFocus(),await i.keyboard(A),await i.keyboard(M),a(n.onClick).toHaveBeenCalledTimes(2),t.blur()}};var b,h,B;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(B=(h=o.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};var v,k,T;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(T=(k=c.parameters)==null?void 0:k.docs)==null?void 0:T.source}}};var S,C,I;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(I=(C=s.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var E,q,H;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(H=(q=l.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};var x,w,z;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(z=(w=u.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const te=["Default","Model","Sizing","CompactSizing","KeyboardInteraction"];export{l as CompactSizing,o as Default,u as KeyboardInteraction,c as Model,s as Sizing,te as __namedExportsOrder,ae as default};
