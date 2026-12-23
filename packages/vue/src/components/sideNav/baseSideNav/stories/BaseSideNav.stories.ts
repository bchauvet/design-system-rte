import type { Meta, StoryObj } from "@storybook/vue3-vite";

import BaseSideNav from "../BaseSideNav.vue";

const meta = {
  title: "Composants/BaseSideNav",
  id: "BaseSideNav",
  component: BaseSideNav,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["s", "m", "l"] },
    showHeader: { control: "boolean" },
    showFooter: { control: "boolean" },
    appearance: { control: "select", options: ["neutral", "brand"] },
  },
} satisfies Meta<typeof BaseSideNav>;

export default meta;
type Story = StoryObj<typeof meta>;

const simpleBody = `
  <template #body>
    <div style="padding: 0.5rem 0"><p style="margin: 0.5rem 0; font-size: 0.875rem">Content goes here</p></div>
  </template>
`;

const renderBaseSideNav =
  (slots: string): Story["render"] =>
  (args) => ({
    components: { BaseSideNav },
    setup: () => ({ args }),
    template: `
      <div style="height: 600px; width: 100%; display: flex">
        <BaseSideNav v-bind="args">
          ${slots}
          <div style="padding: 2rem; width: 320px; box-sizing: border-box">
            <h1 style="margin: 0 0 1rem 0">Welcome to the Design System</h1>
            <p style="line-height: 1.6; color: #555; margin-bottom: 1rem">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p style="line-height: 1.6; color: #555; margin-bottom: 1rem">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum.
            </p>
          </div>
        </BaseSideNav>
      </div>
    `,
  });

export const BodyOnly: Story = {
  args: { size: "m", showHeader: false, showFooter: false, appearance: "brand" },
  render: renderBaseSideNav(simpleBody),
};

export const HeaderWithBody: Story = {
  args: { size: "m", showHeader: true, showFooter: false },
  render: renderBaseSideNav(`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Menu</div></template>
    ${simpleBody}
  `),
};

export const BodyWithFooter: Story = {
  args: { size: "m", showHeader: false, showFooter: true },
  render: renderBaseSideNav(`
    ${simpleBody}
    <template #footer><div style="font-size: 0.75rem; color: #666">Footer</div></template>
  `),
};

export const HeaderBodyFooter: Story = {
  args: { size: "m", showHeader: true, showFooter: true },
  render: renderBaseSideNav(`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Navigation</div></template>
    ${simpleBody}
    <template #footer><div style="font-size: 0.75rem">© 2025</div></template>
  `),
};

const sectionStyle = "padding: 1rem; width: 100%; box-sizing: border-box; color: #000";

export const ColoredSections: Story = {
  args: { showHeader: true, showFooter: true },
  render: renderBaseSideNav(`
    <template #header>
      <div style="font-weight: 600; background-color: #e8f4f8; ${sectionStyle}">📍 Header Section</div>
    </template>
    <template #body>
      <div style="background-color: #f0e8f8; height: 100%; ${sectionStyle}">
        📄 Body Section<br /><small>Expands to fill available space</small>
      </div>
    </template>
    <template #footer><div style="background-color: #f8f0e8; ${sectionStyle}">🔧 Footer Section</div></template>
  `),
};
