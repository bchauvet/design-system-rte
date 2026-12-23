import{d as F,S as z}from"./iframe-DCMQJHlb.js";import{f as U}from"./testing.utils-DWJWtQDP.js";import{_ as Y}from"./NavigationProvider-UhLqBUfU.js";import{_ as K}from"./Link-Cs7nKkTS.js";import"./preload-helper-Dp1pzeXC.js";import"./link.constants-DUMO-jCU.js";import"./Icon-BJYYSaog.js";const{expect:a,userEvent:j}=__STORYBOOK_MODULE_TEST__,ae={title:"Composants/Link/Link",component:K,tags:["autodocs"],argTypes:{subtle:{control:"boolean"},externalLink:{control:"boolean"},reverse:{control:"boolean"}}},k="This is a very long link label that should remain fully readable when the container is narrow or the page is zoomed to 400%",G=F({props:{to:{type:String,required:!0}},setup:(e,{slots:n})=>()=>{var o;return z("a",{href:`#${e.to}`,"data-router-link":e.to},(o=n.default)==null?void 0:o.call(n))}}),r=e=>n=>({components:{Link:K,NavigationProvider:Y},setup:()=>({args:n,MockRouterLink:G}),template:e}),i={args:{label:"Link",href:"#",reverse:!1},play:async({canvas:e})=>{const n=e.getByRole("link",{name:"Link"});a(n.tagName).toBe("A"),a(n).toHaveAttribute("href","#"),a(n).not.toHaveAttribute("target")}},t={args:{label:"Subtle Link",href:"#",subtle:!0},render:r(`
    <div style="display: flex; gap: 8px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `)},s={args:{label:"External Link",href:"#"},render:t.render,play:async({canvas:e})=>{const n=e.getByRole("link",{name:/^External Link ?, ouvre dans un nouvel onglet$/});a(n).toHaveAttribute("target","_blank"),a(n).toHaveAttribute("rel","noopener noreferrer")}},l={tags:["!autodocs"],args:{label:"Link",href:"#",externalLink:!0,ariaLabel:"Documentation"},play:async({canvas:e})=>{a(e.getByRole("link")).toHaveAccessibleName("Documentation, ouvre dans un nouvel onglet")}},c={args:{label:"External Link",href:"#",reverse:!0,subtle:!0},render:r(`
    <div style="display: flex; gap: 8px; background-color: black; padding: 16px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `)},d={args:{label:k,href:"#"},render:r(`
    <div style="max-width: 200px; padding: 8px; border: 1px dashed var(--border-secondary)">
      <p style="margin: 0">Before the link, <Link v-bind="args" /> after the link in running text.</p>
    </div>
  `)},p={args:{label:k,href:"#"},render:r('<Link v-bind="args" style="max-width: 120px" />'),play:async({canvas:e})=>{a(e.getByRole("link").getBoundingClientRect().width).toBeLessThanOrEqual(120),a(e.getByText(k)).toHaveStyle({maxWidth:"120px",textOverflow:"ellipsis"})}},u={tags:["!autodocs"],args:{label:"Link",href:"#"},play:async({canvas:e})=>{await U(),await j.tab(),a(e.getByRole("link")).toHaveFocus()}},m={args:{label:"SPA Link",href:"/dashboard"},render:r(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Link :custom-link-component="MockRouterLink" href="/home" label="SPA Link via customLinkComponent" />
      <NavigationProvider :link-component="MockRouterLink">
        <Link v-bind="args" label="SPA Link via NavigationProvider" />
        <Link href="https://example.com" label="External address" />
      </NavigationProvider>
    </div>
  `),play:async({canvas:e})=>{const n=o=>e.getByRole("link",{name:o});a(n("SPA Link via customLinkComponent")).toHaveAttribute("data-router-link","/home"),a(n("SPA Link via NavigationProvider")).toHaveAttribute("data-router-link","/dashboard"),a(n("External address")).not.toHaveAttribute("data-router-link"),a(n("External address")).toHaveAttribute("href","https://example.com")}};var g,v,b;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(b=(v=i.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var x,L,h;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(h=(L=t.parameters)==null?void 0:L.docs)==null?void 0:h.source}}};var y,f,A;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(A=(f=s.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};var S,B,R;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(R=(B=l.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var E,H,P;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(P=(H=c.parameters)==null?void 0:H.docs)==null?void 0:P.source}}};var T,_,N;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    label: longLabel,
    href: "#"
  },
  render: renderTemplate(\`
    <div style="max-width: 200px; padding: 8px; border: 1px dashed var(--border-secondary)">
      <p style="margin: 0">Before the link, <Link v-bind="args" /> after the link in running text.</p>
    </div>
  \`)
}`,...(N=(_=d.parameters)==null?void 0:_.docs)==null?void 0:N.source}}};var w,C,W;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(W=(C=p.parameters)==null?void 0:C.docs)==null?void 0:W.source}}};var O,M,D;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(D=(M=u.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};var I,$,q;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(q=($=m.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};const te=["Default","Subtle","NotSubtle","ExternalWithAriaLabel","Reverse","LabelWrappingInText","LabelTruncationWithMaxWidth","KeyboardInteraction","WithCustomRouter"];export{i as Default,l as ExternalWithAriaLabel,u as KeyboardInteraction,p as LabelTruncationWithMaxWidth,d as LabelWrappingInText,s as NotSubtle,c as Reverse,t as Subtle,m as WithCustomRouter,te as __namedExportsOrder,ae as default};
