import{a as $,e as tt}from"./keyboard-test.constants-CjCB-RJa.js";import{p as X}from"./iframe-BSBRVPVE.js";import{f as et,b as ot,a as nt}from"./testing.utils-DWJWtQDP.js";import{_ as s}from"./Popover-8UN1plvu.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-CbjEAEfS.js";import"./log-handlers-Hz0GUguM.js";import"./useAnimatedMount-C_5MEDrE.js";import"./useEscapeKey-DT2gY6vS.js";import"./useFocusTrap-B4vu1Zzn.js";import"./dom.constants-mb_MuKEi.js";import"./Button-CTGapXRt.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./Icon-oAHrElHH.js";import"./button-badge-DjENpC8z.js";import"./Overlay-BY-qsF3A.js";const{expect:o,userEvent:n,waitFor:i,within:a}=__STORYBOOK_MODULE_TEST__,Bt={title:"Composants/Popover",component:s,tags:["autodocs"],argTypes:{position:{control:"select",options:["auto","top","bottom","left","right"],description:"Position of the popover relative to trigger"},alignment:{control:"select",options:["start","center","end"],description:"Alignment of the popover"},arrow:{control:"boolean",description:"Whether to show the arrow"},title:{control:"text",description:"Title of the popover"},content:{control:"text",description:"Content of the popover"},primaryButtonLabel:{control:"text",description:"Label for the primary button"},secondaryButtonLabel:{control:"text",description:"Label for the secondary button"},triggerStyles:{table:{disable:!0}}},parameters:{layout:"centered"}},c=t=>e=>({components:{Popover:s},setup:()=>({args:e,triggerLabel:t}),template:'<Popover v-bind="args"><button>{{ triggerLabel }}</button></Popover>'}),p={args:{position:"auto",arrow:!0,title:"Popover Title",content:"Informations complémentaires.",primaryButtonLabel:"Fermer"},render:c("Afficher les informations")},Z={position:"bottom",alignment:"start",arrow:!0,title:"Confirm Action",content:"Are you sure you want to proceed with this action? This cannot be undone.",primaryButtonLabel:"Confirm",secondaryButtonLabel:"Cancel"},l={args:Z,render:c("Open Confirmation")},m={args:{arrow:!0,alignment:"center",title:"Popover position",content:"This popover demonstrates a position.",primaryButtonLabel:"Close"},render:t=>({components:{Popover:s},setup:()=>({args:t}),template:`
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" position="top"><button>Top</button></Popover>
        <Popover v-bind="args" position="bottom"><button>Bottom</button></Popover>
        <Popover v-bind="args" position="right"><button>Right</button></Popover>
        <Popover v-bind="args" position="left"><button>Left</button></Popover>
      </div>
    `})},d={args:{position:"bottom",arrow:!0,title:"Popover alignment",content:"This popover demonstrates an alignment.",primaryButtonLabel:"Close"},render:t=>({components:{Popover:s},setup:()=>({args:t}),template:`
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" alignment="start"><button>Start</button></Popover>
        <Popover v-bind="args" alignment="center"><button>Center</button></Popover>
        <Popover v-bind="args" alignment="end"><button>End</button></Popover>
      </div>
    `})},v={args:Z,render:t=>({components:{Popover:s},setup:()=>({args:t,message:X("Aucune action sélectionnée.")}),template:`
      <div>
        <Popover
          v-bind="args"
          @click-primary-button="message = 'Action confirmée.'"
          @click-secondary-button="message = 'Action annulée.'"
        >
          <button>Open Confirmation</button>
        </Popover>
        <p>{{ message }}</p>
      </div>
    `}),play:async({canvasElement:t})=>{const e=a(t),r=e.getByRole("button",{name:"Open Confirmation"});await n.click(r);const u=await a(document.body).findByRole("dialog",{name:"Confirm Action"});await n.click(a(u).getByRole("button",{name:"Confirm"})),await o(e.getByText("Action confirmée.")).toBeInTheDocument(),await i(()=>o(u).not.toBeInTheDocument()),await i(()=>o(r).toHaveFocus())}},g={args:{position:"top",alignment:"center",arrow:!0,ariaLabel:"Informations complémentaires",content:"This popover has no title, just content and a close button.",primaryButtonLabel:"Got it"},render:c("Show Info")},b={args:{position:"right",alignment:"start",arrow:!1,title:"No Arrow",content:"This popover is displayed without an arrow pointer.",primaryButtonLabel:"Close"},render:c("Open Without Arrow")},w={tags:["!autodocs"],args:{position:"auto",arrow:!0,title:"Popover Title",content:"Le Popover est un composant de type superposition (overlay), qui apparaît au clic, au focus ou au survol d'un élément déclencheur (trigger). Il est utilisé pour afficher un contenu contextuel enrichi : aide, options, actions complémentaires…",primaryButtonLabel:"Close",secondaryButtonLabel:"Cancel"},render:c("Open Popover"),play:async({canvasElement:t})=>{et(),await n.tab(),await n.keyboard($);const e=await a(document.body).findByRole("dialog");await i(()=>o(e).toBeVisible()),await n.tab();const r=a(e).getByRole("button",{name:/close/i});await o(r).toHaveFocus(),await n.tab();const u=a(e).getByRole("button",{name:/cancel/i});await o(u).toHaveFocus(),await n.tab(),await o(r).toHaveFocus(),await n.keyboard(tt),await i(()=>o(e).not.toBeInTheDocument()),await i(()=>o(a(t).getByRole("button")).toHaveFocus())}},f={tags:["!autodocs"],args:{...p.args},render:t=>({components:{Popover:s},setup:()=>({args:t}),template:`
      <Popover v-bind="args"><button>Afficher les informations</button></Popover>
      <p>Extérieur</p>
    `}),play:async({canvasElement:t})=>{const e=a(t);await n.click(e.getByRole("button"));const r=await a(document.body).findByRole("dialog");await i(()=>o(r).toHaveAttribute("data-open","true")),await n.click(r),await o(r).toHaveAttribute("data-open","true"),await n.click(e.getByText("Extérieur")),await i(()=>o(r).not.toBeInTheDocument())}},h="[Popover] The 'title' or 'aria-label' prop is required.",y={tags:["!autodocs"],args:{...p.args},beforeEach:nt(h),render:t=>({components:{Popover:s},setup:()=>({args:t,title:X("Titre")}),template:`
      <Popover v-bind="args" :title="title"><span>Afficher les informations</span></Popover>
      <button @click="title = undefined">Retirer le titre</button>
    `}),play:async({canvasElement:t})=>{const e=a(t);await ot(h,()=>n.click(e.getByRole("button"))),await o(e.queryByText("Afficher les informations")).not.toBeInTheDocument()}};var P,B,T;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content: "Informations complémentaires.",
    primaryButtonLabel: "Fermer"
  },
  render: renderWithTrigger("Afficher les informations")
}`,...(T=(B=p.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var E,x,A;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: confirmArgs,
  render: renderWithTrigger("Open Confirmation")
}`,...(A=(x=l.parameters)==null?void 0:x.docs)==null?void 0:A.source}}};var C,L,R;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    arrow: true,
    alignment: "center",
    title: "Popover position",
    content: "This popover demonstrates a position.",
    primaryButtonLabel: "Close"
  },
  render: args => ({
    components: {
      Popover
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" position="top"><button>Top</button></Popover>
        <Popover v-bind="args" position="bottom"><button>Bottom</button></Popover>
        <Popover v-bind="args" position="right"><button>Right</button></Popover>
        <Popover v-bind="args" position="left"><button>Left</button></Popover>
      </div>
    \`
  })
}`,...(R=(L=m.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var k,I,S;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    position: "bottom",
    arrow: true,
    title: "Popover alignment",
    content: "This popover demonstrates an alignment.",
    primaryButtonLabel: "Close"
  },
  render: args => ({
    components: {
      Popover
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" alignment="start"><button>Start</button></Popover>
        <Popover v-bind="args" alignment="center"><button>Center</button></Popover>
        <Popover v-bind="args" alignment="end"><button>End</button></Popover>
      </div>
    \`
  })
}`,...(S=(I=d.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};var F,_,D;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: confirmArgs,
  render: args => ({
    components: {
      Popover
    },
    setup: () => ({
      args,
      message: ref("Aucune action sélectionnée.")
    }),
    template: \`
      <div>
        <Popover
          v-bind="args"
          @click-primary-button="message = 'Action confirmée.'"
          @click-secondary-button="message = 'Action annulée.'"
        >
          <button>Open Confirmation</button>
        </Popover>
        <p>{{ message }}</p>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Open Confirmation"
    });
    await userEvent.click(trigger);
    const popover = await within(document.body).findByRole("dialog", {
      name: "Confirm Action"
    });
    await userEvent.click(within(popover).getByRole("button", {
      name: "Confirm"
    }));
    await expect(canvas.getByText("Action confirmée.")).toBeInTheDocument();
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  }
}`,...(D=(_=v.parameters)==null?void 0:_.docs)==null?void 0:D.source}}};var O,W,H;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    position: "top",
    alignment: "center",
    arrow: true,
    ariaLabel: "Informations complémentaires",
    content: "This popover has no title, just content and a close button.",
    primaryButtonLabel: "Got it"
  },
  render: renderWithTrigger("Show Info")
}`,...(H=(W=g.parameters)==null?void 0:W.docs)==null?void 0:H.source}}};var N,K,G;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    position: "right",
    alignment: "start",
    arrow: false,
    title: "No Arrow",
    content: "This popover is displayed without an arrow pointer.",
    primaryButtonLabel: "Close"
  },
  render: renderWithTrigger("Open Without Arrow")
}`,...(G=(K=b.parameters)==null?void 0:K.docs)==null?void 0:G.source}}};var q,Y,j;w.parameters={...w.parameters,docs:{...(q=w.parameters)==null?void 0:q.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content: "Le Popover est un composant de type superposition (overlay), qui apparaît au clic, au focus ou au survol d'un élément déclencheur (trigger). Il est utilisé pour afficher un contenu contextuel enrichi : aide, options, actions complémentaires…",
    primaryButtonLabel: "Close",
    secondaryButtonLabel: "Cancel"
  },
  render: renderWithTrigger("Open Popover"),
  play: async ({
    canvasElement
  }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    const popover = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(popover).toBeVisible());
    await userEvent.tab();
    const closeButton = within(popover).getByRole("button", {
      name: /close/i
    });
    await expect(closeButton).toHaveFocus();
    await userEvent.tab();
    const cancelButton = within(popover).getByRole("button", {
      name: /cancel/i
    });
    await expect(cancelButton).toHaveFocus();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await waitFor(() => expect(within(canvasElement).getByRole("button")).toHaveFocus());
  }
}`,...(j=(Y=w.parameters)==null?void 0:Y.docs)==null?void 0:j.source}}};var V,M,U;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Popover
    },
    setup: () => ({
      args
    }),
    template: \`
      <Popover v-bind="args"><button>Afficher les informations</button></Popover>
      <p>Extérieur</p>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button"));
    const popover = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(popover).toHaveAttribute("data-open", "true"));
    await userEvent.click(popover);
    await expect(popover).toHaveAttribute("data-open", "true");
    await userEvent.click(canvas.getByText("Extérieur"));
    await waitFor(() => expect(popover).not.toBeInTheDocument());
  }
}`,...(U=(M=f.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var z,J,Q;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  beforeEach: acceptLogError(missingNameError),
  render: args => ({
    components: {
      Popover
    },
    setup: () => ({
      args,
      title: ref<string | undefined>("Titre")
    }),
    template: \`
      <Popover v-bind="args" :title="title"><span>Afficher les informations</span></Popover>
      <button @click="title = undefined">Retirer le titre</button>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expectConsoleErrorDuring(missingNameError, () => userEvent.click(canvas.getByRole("button")));
    await expect(canvas.queryByText("Afficher les informations")).not.toBeInTheDocument();
  }
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};const Tt=["Default","WithTwoButtons","Positions","Alignments","Actions","WithoutTitle","WithoutArrow","KeyboardInteraction","ClickOutside","WithoutAccessibleName"];export{v as Actions,d as Alignments,f as ClickOutside,p as Default,w as KeyboardInteraction,m as Positions,l as WithTwoButtons,y as WithoutAccessibleName,b as WithoutArrow,g as WithoutTitle,Tt as __namedExportsOrder,Bt as default};
