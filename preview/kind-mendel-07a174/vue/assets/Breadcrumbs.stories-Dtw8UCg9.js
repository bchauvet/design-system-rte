import{a as $,b as J,c as Q}from"./keyboard-test.constants-CjCB-RJa.js";import{c as V}from"./mock-router-9KSE73bv.js";import{f as X}from"./testing.utils-DWJWtQDP.js";import{_ as Z}from"./NavigationProvider-BJH_83ko.js";import{R as ee,T as te}from"./Icon-oAHrElHH.js";import{_ as v}from"./Breadcrumbs-A0IvVVEZ.js";import"./keyboard.constants-CQQ7178-.js";import"./iframe-BSBRVPVE.js";import"./preload-helper-Dp1pzeXC.js";import"./link.constants-BIW238oi.js";import"./Badge-zPrvGY8W.js";import"./Dropdown-BZBPiP94.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./DropdownItem-Bo9jPQ9a.js";import"./Checkbox-CZit-umI.js";import"./useContainerAttrs-N38ygdxd.js";import"./Link-Ba5xXKho.js";import"./IconButton-DdqRVi46.js";import"./common-button.constants-_H72tDHq.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";import"./Tooltip-Bk2RiaUI.js";const{expect:n,userEvent:o,waitFor:w,within:r}=__STORYBOOK_MODULE_TEST__,ae=Object.keys(ee),ne=Object.keys(te),Ne={title:"Composants/Breadcrumbs/Breadcrumbs",component:v,tags:["autodocs"],argTypes:{items:{control:"object"},ariaLabel:{control:"text"},breadcrumbItemMaxWidth:{control:"number"},badgeContent:{control:"select",options:["number","icon","empty"]},badgeType:{control:"select",options:["brand","neutral","indicator"]},badgeIcon:{control:"select",options:["",...ae,...ne].sort((t,e)=>t.localeCompare(e))},showBadge:{control:"boolean"},badgeCount:{control:"number"},badgeSize:{control:"select",options:["xs","s","m","l"]}}},y={name:"Afficher les pages masquées"},s=[{label:"Home",link:"/"},{label:"Products",link:"/products"},{label:"Electronics",link:"/products/electronics"},{label:"Smartphones",link:"/products/electronics/smartphones"}],c={args:{items:s}},j=t=>e=>({components:{Breadcrumbs:v,NavigationProvider:Z},setup:()=>({args:e,...V(t)}),template:`
      <NavigationProvider :link-component="RouterLink"><Breadcrumbs v-bind="args" /></NavigationProvider>
      <p v-if="path" data-testid="current-path">{{ path }}</p>
    `}),i={args:{items:s},render:j("")},m={tags:["!autodocs"],args:{items:s},render:j("/products/electronics/smartphones"),play:async({canvasElement:t})=>{const e=r(t),a=e.getByTestId("current-path");await o.click(e.getByRole("link",{name:"Electronics"})),await n(a).toHaveTextContent("/products/electronics"),await o.click(e.getByRole("button",y)),await o.click(await r(document.body).findByRole("menuitem",{name:"Products"})),await n(a.textContent).toBe("/products"),await w(()=>n(r(document.body).queryByRole("menu")).not.toBeInTheDocument())}},u={args:{...c.args},play:async({canvasElement:t})=>{const e=r(t),a=e.getByRole("link",{name:"Smartphones"});await n(a).toHaveAttribute("aria-current","page"),e.getByRole("link",{name:"Home"}).focus(),await o.tab(),await o.tab(),await o.tab(),await n(a).toHaveFocus(),await o.tab({shift:!0}),await n(e.getByRole("link",{name:"Electronics"})).toHaveFocus()}},l={args:{items:s.slice(0,2)},render:t=>({components:{Breadcrumbs:v},setup:()=>({args:t,mockItems:s}),template:`
      <Breadcrumbs v-bind="args" aria-label="Court" />
      <Breadcrumbs :items="mockItems" aria-label="Long" />
    `}),play:async({canvasElement:t})=>{const e=r(t),a=z=>r(e.getByRole("navigation",{name:z}));await n(a("Court").queryByRole("button",y)).not.toBeInTheDocument(),await n(a("Long").getByRole("button",y)).toBeInTheDocument()}},d={args:{...c.args,breadcrumbItemMaxWidth:50},play:async({canvasElement:t})=>{const e=r(t),a=r(document.body);await o.hover(e.getByRole("link",{name:"Smartphones"})),await n(await a.findByRole("tooltip")).toHaveTextContent("Smartphones"),await o.unhover(e.getByRole("link",{name:"Smartphones"})),await w(()=>n(a.queryByRole("tooltip")).not.toBeInTheDocument())}},p={args:{...c.args},render:t=>({components:{Breadcrumbs:v},setup:()=>({args:t}),template:'<Breadcrumbs v-for="count in 4" :key="count" v-bind="args" :items="args.items.slice(0, count)" />'})},g={args:{items:[s[0],{...s[1],badgeContent:"number",badgeCount:5,badgeType:"indicator",showBadge:!0},...s.slice(2)],badgeContent:"empty",badgeCount:5,badgeType:"indicator",showBadge:!0,badgeSize:"xs"}},b={args:{items:[...s,{label:"FancyBrand Phone",link:"/products/electronics/smartphones/fancybrand-phone"}]},play:async({canvasElement:t})=>{X(),await o.tab(),await o.tab();const e=r(t).getByRole("button",y);await n(e).toHaveFocus(),await o.keyboard($),await n(e).toHaveAttribute("aria-expanded","true");const a=await r(document.body).findAllByRole("menuitem");await w(()=>n(a[0]).toHaveFocus()),await o.keyboard(J),await n(a[1]).toHaveFocus(),await o.keyboard(Q),await n(a[0]).toHaveFocus()}};var B,h,E;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    items: mockItems
  }
}`,...(E=(h=c.parameters)==null?void 0:h.docs)==null?void 0:E.source}}};var k,T,R;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    items: mockItems
  },
  render: renderWithRouter("")
}`,...(R=(T=i.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var I,f,x;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: mockItems
  },
  render: renderWithRouter("/products/electronics/smartphones"),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const currentPath = canvas.getByTestId("current-path");
    await userEvent.click(canvas.getByRole("link", {
      name: "Electronics"
    }));
    await expect(currentPath).toHaveTextContent("/products/electronics");
    await userEvent.click(canvas.getByRole("button", MORE_BUTTON));
    await userEvent.click(await within(document.body).findByRole("menuitem", {
      name: "Products"
    }));
    await expect(currentPath.textContent).toBe("/products");
    await waitFor(() => expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument());
  }
}`,...(x=(f=m.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var S,_,N;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const lastLink = canvas.getByRole("link", {
      name: "Smartphones"
    });
    await expect(lastLink).toHaveAttribute("aria-current", "page");
    canvas.getByRole("link", {
      name: "Home"
    }).focus();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(lastLink).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    await expect(canvas.getByRole("link", {
      name: "Electronics"
    })).toHaveFocus();
  }
}`,...(N=(_=u.parameters)==null?void 0:_.docs)==null?void 0:N.source}}};var C,H,O;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    items: mockItems.slice(0, 2)
  },
  render: args => ({
    components: {
      Breadcrumbs
    },
    setup: () => ({
      args,
      mockItems
    }),
    template: \`
      <Breadcrumbs v-bind="args" aria-label="Court" />
      <Breadcrumbs :items="mockItems" aria-label="Long" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const getNavigation = (name: string) => within(canvas.getByRole("navigation", {
      name
    }));
    await expect(getNavigation("Court").queryByRole("button", MORE_BUTTON)).not.toBeInTheDocument();
    await expect(getNavigation("Long").getByRole("button", MORE_BUTTON)).toBeInTheDocument();
  }
}`,...(O=(H=l.parameters)==null?void 0:H.docs)==null?void 0:O.source}}};var D,F,W;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    breadcrumbItemMaxWidth: 50
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.hover(canvas.getByRole("link", {
      name: "Smartphones"
    }));
    await expect(await body.findByRole("tooltip")).toHaveTextContent("Smartphones");
    await userEvent.unhover(canvas.getByRole("link", {
      name: "Smartphones"
    }));
    await waitFor(() => expect(body.queryByRole("tooltip")).not.toBeInTheDocument());
  }
}`,...(W=(F=d.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var M,P,K;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Breadcrumbs
    },
    setup: () => ({
      args
    }),
    template: \`<Breadcrumbs v-for="count in 4" :key="count" v-bind="args" :items="args.items.slice(0, count)" />\`
  })
}`,...(K=(P=p.parameters)==null?void 0:P.docs)==null?void 0:K.source}}};var L,U,q;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    items: [mockItems[0], {
      ...mockItems[1],
      badgeContent: "number",
      badgeCount: 5,
      badgeType: "indicator",
      showBadge: true
    }, ...mockItems.slice(2)],
    badgeContent: "empty",
    badgeCount: 5,
    badgeType: "indicator",
    showBadge: true,
    badgeSize: "xs"
  }
}`,...(q=(U=g.parameters)==null?void 0:U.docs)==null?void 0:q.source}}};var A,Y,G;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    items: [...mockItems, {
      label: "FancyBrand Phone",
      link: "/products/electronics/smartphones/fancybrand-phone"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.tab();
    const moreButton = within(canvasElement).getByRole("button", MORE_BUTTON);
    await expect(moreButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(moreButton).toHaveAttribute("aria-expanded", "true");
    const items = await within(document.body).findAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();
  }
}`,...(G=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};const Ce=["Default","WithCustomRouter","SpaNavigation","KeyboardNavigation","Truncated","MaxWidthBreadcrumbItem","MultipleElements","WithBadge","KeyboardNavigationWithDropdown"];export{c as Default,u as KeyboardNavigation,b as KeyboardNavigationWithDropdown,d as MaxWidthBreadcrumbItem,p as MultipleElements,m as SpaNavigation,l as Truncated,g as WithBadge,i as WithCustomRouter,Ce as __namedExportsOrder,Ne as default};
