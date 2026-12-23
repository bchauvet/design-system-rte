import{_ as A,g as F,D as Ve}from"./Drawer-BNvo7xVy.js";import{e as Qe}from"./keyboard-test.constants-CjCB-RJa.js";import{f as Je}from"./log-handlers-Hz0GUguM.js";import{p as q}from"./iframe-BSBRVPVE.js";import{b as Xe,a as Ze}from"./testing.utils-DWJWtQDP.js";import{_}from"./Button-CTGapXRt.js";import{_ as ea}from"./IconButton-DdqRVi46.js";import"./BaseHeader-tZB9XKbu.js";import"./Badge-zPrvGY8W.js";import"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./Divider-CAhFghEk.js";import"./useAnimatedMount-C_5MEDrE.js";import"./useEscapeKey-DT2gY6vS.js";import"./keyboard.constants-CQQ7178-.js";import"./useFocusTrap-B4vu1Zzn.js";import"./dom.constants-mb_MuKEi.js";import"./Overlay-BY-qsF3A.js";import"./button-badge-DjENpC8z.js";import"./common-button.constants-_H72tDHq.js";import"./IconButton.module-B9c4b2fx.js";const{expect:t,fn:v,userEvent:s,waitFor:l,within:n}=__STORYBOOK_MODULE_TEST__,Ca={title:"Composants/Drawer/Drawer",component:A,tags:["autodocs"],argTypes:{id:{control:"text"},title:{control:"text"},icon:{control:"text"},iconAppearance:{control:"select",options:["outlined","filled"]},closeOnOverlayClick:{control:"boolean"},closeOnEscape:{control:"boolean"},primaryButtonLabel:{control:"text"},secondaryButtonLabel:{control:"text"},isCollapsible:{control:"boolean"},position:{control:"select",options:["modal","responsive"]},fixedHeader:{control:"boolean"},showHeader:{control:"boolean"},showFooter:{control:"boolean"}}},d="font-family: arial; font-size: 14px; line-height: 20px",u=(a=`<template #content><span style="${d}">Body content.</span></template>`)=>e=>({components:{Button:_,Drawer:A,IconButton:ea},setup:()=>({args:e,isOpen:q(!1)}),template:`
      <Button label="Open drawer" @click="isOpen = true" />
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">${a}</Drawer>
    `});async function p(a){return await s.click(n(a).getByRole("button",{name:"Open drawer"})),n(document.body).findByRole("dialog")}function i(){return{isOpen:!1,id:"example-drawer",title:"Example Drawer",icon:"settings",iconAppearance:"outlined",primaryButtonLabel:"Confirm",secondaryButtonLabel:"Cancel",isCollapsible:!1,position:"modal",fixedHeader:!0,showHeader:!0,width:"400px",isClosable:!0,onClickPrimaryButton:v(),onClickSecondaryButton:v()}}const c={tags:["skip-ci"],args:i(),render:u()},b={tags:["!autodocs"],args:{...i(),id:"modal-background-screen-reader-check",title:"Modal drawer"},render:a=>({components:{Button:_,Drawer:A},setup:()=>({args:a,isOpen:q(!1)}),template:`
      <main style="${d}; color: var(--content-primary)" aria-label="Page principale derrière l'overlay">
        <h1 style="font-size: 20px; margin: 0 0 12px">Page d'accueil — contenu masqué visuellement</h1>
        <p style="margin: 0 0 12px">Ce paragraphe ne doit pas être lu lorsque le drawer modal est ouvert.</p>
        <button type="button" style="margin: 0 12px 12px 0">Action page — ne pas atteindre en modal</button>
        <a href="#background-page-marker">Lien page arrière-plan — repère a11y</a>
        <div style="margin-top: 16px"><Button label="Open drawer" @click="isOpen = true" /></div>
      </main>
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">
        <template #content><span style="${d}">Body content.</span></template>
      </Drawer>
    `}),play:async({canvasElement:a})=>{const e=a.querySelector("main");await p(a);const r=n(document.body);await t(r.getByRole("dialog",{name:"Modal drawer"})).toBeInTheDocument(),await t(e==null?void 0:e.closest('[aria-hidden="true"]')).toBeTruthy(),await t(e==null?void 0:e.closest("[inert]")).toBeTruthy(),await t(r.queryByRole("heading",{name:/Page d'accueil/})).not.toBeInTheDocument(),await t(r.queryByRole("link",{name:/Lien page arrière-plan/})).not.toBeInTheDocument()}},M=`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum quis urna lacus. Praesent tempor
  nisl non arcu molestie gravida. Nam nec tincidunt sapien. Vestibulum a malesuada nisl. Maecenas nec magna nisi. Etiam
  tempus massa lobortis massa blandit ultricies. Ut in odio ex. Quisque a feugiat tellus. Proin vehicula risus non
  magna hendrerit mollis. `.repeat(8),f={tags:["!autodocs"],args:i(),render:u(`<template #content><span style="${d}">${M}</span></template>`),play:async({canvasElement:a,args:e})=>{const r=await p(a);await s.click(n(r).getByRole("button",{name:"Cancel"})),await t(e.onClickSecondaryButton).toHaveBeenCalled(),await t(r).toBeInTheDocument(),await s.click(n(r).getByRole("button",{name:"Confirm"})),await t(e.onClickPrimaryButton).toHaveBeenCalled(),await l(()=>t(r).not.toBeInTheDocument()),await l(()=>t(n(a).getByRole("button",{name:"Open drawer"})).toHaveFocus())}},B={tags:["!autodocs"],args:{...i(),isCollapsible:!0},render:u(),play:async({canvasElement:a})=>{const e=await p(a),r=[e.querySelector('[class*="base-header-text"] > svg'),n(e).getByRole("button",{name:"Fermer"}).querySelector("svg"),n(e).getByRole("button",{name:"Close drawer example-drawer"}).querySelector("svg"),a.querySelector('[class*="drawer-toggle"] svg')];for(const o of r)await t(o).toHaveAttribute("aria-hidden","true")}},P={...i(),id:"responsive-drawer",title:"Responsive Drawer",position:"responsive",icon:void 0},Ye=(a,e)=>r=>({components:{Button:_,Drawer:A},setup:()=>({args:r,isOpen:q(!1)}),template:`
    <div style="border: 1px solid #ccc; width: 600px; height: 500px">
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">
        <div style="height: 100%; display: flex; flex-direction: column; gap: 16px; padding: 16px">
          <Button label="Open drawer" @click="isOpen = true" />
          <span style="${d}">${a}</span>
        </div>
        <template #content><span style="${d}">${e}</span></template>
      </Drawer>
    </div>
  `}),m={args:P,render:Ye("Main area next to the panel.","Drawer panel.")},C={tags:["!autodocs"],args:{...P,onClickPrimaryButton:v(),onClickSecondaryButton:v()},render:Ye(M.slice(0,900),M.slice(0,1200)),play:async({canvasElement:a,args:e})=>{const r=n(a);await s.click(r.getByRole("button",{name:"Open drawer"}));const o=await r.findByRole("region",{name:"Responsive Drawer"});await t(o).toHaveAttribute("data-position","responsive"),await t(o).toHaveAttribute("data-open","true"),await s.click(n(o).getByRole("button",{name:"Cancel"})),await t(e.onClickSecondaryButton).toHaveBeenCalled(),await t(o).toHaveAttribute("data-open","true"),await s.click(n(o).getByRole("button",{name:"Confirm"})),await t(e.onClickPrimaryButton).toHaveBeenCalled(),await l(()=>t(o).toHaveAttribute("data-open","false"))}},x={tags:["!autodocs"],args:{...P,isCollapsible:!0,onClickToggle:v()},render:m.render,play:async({canvasElement:a,args:e})=>{const r=n(a);await s.click(r.getByRole("button",{name:"Open drawer responsive-drawer"})),await l(()=>t(r.getByRole("button",{name:"Close drawer responsive-drawer"})).toHaveFocus()),await s.keyboard("{Enter}"),await l(()=>t(r.getByRole("button",{name:"Open drawer responsive-drawer"})).toHaveFocus()),await t(e.onClickToggle).toHaveBeenCalledTimes(2)}},w={args:{...i(),id:"drawer-close-on-escape",title:"Close on Escape",closeOnEscape:!0},render:c.render,parameters:{docs:{description:{story:"Modal drawer with **closeOnEscape** enabled (spec: close on Esc). Press Escape to dismiss without using the header close control."}}}},D={...w,tags:["autodocs"],play:async({canvasElement:a})=>{const e=await p(a);await s.keyboard(Qe),await l(()=>t(e).not.toBeInTheDocument())}},y={tags:["skip-ci"],args:{...i(),id:"drawer-close-on-overlay-click",title:"Close on overlay click",closeOnOverlayClick:!0},render:c.render,parameters:{docs:{description:{story:"Modal drawer with **closeOnOverlayClick** enabled. Clicking the backdrop (outside the panel) dismisses the drawer. Only applies when **position** is `modal`."}}}},E={...y,tags:["!autodocs"],play:async({canvasElement:a})=>{const e=await p(a);await s.click(e.previousElementSibling),await l(()=>t(e).not.toBeInTheDocument())}},g={args:{...i(),id:"drawer-without-footer",primaryButtonLabel:void 0,secondaryButtonLabel:void 0,showFooter:!1},render:c.render,parameters:{docs:{description:{story:"Modal drawer with **showFooter** set to `false`. The footer (primary/secondary buttons or custom footer) is not rendered, and neither a primary button label nor a custom footer is required."}}}},k={...g,tags:["!autodocs"],play:async({canvasElement:a})=>{const e=await p(a);await t(n(e).queryByRole("button",{name:"Confirm"})).not.toBeInTheDocument(),await t(n(e).queryByRole("button",{name:"Cancel"})).not.toBeInTheDocument()}},h={args:{...i(),id:"drawer-without-header",title:void 0,icon:void 0,showHeader:!1,ariaLabel:"Example drawer"},render:c.render,parameters:{docs:{description:{story:"Modal drawer with **showHeader** set to `false`. The header (title, icon, close control) is not rendered. Provide **ariaLabel** so the drawer keeps an accessible name."}}}},O={...h,tags:["!autodocs"],play:async({canvasElement:a})=>{const e=await p(a);await t(e).toHaveAccessibleName("Example drawer"),await t(n(e).queryByRole("heading")).not.toBeInTheDocument(),await t(n(e).queryByTestId("modal-close-button")).not.toBeInTheDocument()}},L=(a,e,r=u())=>{const o=Je("Drawer",e??"");return{tags:["!autodocs"],args:{...i(),...a},render:r,beforeEach:Ze(o),play:async({canvasElement:Ue})=>{await Xe(o,()=>s.click(n(Ue).getByRole("button",{name:"Open drawer"}))),await t(n(document.body).queryByRole("dialog")).not.toBeInTheDocument()}}},W={hasCustomHeader:!1,hasTitle:!0,hasCustomFooter:!1,hasPrimaryButtonLabel:!0,position:"modal",hasMainContent:!1,hasDrawerContent:!0,showHeader:!0,showFooter:!0,hasAriaLabel:!1},R=L({id:"drawer-without-header-missing-aria",title:void 0,icon:void 0,showHeader:!1},Ve),S=L({id:"drawer-without-header-or-title",title:void 0,icon:void 0},F({...W,hasTitle:!1})),T=L({id:"drawer-without-footer-or-primary",primaryButtonLabel:void 0,secondaryButtonLabel:void 0},F({...W,hasPrimaryButtonLabel:!1})),I=L({id:"drawer-without-content"},F({...W,hasDrawerContent:!1}),u("")),H={args:{...i(),closeOnEscape:!0,id:"custom-header-footer-drawer",ariaLabel:"Custom header drawer"},render:u(`
    <template #header>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%">
        <span style="font-size: 16px; font-weight: bold; font-family: arial">Custom Header</span>
        <IconButton name="close" size="m" aria-label="Close drawer" @click="isOpen = false" />
      </div>
    </template>
    <template #content><span style="${d}">Body content.</span></template>
    <template #footer>
      <div style="display: flex; justify-content: flex-end; gap: 8px; box-sizing: border-box; width: 100%">
        <Button label="Custom Action" hierarchy="primary" />
      </div>
    </template>
  `)};var $,N,z;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: getDefaultArgs(),
  render: renderDrawer()
}`,...(z=(N=c.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var j,G,K;b.parameters={...b.parameters,docs:{...(j=b.parameters)==null?void 0:j.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...getDefaultArgs(),
    id: "modal-background-screen-reader-check",
    title: "Modal drawer"
  },
  render: args => ({
    components: {
      Button,
      Drawer
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <main style="\${textStyle}; color: var(--content-primary)" aria-label="Page principale derrière l'overlay">
        <h1 style="font-size: 20px; margin: 0 0 12px">Page d'accueil — contenu masqué visuellement</h1>
        <p style="margin: 0 0 12px">Ce paragraphe ne doit pas être lu lorsque le drawer modal est ouvert.</p>
        <button type="button" style="margin: 0 12px 12px 0">Action page — ne pas atteindre en modal</button>
        <a href="#background-page-marker">Lien page arrière-plan — repère a11y</a>
        <div style="margin-top: 16px"><Button label="Open drawer" @click="isOpen = true" /></div>
      </main>
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">
        <template #content><span style="\${textStyle}">Body content.</span></template>
      </Drawer>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const pageMain = canvasElement.querySelector("main");
    await openDrawer(canvasElement);
    const body = within(document.body);
    await expect(body.getByRole("dialog", {
      name: "Modal drawer"
    })).toBeInTheDocument();
    await expect(pageMain?.closest('[aria-hidden="true"]')).toBeTruthy();
    await expect(pageMain?.closest("[inert]")).toBeTruthy();
    await expect(body.queryByRole("heading", {
      name: /Page d'accueil/
    })).not.toBeInTheDocument();
    await expect(body.queryByRole("link", {
      name: /Lien page arrière-plan/
    })).not.toBeInTheDocument();
  }
}`,...(K=(G=b.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var Y,U,V;f.parameters={...f.parameters,docs:{...(Y=f.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: getDefaultArgs(),
  render: renderDrawer(\`<template #content><span style="\${textStyle}">\${longText}</span></template>\`),
  play: async ({
    canvasElement,
    args
  }) => {
    const drawer = await openDrawer(canvasElement);
    await userEvent.click(within(drawer).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onClickSecondaryButton).toHaveBeenCalled();
    await expect(drawer).toBeInTheDocument();
    await userEvent.click(within(drawer).getByRole("button", {
      name: "Confirm"
    }));
    await expect(args.onClickPrimaryButton).toHaveBeenCalled();
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
    await waitFor(() => expect(within(canvasElement).getByRole("button", {
      name: "Open drawer"
    })).toHaveFocus());
  }
}`,...(V=(U=f.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var Q,J,X;B.parameters={...B.parameters,docs:{...(Q=B.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...getDefaultArgs(),
    isCollapsible: true
  },
  render: renderDrawer(),
  play: async ({
    canvasElement
  }) => {
    const drawer = await openDrawer(canvasElement);
    const icons = [drawer.querySelector('[class*="base-header-text"] > svg'), within(drawer).getByRole("button", {
      name: "Fermer"
    }).querySelector("svg"), within(drawer).getByRole("button", {
      name: "Close drawer example-drawer"
    }).querySelector("svg"), canvasElement.querySelector('[class*="drawer-toggle"] svg')];
    for (const icon of icons) {
      await expect(icon).toHaveAttribute("aria-hidden", "true");
    }
  }
}`,...(X=(J=B.parameters)==null?void 0:J.docs)==null?void 0:X.source}}};var Z,ee,ae;m.parameters={...m.parameters,docs:{...(Z=m.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: responsiveArgs,
  render: renderResponsiveDrawer("Main area next to the panel.", "Drawer panel.")
}`,...(ae=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,re,ne;C.parameters={...C.parameters,docs:{...(te=C.parameters)==null?void 0:te.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...responsiveArgs,
    onClickPrimaryButton: fn(),
    onClickSecondaryButton: fn()
  },
  render: renderResponsiveDrawer(longText.slice(0, 900), longText.slice(0, 1200)),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open drawer"
    }));
    const drawer = await canvas.findByRole("region", {
      name: "Responsive Drawer"
    });
    await expect(drawer).toHaveAttribute("data-position", "responsive");
    await expect(drawer).toHaveAttribute("data-open", "true");
    await userEvent.click(within(drawer).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onClickSecondaryButton).toHaveBeenCalled();
    await expect(drawer).toHaveAttribute("data-open", "true");
    await userEvent.click(within(drawer).getByRole("button", {
      name: "Confirm"
    }));
    await expect(args.onClickPrimaryButton).toHaveBeenCalled();
    await waitFor(() => expect(drawer).toHaveAttribute("data-open", "false"));
  }
}`,...(ne=(re=C.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var oe,se,ie;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...responsiveArgs,
    isCollapsible: true,
    onClickToggle: fn()
  },
  render: Responsive.render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open drawer responsive-drawer"
    }));
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Close drawer responsive-drawer"
    })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Open drawer responsive-drawer"
    })).toHaveFocus());
    await expect(args.onClickToggle).toHaveBeenCalledTimes(2);
  }
}`,...(ie=(se=x.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};var ce,le,de;w.parameters={...w.parameters,docs:{...(ce=w.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    ...getDefaultArgs(),
    id: "drawer-close-on-escape",
    title: "Close on Escape",
    closeOnEscape: true
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story: "Modal drawer with **closeOnEscape** enabled (spec: close on Esc). Press Escape to dismiss without using the header close control."
      }
    }
  }
}`,...(de=(le=w.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,ue,me;D.parameters={...D.parameters,docs:{...(pe=D.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  ...CloseOnEscape,
  tags: ["autodocs"],
  play: async ({
    canvasElement
  }) => {
    const drawer = await openDrawer(canvasElement);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  }
}`,...(me=(ue=D.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var we,ye,ge;y.parameters={...y.parameters,docs:{...(we=y.parameters)==null?void 0:we.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...getDefaultArgs(),
    id: "drawer-close-on-overlay-click",
    title: "Close on overlay click",
    closeOnOverlayClick: true
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story: "Modal drawer with **closeOnOverlayClick** enabled. Clicking the backdrop (outside the panel) dismisses the drawer. Only applies when **position** is \`modal\`."
      }
    }
  }
}`,...(ge=(ye=y.parameters)==null?void 0:ye.docs)==null?void 0:ge.source}}};var he,ve,be;E.parameters={...E.parameters,docs:{...(he=E.parameters)==null?void 0:he.docs,source:{originalSource:`{
  ...CloseOnOverlayClick,
  tags: ["!autodocs"],
  play: async ({
    canvasElement
  }) => {
    const drawer = await openDrawer(canvasElement);
    await userEvent.click(drawer.previousElementSibling as HTMLElement);
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  }
}`,...(be=(ve=E.parameters)==null?void 0:ve.docs)==null?void 0:be.source}}};var fe,Be,Ce;g.parameters={...g.parameters,docs:{...(fe=g.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    ...getDefaultArgs(),
    id: "drawer-without-footer",
    primaryButtonLabel: undefined,
    secondaryButtonLabel: undefined,
    showFooter: false
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story: "Modal drawer with **showFooter** set to \`false\`. The footer (primary/secondary buttons or custom footer) is not rendered, and neither a primary button label nor a custom footer is required."
      }
    }
  }
}`,...(Ce=(Be=g.parameters)==null?void 0:Be.docs)==null?void 0:Ce.source}}};var xe,De,Ee;k.parameters={...k.parameters,docs:{...(xe=k.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  ...WithoutFooter,
  tags: ["!autodocs"],
  play: async ({
    canvasElement
  }) => {
    const drawer = await openDrawer(canvasElement);
    await expect(within(drawer).queryByRole("button", {
      name: "Confirm"
    })).not.toBeInTheDocument();
    await expect(within(drawer).queryByRole("button", {
      name: "Cancel"
    })).not.toBeInTheDocument();
  }
}`,...(Ee=(De=k.parameters)==null?void 0:De.docs)==null?void 0:Ee.source}}};var ke,Oe,Re;h.parameters={...h.parameters,docs:{...(ke=h.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    ...getDefaultArgs(),
    id: "drawer-without-header",
    title: undefined,
    icon: undefined,
    showHeader: false,
    ariaLabel: "Example drawer"
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story: "Modal drawer with **showHeader** set to \`false\`. The header (title, icon, close control) is not rendered. Provide **ariaLabel** so the drawer keeps an accessible name."
      }
    }
  }
}`,...(Re=(Oe=h.parameters)==null?void 0:Oe.docs)==null?void 0:Re.source}}};var Se,Te,Ie;O.parameters={...O.parameters,docs:{...(Se=O.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  ...WithoutHeader,
  tags: ["!autodocs"],
  play: async ({
    canvasElement
  }) => {
    const drawer = await openDrawer(canvasElement);
    await expect(drawer).toHaveAccessibleName("Example drawer");
    await expect(within(drawer).queryByRole("heading")).not.toBeInTheDocument();
    await expect(within(drawer).queryByTestId("modal-close-button")).not.toBeInTheDocument();
  }
}`,...(Ie=(Te=O.parameters)==null?void 0:Te.docs)==null?void 0:Ie.source}}};var He,Ae,Le;R.parameters={...R.parameters,docs:{...(He=R.parameters)==null?void 0:He.docs,source:{originalSource:`getConfigurationErrorStory({
  id: "drawer-without-header-missing-aria",
  title: undefined,
  icon: undefined,
  showHeader: false
}, DRAWER_MISSING_ACCESSIBLE_NAME_ERROR)`,...(Le=(Ae=R.parameters)==null?void 0:Ae.docs)==null?void 0:Le.source}}};var Me,Fe,qe;S.parameters={...S.parameters,docs:{...(Me=S.parameters)==null?void 0:Me.docs,source:{originalSource:`getConfigurationErrorStory({
  id: "drawer-without-header-or-title",
  title: undefined,
  icon: undefined
}, getDrawerConfigurationIssues({
  ...validConfiguration,
  hasTitle: false
}))`,...(qe=(Fe=S.parameters)==null?void 0:Fe.docs)==null?void 0:qe.source}}};var _e,Pe,We;T.parameters={...T.parameters,docs:{...(_e=T.parameters)==null?void 0:_e.docs,source:{originalSource:`getConfigurationErrorStory({
  id: "drawer-without-footer-or-primary",
  primaryButtonLabel: undefined,
  secondaryButtonLabel: undefined
}, getDrawerConfigurationIssues({
  ...validConfiguration,
  hasPrimaryButtonLabel: false
}))`,...(We=(Pe=T.parameters)==null?void 0:Pe.docs)==null?void 0:We.source}}};var $e,Ne,ze;I.parameters={...I.parameters,docs:{...($e=I.parameters)==null?void 0:$e.docs,source:{originalSource:`getConfigurationErrorStory({
  id: "drawer-without-content"
}, getDrawerConfigurationIssues({
  ...validConfiguration,
  hasDrawerContent: false
}), renderDrawer(""))`,...(ze=(Ne=I.parameters)==null?void 0:Ne.docs)==null?void 0:ze.source}}};var je,Ge,Ke;H.parameters={...H.parameters,docs:{...(je=H.parameters)==null?void 0:je.docs,source:{originalSource:`{
  args: {
    ...getDefaultArgs(),
    closeOnEscape: true,
    id: "custom-header-footer-drawer",
    ariaLabel: "Custom header drawer"
  },
  render: renderDrawer(\`
    <template #header>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%">
        <span style="font-size: 16px; font-weight: bold; font-family: arial">Custom Header</span>
        <IconButton name="close" size="m" aria-label="Close drawer" @click="isOpen = false" />
      </div>
    </template>
    <template #content><span style="\${textStyle}">Body content.</span></template>
    <template #footer>
      <div style="display: flex; justify-content: flex-end; gap: 8px; box-sizing: border-box; width: 100%">
        <Button label="Custom Action" hierarchy="primary" />
      </div>
    </template>
  \`)
}`,...(Ke=(Ge=H.parameters)==null?void 0:Ge.docs)==null?void 0:Ke.source}}};const xa=["Default","ModalBackgroundScreenReaderManualCheck","ModalInteractive","ModalDecorativeIconsInteractive","Responsive","ResponsiveInteractive","ResponsiveCollapsible","CloseOnEscape","CloseOnEscapeInteractive","CloseOnOverlayClick","CloseOnOverlayClickInteractive","WithoutFooter","WithoutFooterInteractive","WithoutHeader","WithoutHeaderInteractive","WithoutHeaderMissingAccessibleName","WithoutHeaderOrTitle","WithoutFooterOrPrimaryButtonLabel","WithoutContent","CustomHeaderFooter"];export{w as CloseOnEscape,D as CloseOnEscapeInteractive,y as CloseOnOverlayClick,E as CloseOnOverlayClickInteractive,H as CustomHeaderFooter,c as Default,b as ModalBackgroundScreenReaderManualCheck,B as ModalDecorativeIconsInteractive,f as ModalInteractive,m as Responsive,x as ResponsiveCollapsible,C as ResponsiveInteractive,I as WithoutContent,g as WithoutFooter,k as WithoutFooterInteractive,T as WithoutFooterOrPrimaryButtonLabel,h as WithoutHeader,O as WithoutHeaderInteractive,R as WithoutHeaderMissingAccessibleName,S as WithoutHeaderOrTitle,xa as __namedExportsOrder,Ca as default};
