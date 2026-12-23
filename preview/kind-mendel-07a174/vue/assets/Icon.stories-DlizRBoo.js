import{_ as t,R as $,T as k}from"./Icon-BJYYSaog.js";import"./iframe-DCMQJHlb.js";import"./preload-helper-Dp1pzeXC.js";const{expect:a,waitFor:B}=__STORYBOOK_MODULE_TEST__,O=Object.keys($),z=Object.keys(k),l="icon-story-target",w=e=>e.querySelector(`[data-testid="${l}"] svg`),E={display:"flex",flexDirection:"column",flexWrap:"wrap",gap:"10px",height:"700px"},H={display:"flex",alignItems:"center",gap:"5px",border:"1px solid #ccc",padding:"5px"},G={title:"Composants/Icon",component:t,tags:["autodocs"],argTypes:{name:{control:"select",options:[...O,...z].sort((e,n)=>e.localeCompare(n)),description:"Nom de l’icône à afficher"},appearance:{control:"select",options:["outlined","filled"],description:"Apparence de l’icône (pour les icônes togglables)"},size:{control:{type:"number",min:20,step:1},description:"Taille de l’icône en pixels"},color:{control:"color",description:"Couleur de l’icône"}}},o={args:{name:"add",size:20,appearance:"outlined"},render:e=>({components:{Icon:t},setup:()=>({args:e}),template:'<Icon color="var(--content-primary)" v-bind="args" :aria-label="args.name" />'})},s={args:{name:"add",size:20,appearance:"outlined"},render:e=>({components:{Icon:t},setup:()=>({args:e}),template:`<div data-testid="${l}"><Icon v-bind="args" /></div>`}),play:async({canvasElement:e})=>{const n=w(e);a(n).toHaveAttribute("aria-hidden","true"),a(n).toHaveAttribute("width","20"),await B(()=>a(n==null?void 0:n.querySelector("path")).toBeInTheDocument())}},r={args:{name:"add",size:20,appearance:"outlined"},render:e=>({components:{Icon:t},setup:()=>({args:e}),template:`
      <div data-testid="${l}">
        <Icon v-bind="args" aria-label="Add item" :aria-hidden="false" />
      </div>
    `}),play:async({canvasElement:e})=>{const n=w(e);a(n).toHaveAttribute("aria-label","Add item"),a(n).not.toHaveAttribute("aria-hidden","true")}},i={tags:["!autodocs"],args:{name:"add-circle"},render:e=>({components:{Icon:t},setup:()=>({args:e}),template:`
      <div style="display: flex; gap: 8px">
        <Icon v-bind="args" data-testid="default" />
        <Icon v-bind="args" appearance="outlined" data-testid="outlined" />
        <Icon v-bind="args" appearance="filled" data-testid="filled" />
      </div>
    `}),play:async({canvas:e})=>{const n=D=>e.getByTestId(D).innerHTML;await B(()=>{a(n("outlined")).not.toBe(""),a(n("filled")).not.toBe("")}),a(n("default")).toBe(n("outlined")),a(n("filled")).not.toBe(n("outlined"))}},c={args:{name:"add",size:20},render:e=>({components:{Icon:t},setup:()=>({args:e,RegularIconIds:O,listStyle:E,itemStyle:H}),template:`
      <div :style="listStyle">
        <div v-for="iconName in RegularIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    `})},d={args:{name:"add",size:20},render:e=>({components:{Icon:t},setup:()=>({args:e,TogglableIconIds:z,listStyle:E,itemStyle:H}),template:`
      <div :style="listStyle">
        <div v-for="iconName in TogglableIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <Icon v-bind="args" :name="iconName" appearance="filled" :aria-label="iconName + '-filled'" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    `})};var p,m,g;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    appearance: "outlined"
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args
    }),
    template: \`<Icon color="var(--content-primary)" v-bind="args" :aria-label="args.name" />\`
  })
}`,...(g=(m=o.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var u,v,I;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    appearance: "outlined"
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args
    }),
    template: \`<div data-testid="\${STORY_ICON_TARGET}"><Icon v-bind="args" /></div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const iconSvg = getStoryIconSvg(canvasElement);
    expect(iconSvg).toHaveAttribute("aria-hidden", "true");
    expect(iconSvg).toHaveAttribute("width", "20");
    await waitFor(() => expect(iconSvg?.querySelector("path")).toBeInTheDocument());
  }
}`,...(I=(v=s.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};var y,b,S;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    appearance: "outlined"
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args
    }),
    template: \`
      <div data-testid="\${STORY_ICON_TARGET}">
        <Icon v-bind="args" aria-label="Add item" :aria-hidden="false" />
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const iconSvg = getStoryIconSvg(canvasElement);
    expect(iconSvg).toHaveAttribute("aria-label", "Add item");
    expect(iconSvg).not.toHaveAttribute("aria-hidden", "true");
  }
}`,...(S=(b=r.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var f,T,N;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    name: "add-circle"
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <Icon v-bind="args" data-testid="default" />
        <Icon v-bind="args" appearance="outlined" data-testid="outlined" />
        <Icon v-bind="args" appearance="filled" data-testid="filled" />
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const getContent = (testId: string) => canvas.getByTestId(testId).innerHTML;
    await waitFor(() => {
      expect(getContent("outlined")).not.toBe("");
      expect(getContent("filled")).not.toBe("");
    });
    expect(getContent("default")).toBe(getContent("outlined"));
    expect(getContent("filled")).not.toBe(getContent("outlined"));
  }
}`,...(N=(T=i.parameters)==null?void 0:T.docs)==null?void 0:N.source}}};var x,A,_;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args,
      RegularIconIds,
      listStyle,
      itemStyle
    }),
    template: \`
      <div :style="listStyle">
        <div v-for="iconName in RegularIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    \`
  })
}`,...(_=(A=c.parameters)==null?void 0:A.docs)==null?void 0:_.source}}};var h,R,C;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20
  },
  render: args => ({
    components: {
      Icon
    },
    setup: () => ({
      args,
      TogglableIconIds,
      listStyle,
      itemStyle
    }),
    template: \`
      <div :style="listStyle">
        <div v-for="iconName in TogglableIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <Icon v-bind="args" :name="iconName" appearance="filled" :aria-label="iconName + '-filled'" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    \`
  })
}`,...(C=(R=d.parameters)==null?void 0:R.docs)==null?void 0:C.source}}};const L=["Default","DecorativeIcon","SemanticIcon","TogglableAppearance","RegularIcons","TogglableIcons"];export{s as DecorativeIcon,o as Default,c as RegularIcons,r as SemanticIcon,i as TogglableAppearance,d as TogglableIcons,L as __namedExportsOrder,G as default};
