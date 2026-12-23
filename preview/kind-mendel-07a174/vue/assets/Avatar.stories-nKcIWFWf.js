import{T as _e,a as ke}from"./keyboard-test.constants-CjCB-RJa.js";import{f as Ne,e as Ue}from"./testing.utils-DWJWtQDP.js";import{_ as xe}from"./Avatar-DFM_5Tpc.js";import"./keyboard.constants-CQQ7178-.js";import"./iframe-BycyvtMk.js";import"./preload-helper-Dp1pzeXC.js";import"./Icon-CpCh9Xrb.js";const B=""+new URL("company-DIHmOpWw.png",import.meta.url).href,Ie=""+new URL("user-DQfQ3zZ6.png",import.meta.url).href,{expect:c,fn:he,userEvent:d}=__STORYBOOK_MODULE_TEST__,Ce=[120,96,72,64,56,48,40,36,32,28,24],He={title:"Composants/Avatar/Avatar",component:xe,tags:["autodocs"],argTypes:{decorativeColor:{control:"select",options:["neutral","bleu-iceberg","vert-foret","violet","bleu-rte","bleu-digital","marine","bleu-petrole","bleu-cyan","vert","vert-indications","vert-digital","jaune","jaune-ocre","jaune-indications","saumon","rose-digital","fuschia","rouge-indication","taupe"]},colorType:{control:"select",options:["neutral","brand","decorative"]},type:{control:"select",options:["user","entity"]},layout:{control:"select",options:["image","icon","initials"]},status:{control:"select",options:["available","away","busy","offline","unknown"]},size:{control:"select",options:Ce},initials:{control:"text"}}},w="display: flex; gap: 8px; flex-wrap: wrap; align-items: center",s=a=>i=>({components:{Avatar:xe},setup:()=>({args:i,sizeOptions:Ce,img:Ie,logo:B}),template:a}),o=(...a)=>s(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <div v-for="layout in ${JSON.stringify(a).replace(/"/g,"'")}" :key="layout" style="${w}">
        <Avatar
          v-for="size in sizeOptions"
          :key="size"
          v-bind="args"
          :size="size"
          :layout="layout"
          initials="MB"
        />
      </div>
    </div>
  `),e={args:{imgSrc:Ie,alt:"Avatar of Jane Doe",size:64,colorType:"neutral",type:"user",layout:"image",status:"available"},play:async({canvas:a,canvasElement:i})=>{const l=a.getByAltText("Avatar of Jane Doe");c(l).toBeVisible(),c(i.querySelector("button")).not.toBeInTheDocument()}},p={args:{...e.args,layout:"icon"},render:s(`
    <div style="${w}">
      <Avatar v-bind="args" type="user" />
      <Avatar v-bind="args" type="entity" />
    </div>
  `)},r={args:{...e.args,layout:"initials",initials:"MB"}},u={tags:["!autodocs"],args:{layout:"initials",initials:"ABC"},render:s('<Avatar v-bind="args" data-testid="avatar" />'),beforeEach:Ue("Avatar with 'initials' layout"),play:async({canvas:a})=>{c(a.queryByTestId("avatar")).not.toBeInTheDocument()}},g={args:{...e.args},render:s(`
    <div style="${w}">
      <Avatar v-for="size in sizeOptions" :key="size" v-bind="args" :size="size" />
    </div>
  `)},m={args:{...e.args,type:"entity",imgSrc:B}},y={args:{...r.args,type:"user"}},v={args:{...r.args,colorType:"neutral"}},f={args:{...r.args,colorType:"brand"}},b={args:{...r.args,colorType:"decorative",decorativeColor:"violet"}},t={args:{...e.args,type:"user",colorType:"neutral"},render:o("image","icon","initials")},T={args:{...t.args,colorType:"brand"},render:o("icon","initials")},S={args:{...t.args,colorType:"decorative",decorativeColor:"violet"},render:o("icon","initials")},n={args:{...e.args,type:"entity",imgSrc:B,alt:"Company Logo"},render:o("image","icon","initials")},A={args:{...n.args,colorType:"brand"},render:o("icon","initials")},E={args:{...n.args,colorType:"decorative",decorativeColor:"violet"},render:o("icon","initials")},z={args:{...e.args},render:s(`
    <div style="display: flex; flex-direction: row; gap: 16px">
      <Avatar v-bind="args" status="available" />
      <Avatar v-bind="args" layout="icon" status="busy" />
      <Avatar v-bind="args" layout="initials" initials="MB" status="away" />
      <Avatar v-bind="args" :img-src="logo" type="entity" status="offline" />
      <Avatar v-bind="args" layout="icon" type="entity" status="unknown" />
    </div>
  `)},D={tags:["!autodocs"],args:{...e.args,size:120,onClick:he()},render:s('<Avatar v-bind="args" aria-label="Profile of Jane Doe" />'),play:async({canvas:a,args:i})=>{const l=a.getByRole("button",{name:"Profile of Jane Doe"});await Ne(),await d.tab(),c(l).toHaveFocus(),await d.keyboard(_e),await d.keyboard(ke),await d.click(l),c(i.onClick).toHaveBeenCalledTimes(3)}};var x,I,C;e.parameters={...e.parameters,docs:{...(x=e.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    imgSrc: img,
    alt: "Avatar of Jane Doe",
    size: 64,
    colorType: "neutral",
    type: "user",
    layout: "image",
    status: "available"
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    const image = canvas.getByAltText("Avatar of Jane Doe");
    expect(image).toBeVisible();
    expect(canvasElement.querySelector("button")).not.toBeInTheDocument();
  }
}`,...(C=(I=e.parameters)==null?void 0:I.docs)==null?void 0:C.source}}};var _,k,N;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    layout: "icon"
  },
  render: renderTemplate(\`
    <div style="\${rowStyle}">
      <Avatar v-bind="args" type="user" />
      <Avatar v-bind="args" type="entity" />
    </div>
  \`)
}`,...(N=(k=p.parameters)==null?void 0:k.docs)==null?void 0:N.source}}};var U,h,O;r.parameters={...r.parameters,docs:{...(U=r.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    layout: "initials",
    initials: "MB"
  }
}`,...(O=(h=r.parameters)==null?void 0:h.docs)==null?void 0:O.source}}};var J,L,R;u.parameters={...u.parameters,docs:{...(J=u.parameters)==null?void 0:J.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    layout: "initials",
    initials: "ABC"
  },
  render: renderTemplate(\`<Avatar v-bind="args" data-testid="avatar" />\`),
  beforeEach: expectLogWarn("Avatar with 'initials' layout"),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByTestId("avatar")).not.toBeInTheDocument();
  }
}`,...(R=(L=u.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var M,P,$;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="\${rowStyle}">
      <Avatar v-for="size in sizeOptions" :key="size" v-bind="args" :size="size" />
    </div>
  \`)
}`,...($=(P=g.parameters)==null?void 0:P.docs)==null?void 0:$.source}}};var H,K,Y;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "entity",
    imgSrc: logo
  }
}`,...(Y=(K=m.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var q,G,j;y.parameters={...y.parameters,docs:{...(q=y.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...Initials.args,
    type: "user"
  }
}`,...(j=(G=y.parameters)==null?void 0:G.docs)==null?void 0:j.source}}};var W,F,Q;v.parameters={...v.parameters,docs:{...(W=v.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Initials.args,
    colorType: "neutral"
  }
}`,...(Q=(F=v.parameters)==null?void 0:F.docs)==null?void 0:Q.source}}};var V,Z,X;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Initials.args,
    colorType: "brand"
  }
}`,...(X=(Z=f.parameters)==null?void 0:Z.docs)==null?void 0:X.source}}};var ee,ae,re;b.parameters={...b.parameters,docs:{...(ee=b.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    ...Initials.args,
    colorType: "decorative",
    decorativeColor: "violet"
  }
}`,...(re=(ae=b.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var te,ne,se;t.parameters={...t.parameters,docs:{...(te=t.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "user",
    colorType: "neutral"
  },
  render: renderAllSizes("image", "icon", "initials")
}`,...(se=(ne=t.parameters)==null?void 0:ne.docs)==null?void 0:se.source}}};var oe,ie,ce;T.parameters={...T.parameters,docs:{...(oe=T.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    ...UserNeutral.args,
    colorType: "brand"
  },
  render: renderAllSizes("icon", "initials")
}`,...(ce=(ie=T.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var le,de,pe;S.parameters={...S.parameters,docs:{...(le=S.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    ...UserNeutral.args,
    colorType: "decorative",
    decorativeColor: "violet"
  },
  render: renderAllSizes("icon", "initials")
}`,...(pe=(de=S.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var ue,ge,me;n.parameters={...n.parameters,docs:{...(ue=n.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "entity",
    imgSrc: logo,
    alt: "Company Logo"
  },
  render: renderAllSizes("image", "icon", "initials")
}`,...(me=(ge=n.parameters)==null?void 0:ge.docs)==null?void 0:me.source}}};var ye,ve,fe;A.parameters={...A.parameters,docs:{...(ye=A.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...EntityNeutral.args,
    colorType: "brand"
  },
  render: renderAllSizes("icon", "initials")
}`,...(fe=(ve=A.parameters)==null?void 0:ve.docs)==null?void 0:fe.source}}};var be,Te,Se;E.parameters={...E.parameters,docs:{...(be=E.parameters)==null?void 0:be.docs,source:{originalSource:`{
  args: {
    ...EntityNeutral.args,
    colorType: "decorative",
    decorativeColor: "violet"
  },
  render: renderAllSizes("icon", "initials")
}`,...(Se=(Te=E.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var Ae,Ee,ze;z.parameters={...z.parameters,docs:{...(Ae=z.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: row; gap: 16px">
      <Avatar v-bind="args" status="available" />
      <Avatar v-bind="args" layout="icon" status="busy" />
      <Avatar v-bind="args" layout="initials" initials="MB" status="away" />
      <Avatar v-bind="args" :img-src="logo" type="entity" status="offline" />
      <Avatar v-bind="args" layout="icon" type="entity" status="unknown" />
    </div>
  \`)
}`,...(ze=(Ee=z.parameters)==null?void 0:Ee.docs)==null?void 0:ze.source}}};var De,Be,we;D.parameters={...D.parameters,docs:{...(De=D.parameters)==null?void 0:De.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    size: 120,
    onClick: fn()
  },
  render: renderTemplate(\`<Avatar v-bind="args" aria-label="Profile of Jane Doe" />\`),
  play: async ({
    canvas,
    args
  }) => {
    const avatar = canvas.getByRole("button", {
      name: "Profile of Jane Doe"
    });
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(avatar).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.click(avatar);
    expect(args.onClick).toHaveBeenCalledTimes(3);
  }
}`,...(we=(Be=D.parameters)==null?void 0:Be.docs)==null?void 0:we.source}}};const Ke=["Default","Icon","Initials","InvalidInitials","Sizes","Entity","User","Neutral","Brand","Decorative","UserNeutral","UserBrand","UserDecorative","EntityNeutral","EntityBrand","EntityDecorative","Status","Interactive"];export{f as Brand,b as Decorative,e as Default,m as Entity,A as EntityBrand,E as EntityDecorative,n as EntityNeutral,p as Icon,r as Initials,D as Interactive,u as InvalidInitials,v as Neutral,g as Sizes,z as Status,y as User,T as UserBrand,S as UserDecorative,t as UserNeutral,Ke as __namedExportsOrder,He as default};
