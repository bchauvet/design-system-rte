import{d as K,s as V,C as z,e as G,D as U}from"./iframe-DxZWB-QX.js";import{f as Y}from"./testing.utils-DSRoPoQN.js";import{N as J,_ as $}from"./Link-DXpn6vMt.js";import"./preload-helper-Dp1pzeXC.js";import"./Icon-CK8aN8m3.js";const F=K({__name:"NavigationProvider",props:{linkComponent:{type:[Object,Function,String],default:"a"}},setup(e){return z(J,G(()=>e.linkComponent)),(n,a)=>V(n.$slots,"default")}});F.__docgenInfo={exportName:"default",displayName:"NavigationProvider",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"linkComponent",global:!1,description:"Link component of the router, such as RouterLink. It receives the address in its `to` prop.",tags:[],required:!1,type:"LinkComponent",declarations:[],schema:{kind:"enum",type:"LinkComponent",schema:["string",{kind:"object",type:"ComponentOptions<any, any, any, ComputedOptions, MethodOptions, any, any, any, string, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>"},{kind:"event",type:'(props: any, ctx: Omit<{ attrs: Attrs; slots: Readonly<InternalSlots>; emit: (event: string, ...args: any[]) => void; expose: <Exposed extends Record<string, any> = Record<string, any>>(exposed?: Exposed) => void; }, "expose">): any'},{kind:"object",type:"ComponentPublicInstanceConstructor<any, any, any, any, ComputedOptions, MethodOptions>"}]},default:'"a"'}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"linkComponent",type:"LinkComponent",description:"Link component of the router, such as RouterLink. It receives the address in its `to` prop.",declarations:[],schema:{kind:"enum",type:"LinkComponent",schema:["string",{kind:"object",type:"ComponentOptions<any, any, any, ComputedOptions, MethodOptions, any, any, any, string, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>"},{kind:"event",type:'(props: any, ctx: Omit<{ attrs: Attrs; slots: Readonly<InternalSlots>; emit: (event: string, ...args: any[]) => void; expose: <Exposed extends Record<string, any> = Record<string, any>>(exposed?: Exposed) => void; }, "expose">): any'},{kind:"object",type:"ComponentPublicInstanceConstructor<any, any, any, any, ComputedOptions, MethodOptions>"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/provider/NavigationProvider.vue"};const{expect:t,userEvent:Q}=__STORYBOOK_MODULE_TEST__,re={title:"Composants/Link/Link",component:$,tags:["autodocs"],argTypes:{subtle:{control:"boolean"},externalLink:{control:"boolean"},reverse:{control:"boolean"}}},g="This is a very long link label that should remain fully readable when the container is narrow or the page is zoomed to 400%",X=K({props:{to:{type:String,required:!0}},setup:(e,{slots:n})=>()=>{var a;return U("a",{href:`#${e.to}`,"data-router-link":e.to},(a=n.default)==null?void 0:a.call(n))}}),o=e=>n=>({components:{Link:$,NavigationProvider:F},setup:()=>({args:n,MockRouterLink:X}),template:e}),s={args:{label:"Link",href:"#",reverse:!1},play:async({canvas:e})=>{const n=e.getByRole("link",{name:"Link"});t(n.tagName).toBe("A"),t(n).toHaveAttribute("href","#"),t(n).not.toHaveAttribute("target")}},r={args:{label:"Subtle Link",href:"#",subtle:!0},render:o(`
    <div style="display: flex; gap: 8px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `)},i={args:{label:"External Link",href:"#"},render:r.render,play:async({canvas:e})=>{const n=e.getByRole("link",{name:/^External Link ?, ouvre dans un nouvel onglet$/});t(n).toHaveAttribute("target","_blank"),t(n).toHaveAttribute("rel","noopener noreferrer")}},l={tags:["!autodocs"],args:{label:"Link",href:"#",externalLink:!0,ariaLabel:"Documentation"},play:async({canvas:e})=>{t(e.getByRole("link")).toHaveAccessibleName("Documentation, ouvre dans un nouvel onglet")}},d={args:{label:"External Link",href:"#",reverse:!0,subtle:!0},render:o(`
    <div style="display: flex; gap: 8px; background-color: black; padding: 16px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `)},p={args:{label:g,href:"#"},render:o(`
    <div style="max-width: 200px; padding: 8px; border: 1px dashed var(--border-secondary)">
      <p style="margin: 0">Before the link, <Link v-bind="args" /> after the link in running text.</p>
    </div>
  `)},c={args:{label:g,href:"#"},render:o('<Link v-bind="args" style="max-width: 120px" />'),play:async({canvas:e})=>{t(e.getByRole("link").getBoundingClientRect().width).toBeLessThanOrEqual(120),t(e.getByText(g)).toHaveStyle({maxWidth:"120px",textOverflow:"ellipsis"})}},u={tags:["!autodocs"],args:{label:"Link",href:"#"},play:async({canvas:e})=>{await Y(),await Q.tab(),t(e.getByRole("link")).toHaveFocus()}},m={args:{label:"SPA Link",href:"/dashboard"},render:o(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Link :custom-link-component="MockRouterLink" href="/home" label="SPA Link via customLinkComponent" />
      <NavigationProvider :link-component="MockRouterLink">
        <Link v-bind="args" label="SPA Link via NavigationProvider" />
        <Link href="https://example.com" label="External address" />
      </NavigationProvider>
    </div>
  `),play:async({canvas:e})=>{const n=a=>e.getByRole("link",{name:a});t(n("SPA Link via customLinkComponent")).toHaveAttribute("data-router-link","/home"),t(n("SPA Link via NavigationProvider")).toHaveAttribute("data-router-link","/dashboard"),t(n("External address")).not.toHaveAttribute("data-router-link"),t(n("External address")).toHaveAttribute("href","https://example.com")}};var k,y,v;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: "Link",
    href: "#",
    reverse: false
  },
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole("link", {
      name: "Link"
    });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#");
    expect(link).not.toHaveAttribute("target");
  }
}`,...(v=(y=s.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var b,x,h;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Subtle Link",
    href: "#",
    subtle: true
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  \`)
}`,...(h=(x=r.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var L,f,C;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: "External Link",
    href: "#"
  },
  render: Subtle.render,
  play: async ({
    canvas
  }) => {
    const externalLink = canvas.getByRole("link", {
      name: /^External Link ?, ouvre dans un nouvel onglet$/
    });
    expect(externalLink).toHaveAttribute("target", "_blank");
    expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");
  }
}`,...(C=(f=i.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var A,R,S;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    label: "Link",
    href: "#",
    externalLink: true,
    ariaLabel: "Documentation"
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("link")).toHaveAccessibleName("Documentation, ouvre dans un nouvel onglet");
  }
}`,...(S=(R=l.parameters)==null?void 0:R.docs)==null?void 0:S.source}}};var P,E,O;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: "External Link",
    href: "#",
    reverse: true,
    subtle: true
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 8px; background-color: black; padding: 16px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  \`)
}`,...(O=(E=d.parameters)==null?void 0:E.docs)==null?void 0:O.source}}};var N,B,_;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    label: longLabel,
    href: "#"
  },
  render: renderTemplate(\`
    <div style="max-width: 200px; padding: 8px; border: 1px dashed var(--border-secondary)">
      <p style="margin: 0">Before the link, <Link v-bind="args" /> after the link in running text.</p>
    </div>
  \`)
}`,...(_=(B=p.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var H,T,w;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    label: longLabel,
    href: "#"
  },
  render: renderTemplate(\`<Link v-bind="args" style="max-width: 120px" />\`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("link").getBoundingClientRect().width).toBeLessThanOrEqual(120);
    expect(canvas.getByText(longLabel)).toHaveStyle({
      maxWidth: "120px",
      textOverflow: "ellipsis"
    });
  }
}`,...(w=(T=c.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var I,M,W;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    label: "Link",
    href: "#"
  },
  play: async ({
    canvas
  }) => {
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(canvas.getByRole("link")).toHaveFocus();
  }
}`,...(W=(M=u.parameters)==null?void 0:M.docs)==null?void 0:W.source}}};var q,D,j;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: "SPA Link",
    href: "/dashboard"
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Link :custom-link-component="MockRouterLink" href="/home" label="SPA Link via customLinkComponent" />
      <NavigationProvider :link-component="MockRouterLink">
        <Link v-bind="args" label="SPA Link via NavigationProvider" />
        <Link href="https://example.com" label="External address" />
      </NavigationProvider>
    </div>
  \`),
  play: async ({
    canvas
  }) => {
    const getLink = (name: string) => canvas.getByRole("link", {
      name
    });
    expect(getLink("SPA Link via customLinkComponent")).toHaveAttribute("data-router-link", "/home");
    expect(getLink("SPA Link via NavigationProvider")).toHaveAttribute("data-router-link", "/dashboard");
    expect(getLink("External address")).not.toHaveAttribute("data-router-link");
    expect(getLink("External address")).toHaveAttribute("href", "https://example.com");
  }
}`,...(j=(D=m.parameters)==null?void 0:D.docs)==null?void 0:j.source}}};const oe=["Default","Subtle","NotSubtle","ExternalWithAriaLabel","Reverse","LabelWrappingInText","LabelTruncationWithMaxWidth","KeyboardInteraction","WithCustomRouter"];export{s as Default,l as ExternalWithAriaLabel,u as KeyboardInteraction,c as LabelTruncationWithMaxWidth,p as LabelWrappingInText,i as NotSubtle,d as Reverse,r as Subtle,m as WithCustomRouter,oe as __namedExportsOrder,re as default};
