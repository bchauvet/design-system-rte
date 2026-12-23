import{T as F,a as K,c as f}from"./keyboard-test.constants-uz_ZSndn.js";import{p}from"./iframe-BzjVDEQi.js";import{f as N}from"./testing.utils-DWJWtQDP.js";import{_ as d}from"./Button-1_LBpRwP.js";import{R as Y,T as G}from"./Icon-PTWFZpg_.js";import{_ as j}from"./Popover-Y5ITGtpa.js";import{_ as q}from"./Textarea-B47JUTQ-.js";import{_ as W}from"./Tooltip-CtMu5Gsp.js";import{_ as s}from"./Modal-sXK39iAz.js";import"./keyboard.constants-bGIT2NeH.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-iQ1rMxdk.js";import"./Badge-C_QfhGJP.js";import"./useFloatingPosition-BjSamYAs.js";import"./log-handlers-BZXJPCfb.js";import"./useAnimatedMount-jJlEZ6zD.js";import"./useFocusTrap-BvNG0qXq.js";import"./dom.constants-mb_MuKEi.js";import"./Overlay-BkCGRLFx.js";import"./useContainerAttrs-DbXhzB3L.js";import"./AssistiveText-Bp6bqWE0.js";import"./Link-Bx-tkivR.js";import"./Label-d1bC8Vs-.js";import"./RequiredIndicator-DwDxZ1CN.js";import"./BaseHeader-DBkwMyE_.js";import"./Divider-lFIaxaRZ.js";import"./IconButton-DTm3GYsc.js";import"./IconButton.module-B9c4b2fx.js";const{expect:t,fn:$,userEvent:n,waitFor:c,within:i}=__STORYBOOK_MODULE_TEST__,L=Object.keys(Y),U=Object.keys(G),Te={title:"Composants/Modal",component:s,tags:["autodocs"],argTypes:{id:{control:"text"},title:{control:"text"},icon:{control:"select",options:["",...L,...U].sort((e,o)=>e.localeCompare(o)),description:"Nom de l’icône à afficher"},iconAppearance:{control:"select",options:["outlined","filled"]},description:{control:"text"},size:{control:"select",options:["xs","s","m","l","xl"]},closeOnOverlayClick:{control:"boolean"}}},H=({primaryButton:e,secondaryButton:o="Cancel",isCritical:a=!1})=>l=>({components:{Button:d,Modal:s},setup:()=>({args:l,isOpen:p(!1),primaryButton:e,secondaryButton:o,isCritical:a}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" :label="secondaryButton" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" :label="primaryButton" :is-critical="isCritical" @click="isOpen = false" />
        </template>
      </Modal>
    `}),r={args:{id:"modal-1",isOpen:!1,title:"Connect to Wi-Fi",icon:"wifi",iconAppearance:"outlined",description:"Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",size:"xs",closeOnOverlayClick:!0},render:H({primaryButton:"Continue"})},u={args:{...r.args,title:"Modal Title",icon:"settings",description:"La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte."},render:e=>({components:{Button:d,Modal:s},setup:()=>({args:e,openSize:p(),sizes:["xs","s","m","l","xl"]}),template:`
      <div style="display: flex; gap: 12px; margin-bottom: 16px">
        <Button
          v-for="size in sizes"
          :key="size"
          hierarchy="primary"
          :label="'Open modal ' + size"
          @click="openSize = size"
        />
      </div>
      <Modal
        v-for="(size, index) in sizes"
        :id="'modal-' + (index + 1)"
        :key="size"
        v-bind="args"
        :size="size"
        :is-open="openSize === size"
        @close="openSize = undefined"
      >
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Continue" /></template>
      </Modal>
    `})},m={args:{...r.args,id:"modal-2",title:"Préciser le motif du refus",description:"En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",size:"m"},render:e=>({components:{Button:d,Modal:s,Popover:j,Textarea:q},setup:()=>({args:e,isOpen:p(!1)}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <Textarea label="Motif" resizeable />
        <Popover content="Contenu du popover" title="Titre du popover" primary-button-label="Accepter">
          <Button hierarchy="primary" label="Custom Action" />
        </Popover>
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Annuler" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Envoyer" /></template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const o=i(document.body);await n.click(i(e).getByRole("button",{name:"Open Modal"}));const a=await o.findByRole("dialog",{name:"Préciser le motif du refus"});await n.click(i(a).getByRole("button",{name:"Custom Action"}));const l=await o.findByRole("dialog",{name:"Titre du popover"});await t(l).toHaveAttribute("data-overlay-level","high"),await n.keyboard(f),await c(()=>t(l).not.toBeInTheDocument()),await t(a).toHaveAttribute("data-open","true"),await n.keyboard(f),await c(()=>t(a).not.toBeInTheDocument())}},y={args:{id:"modal-danger",isOpen:!1,title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete",iconAppearance:"filled",closeOnOverlayClick:!0},render:H({primaryButton:"Delete",isCritical:!0})},h=$(),b={tags:["!autodocs"],args:{...r.args,id:"modal-3",title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete"},render:e=>({components:{Button:d,Modal:s},setup:()=>({args:e,isOpen:p(!1),handleContinue:h}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" is-critical label="Continue" @click="handleContinue" />
        </template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const o=i(e).getByRole("button",{name:"Open Modal"});document.body.style.overflow="auto",N(),await n.tab(),await n.keyboard(F);const a=await i(document.body).findByRole("dialog");await t(a).toHaveAccessibleDescription("The selected documents will be deleted."),await t(document.body.style.overflow).toBe("hidden"),await n.tab(),await t(i(a).getByRole("button",{name:/cancel/i})).toHaveFocus(),await n.tab(),await t(i(a).getByRole("button",{name:/continue/i})).toHaveFocus(),await n.keyboard(K),await t(h).toHaveBeenCalled(),await n.tab(),await t(i(a).getByTestId("modal-close-button")).toHaveFocus(),await n.keyboard(f),await c(()=>t(a).not.toBeInTheDocument()),await c(()=>t(o).toHaveFocus()),await t(document.body.style.overflow).toBe("auto"),document.body.style.overflow=""}},v={tags:["!autodocs"],args:{...r.args},render:e=>({components:{Button:d,Modal:s,Tooltip:W},setup:()=>({args:e,isOpen:p(!1)}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #primaryButton>
          <Tooltip label="Se connecter au réseau" :should-focus-trigger="false">
            <Button hierarchy="primary" label="Continue" />
          </Tooltip>
        </template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const o=i(document.body);await n.click(i(e).getByRole("button",{name:"Open Modal"}));const a=await o.findByRole("dialog");await n.tab();const l=await o.findByRole("tooltip");await t(l.parentElement).toHaveAttribute("data-overlay-level","high"),await n.keyboard(f),await c(()=>t(l).not.toBeInTheDocument()),await t(a).toHaveAttribute("data-open","true")}};var w,g,B;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    id: "modal-1",
    isOpen: false,
    title: "Connect to Wi-Fi",
    icon: "wifi",
    iconAppearance: "outlined",
    description: "Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",
    size: "xs",
    closeOnOverlayClick: true
  },
  render: renderModal({
    primaryButton: "Continue"
  })
}`,...(B=(g=r.parameters)==null?void 0:g.docs)==null?void 0:B.source}}};var E,T,O;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: "Modal Title",
    icon: "settings",
    description: "La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte."
  },
  render: args => ({
    components: {
      Button,
      Modal
    },
    setup: () => ({
      args,
      openSize: ref<string>(),
      sizes: ["xs", "s", "m", "l", "xl"]
    }),
    template: \`
      <div style="display: flex; gap: 12px; margin-bottom: 16px">
        <Button
          v-for="size in sizes"
          :key="size"
          hierarchy="primary"
          :label="'Open modal ' + size"
          @click="openSize = size"
        />
      </div>
      <Modal
        v-for="(size, index) in sizes"
        :id="'modal-' + (index + 1)"
        :key="size"
        v-bind="args"
        :size="size"
        :is-open="openSize === size"
        @close="openSize = undefined"
      >
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Continue" /></template>
      </Modal>
    \`
  })
}`,...(O=(T=u.parameters)==null?void 0:T.docs)==null?void 0:O.source}}};var M,x,C;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "modal-2",
    title: "Préciser le motif du refus",
    description: "En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",
    size: "m"
  },
  render: args => ({
    components: {
      Button,
      Modal,
      Popover,
      Textarea
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <Textarea label="Motif" resizeable />
        <Popover content="Contenu du popover" title="Titre du popover" primary-button-label="Accepter">
          <Button hierarchy="primary" label="Custom Action" />
        </Popover>
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Annuler" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Envoyer" /></template>
      </Modal>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Open Modal"
    }));
    const modal = await body.findByRole("dialog", {
      name: "Préciser le motif du refus"
    });
    await userEvent.click(within(modal).getByRole("button", {
      name: "Custom Action"
    }));
    const popover = await body.findByRole("dialog", {
      name: "Titre du popover"
    });
    await expect(popover).toHaveAttribute("data-overlay-level", "high");

    // Escape closes the layers one by one.
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await expect(modal).toHaveAttribute("data-open", "true");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(modal).not.toBeInTheDocument());
  }
}`,...(C=(x=m.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var z,k,_;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    id: "modal-danger",
    isOpen: false,
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete",
    iconAppearance: "filled",
    closeOnOverlayClick: true
  },
  render: renderModal({
    primaryButton: "Delete",
    isCritical: true
  })
}`,...(_=(k=y.parameters)==null?void 0:k.docs)==null?void 0:_.source}}};var S,A,I;b.parameters={...b.parameters,docs:{...(S=b.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    id: "modal-3",
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete"
  },
  render: args => ({
    components: {
      Button,
      Modal
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      handleContinue
    }),
    template: \`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" is-critical label="Continue" @click="handleContinue" />
        </template>
      </Modal>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const openButton = within(canvasElement).getByRole("button", {
      name: "Open Modal"
    });
    document.body.style.overflow = "auto";
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    const modal = await within(document.body).findByRole("dialog");
    await expect(modal).toHaveAccessibleDescription("The selected documents will be deleted.");
    await expect(document.body.style.overflow).toBe("hidden");
    await userEvent.tab();
    await expect(within(modal).getByRole("button", {
      name: /cancel/i
    })).toHaveFocus();
    await userEvent.tab();
    await expect(within(modal).getByRole("button", {
      name: /continue/i
    })).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(handleContinue).toHaveBeenCalled();
    await userEvent.tab();
    await expect(within(modal).getByTestId("modal-close-button")).toHaveFocus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(modal).not.toBeInTheDocument());
    await waitFor(() => expect(openButton).toHaveFocus());
    await expect(document.body.style.overflow).toBe("auto");
    document.body.style.overflow = "";
  }
}`,...(I=(A=b.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var R,D,P;v.parameters={...v.parameters,docs:{...(R=v.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Button,
      Modal,
      Tooltip
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #primaryButton>
          <Tooltip label="Se connecter au réseau" :should-focus-trigger="false">
            <Button hierarchy="primary" label="Continue" />
          </Tooltip>
        </template>
      </Modal>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Open Modal"
    }));
    const modal = await body.findByRole("dialog");
    await userEvent.tab();
    const tooltip = await body.findByRole("tooltip");
    await expect(tooltip.parentElement).toHaveAttribute("data-overlay-level", "high");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(tooltip).not.toBeInTheDocument());
    await expect(modal).toHaveAttribute("data-open", "true");
  }
}`,...(P=(D=v.parameters)==null?void 0:D.docs)==null?void 0:P.source}}};const Oe=["Default","Sizes","WithCustomContent","PrimaryDanger","KeyboardInteraction","TooltipInModal"];export{r as Default,b as KeyboardInteraction,y as PrimaryDanger,u as Sizes,v as TooltipInModal,m as WithCustomContent,Oe as __namedExportsOrder,Te as default};
