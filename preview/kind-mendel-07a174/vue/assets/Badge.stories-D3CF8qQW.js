import{i as te}from"./iframe-DxZWB-QX.js";import{e as se}from"./testing.utils-DSRoPoQN.js";import{R as oe,T as de}from"./Icon-CK8aN8m3.js";import{_ as t}from"./Badge-Be7PjLdt.js";import"./preload-helper-Dp1pzeXC.js";const{expect:a,userEvent:i,waitFor:f,within:ie}=__STORYBOOK_MODULE_TEST__,re=Object.keys(oe),ce=Object.keys(de),s={template:`
    <span
      style="display: inline-block; width: 48px; height: 48px; background: orange; border-radius: 12px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)"
    />
  `},h={display:"flex",gap:"16px",alignItems:"center"},ue={title:"Composants/Badge/Badge",component:t,tags:["autodocs"],argTypes:{badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type of badge"},size:{control:"select",options:["xs","s","m","l"],description:"Size of the badge"},content:{control:"select",options:["number","icon","empty"],description:"Content type of the badge"},count:{control:"number",description:"Count to display when content is 'number'"},icon:{control:"select",options:[...re,...ce].sort((e,n)=>e.localeCompare(n)),description:"Icon to display when content is 'icon'"}},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e}),template:'<Badge v-bind="args"><MockChild /></Badge>'})},d={args:{badgeType:"brand",size:"m",content:"number",count:1}},r={args:{badgeType:"brand",size:"m",content:"number",count:1},render:e=>({components:{Badge:t},setup:()=>({args:e}),template:'<Badge v-bind="args" />'}),play:async({canvas:e})=>{a(e.getByTestId("badge")).toHaveAttribute("data-simple-badge","true")}},c={args:{badgeType:"brand",size:"m",content:"icon",icon:"notification"}},g={args:{icon:"notification",count:1},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,contents:["number","icon","empty"],sizes:["xs","s","m","l"]}),template:`
      <div style="display: flex; flex-direction: column; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <template v-for="content in contents" :key="content">
          <h4>content: {{ content }}</h4>
          <div style="display: flex; gap: 16px">
            <Badge
              v-for="size in sizes"
              :key="size"
              v-bind="args"
              :size="size"
              :content="content"
              :data-testid="'badge-' + content + '-' + size"
            >
              <MockChild />
            </Badge>
          </div>
        </template>
      </div>
    `}),play:async({canvas:e})=>{const n=o=>ie(e.getByTestId(o)).getByTestId("badge");a(n("badge-number-s")).not.toBeVisible(),a(n("badge-icon-s")).not.toBeVisible(),a(n("badge-empty-s")).toBeVisible(),a(n("badge-number-m")).toBeVisible(),a(n("badge-icon-m")).toBeVisible()}},p={args:{content:"empty",count:1},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,rowStyle:h}),template:`
      <div :style="rowStyle">
        <Badge v-bind="args" size="xs"><MockChild /></Badge>
        <Badge v-bind="args" size="s"><MockChild /></Badge>
        <Badge v-bind="args" size="m"><MockChild /></Badge>
        <Badge v-bind="args" size="l"><MockChild /></Badge>
      </div>
    `})},l={args:{badgeType:"indicator",content:"number",size:"m"},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,rowStyle:h}),template:`
      <div :style="rowStyle">
        <Badge v-bind="args" :count="5"><MockChild /></Badge>
        <Badge v-bind="args" :count="99"><MockChild /></Badge>
        <Badge v-bind="args" :count="100"><MockChild /></Badge>
      </div>
    `}),play:async({canvas:e})=>{const n=e.getAllByTestId("badge").map(o=>o.textContent);a(n).toEqual(["5","99","99+"])}},b={args:{badgeType:"brand",content:"number",size:"m",count:5,withPlusSign:!0},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,rowStyle:h}),template:`
      <div :style="rowStyle">
        <Badge v-bind="args" />
        <Badge v-bind="args"><MockChild /></Badge>
      </div>
    `}),play:async({canvas:e})=>{for(const n of e.getAllByTestId("badge"))a(n).toHaveTextContent("+5")}},m={args:{badgeType:"brand",content:"icon",size:"m"},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,rowStyle:h,icons:["notification","home","user","search","heart","star"]}),template:`
      <div :style="rowStyle">
        <Badge v-for="icon in icons" :key="icon" v-bind="args" :icon="icon"><MockChild /></Badge>
      </div>
    `})},u={tags:["!autodocs"],args:{content:"icon",icon:"not-an-icon"},render:e=>({components:{Badge:t},setup:()=>({args:e}),template:'<Badge v-bind="args"><span>Content</span></Badge>'}),beforeEach:se('Badge: Invalid icon name "not-an-icon"'),play:async({canvas:e})=>{a(e.queryByTestId("badge")).not.toBeInTheDocument(),a(e.getByText("Content")).toBeVisible()}},y={args:{badgeType:"brand",content:"number",size:"m"},render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,count:te(1)}),template:`
      <div style="display: flex; flex-direction: column; gap: 8px">
        <div>
          <Badge v-bind="args" :count="count"><MockChild /></Badge>
        </div>
        <hr />
        <label for="badge-count-input">Badge Count</label>
        <input id="badge-count-input" v-model.number="count" type="number" data-testid="badge-count-input" />
      </div>
    `}),play:async({canvas:e})=>{const n=e.getByTestId("badge-count-input"),o=e.getByTestId("badge");a(o).toBeVisible(),await i.clear(n),await i.type(n,"0"),await f(()=>a(o).not.toBeVisible()),await i.clear(n),await i.type(n,"1"),await f(()=>a(o).toBeVisible())}},B={args:d.args,play:async({canvas:e})=>{const n=e.getByTestId("badge");await i.tab(),a(n).not.toHaveFocus()}},v={args:d.args,render:e=>({components:{Badge:t,MockChild:s},setup:()=>({args:e,badgeTypes:["brand","neutral","indicator"]}),template:`
      <div style="display: flex; gap: 24px; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <div v-for="badgeType in badgeTypes" :key="badgeType">
          <h4 style="text-transform: capitalize">{{ badgeType }}</h4>
          <Badge v-bind="args" :badge-type="badgeType"><MockChild /></Badge>
        </div>
      </div>
    `})};var T,x,C;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1
  }
}`,...(C=(x=d.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var I,k,z;r.parameters={...r.parameters,docs:{...(I=r.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1
  },
  render: args => ({
    components: {
      Badge
    },
    setup: () => ({
      args
    }),
    template: \`<Badge v-bind="args" />\`
  }),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByTestId("badge")).toHaveAttribute("data-simple-badge", "true");
  }
}`,...(z=(k=r.parameters)==null?void 0:k.docs)==null?void 0:z.source}}};var S,w,M;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "icon",
    icon: "notification"
  }
}`,...(M=(w=c.parameters)==null?void 0:w.docs)==null?void 0:M.source}}};var V,E,_;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    icon: "notification",
    count: 1
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      contents: ["number", "icon", "empty"],
      sizes: ["xs", "s", "m", "l"]
    }),
    template: \`
      <div style="display: flex; flex-direction: column; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <template v-for="content in contents" :key="content">
          <h4>content: {{ content }}</h4>
          <div style="display: flex; gap: 16px">
            <Badge
              v-for="size in sizes"
              :key="size"
              v-bind="args"
              :size="size"
              :content="content"
              :data-testid="'badge-' + content + '-' + size"
            >
              <MockChild />
            </Badge>
          </div>
        </template>
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const getBadge = (testId: string) => within(canvas.getByTestId(testId)).getByTestId("badge");
    expect(getBadge("badge-number-s")).not.toBeVisible();
    expect(getBadge("badge-icon-s")).not.toBeVisible();
    expect(getBadge("badge-empty-s")).toBeVisible();
    expect(getBadge("badge-number-m")).toBeVisible();
    expect(getBadge("badge-icon-m")).toBeVisible();
  }
}`,...(_=(E=g.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var D,O,A;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    content: "empty",
    count: 1
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      rowStyle
    }),
    template: \`
      <div :style="rowStyle">
        <Badge v-bind="args" size="xs"><MockChild /></Badge>
        <Badge v-bind="args" size="s"><MockChild /></Badge>
        <Badge v-bind="args" size="m"><MockChild /></Badge>
        <Badge v-bind="args" size="l"><MockChild /></Badge>
      </div>
    \`
  })
}`,...(A=(O=p.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var H,F,L;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    badgeType: "indicator",
    content: "number",
    size: "m"
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      rowStyle
    }),
    template: \`
      <div :style="rowStyle">
        <Badge v-bind="args" :count="5"><MockChild /></Badge>
        <Badge v-bind="args" :count="99"><MockChild /></Badge>
        <Badge v-bind="args" :count="100"><MockChild /></Badge>
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const labels = canvas.getAllByTestId("badge").map(badge => badge.textContent);
    expect(labels).toEqual(["5", "99", "99+"]);
  }
}`,...(L=(F=l.parameters)==null?void 0:F.docs)==null?void 0:L.source}}};var q,N,P;b.parameters={...b.parameters,docs:{...(q=b.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "number",
    size: "m",
    count: 5,
    withPlusSign: true
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      rowStyle
    }),
    template: \`
      <div :style="rowStyle">
        <Badge v-bind="args" />
        <Badge v-bind="args"><MockChild /></Badge>
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    for (const badge of canvas.getAllByTestId("badge")) {
      expect(badge).toHaveTextContent("+5");
    }
  }
}`,...(P=(N=b.parameters)==null?void 0:N.docs)==null?void 0:P.source}}};var R,W,K;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "icon",
    size: "m"
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      rowStyle,
      icons: ["notification", "home", "user", "search", "heart", "star"]
    }),
    template: \`
      <div :style="rowStyle">
        <Badge v-for="icon in icons" :key="icon" v-bind="args" :icon="icon"><MockChild /></Badge>
      </div>
    \`
  })
}`,...(K=(W=m.parameters)==null?void 0:W.docs)==null?void 0:K.source}}};var j,U,Y;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    content: "icon",
    icon: "not-an-icon"
  },
  render: args => ({
    components: {
      Badge
    },
    setup: () => ({
      args
    }),
    template: \`<Badge v-bind="args"><span>Content</span></Badge>\`
  }),
  beforeEach: expectLogWarn('Badge: Invalid icon name "not-an-icon"'),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByTestId("badge")).not.toBeInTheDocument();
    expect(canvas.getByText("Content")).toBeVisible();
  }
}`,...(Y=(U=u.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var G,J,Q;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "number",
    size: "m"
  },
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      count: ref(1)
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px">
        <div>
          <Badge v-bind="args" :count="count"><MockChild /></Badge>
        </div>
        <hr />
        <label for="badge-count-input">Badge Count</label>
        <input id="badge-count-input" v-model.number="count" type="number" data-testid="badge-count-input" />
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    const badgeCountInput = canvas.getByTestId("badge-count-input");
    const badge = canvas.getByTestId("badge");
    expect(badge).toBeVisible();
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "0");
    await waitFor(() => expect(badge).not.toBeVisible());
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "1");
    await waitFor(() => expect(badge).toBeVisible());
  }
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,$;B.parameters={...B.parameters,docs:{...(X=B.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: Default.args,
  play: async ({
    canvas
  }) => {
    const badge = canvas.getByTestId("badge");
    await userEvent.tab();
    expect(badge).not.toHaveFocus();
  }
}`,...($=(Z=B.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,ne,ae;v.parameters={...v.parameters,docs:{...(ee=v.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: Default.args,
  render: args => ({
    components: {
      Badge,
      MockChild
    },
    setup: () => ({
      args,
      badgeTypes: ["brand", "neutral", "indicator"]
    }),
    template: \`
      <div style="display: flex; gap: 24px; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <div v-for="badgeType in badgeTypes" :key="badgeType">
          <h4 style="text-transform: capitalize">{{ badgeType }}</h4>
          <Badge v-bind="args" :badge-type="badgeType"><MockChild /></Badge>
        </div>
      </div>
    \`
  })
}`,...(ae=(ne=v.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};const ye=["Default","StandaloneBadge","IconBadge","BadgeDisplay","Sizes","CountLimit","WithPlusSign","Icons","InvalidIcon","BadgeVisibility","KeyboardInteraction","BadgeType"];export{g as BadgeDisplay,v as BadgeType,y as BadgeVisibility,l as CountLimit,d as Default,c as IconBadge,m as Icons,u as InvalidIcon,B as KeyboardInteraction,p as Sizes,r as StandaloneBadge,b as WithPlusSign,ye as __namedExportsOrder,ue as default};
