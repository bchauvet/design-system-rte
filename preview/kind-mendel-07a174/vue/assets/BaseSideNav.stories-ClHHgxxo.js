import{_ as z}from"./BaseSideNav-BjtFyENe.js";import"./iframe-BycyvtMk.js";import"./preload-helper-Dp1pzeXC.js";const k={title:"Composants/BaseSideNav",id:"BaseSideNav",component:z,tags:["autodocs"],argTypes:{size:{control:"select",options:["s","m","l"]},showHeader:{control:"boolean"},showFooter:{control:"boolean"},appearance:{control:"select",options:["neutral","brand"]}}},n=`
  <template #body>
    <div style="padding: 0.5rem 0"><p style="margin: 0.5rem 0; font-size: 0.875rem">Content goes here</p></div>
  </template>
`,e=F=>H=>({components:{BaseSideNav:z},setup:()=>({args:H}),template:`
      <div style="height: 600px; width: 100%; display: flex">
        <BaseSideNav v-bind="args">
          ${F}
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
    `}),o={args:{size:"m",showHeader:!1,showFooter:!1,appearance:"brand"},render:e(n)},t={args:{size:"m",showHeader:!0,showFooter:!1},render:e(`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Menu</div></template>
    ${n}
  `)},r={args:{size:"m",showHeader:!1,showFooter:!0},render:e(`
    ${n}
    <template #footer><div style="font-size: 0.75rem; color: #666">Footer</div></template>
  `)},a={args:{size:"m",showHeader:!0,showFooter:!0},render:e(`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Navigation</div></template>
    ${n}
    <template #footer><div style="font-size: 0.75rem">© 2025</div></template>
  `)},i="padding: 1rem; width: 100%; box-sizing: border-box; color: #000",s={args:{showHeader:!0,showFooter:!0},render:e(`
    <template #header>
      <div style="font-weight: 600; background-color: #e8f4f8; ${i}">📍 Header Section</div>
    </template>
    <template #body>
      <div style="background-color: #f0e8f8; height: 100%; ${i}">
        📄 Body Section<br /><small>Expands to fill available space</small>
      </div>
    </template>
    <template #footer><div style="background-color: #f8f0e8; ${i}">🔧 Footer Section</div></template>
  `)};var d,l,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    size: "m",
    showHeader: false,
    showFooter: false,
    appearance: "brand"
  },
  render: renderBaseSideNav(simpleBody)
}`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,c,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    size: "m",
    showHeader: true,
    showFooter: false
  },
  render: renderBaseSideNav(\`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Menu</div></template>
    \${simpleBody}
  \`)
}`,...(u=(c=t.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var h,v,g;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    size: "m",
    showHeader: false,
    showFooter: true
  },
  render: renderBaseSideNav(\`
    \${simpleBody}
    <template #footer><div style="font-size: 0.75rem; color: #666">Footer</div></template>
  \`)
}`,...(g=(v=r.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var f,y,w;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: "m",
    showHeader: true,
    showFooter: true
  },
  render: renderBaseSideNav(\`
    <template #header><div style="font-weight: 600; font-size: 0.875rem">Navigation</div></template>
    \${simpleBody}
    <template #footer><div style="font-size: 0.75rem">© 2025</div></template>
  \`)
}`,...(w=(y=a.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var b,S,B;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    showHeader: true,
    showFooter: true
  },
  render: renderBaseSideNav(\`
    <template #header>
      <div style="font-weight: 600; background-color: #e8f4f8; \${sectionStyle}">📍 Header Section</div>
    </template>
    <template #body>
      <div style="background-color: #f0e8f8; height: 100%; \${sectionStyle}">
        📄 Body Section<br /><small>Expands to fill available space</small>
      </div>
    </template>
    <template #footer><div style="background-color: #f8f0e8; \${sectionStyle}">🔧 Footer Section</div></template>
  \`)
}`,...(B=(S=s.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};const W=["BodyOnly","HeaderWithBody","BodyWithFooter","HeaderBodyFooter","ColoredSections"];export{o as BodyOnly,r as BodyWithFooter,s as ColoredSections,a as HeaderBodyFooter,t as HeaderWithBody,W as __namedExportsOrder,k as default};
