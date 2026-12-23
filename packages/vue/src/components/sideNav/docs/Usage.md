### Avec un routeur

```vue-html
<NavigationProvider :link-component="RouterLink">
  <SideNav :items="items" :active-item="route.name" />
</NavigationProvider>
```

### Sous-menus

```vue-html
<SideNav
  :items="[
    {
      id: 'settings',
      label: 'Paramètres',
      icon: 'settings',
      items: [
        { id: 'general', label: 'Général', href: '/parametres/general' },
        { id: 'security', label: 'Sécurité', href: '/parametres/securite' },
      ],
    },
  ]"
/>
```
