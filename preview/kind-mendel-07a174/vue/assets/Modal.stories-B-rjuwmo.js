import{T as $,a as G,e as h}from"./keyboard-test.constants-CjCB-RJa.js";import{p as s}from"./iframe-BSBRVPVE.js";import{f as L}from"./testing.utils-DWJWtQDP.js";import{_ as c}from"./Button-CTGapXRt.js";import{R as j,T as q}from"./Icon-oAHrElHH.js";import{_ as W}from"./Popover-8UN1plvu.js";import{_ as U}from"./Select-DxX8q00V.js";import{_ as J}from"./SplitButton-c_SEETsn.js";import{_ as Q}from"./Textarea-o1AmJbaA.js";import{_ as V}from"./Tooltip-Bk2RiaUI.js";import{_ as p}from"./Modal-D8tboirr.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./useFloatingPosition-CbjEAEfS.js";import"./log-handlers-Hz0GUguM.js";import"./useAnimatedMount-C_5MEDrE.js";import"./useEscapeKey-DT2gY6vS.js";import"./useFocusTrap-B4vu1Zzn.js";import"./dom.constants-mb_MuKEi.js";import"./Overlay-BY-qsF3A.js";import"./AssistiveText-DTtrauv3.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./Chip-DnDljTyN.js";import"./Dropdown-BZBPiP94.js";import"./Divider-CAhFghEk.js";import"./DropdownItem-Bo9jPQ9a.js";import"./Checkbox-CZit-umI.js";import"./useContainerAttrs-N38ygdxd.js";import"./IconButton-DdqRVi46.js";import"./IconButton.module-B9c4b2fx.js";import"./Label-CeMRB-3g.js";import"./RequiredIndicator-qWFTDhsA.js";import"./BaseHeader-tZB9XKbu.js";const{expect:t,fn:X,userEvent:a,waitFor:d,within:i}=__STORYBOOK_MODULE_TEST__,Z=Object.keys(j),ee=Object.keys(q),Fe={title:"Composants/Modal",component:p,tags:["autodocs"],argTypes:{id:{control:"text"},title:{control:"text"},icon:{control:"select",options:["",...Z,...ee].sort((e,n)=>e.localeCompare(n)),description:"Nom de l’icône à afficher"},iconAppearance:{control:"select",options:["outlined","filled"]},description:{control:"text"},size:{control:"select",options:["xs","s","m","l","xl"]},closeOnOverlayClick:{control:"boolean"}}},Y=({primaryButton:e,secondaryButton:n="Cancel",isCritical:o=!1})=>l=>({components:{Button:c,Modal:p},setup:()=>({args:l,isOpen:s(!1),primaryButton:e,secondaryButton:n,isCritical:o}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" :label="secondaryButton" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" :label="primaryButton" :is-critical="isCritical" @click="isOpen = false" />
        </template>
      </Modal>
    `}),r={args:{id:"modal-1",isOpen:!1,title:"Connect to Wi-Fi",icon:"wifi",iconAppearance:"outlined",description:"Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",size:"xs",closeOnOverlayClick:!0},render:Y({primaryButton:"Continue"})},u={args:{...r.args,title:"Modal Title",icon:"settings",description:"La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte."},render:e=>({components:{Button:c,Modal:p},setup:()=>({args:e,openSize:s(),sizes:["xs","s","m","l","xl"]}),template:`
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
    `})},m={args:{...r.args,id:"modal-2",title:"Préciser le motif du refus",description:"En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",size:"m"},render:e=>({components:{Button:c,Modal:p,Popover:W,Select:U,Textarea:Q},setup:()=>({args:e,isOpen:s(!1),selectedOption:s(""),options:[1,2,3].map(n=>({value:`label-${n}`,label:`Label ${n}`}))}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <Textarea label="Motif" resizeable />
        <Select v-model:value="selectedOption" label="Select an option" :options="options" />
        <Popover content="Contenu du popover" title="Titre du popover" primary-button-label="Accepter">
          <Button hierarchy="primary" label="Custom Action" />
        </Popover>
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Annuler" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Envoyer" /></template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const n=i(document.body);await a.click(i(e).getByRole("button",{name:"Open Modal"}));const o=await n.findByRole("dialog",{name:"Préciser le motif du refus"});await a.click(i(o).getByRole("button",{name:"Custom Action"}));const l=await n.findByRole("dialog",{name:"Titre du popover"});await t(l).toHaveAttribute("data-overlay-level","high"),await a.keyboard(h),await d(()=>t(l).not.toBeInTheDocument()),await t(o).toHaveAttribute("data-open","true"),await a.keyboard(h),await d(()=>t(o).not.toBeInTheDocument())}},y={args:{id:"modal-danger",isOpen:!1,title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete",iconAppearance:"filled",closeOnOverlayClick:!0},render:Y({primaryButton:"Delete",isCritical:!0})},b={args:{id:"modal-split",isOpen:!1,title:"Save document",description:"Choose how to save your changes."},render:e=>({components:{Button:c,Modal:p,SplitButton:J},setup:()=>({args:e,isOpen:s(!1),options:[{id:"save-draft",label:"Save as draft"},{id:"save-template",label:"Save as template"}]}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <SplitButton label="Save" aria-label-right="More save options" :options="options" @click="isOpen = false" />
        </template>
      </Modal>
    `})},B=X(),v={tags:["!autodocs"],args:{...r.args,id:"modal-3",title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete"},render:e=>({components:{Button:c,Modal:p},setup:()=>({args:e,isOpen:s(!1),handleContinue:B}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" is-critical label="Continue" @click="handleContinue" />
        </template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const n=i(e).getByRole("button",{name:"Open Modal"});document.body.style.overflow="auto",L(),await a.tab(),await a.keyboard($);const o=await i(document.body).findByRole("dialog");await t(o).toHaveAccessibleDescription("The selected documents will be deleted."),await t(document.body.style.overflow).toBe("hidden"),await a.tab(),await t(i(o).getByRole("button",{name:/cancel/i})).toHaveFocus(),await a.tab(),await t(i(o).getByRole("button",{name:/continue/i})).toHaveFocus(),await a.keyboard(G),await t(B).toHaveBeenCalled(),await a.tab(),await t(i(o).getByTestId("modal-close-button")).toHaveFocus(),await a.keyboard(h),await d(()=>t(o).not.toBeInTheDocument()),await d(()=>t(n).toHaveFocus()),await t(document.body.style.overflow).toBe("auto"),document.body.style.overflow=""}},f={tags:["!autodocs"],args:{...r.args},render:e=>({components:{Button:c,Modal:p,Tooltip:V},setup:()=>({args:e,isOpen:s(!1)}),template:`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #primaryButton>
          <Tooltip label="Se connecter au réseau" :should-focus-trigger="false">
            <Button hierarchy="primary" label="Continue" />
          </Tooltip>
        </template>
      </Modal>
    `}),play:async({canvasElement:e})=>{const n=i(document.body);await a.click(i(e).getByRole("button",{name:"Open Modal"}));const o=await n.findByRole("dialog");await a.tab();const l=await n.findByRole("tooltip");await t(l.parentElement).toHaveAttribute("data-overlay-level","high"),await a.keyboard(h),await d(()=>t(l).not.toBeInTheDocument()),await t(o).toHaveAttribute("data-open","true")}};var g,w,O;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(O=(w=r.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};var E,M,T;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(T=(M=u.parameters)==null?void 0:M.docs)==null?void 0:T.source}}};var S,C,x;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
      Select,
      Textarea
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      selectedOption: ref(""),
      options: [1, 2, 3].map(index => ({
        value: \`label-\${index}\`,
        label: \`Label \${index}\`
      }))
    }),
    template: \`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <Textarea label="Motif" resizeable />
        <Select v-model:value="selectedOption" label="Select an option" :options="options" />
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
}`,...(x=(C=m.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var k,z,_;y.parameters={...y.parameters,docs:{...(k=y.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(_=(z=y.parameters)==null?void 0:z.docs)==null?void 0:_.source}}};var A,I,R;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    id: "modal-split",
    isOpen: false,
    title: "Save document",
    description: "Choose how to save your changes."
  },
  render: args => ({
    components: {
      Button,
      Modal,
      SplitButton
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      options: [{
        id: "save-draft",
        label: "Save as draft"
      }, {
        id: "save-template",
        label: "Save as template"
      }]
    }),
    template: \`
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <SplitButton label="Save" aria-label-right="More save options" :options="options" @click="isOpen = false" />
        </template>
      </Modal>
    \`
  })
}`,...(R=(I=b.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var D,P,H;v.parameters={...v.parameters,docs:{...(D=v.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(H=(P=v.parameters)==null?void 0:P.docs)==null?void 0:H.source}}};var F,K,N;f.parameters={...f.parameters,docs:{...(F=f.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(N=(K=f.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};const Ke=["Default","Sizes","WithCustomContent","PrimaryDanger","PrimarySplitButton","KeyboardInteraction","TooltipInModal"];export{r as Default,v as KeyboardInteraction,y as PrimaryDanger,b as PrimarySplitButton,u as Sizes,f as TooltipInModal,m as WithCustomContent,Ke as __namedExportsOrder,Fe as default};
