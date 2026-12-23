import{f as N}from"./testing.utils-DWJWtQDP.js";import{R as P,T as W}from"./Icon-oAHrElHH.js";import{_ as g}from"./SplitButton-c_SEETsn.js";import"./iframe-BSBRVPVE.js";import"./preload-helper-Dp1pzeXC.js";import"./Badge-zPrvGY8W.js";import"./keyboard.constants-CQQ7178-.js";import"./useContainerAttrs-N38ygdxd.js";import"./button-badge-DjENpC8z.js";import"./Dropdown-BZBPiP94.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./DropdownItem-Bo9jPQ9a.js";import"./Checkbox-CZit-umI.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";const{expect:n,fn:V,userEvent:a,waitFor:y,within:w}=__STORYBOOK_MODULE_TEST__,M=Object.keys(P),U=Object.keys(W),v=["",...M,...U].sort((e,o)=>e.localeCompare(o)),ue={title:"Composants/SplitButton",id:"SplitButton",component:g,tags:["autodocs"],argTypes:{appearance:{control:"select",options:["primary","secondary"]},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean"},position:{control:"select",options:["bottom-start","bottom-end","top-start","top-end"]},disabled:{control:"boolean"},icon:{control:"select",options:v,description:"Nom de l’icône à afficher"},badgeContent:{control:"select",options:["number","icon","empty"]},badgeType:{control:"select",options:["brand","neutral","indicator"]},badgeIcon:{control:"select",options:v},showBadge:{control:"boolean"},badgeCount:{control:"number"},badgeSize:{control:"select",options:["xs","s","m","l"]}},args:{onClick:V()}},m=[1,2,3].map(e=>({id:`option-${e}`,label:`Option ${e}`,onClick:V()})),$=(e,o="display: flex; gap: 16px")=>s=>({components:{SplitButton:g},setup:()=>({args:s,variants:e}),template:`
      <div style="${o}">
        <SplitButton v-for="(variant, index) in variants" :key="index" v-bind="{ ...args, ...variant }" />
      </div>
    `}),t={args:{appearance:"primary",label:"Button Label",compactSpacing:!1,position:"bottom-start",disabled:!1,ariaLabelRight:"Open menu",options:m}},i={args:{...t.args},render:$([{appearance:"primary"},{appearance:"secondary"}])},r={args:{...t.args},render:$([{size:"s"},{size:"m"},{size:"l"}])},c={args:{...t.args,compactSpacing:!0},render:r.render},p={args:{...t.args},render:e=>({components:{SplitButton:g},setup:()=>({args:e,positions:["top-end","top-start","bottom-end","bottom-start"]}),template:`
      <div style="display: flex; justify-content: center; align-items: center; min-height: 600px">
        <div style="display: grid; grid-template-columns: 2fr 2fr; gap: 24px">
          <SplitButton v-for="position in positions" :key="position" v-bind="args" :position="position" />
        </div>
      </div>
    `})},d={args:{...t.args,showBadge:!0,badgeContent:"empty",badgeType:"indicator",badgeIcon:"star",badgeCount:7,options:[{...m[0],showBadge:!0,badgeCount:2,badgeContent:"number",badgeType:"indicator"},m[1],{...m[2],showBadge:!0,badgeCount:5,badgeContent:"number",badgeType:"indicator"}]}},l={tags:["!autodocs"],args:{...t.args},play:async({args:e,canvasElement:o})=>{const s=w(o),b=w(document.body),u=s.getByRole("button",{name:"Open menu"});N(),await a.tab(),await n(s.getByRole("button",{name:"Button Label"})).toHaveFocus(),await a.keyboard("{Enter}"),await n(e.onClick).toHaveBeenCalledOnce(),await a.tab(),await n(u).toHaveFocus(),await a.keyboard("{ArrowDown}"),await n(u).toHaveAttribute("aria-expanded","true");const q=await b.findAllByRole("menuitem");await y(()=>n(q[0]).toHaveFocus()),await a.keyboard("{ArrowDown}"),await a.keyboard("{Enter}"),await n(e.options[1].onClick).toHaveBeenCalledOnce(),await n(e.onClick).toHaveBeenCalledOnce(),await y(()=>n(b.queryByRole("menu")).not.toBeInTheDocument()),await n(u).toHaveFocus()}};var B,f,C;t.parameters={...t.parameters,docs:{...(B=t.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    appearance: "primary",
    label: "Button Label",
    compactSpacing: false,
    position: "bottom-start",
    disabled: false,
    ariaLabelRight: "Open menu",
    options: defaultOptions
  }
}`,...(C=(f=t.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var S,x,O;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderVariants([{
    appearance: "primary"
  }, {
    appearance: "secondary"
  }])
}`,...(O=(x=i.parameters)==null?void 0:x.docs)==null?void 0:O.source}}};var h,k,E;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderVariants([{
    size: "s"
  }, {
    size: "m"
  }, {
    size: "l"
  }])
}`,...(E=(k=r.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};var H,T,D;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: Size.render
}`,...(D=(T=c.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};var R,I,z;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      SplitButton
    },
    setup: () => ({
      args,
      positions: ["top-end", "top-start", "bottom-end", "bottom-start"]
    }),
    template: \`
      <div style="display: flex; justify-content: center; align-items: center; min-height: 600px">
        <div style="display: grid; grid-template-columns: 2fr 2fr; gap: 24px">
          <SplitButton v-for="position in positions" :key="position" v-bind="args" :position="position" />
        </div>
      </div>
    \`
  })
}`,...(z=(I=p.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var F,_,A;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showBadge: true,
    badgeContent: "empty",
    badgeType: "indicator",
    badgeIcon: "star",
    badgeCount: 7,
    options: [{
      ...defaultOptions[0],
      showBadge: true,
      badgeCount: 2,
      badgeContent: "number",
      badgeType: "indicator"
    }, defaultOptions[1], {
      ...defaultOptions[2],
      showBadge: true,
      badgeCount: 5,
      badgeContent: "number",
      badgeType: "indicator"
    }]
  }
}`,...(A=(_=d.parameters)==null?void 0:_.docs)==null?void 0:A.source}}};var L,j,K;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const menuButton = canvas.getByRole("button", {
      name: "Open menu"
    });
    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "Button Label"
    })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
    await userEvent.tab();
    await expect(menuButton).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    const items = await body.findAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    await expect(args.options[1].onClick).toHaveBeenCalledOnce();
    await expect(args.onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(menuButton).toHaveFocus();
  }
}`,...(K=(j=l.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};const ge=["Default","Appearance","Size","CompactSpacing","Position","WithBadge","KeyboardInteraction"];export{i as Appearance,c as CompactSpacing,t as Default,l as KeyboardInteraction,p as Position,r as Size,d as WithBadge,ge as __namedExportsOrder,ue as default};
