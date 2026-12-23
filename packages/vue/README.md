# Luciole — Vue

> **Work in progress.** This package is not published on npm yet. Available: `Accordion`, `Avatar`, `Badge`, `Banner`, `Breadcrumbs`, `Button`, `Card`, `Checkbox`, `CheckboxGroup`, `Chip`, `DatePicker`, `DateRangePicker`, `Divider`, `Drawer`, `Dropdown`, `DynamicTab`, `FileUpload`, `Grid`, `Header`, `Icon`, `IconButton`, `IconButtonGroup`, `IconButtonToggle`, `Link`, `Loader`, `Modal`, `NumberInput`, `Pagination`, `Popover`, `RadioButton`, `RadioButtonGroup`, `Searchbar`, `SegmentedControl`, `Select`, `SideNav`, `SplitButton`, `Stepper`, `Switch`, `Tab`, `Tag`, `Textarea`, `TextInput`, `TimePicker`, `Toast`, `Tooltip`, `Treeview` and `NavigationProvider`.

### Setup

1. **Add Design System base styles:**

   ```ts
   import "@design-system-rte/vue/style.css";
   import "@design-system-rte/core/css/rte-fonts.css";

   createApp(App).mount("#app");
   ```

2. **Add the theme**, either with the Sass mixin or with the ready-made `@design-system-rte/core/css/rte-themes.css`:

   ```scss
   @use "@design-system-rte/core/design-tokens/tokens/mixins" as *;

   @include theme-selector("bleu_iceberg", "light");
   ```

3. **Select the theme in HTML:**

   ```html
   <body data-theme="bleu_iceberg" data-mode="light">
     ...
   </body>
   ```

4. **Use the components:**

   ```vue
   <script setup lang="ts">
   import { Button } from "@design-system-rte/vue";
   </script>

   <template>
     <Button label="Save" icon="check" @click="save" />
   </template>
   ```

### Conventions

- Props use the interfaces and the names of `@design-system-rte/core`. React callbacks become events, `children` becomes the default slot.
- Vue turns a missing boolean prop into `false`. When a component must know that a boolean was not provided (controlled / uncontrolled state), give it an explicit `undefined` default.
- Values bind with `v-model:<prop>`, such as `v-model:checked` or `v-model:active-page`.
- A component that opens binds with `v-model:is-open` and also emits `close` when the user closes it. `Modal`, `Drawer` and `Dropdown` stay open until the parent changes `is-open`.
- `Modal`, `Drawer`, `Dropdown`, `Popover`, `Tooltip` and `Toast` are rendered in `#overlay-root`, created at the end of `<body>` when needed.
- In form components, `class`, `style` and `title` go to the container and the other attributes to the native field, which is exposed as `element`.
- Each component keeps the React folder name, with its `.vue`, `.module.scss`, `docs/` and `stories/`.
- Differences with React are listed in the `docs/Limitation.md` of the component.

### Styles

The `.module.scss` files are copies of the React ones: do not edit them here.

```bash
npm run check:styles # lists the files that differ from React
npm run sync:styles  # copies them again from React
```

### Icons

`npm run generate-icons` writes `IconMap.ts` from the SVG files of the core package. Each SVG is a separate chunk, loaded the first time the icon is displayed. The space of the icon is reserved in the meantime.

### Development

```bash
npm run storybook # http://localhost:7009
npm test          # runs the stories, Storybook must be running
npm run build
```

`npm --prefix packages/core run build` must have been run once, as Storybook uses the generated font stylesheet.
