import{e as we,b,c as O}from"./keyboard-test.constants-CjCB-RJa.js";import{p as d,j as ge}from"./iframe-BSBRVPVE.js";import{_ as he}from"./Button-CTGapXRt.js";import{R as De,T as fe}from"./Icon-oAHrElHH.js";import{_ as ke}from"./Modal-D8tboirr.js";import{_ as u}from"./Dropdown-BZBPiP94.js";import{_ as w}from"./DropdownItem-Bo9jPQ9a.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./BaseHeader-tZB9XKbu.js";import"./Divider-CAhFghEk.js";import"./IconButton-DdqRVi46.js";import"./IconButton.module-B9c4b2fx.js";import"./useAnimatedMount-C_5MEDrE.js";import"./useEscapeKey-DT2gY6vS.js";import"./useFocusTrap-B4vu1Zzn.js";import"./dom.constants-mb_MuKEi.js";import"./Overlay-BY-qsF3A.js";import"./useFloatingPosition-CbjEAEfS.js";import"./Checkbox-CZit-umI.js";import"./useContainerAttrs-N38ygdxd.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";const{expect:t,fn:Ie,userEvent:a,waitFor:l,within:i}=__STORYBOOK_MODULE_TEST__,xe=Object.keys(De),Ee=Object.keys(fe),Qe={title:"Composants/Dropdown",id:"Dropdown",tags:["autodocs"],component:u,argTypes:{position:{control:"select",options:["auto","top","bottom","left","right"]}}},y="position: relative; width: 800px; height: 200px; display: flex; justify-content: space-between; gap: 500px",v=({triggerLabel:n="Click Me!",content:o=""})=>e=>({components:{Dropdown:u,DropdownItem:w},setup:()=>({args:e,isOpen:d(!1),triggerLabel:n,handleClick:h}),template:`
      <div style="${y}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">{{ triggerLabel }}</button>
          </template>
          ${o}
        </Dropdown>
      </div>
    `}),h=Ie(),be=(n="")=>`
  <DropdownItem label="Messages" left-icon="mail" has-separator @click="handleClick" />
  <DropdownItem label="Actions" left-icon="settings" ${n}>
    <DropdownItem label="Edit" left-icon="edit">
      <DropdownItem label="Cut" left-icon="cut" trailing-text="⌘X" />
      <DropdownItem label="Copy" left-icon="copy" trailing-text="⌘X" @click="handleClick" />
      <DropdownItem label="Paste" left-icon="paste" trailing-text="⌘V" />
    </DropdownItem>
    <DropdownItem label="Archive" left-icon="archive" />
    <DropdownItem label="Delete" left-icon="delete" />
  </DropdownItem>
  <DropdownItem label="Help" left-icon="help" />
  <DropdownItem label="More information" left-icon="info" has-separator ${n} />
  <DropdownItem label="First option" has-indent />
  <DropdownItem label="Second option" has-indent />
  <DropdownItem label="Third option" has-separator has-indent />
  <DropdownItem label="Username" left-icon="user-circle" disabled ${n} />
`;async function p(n,o="Click Me!"){h.mockClear();const e=i(n).getByRole("button",{name:o});await a.click(e);const r=await i(document.body).findByRole("menu");return{trigger:e,menu:r}}const s={args:{dropdownId:"storybook-dropdown"},render:v({content:be()})},D={args:{badgeContent:"number",badgeType:"indicator",badgeIcon:"settings",showBadge:!0,badgeCount:5},argTypes:{badgeContent:{control:"select",options:["number","icon","empty"]},badgeType:{control:"select",options:["brand","neutral","indicator"]},badgeIcon:{control:"select",options:["",...xe,...Ee].sort((n,o)=>n.localeCompare(o))},showBadge:{control:"boolean"},badgeCount:{control:"number"},badgeSize:{control:"select",options:["xs","s","m","l"]}},render:n=>({components:{Dropdown:u,DropdownItem:w},setup:()=>({args:n,isOpen:d(!1)}),template:`
      <div style="${y}">
        <Dropdown v-model:is-open="isOpen" dropdown-id="storybook-dropdown-with-badge" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem label="Messages" left-icon="mail" v-bind="args" />
          <DropdownItem label="Username" left-icon="user-circle" href="/username" />
        </Dropdown>
      </div>
    `})},f={tags:["!autodocs"],args:{...s.args},render:s.render,play:async({canvasElement:n})=>{const{trigger:o,menu:e}=await p(n),r=i(e).getAllByRole("menuitem");await l(()=>t(r[0]).toHaveFocus()),await a.keyboard(b),await t(r[1]).toHaveFocus(),await a.keyboard(O),await t(r[0]).toHaveFocus(),await a.keyboard(O),await t(r[r.length-1]).toHaveFocus(),await a.keyboard(we),await l(()=>t(e).not.toBeInTheDocument()),await t(o).toHaveFocus()}},k={tags:["!autodocs"],args:{...s.args},render:s.render,play:async({canvasElement:n})=>{const{trigger:o,menu:e}=await p(n),r=i(document.body),c=i(e).getByRole("menuitem",{name:"Actions"});await l(()=>t(i(e).getAllByRole("menuitem")[0]).toHaveFocus()),await a.keyboard(b),await a.keyboard("{Enter}"),await t(c).toHaveAttribute("aria-expanded","true");const m=await r.findByRole("menuitem",{name:"Edit"});await l(()=>t(m).toHaveFocus()),await a.tab({shift:!0}),await t(c).toHaveFocus(),await l(()=>t(m).not.toBeInTheDocument()),await a.hover(c),await a.hover(await r.findByRole("menuitem",{name:"Edit"})),await a.click(await r.findByRole("menuitem",{name:/Copy/})),await t(h).toHaveBeenCalledOnce(),await l(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await t(o).toHaveFocus()}},I={tags:["!autodocs"],args:{...s.args},render:v({content:`
      <DropdownItem label="Messages" disabled @click="handleClick" />
      <DropdownItem label="Lien" href="#disabled-link" disabled @click="handleClick" />
    `}),play:async({canvasElement:n})=>{const{menu:o}=await p(n);for(const e of i(o).getAllByRole("menuitem"))await t(e).toHaveAttribute("aria-disabled","true"),e.click(),e.focus(),await a.keyboard("{Enter}");i(o).getByRole("link").click(),await t(h).not.toHaveBeenCalled(),await t(window.location.hash).not.toBe("#disabled-link"),await t(o).toBeInTheDocument()}},x={tags:["!autodocs"],args:{...s.args},render:v({content:`
      <DropdownItem label="Messages" left-icon="mail" href="#messages" @click="handleClick" />
      <DropdownItem label="Username" left-icon="user-circle" href="#username" />
    `}),play:async({canvasElement:n})=>{const{menu:o}=await p(n),e=i(o).getAllByRole("menuitem");await l(()=>t(e[0]).toHaveFocus()),await a.keyboard(b),await t(e[1]).toHaveFocus(),await a.keyboard(O),await t(e[0]).toHaveFocus(),await a.keyboard("{Enter}"),await t(h).toHaveBeenCalledOnce(),await t(window.location.hash).toBe("#messages"),await l(()=>t(o).not.toBeInTheDocument())}},E={args:{...s.args,autoClose:!1},render:n=>({components:{Dropdown:u,DropdownItem:w},setup:()=>{const o=["Vent","Solaire","Hydraulique"],e=d(["Vent"]),r=ge(()=>e.value.length===o.length),c=g=>{e.value=e.value.includes(g)?e.value.filter(ve=>ve!==g):[...e.value,g]},m=()=>{e.value=r.value?[]:o};return{args:n,isOpen:d(!1),options:o,selected:e,isAllSelected:r,toggle:c,toggleAll:m}},template:`
      <div style="${y}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem
            label="Toutes"
            has-checkbox
            has-separator
            :is-selected="isAllSelected"
            :is-indeterminate="selected.length > 0 && !isAllSelected"
            @click="toggleAll"
          />
          <DropdownItem
            v-for="option in options"
            :key="option"
            :label="option"
            has-checkbox
            :is-selected="selected.includes(option)"
            @click="toggle(option)"
          />
        </Dropdown>
      </div>
    `}),play:async({canvasElement:n})=>{const{menu:o}=await p(n),e=i(o).getAllByRole("menuitemcheckbox");await l(()=>t(e[0]).toHaveFocus()),await t(e[0]).toHaveAttribute("aria-checked","mixed"),await a.keyboard(b),await a.keyboard(b),await a.keyboard("{Enter}"),await t(e[2]).toHaveAttribute("aria-checked","true"),await a.click(e[3]),await t(e[0]).toHaveAttribute("aria-checked","true"),await a.click(e[0]),await t(e[1]).toHaveAttribute("aria-checked","false"),await t(o).toBeInTheDocument()}},ye=[{label:"Messages",leftIcon:"mail",hasSeparator:!0},{label:"Actions",leftIcon:"settings"},{label:"Help",leftIcon:"help"},{label:"More information",leftIcon:"info",hasSeparator:!0},{label:"First option",hasIndent:!0},{label:"Second option",hasIndent:!0},{label:"Third option",hasSeparator:!0,hasIndent:!0},{label:"Username",leftIcon:"user-circle",disabled:!0}],B={tags:["!autodocs"],args:{...s.args},render:n=>({components:{Dropdown:u,DropdownItem:w},setup:()=>({args:n,isOpen:d(!1),items:ye}),template:`
      <div style="${y}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Menu with Header/Footer ⬇</button>
          </template>
          <template #header><div style="padding: 8px 16px; font-weight: bold">Dropdown Header</div></template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
          <template #footer><div style="padding: 8px 16px; font-weight: bold">Dropdown Footer</div></template>
        </Dropdown>
      </div>
    `}),play:async({canvasElement:n})=>{const{menu:o}=await p(n,/menu with header\/footer/i),e=o.closest("[data-dropdown-id]");await t(e==null?void 0:e.querySelector(".rte-dropdown-menu-header")).toHaveTextContent("Dropdown Header"),await t(e==null?void 0:e.querySelector(".rte-dropdown-menu-footer")).toHaveTextContent("Dropdown Footer")}},H={tags:["!autodocs"],args:{...s.args},render:n=>({components:{Dropdown:u,DropdownItem:w},setup:()=>{const o=d(""),e=ge(()=>ye.slice(0,3).filter(({label:r})=>r.toLowerCase().includes(o.value.toLowerCase())));return{args:n,isOpen:d(!1),filter:o,items:e}},template:`
      <div style="${y}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Filterable Menu ⬇</button>
          </template>
          <template #header>
            <div style="padding: 8px 16px">
              <input
                v-model="filter"
                type="text"
                placeholder="Filter items..."
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box"
              />
            </div>
          </template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
        </Dropdown>
      </div>
    `}),play:async({canvasElement:n})=>{const{menu:o}=await p(n,/filterable menu/i),e=i(document.body).getByPlaceholderText("Filter items...");await a.type(e,"Help"),await l(()=>t(i(o).getAllByRole("menuitem")).toHaveLength(1)),await t(e).toHaveFocus()}},C={args:{...s.args,isList:!1},render:v({triggerLabel:"Custom Body Menu ⬇",content:`
      <div style="padding: 16px; color: black">
        This is a custom body content. You can put anything you want here, like text, images, or even other components!
      </div>
    `})},T={args:{dropdownId:"storybook-dropdown-critical"},render:v({content:be("is-critical")})},F={tags:["!autodocs"],render:()=>({components:{Button:he,Dropdown:u,DropdownItem:w,Modal:ke},setup:()=>({isModalOpen:d(!1),isOpen:d(!1)}),template:`
      <Button label="Open Modal" @click="isModalOpen = true" />
      <Modal v-model:is-open="isModalOpen" title="Modal avec menu">
        <Dropdown v-model:is-open="isOpen">
          <template #trigger><Button label="Click Me!" @click="isOpen = true" /></template>
          <DropdownItem label="Actions"><DropdownItem label="Archive" /></DropdownItem>
        </Dropdown>
        <template #primaryButton><Button label="Continue" /></template>
      </Modal>
    `}),play:async({canvasElement:n})=>{const o=i(document.body);await a.click(i(n).getByRole("button",{name:"Open Modal"}));const e=await o.findByRole("dialog"),{trigger:r,menu:c}=await p(e);await a.hover(i(c).getByRole("menuitem"));const m=await o.findByRole("menuitem",{name:"Archive"});for(const g of[c,m])await t(g.closest("[data-dropdown-id]")).toHaveAttribute("data-overlay-level","high");await l(()=>t(m).toHaveFocus()),await a.keyboard(we),await l(()=>t(c).not.toBeInTheDocument()),await t(r).toHaveFocus(),await t(e).toHaveAttribute("data-open","true")}};var S,A,M;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    dropdownId: "storybook-dropdown"
  },
  render: renderDropdown({
    content: getMenuContent()
  })
}`,...(M=(A=s.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var _,R,N;D.parameters={...D.parameters,docs:{...(_=D.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    badgeContent: "number",
    badgeType: "indicator",
    badgeIcon: "settings",
    showBadge: true,
    badgeCount: 5
  },
  argTypes: {
    badgeContent: {
      control: "select",
      options: ["number", "icon", "empty"]
    },
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"]
    },
    badgeIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b))
    },
    showBadge: {
      control: "boolean"
    },
    badgeCount: {
      control: "number"
    },
    badgeSize: {
      control: "select",
      options: ["xs", "s", "m", "l"]
    }
  },
  render: args => ({
    components: {
      Dropdown,
      DropdownItem
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <div style="\${containerStyle}">
        <Dropdown v-model:is-open="isOpen" dropdown-id="storybook-dropdown-with-badge" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem label="Messages" left-icon="mail" v-bind="args" />
          <DropdownItem label="Username" left-icon="user-circle" href="/username" />
        </Dropdown>
      </div>
    \`
  })
}`,...(N=(R=D.parameters)==null?void 0:R.docs)==null?void 0:N.source}}};var K,W,L;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const {
      trigger,
      menu
    } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[items.length - 1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  }
}`,...(L=(W=f.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var Y,$,U;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const {
      trigger,
      menu
    } = await openDropdown(canvasElement);
    const body = within(document.body);
    const actions = within(menu).getByRole("menuitem", {
      name: "Actions"
    });
    await waitFor(() => expect(within(menu).getAllByRole("menuitem")[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await expect(actions).toHaveAttribute("aria-expanded", "true");
    const edit = await body.findByRole("menuitem", {
      name: "Edit"
    });
    await waitFor(() => expect(edit).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    await expect(actions).toHaveFocus();
    await waitFor(() => expect(edit).not.toBeInTheDocument());

    // With the pointer, down to the last level.
    await userEvent.hover(actions);
    await userEvent.hover(await body.findByRole("menuitem", {
      name: "Edit"
    }));
    await userEvent.click(await body.findByRole("menuitem", {
      name: /Copy/
    }));
    await expect(handleClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  }
}`,...(U=($=k.parameters)==null?void 0:$.docs)==null?void 0:U.source}}};var G,P,q;I.parameters={...I.parameters,docs:{...(G=I.parameters)==null?void 0:G.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: renderDropdown({
    content: \`
      <DropdownItem label="Messages" disabled @click="handleClick" />
      <DropdownItem label="Lien" href="#disabled-link" disabled @click="handleClick" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const {
      menu
    } = await openDropdown(canvasElement);
    for (const item of within(menu).getAllByRole("menuitem")) {
      await expect(item).toHaveAttribute("aria-disabled", "true");
      item.click();
      item.focus();
      await userEvent.keyboard("{Enter}");
    }
    within(menu).getByRole("link").click();
    await expect(handleClick).not.toHaveBeenCalled();
    await expect(window.location.hash).not.toBe("#disabled-link");
    await expect(menu).toBeInTheDocument();
  }
}`,...(q=(P=I.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var j,V,z;x.parameters={...x.parameters,docs:{...(j=x.parameters)==null?void 0:j.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: renderDropdown({
    content: \`
      <DropdownItem label="Messages" left-icon="mail" href="#messages" @click="handleClick" />
      <DropdownItem label="Username" left-icon="user-circle" href="#username" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const {
      menu
    } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(handleClick).toHaveBeenCalledOnce();
    await expect(window.location.hash).toBe("#messages");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
  }
}`,...(z=(V=x.parameters)==null?void 0:V.docs)==null?void 0:z.source}}};var X,J,Q;E.parameters={...E.parameters,docs:{...(X=E.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    autoClose: false
  },
  render: args => ({
    components: {
      Dropdown,
      DropdownItem
    },
    setup: () => {
      const options = ["Vent", "Solaire", "Hydraulique"];
      const selected = ref(["Vent"]);
      const isAllSelected = computed(() => selected.value.length === options.length);
      const toggle = (option: string) => {
        selected.value = selected.value.includes(option) ? selected.value.filter(other => other !== option) : [...selected.value, option];
      };
      const toggleAll = () => {
        selected.value = isAllSelected.value ? [] : options;
      };
      return {
        args,
        isOpen: ref(false),
        options,
        selected,
        isAllSelected,
        toggle,
        toggleAll
      };
    },
    template: \`
      <div style="\${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem
            label="Toutes"
            has-checkbox
            has-separator
            :is-selected="isAllSelected"
            :is-indeterminate="selected.length > 0 && !isAllSelected"
            @click="toggleAll"
          />
          <DropdownItem
            v-for="option in options"
            :key="option"
            :label="option"
            has-checkbox
            :is-selected="selected.includes(option)"
            @click="toggle(option)"
          />
        </Dropdown>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const {
      menu
    } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitemcheckbox");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await expect(items[0]).toHaveAttribute("aria-checked", "mixed");
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await expect(items[2]).toHaveAttribute("aria-checked", "true");
    await userEvent.click(items[3]);
    await expect(items[0]).toHaveAttribute("aria-checked", "true");
    await userEvent.click(items[0]);
    await expect(items[1]).toHaveAttribute("aria-checked", "false");
    await expect(menu).toBeInTheDocument();
  }
}`,...(Q=(J=E.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,ee,te;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Dropdown,
      DropdownItem
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      items: MOCKUP_ITEMS
    }),
    template: \`
      <div style="\${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Menu with Header/Footer ⬇</button>
          </template>
          <template #header><div style="padding: 8px 16px; font-weight: bold">Dropdown Header</div></template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
          <template #footer><div style="padding: 8px 16px; font-weight: bold">Dropdown Footer</div></template>
        </Dropdown>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const {
      menu
    } = await openDropdown(canvasElement, /menu with header\\/footer/i);
    const dropdown = menu.closest("[data-dropdown-id]");
    await expect(dropdown?.querySelector(".rte-dropdown-menu-header")).toHaveTextContent("Dropdown Header");
    await expect(dropdown?.querySelector(".rte-dropdown-menu-footer")).toHaveTextContent("Dropdown Footer");
  }
}`,...(te=(ee=B.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,oe,ae;H.parameters={...H.parameters,docs:{...(ne=H.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Dropdown,
      DropdownItem
    },
    setup: () => {
      const filter = ref("");
      const items = computed(() => MOCKUP_ITEMS.slice(0, 3).filter(({
        label
      }) => label.toLowerCase().includes(filter.value.toLowerCase())));
      return {
        args,
        isOpen: ref(false),
        filter,
        items
      };
    },
    template: \`
      <div style="\${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Filterable Menu ⬇</button>
          </template>
          <template #header>
            <div style="padding: 8px 16px">
              <input
                v-model="filter"
                type="text"
                placeholder="Filter items..."
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box"
              />
            </div>
          </template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
        </Dropdown>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const {
      menu
    } = await openDropdown(canvasElement, /filterable menu/i);
    const filterInput = within(document.body).getByPlaceholderText("Filter items...");
    await userEvent.type(filterInput, "Help");
    await waitFor(() => expect(within(menu).getAllByRole("menuitem")).toHaveLength(1));
    await expect(filterInput).toHaveFocus();
  }
}`,...(ae=(oe=H.parameters)==null?void 0:oe.docs)==null?void 0:ae.source}}};var re,ie,se;C.parameters={...C.parameters,docs:{...(re=C.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isList: false
  },
  render: renderDropdown({
    triggerLabel: "Custom Body Menu ⬇",
    content: \`
      <div style="padding: 16px; color: black">
        This is a custom body content. You can put anything you want here, like text, images, or even other components!
      </div>
    \`
  })
}`,...(se=(ie=C.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var le,ce,de;T.parameters={...T.parameters,docs:{...(le=T.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    dropdownId: "storybook-dropdown-critical"
  },
  render: renderDropdown({
    content: getMenuContent("is-critical")
  })
}`,...(de=(ce=T.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var pe,me,ue;F.parameters={...F.parameters,docs:{...(pe=F.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  render: () => ({
    components: {
      Button,
      Dropdown,
      DropdownItem,
      Modal
    },
    setup: () => ({
      isModalOpen: ref(false),
      isOpen: ref(false)
    }),
    template: \`
      <Button label="Open Modal" @click="isModalOpen = true" />
      <Modal v-model:is-open="isModalOpen" title="Modal avec menu">
        <Dropdown v-model:is-open="isOpen">
          <template #trigger><Button label="Click Me!" @click="isOpen = true" /></template>
          <DropdownItem label="Actions"><DropdownItem label="Archive" /></DropdownItem>
        </Dropdown>
        <template #primaryButton><Button label="Continue" /></template>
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
    const {
      trigger,
      menu
    } = await openDropdown(modal);
    await userEvent.hover(within(menu).getByRole("menuitem"));
    const submenuItem = await body.findByRole("menuitem", {
      name: "Archive"
    });
    for (const element of [menu, submenuItem]) {
      await expect(element.closest("[data-dropdown-id]")).toHaveAttribute("data-overlay-level", "high");
    }
    await waitFor(() => expect(submenuItem).toHaveFocus());
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await expect(modal).toHaveAttribute("data-open", "true");
  }
}`,...(ue=(me=F.parameters)==null?void 0:me.docs)==null?void 0:ue.source}}};const Ze=["Default","WithBadge","KeyboardNavigation","SubmenuNavigation","DisabledItem","KeyboardNavigationWithLink","WithCheckbox","WithProjectedHeaderAndFooter","WithFilterableHeader","WithCustomBody","WithCritical","DropdownInModal"];export{s as Default,I as DisabledItem,F as DropdownInModal,f as KeyboardNavigation,x as KeyboardNavigationWithLink,k as SubmenuNavigation,D as WithBadge,E as WithCheckbox,T as WithCritical,C as WithCustomBody,H as WithFilterableHeader,B as WithProjectedHeaderAndFooter,Ze as __namedExportsOrder,Qe as default};
