import{d as se,u as ce,w as de,c as le,a as y,n as m,b as a,e as O,f as q,t as pe,m as ue,r as me,g as ge,h as be,i as ye,j as A,k as ve,l as fe,o as x,p as P}from"./iframe-DCMQJHlb.js";import{f as he}from"./testing.utils-DWJWtQDP.js";import{_ as I,R as Ae,T as xe}from"./Icon-BJYYSaog.js";import{u as we}from"./useAnimatedMount-Bihu89Y6.js";import{_ as ke}from"./Divider-BUuILtgB.js";import"./preload-helper-Dp1pzeXC.js";const R={small:16,large:32,s:16,l:32},Be="_accordion_9ztqt_1",l={accordion:Be,"accordion-summary-container":"_accordion-summary-container_9ztqt_7","accordion-summary":"_accordion-summary_9ztqt_7","accordion-chevron":"_accordion-chevron_9ztqt_65","accordion-title":"_accordion-title_9ztqt_76","accordion-content":"_accordion-content_9ztqt_96"},ze=["data-open"],Ce=["data-appearance","data-compact-spacing","data-size","disabled","aria-expanded","aria-controls"],Ee=["id"],Se=["data-size"],Oe=["id","data-open","data-animating","data-disabled","data-is-compact","aria-hidden","inert","aria-labelledby"],g=se({inheritAttrs:!1,__name:"Accordion",props:ye({size:{default:"s"},id:{},title:{},appearance:{default:"brand"},alignment:{default:"right"},isCompact:{type:Boolean},icon:{},disabled:{type:Boolean}},{isOpen:{type:Boolean,default:!1},isOpenModifiers:{}}),emits:["update:isOpen"],setup(e){const n=ce(e,"isOpen"),t=fe(),c=A(()=>e.id??t),f=A(()=>`accordion-summary-${c.value}`),p=A(()=>`accordion-content-${c.value}`),{isAnimating:b}=we(()=>n.value,120),u=ve("innerContent"),d=P();de([u,n],([i],S,_)=>{if(!i)return;const T=new ResizeObserver(()=>h(i));T.observe(i),h(i),_(()=>T.disconnect())},{flush:"post"});function h(i){d.value=i.scrollHeight}const re=A(()=>n.value?d.value===void 0?"auto":`${d.value}px`:"0px");return(i,S)=>(x(),le("div",{class:m(a(l).accordion),"data-open":n.value},[y("button",ue({type:"button","data-testid":"accordion-button","data-appearance":e.appearance,"data-compact-spacing":e.isCompact,"data-size":e.size,class:a(l)["accordion-summary-container"],disabled:e.disabled,"aria-expanded":n.value,"aria-controls":p.value},i.$attrs,{onClick:S[0]||(S[0]=_=>n.value=!n.value)}),[y("div",{id:f.value,class:m(a(l)["accordion-summary"])},[e.alignment==="left"?(x(),O(I,{key:0,class:m(a(l)["accordion-chevron"]),"data-animating":a(b),name:"arrow-chevron-down",size:a(R)[e.size]},null,8,["class","data-animating","size"])):q("",!0),e.icon?(x(),O(I,{key:1,name:e.icon,size:a(R)[e.size]},null,8,["name","size"])):q("",!0),y("span",{class:m(a(l)["accordion-title"]),"data-size":e.size},pe(e.title),11,Se),e.alignment==="right"?(x(),O(I,{key:2,class:m(a(l)["accordion-chevron"]),"data-animating":a(b),name:"arrow-chevron-down",size:a(R)[e.size]},null,8,["class","data-animating","size"])):q("",!0)],10,Ee)],16,Ce),y("div",{id:p.value,class:m(a(l)["accordion-content"]),"data-open":n.value,"data-animating":a(b),"data-disabled":e.disabled,"data-is-compact":e.isCompact,"aria-hidden":!n.value,inert:!n.value,"aria-labelledby":f.value,role:"region",style:ge({boxSizing:"content-box",height:re.value})},[y("div",{ref_key:"innerContent",ref:u},[me(i.$slots,"default")],512)],14,Oe),be(ke,{thickness:"light"})],10,ze))}});g.__docgenInfo={exportName:"default",displayName:"Accordion",type:1,props:[{name:"size",global:!1,description:"",tags:[],required:!1,type:'"s" | "l"',declarations:[],schema:{kind:"enum",type:'"s" | "l"',schema:['"s"','"l"']},default:'"s"'},{name:"title",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"AccordionAppearance",declarations:[],schema:{kind:"enum",type:"AccordionAppearance",schema:['"neutral"','"brand"']},default:'"brand"'},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"icon",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"alignment",global:!1,description:"",tags:[],required:!1,type:"AccordionAlignment",declarations:[],schema:{kind:"enum",type:"AccordionAlignment",schema:['"right"','"left"']},default:'"right"'},{name:"isOpen",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"false"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:isOpen",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isOpen", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]}],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"isOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"title",type:"string",description:"",declarations:[],schema:"string"},{name:"isCompact",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:"AccordionAppearance",description:"",declarations:[],schema:{kind:"enum",type:"AccordionAppearance",schema:['"neutral"','"brand"']}},{name:"size",type:'"s" | "l"',description:"",declarations:[],schema:{kind:"enum",type:'"s" | "l"',schema:['"s"','"l"']}},{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"icon",type:"string",description:"",declarations:[],schema:"string"},{name:"id",type:"string",description:"",declarations:[],schema:"string"},{name:"alignment",type:"AccordionAlignment",description:"",declarations:[],schema:{kind:"enum",type:"AccordionAlignment",schema:['"right"','"left"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/accordion/Accordion.vue"};const{expect:r,userEvent:s,waitFor:qe,within:D}=__STORYBOOK_MODULE_TEST__,Ie=Object.keys(Ae),Re=Object.keys(xe),$="Second accordion title",E={template:`
    <p style="margin: 0; font-family: Arial">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
      tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
    </p>
  `},H={components:{Accordion:g,Paragraph:E},inheritAttrs:!1,template:`
    <div style="background: #C7DBF0; padding: 16px; display: flex; flex-direction: column">
      <div style="width: 400px">
        <Accordion v-bind="$attrs"><Paragraph /></Accordion>
        <Accordion v-bind="$attrs" alignment="left"><Paragraph /></Accordion>
      </div>
      <div style="width: 400px">
        <Accordion v-bind="$attrs" alignment="left" size="l"><Paragraph /></Accordion>
        <Accordion v-bind="$attrs" alignment="right" size="l"><Paragraph /></Accordion>
      </div>
    </div>
  `},Ne={title:"Composants/Accordion",component:g,tags:["autodocs"],argTypes:{title:{control:"text"},icon:{control:"select",options:["",...Ie,...Re].sort((e,n)=>e.localeCompare(n))},alignment:{control:"select",options:["left","right"]},appearance:{control:"select",options:["brand","neutral"]},size:{control:"select",options:["s","l"]},isCompact:{control:"boolean"},disabled:{control:"boolean"},isOpen:{control:"boolean"}}},o={args:{icon:"power-wind",disabled:!1,isOpen:!1,appearance:"brand",size:"s",title:"Accordion title"},render:e=>({components:{Accordion:g,Paragraph:E},setup:()=>({args:e,secondTitle:$}),template:`
      <div style="width: 400px; background: #C7DBF0; padding: 16px">
        <Accordion v-bind="args"><Paragraph /></Accordion>
        <Accordion v-bind="args" :title="secondTitle"><Paragraph /></Accordion>
      </div>
    `}),play:async({args:e,canvasElement:n})=>{const t=D(n),c=[e.title,$],f=await Promise.all(c.map(p=>t.findByRole("button",{name:p})));await r(t.queryByRole("region")).not.toBeInTheDocument(),he(),await s.tab(),await s.keyboard("{Enter}"),await s.tab(),await s.keyboard("{Enter}");for(const[p,b]of c.entries()){const u=f[p],d=t.getByRole("region",{name:b});await r(u).toHaveAttribute("aria-expanded","true"),await r(u).toHaveAttribute("aria-controls",d.id);const h=d.ownerDocument.getElementById(d.getAttribute("aria-labelledby")??"");await r(u).toContainElement(h)}}},v={args:{...o.args},render:e=>({components:{AccordionSet:H},setup:()=>({args:e}),template:'<AccordionSet v-bind="args" />'})},w={args:{...o.args,appearance:"neutral"},render:v.render},k={args:{...o.args,isCompact:!0},render:e=>({components:{AccordionSet:H},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" appearance="neutral" />
      </div>
    `})},B={args:{...o.args,disabled:!0},render:e=>({components:{AccordionSet:H},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" is-compact />
      </div>
    `})},z={args:{...o.args},render:e=>({components:{Accordion:g,Paragraph:E},setup:()=>({args:e,openIndex:P()}),template:`
      <div style="width: 400px; background: #C7DBF0; padding: 16px; overflow: scroll; height: 200px">
        <Accordion
          v-for="index in [0, 1]"
          :key="index"
          v-bind="args"
          :is-open="openIndex === index"
          @update:is-open="(isOpen) => (openIndex = isOpen ? index : undefined)"
        >
          <Paragraph />
        </Accordion>
      </div>
    `}),play:async({canvasElement:e})=>{const[n,t]=D(e).getAllByRole("button");await s.click(n),await r(n).toHaveAttribute("aria-expanded","true"),await s.click(t),await r(n).toHaveAttribute("aria-expanded","false"),await r(t).toHaveAttribute("aria-expanded","true")}},C={tags:["!autodocs"],args:{...o.args,isOpen:!0},render:e=>({components:{Accordion:g,Paragraph:E},setup:()=>({args:e,count:P(1)}),template:`
      <div style="width: 400px">
        <Accordion v-bind="args">
          <button type="button" @click="count++">Ajouter un paragraphe</button>
          <Paragraph v-for="index in count" :key="index" />
        </Accordion>
      </div>
    `}),play:async({canvasElement:e})=>{const n=D(e),t=n.getByRole("region"),c=t.clientHeight;await s.click(n.getByRole("button",{name:"Ajouter un paragraphe"})),await qe(()=>r(t.clientHeight).toBeGreaterThan(c)),await s.click(n.getByRole("button",{name:"Accordion title"})),await r(t).toHaveAttribute("inert")}};var N,j,F;o.parameters={...o.parameters,docs:{...(N=o.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    icon: "power-wind",
    disabled: false,
    isOpen: false,
    appearance: "brand",
    size: "s",
    title: "Accordion title"
  },
  render: args => ({
    components: {
      Accordion,
      Paragraph
    },
    setup: () => ({
      args,
      secondTitle
    }),
    template: \`
      <div style="width: 400px; background: #C7DBF0; padding: 16px">
        <Accordion v-bind="args"><Paragraph /></Accordion>
        <Accordion v-bind="args" :title="secondTitle"><Paragraph /></Accordion>
      </div>
    \`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const titles = [args.title, secondTitle];
    const buttons = await Promise.all(titles.map(name => canvas.findByRole("button", {
      name
    })));
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    for (const [index, name] of titles.entries()) {
      const button = buttons[index];
      const panel = canvas.getByRole("region", {
        name
      });
      await expect(button).toHaveAttribute("aria-expanded", "true");
      await expect(button).toHaveAttribute("aria-controls", panel.id);
      const label = panel.ownerDocument.getElementById(panel.getAttribute("aria-labelledby") ?? "");
      await expect(button).toContainElement(label);
    }
  }
}`,...(F=(j=o.parameters)==null?void 0:j.docs)==null?void 0:F.source}}};var M,V,G;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      AccordionSet
    },
    setup: () => ({
      args
    }),
    template: \`<AccordionSet v-bind="args" />\`
  })
}`,...(G=(V=v.parameters)==null?void 0:V.docs)==null?void 0:G.source}}};var K,L,U;w.parameters={...w.parameters,docs:{...(K=w.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  },
  render: Brand.render
}`,...(U=(L=w.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};var Y,J,Q;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  },
  render: args => ({
    components: {
      AccordionSet
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" appearance="neutral" />
      </div>
    \`
  })
}`,...(Q=(J=k.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var W,X,Z;B.parameters={...B.parameters,docs:{...(W=B.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: args => ({
    components: {
      AccordionSet
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" is-compact />
      </div>
    \`
  })
}`,...(Z=(X=B.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ne,ae;z.parameters={...z.parameters,docs:{...(ee=z.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Accordion,
      Paragraph
    },
    setup: () => ({
      args,
      openIndex: ref<number>()
    }),
    template: \`
      <div style="width: 400px; background: #C7DBF0; padding: 16px; overflow: scroll; height: 200px">
        <Accordion
          v-for="index in [0, 1]"
          :key="index"
          v-bind="args"
          :is-open="openIndex === index"
          @update:is-open="(isOpen) => (openIndex = isOpen ? index : undefined)"
        >
          <Paragraph />
        </Accordion>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const [first, second] = within(canvasElement).getAllByRole("button");
    await userEvent.click(first);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  }
}`,...(ae=(ne=z.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var te,oe,ie;C.parameters={...C.parameters,docs:{...(te=C.parameters)==null?void 0:te.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    isOpen: true
  },
  render: args => ({
    components: {
      Accordion,
      Paragraph
    },
    setup: () => ({
      args,
      count: ref(1)
    }),
    template: \`
      <div style="width: 400px">
        <Accordion v-bind="args">
          <button type="button" @click="count++">Ajouter un paragraphe</button>
          <Paragraph v-for="index in count" :key="index" />
        </Accordion>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const panel = canvas.getByRole("region");
    const initialHeight = panel.clientHeight;
    await userEvent.click(canvas.getByRole("button", {
      name: "Ajouter un paragraphe"
    }));
    await waitFor(() => expect(panel.clientHeight).toBeGreaterThan(initialHeight));
    await userEvent.click(canvas.getByRole("button", {
      name: "Accordion title"
    }));
    await expect(panel).toHaveAttribute("inert");
  }
}`,...(ie=(oe=C.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};const je=["Default","Brand","Neutral","Compact","Disabled","Exclusive","GrowingContent"];export{v as Brand,k as Compact,o as Default,B as Disabled,z as Exclusive,C as GrowingContent,w as Neutral,je as __namedExportsOrder,Ne as default};
