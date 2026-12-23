import{f as K}from"./testing.utils-DWJWtQDP.js";import{_ as k}from"./Tooltip-DKhWJquz.js";import"./iframe-BycyvtMk.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-D_JuK1wQ.js";import"./dom.constants-mb_MuKEi.js";import"./keyboard.constants-CQQ7178-.js";import"./useAnimatedMount-DikmK8EA.js";import"./Overlay-BMYPA-sA.js";const{expect:o,userEvent:r,waitFor:T,within:a}=__STORYBOOK_MODULE_TEST__,V={template:`
    <span
      style="text-decoration: underline; text-decoration-color: #BF4C00; text-decoration-thickness: 2px; text-underline-offset: 4px; color: #BF4C00; font-weight: bold"
      >Hover Me!</span
    >
  `},Z={title:"Composants/Tooltip",component:k,tags:["autodocs"],argTypes:{position:{control:"select",options:["auto","top","bottom","left","right"]},alignment:{control:"select",options:["start","center","end"]},label:{control:"text"},arrow:{control:"boolean"}},args:{label:"Tooltip Text",position:"top",alignment:"center",arrow:!0},parameters:{layout:"centered"}},i=n=>t=>({components:{Tooltip:k,HoverMe:V},setup:()=>({args:t}),template:n}),e={args:{label:"Tooltip"},render:i('<Tooltip v-bind="args"><HoverMe /></Tooltip>')},l={args:e.args,render:i(`
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
      <Tooltip v-bind="args" position="top"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="bottom"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="left"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="right"><HoverMe /></Tooltip>
    </div>
  `)},p={args:e.args,render:i(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" alignment="start"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="center"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="end"><HoverMe /></Tooltip>
    </div>
  `)},d={args:e.args,render:i(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" arrow><HoverMe /></Tooltip>
      <Tooltip v-bind="args" :arrow="false"><HoverMe /></Tooltip>
    </div>
  `)},c={args:e.args,render:i(`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">
      <div
        style="display: flex; align-items: flex-start; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: flex-end; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
    </div>
  `)},g={args:e.args,render:i('<div style="display: flex; gap: 8px"><Tooltip v-bind="args"><HoverMe /></Tooltip></div>'),play:async({canvasElement:n})=>{const t=a(n).getByText("Hover Me!").parentElement;K(),await r.tab();const s=await a(document.body).findByRole("tooltip");await o(t).toHaveFocus(),await T(()=>o(s).toBeVisible()),await o(t).toHaveAccessibleDescription("Tooltip"),await r.keyboard("{Escape}"),await T(()=>o(s).not.toBeInTheDocument()),await o(t).toHaveFocus(),await o(t).not.toHaveAttribute("aria-describedby")}},v={tags:["!autodocs"],args:e.args,render:i(`
    <Tooltip v-bind="args" :should-focus-trigger="false"><button type="button">Enregistrer</button></Tooltip>
  `),play:async({canvasElement:n})=>{const t=a(n).getByRole("button");await r.hover(t),await T(()=>o(t).toHaveAccessibleDescription("Tooltip")),await r.unhover(t),await T(()=>o(a(document.body).queryByRole("tooltip")).not.toBeInTheDocument()),await o(t).not.toHaveAttribute("aria-describedby")}},u={tags:["!autodocs"],args:e.args,render:i(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" show-on-ellipsis><div>Court</div></Tooltip>
      <Tooltip v-bind="args" show-on-ellipsis>
        <div style="width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">Un texte trop long</div>
      </Tooltip>
    </div>
  `),play:async({canvasElement:n})=>{const t=a(n),s=a(document.body);await r.hover(t.getByText("Court")),await o(s.queryByRole("tooltip")).not.toBeInTheDocument(),await r.hover(t.getByText("Un texte trop long")),await o(await s.findByRole("tooltip")).toBeInTheDocument()}};var x,m,y;e.parameters={...e.parameters,docs:{...(x=e.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: "Tooltip"
  },
  render: renderTooltips(\`<Tooltip v-bind="args"><HoverMe /></Tooltip>\`)
}`,...(y=(m=e.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var b,w,f;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: Default.args,
  render: renderTooltips(\`
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
      <Tooltip v-bind="args" position="top"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="bottom"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="left"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="right"><HoverMe /></Tooltip>
    </div>
  \`)
}`,...(f=(w=l.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};var h,H,M;p.parameters={...p.parameters,docs:{...(h=p.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: Default.args,
  render: renderTooltips(\`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" alignment="start"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="center"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="end"><HoverMe /></Tooltip>
    </div>
  \`)
}`,...(M=(H=p.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var B,E,D;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: Default.args,
  render: renderTooltips(\`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" arrow><HoverMe /></Tooltip>
      <Tooltip v-bind="args" :arrow="false"><HoverMe /></Tooltip>
    </div>
  \`)
}`,...(D=(E=d.parameters)==null?void 0:E.docs)==null?void 0:D.source}}};var A,F,S;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: Default.args,
  render: renderTooltips(\`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">
      <div
        style="display: flex; align-items: flex-start; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: flex-end; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
    </div>
  \`)
}`,...(S=(F=c.parameters)==null?void 0:F.docs)==null?void 0:S.source}}};var C,R,_;g.parameters={...g.parameters,docs:{...(C=g.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: Default.args,
  render: renderTooltips(\`<div style="display: flex; gap: 8px"><Tooltip v-bind="args"><HoverMe /></Tooltip></div>\`),
  play: async ({
    canvasElement
  }) => {
    const tooltipTrigger = within(canvasElement).getByText("Hover Me!").parentElement;
    focusElementBeforeComponent();
    await userEvent.tab();
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltipTrigger).toHaveFocus();
    await waitFor(() => expect(tooltip).toBeVisible());
    await expect(tooltipTrigger).toHaveAccessibleDescription("Tooltip");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip).not.toBeInTheDocument());
    await expect(tooltipTrigger).toHaveFocus();
    await expect(tooltipTrigger).not.toHaveAttribute("aria-describedby");
  }
}`,...(_=(R=g.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var I,j,O;v.parameters={...v.parameters,docs:{...(I=v.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: Default.args,
  render: renderTooltips(\`
    <Tooltip v-bind="args" :should-focus-trigger="false"><button type="button">Enregistrer</button></Tooltip>
  \`),
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.hover(button);
    await waitFor(() => expect(button).toHaveAccessibleDescription("Tooltip"));
    await userEvent.unhover(button);
    await waitFor(() => expect(within(document.body).queryByRole("tooltip")).not.toBeInTheDocument());
    await expect(button).not.toHaveAttribute("aria-describedby");
  }
}`,...(O=(j=v.parameters)==null?void 0:j.docs)==null?void 0:O.source}}};var U,q,P;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: Default.args,
  render: renderTooltips(\`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" show-on-ellipsis><div>Court</div></Tooltip>
      <Tooltip v-bind="args" show-on-ellipsis>
        <div style="width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">Un texte trop long</div>
      </Tooltip>
    </div>
  \`),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.hover(canvas.getByText("Court"));
    await expect(body.queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.hover(canvas.getByText("Un texte trop long"));
    await expect(await body.findByRole("tooltip")).toBeInTheDocument();
  }
}`,...(P=(q=u.parameters)==null?void 0:q.docs)==null?void 0:P.source}}};const $=["Default","Position","Alignment","Arrow","AutoPlacement","KeyboardInteraction","FocusableContent","ShowOnEllipsis"];export{p as Alignment,d as Arrow,c as AutoPlacement,e as Default,v as FocusableContent,g as KeyboardInteraction,l as Position,u as ShowOnEllipsis,$ as __namedExportsOrder,Z as default};
