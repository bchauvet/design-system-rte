import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import Grid from "../Grid.vue";
import GridCol from "../GridCol.vue";

const COLUMN_NUMBER = 12;

const meta = {
  title: "Composants/Grid",
  component: Grid,
  tags: ["autodocs"],
  argTypes: {
    gridType: {
      control: "select",
      options: ["fluid", "fixed-narrow", "fixed-wide"],
    },
  },
  decorators: [() => ({ template: `<div class="sb-css-grid-container"><story /></div>` })],
  render: (args) => ({
    components: { Grid, GridCol },
    setup: () => ({ args, COLUMN_NUMBER }),
    template: `
      <Grid v-bind="args" data-testid="grid">
        <GridCol v-for="column in COLUMN_NUMBER" :key="column" />
      </Grid>
    `,
  }),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fluid: Story = {
  args: {
    gridType: "fluid",
  },
};

export const FixedWide: Story = {
  args: {
    gridType: "fixed-wide",
  },
};

export const FixedNarrow: Story = {
  args: {
    gridType: "fixed-narrow",
  },
};

const responsiveColumns = [
  { xxs: 1, xs: 1, s: 3, m: 4, l: 4, xl: 12 },
  { xxs: 1, xs: 3, s: 3, m: 4, l: 8, xl: 12 },
  { xxs: 2, xs: 2, s: 3, m: 4, l: 10, xl: 12 },
  { xxs: 2, xs: 6, s: 6, m: 4, l: 12, xl: 12 },
];

export const ResponsiveColumns: Story = {
  args: {
    gridType: "fluid",
  },
  render: (args) => ({
    components: { Grid, GridCol },
    setup: () => ({ args, responsiveColumns }),
    template: `
      <div style="font-family: Arial, sans-serif">
        <Grid v-bind="args" data-testid="grid">
          <GridCol v-for="(column, index) in responsiveColumns" :key="index" v-bind="column">
            <div>
              <p>xxs : Span {{ column.xxs }} de 2</p>
              <p>xs : Span {{ column.xs }} de 6</p>
              <p>s : Span {{ column.s }} de 6</p>
            </div>
            <div>
              <p>m : Span {{ column.m }} de 12</p>
              <p>l : Span {{ column.l }} de 12</p>
              <p>xl : Span {{ column.xl }} de 12</p>
            </div>
          </GridCol>
        </Grid>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("grid").firstElementChild).toHaveClass("rte-col", "rte-col-xxs-1", "rte-col-xl-12");
  },
};
