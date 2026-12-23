import{d as $,c as l,n as h,b as i,a as t,g as M,t as V,f as W,l as K,j as F,o as d}from"./iframe-BzjVDEQi.js";import"./preload-helper-Dp1pzeXC.js";const L={small:16,medium:24,large:48},G="_loader_jhz3v_1",U="_label_jhz3v_14",Y="_svgLoader_jhz3v_18",Z="_spin_jhz3v_1",v={loader:G,"fade-in":"_fade-in_jhz3v_1",label:U,svgLoader:Y,spin:Z},J=["data-appearance","data-label-position"],Q=["width","height","aria-labelledby","aria-label","aria-hidden"],X=["clip-path"],ee={transform:"matrix(0.0240793 7.6297e-08 -7.62968e-08 0.0240017 24.0001 24.0003)"},ae={x:"-999.939",y:"-999.939",width:"1999.88",height:"1999.88"},ne=["data-size","data-appearance"],x="M23.9269 0.000388189C30.296 -0.0295367 36.417 2.4654 40.9454 6.93691C44.9866 10.9275 47.4648 16.2012 47.9796 21.809C48.0828 22.9328 47.1647 23.8555 46.0363 23.8627C44.9079 23.8698 43.998 22.958 43.8751 21.8363C43.3798 17.3109 41.3426 13.0674 38.0714 9.8373C34.3129 6.12602 29.2327 4.05571 23.9464 4.08047C18.66 4.10534 13.5995 6.22361 9.87609 9.97011C6.1527 13.7167 4.07043 18.7851 4.08703 24.0629C4.10364 29.3406 6.21709 34.3964 9.96399 38.1195C13.7109 41.8427 18.7849 43.9286 24.0714 43.9203C29.3579 43.912 34.4251 41.8095 38.1603 38.0746C41.4109 34.8241 43.422 30.5687 43.8888 26.0404C44.0045 24.918 44.9079 24.0006 46.0363 24.0004C47.1648 24.0004 48.0893 24.917 47.9933 26.0414C47.5138 31.6525 45.068 36.9416 41.0519 40.9574C36.5518 45.4572 30.4473 47.9903 24.0782 48.0004C17.709 48.0104 11.5955 45.4969 7.08117 41.0111C2.56686 36.5254 0.0201276 30.4343 0.000118312 24.0756C-0.0198507 17.7169 2.48874 11.61 6.97473 7.09609C11.4607 2.58224 17.5578 0.0303524 23.9269 0.000388189Z",f=$({__name:"Loader",props:{ariaLabel:{},ariaHidden:{type:Boolean,default:()=>{}},appearance:{default:"brand"},size:{default:"medium"},label:{},labelPosition:{default:"right"}},setup(e){const a=`loader-${K()}`,n=`${a}-label`,r=`${a}-clip-path`,j=F(()=>{const y=e.appearance==="brand"?"41, 100, 160":"255, 255, 255";return`conic-gradient(from 90deg, rgba(${y}, 0) 0deg, rgba(${y}, 1) 360deg)`});return(y,re)=>(d(),l("div",{class:h(i(v).loader),"data-appearance":e.appearance,"data-label-position":e.labelPosition},[(d(),l("svg",{xmlns:"http://www.w3.org/2000/svg",width:i(L)[e.size],height:i(L)[e.size],class:h(i(v).svgLoader),viewBox:"0 0 48 48",fill:"none","aria-labelledby":e.label?n:void 0,"aria-label":e.label??e.ariaLabel,"aria-hidden":e.ariaHidden},[t("g",{"clip-path":`url(#${r})`},[t("g",ee,[(d(),l("foreignObject",ae,[t("div",{style:M({background:j.value,height:"100%",width:"100%",opacity:1})},null,4)]))])],8,X),t("path",{d:x}),t("defs",null,[t("clipPath",{id:r},[t("path",{d:x})])])],10,Q)),e.label?(d(),l("span",{key:0,id:n,role:"status","aria-live":"polite",class:h(i(v).label),"data-size":e.size,"data-appearance":e.appearance},V(e.label),11,ne)):W("",!0)],10,J))}});f.__docgenInfo={exportName:"default",displayName:"Loader",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"size",global:!1,description:"",tags:[],required:!1,type:"LoaderSize",declarations:[],schema:{kind:"enum",type:"LoaderSize",schema:['"small"','"medium"','"large"']},default:'"medium"'},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"LoaderAppearance",declarations:[],schema:{kind:"enum",type:"LoaderAppearance",schema:['"reverse"','"brand"']},default:'"brand"'},{name:"label",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"labelPosition",global:!1,description:"",tags:[],required:!1,type:"LoaderLabelPosition",declarations:[],schema:{kind:"enum",type:"LoaderLabelPosition",schema:['"right"','"under"']},default:'"right"'},{name:"ariaHidden",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"undefined"}],events:[],slots:[],exposed:[{name:"size",type:"LoaderSize",description:"",declarations:[],schema:{kind:"enum",type:"LoaderSize",schema:['"small"','"medium"','"large"']}},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"appearance",type:"LoaderAppearance",description:"",declarations:[],schema:{kind:"enum",type:"LoaderAppearance",schema:['"reverse"','"brand"']}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"labelPosition",type:"LoaderLabelPosition",description:"",declarations:[],schema:{kind:"enum",type:"LoaderLabelPosition",schema:['"right"','"under"']}},{name:"ariaHidden",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/loader/Loader.vue"};const{expect:o}=__STORYBOOK_MODULE_TEST__,oe={title:"Composants/Loader/Loader",component:f,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["brand","reverse"],description:"appearance of the Loader"},size:{control:"select",options:["small","medium","large"],description:"size of the Loader"},labelPosition:{control:"select",options:["right","under"],description:"position of the label"},label:{control:"text",description:"label of the Loader"}}},u=e=>a=>({components:{Loader:f},setup:()=>({args:a}),template:e}),s={args:{appearance:"brand",size:"medium",labelPosition:"right",label:"Chargement..."},play:async({canvas:e,canvasElement:a})=>{const n=e.getByRole("status");o(n).toHaveTextContent("Chargement...");const r=a.querySelector("svg");o(r).toHaveAttribute("aria-labelledby",n.id),o(r).not.toHaveAttribute("aria-hidden")}},c={args:{label:void 0}},p={args:{...s.args},render:u(`
    <div style="display: flex; flex-direction: column; gap: 24px">
      <Loader v-bind="args" appearance="brand" />
      <div style="background: #1f2937; padding: 16px"><Loader v-bind="args" appearance="reverse" /></div>
    </div>
  `)},m={tags:["!autodocs"],render:u(`
    <div style="background: #1f2937; padding: 16px">
      <Loader appearance="brand" aria-label="Brand loader" />
      <Loader appearance="reverse" aria-label="Reverse loader" />
    </div>
  `),play:async({canvas:e,canvasElement:a})=>{o(e.getByLabelText("Brand loader")).toBeInTheDocument(),o(e.getByLabelText("Reverse loader")).toBeInTheDocument();const[n,r]=a.querySelectorAll("clipPath");o(n.id).not.toBe(r.id)}},g={args:{...s.args},render:u(`
    <div style="display: flex; gap: 48px">
      <Loader v-bind="args" label-position="right" />
      <Loader v-bind="args" label-position="under" />
    </div>
  `)},b={args:{...s.args},render:u(`
    <div style="display: flex; align-items: center; gap: 32px">
      <Loader v-bind="args" size="small" label="Small" />
      <Loader v-bind="args" size="medium" label="Medium" />
      <Loader v-bind="args" size="large" label="Large" />
    </div>
  `)};var C,z,k;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    appearance: "brand",
    size: "medium",
    labelPosition: "right",
    label: "Chargement..."
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    const label = canvas.getByRole("status");
    expect(label).toHaveTextContent("Chargement...");
    const ring = canvasElement.querySelector("svg");
    expect(ring).toHaveAttribute("aria-labelledby", label.id);
    expect(ring).not.toHaveAttribute("aria-hidden");
  }
}`,...(k=(z=s.parameters)==null?void 0:z.docs)==null?void 0:k.source}}};var P,B,S;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: undefined
  }
}`,...(S=(B=c.parameters)==null?void 0:B.docs)==null?void 0:S.source}}};var _,T,q;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; flex-direction: column; gap: 24px">
      <Loader v-bind="args" appearance="brand" />
      <div style="background: #1f2937; padding: 16px"><Loader v-bind="args" appearance="reverse" /></div>
    </div>
  \`)
}`,...(q=(T=p.parameters)==null?void 0:T.docs)==null?void 0:q.source}}};var A,w,R;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  render: renderTemplate(\`
    <div style="background: #1f2937; padding: 16px">
      <Loader appearance="brand" aria-label="Brand loader" />
      <Loader appearance="reverse" aria-label="Reverse loader" />
    </div>
  \`),
  play: async ({
    canvas,
    canvasElement
  }) => {
    expect(canvas.getByLabelText("Brand loader")).toBeInTheDocument();
    expect(canvas.getByLabelText("Reverse loader")).toBeInTheDocument();
    const [firstClipPath, secondClipPath] = canvasElement.querySelectorAll("clipPath");
    expect(firstClipPath.id).not.toBe(secondClipPath.id);
  }
}`,...(R=(w=m.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var D,H,I;g.parameters={...g.parameters,docs:{...(D=g.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; gap: 48px">
      <Loader v-bind="args" label-position="right" />
      <Loader v-bind="args" label-position="under" />
    </div>
  \`)
}`,...(I=(H=g.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};var E,N,O;b.parameters={...b.parameters,docs:{...(E=b.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: renderTemplate(\`
    <div style="display: flex; align-items: center; gap: 32px">
      <Loader v-bind="args" size="small" label="Small" />
      <Loader v-bind="args" size="medium" label="Medium" />
      <Loader v-bind="args" size="large" label="Large" />
    </div>
  \`)
}`,...(O=(N=b.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};const ie=["Default","WithoutLabel","Appearance","AccessibleNameWithoutLabel","LabelPosition","Size"];export{m as AccessibleNameWithoutLabel,p as Appearance,s as Default,g as LabelPosition,b as Size,c as WithoutLabel,ie as __namedExportsOrder,oe as default};
