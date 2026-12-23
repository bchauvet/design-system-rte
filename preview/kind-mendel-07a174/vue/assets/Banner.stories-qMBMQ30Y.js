import{d as ie,u as oe,w as re,b as n,c as u,a as m,h as V,n as t,t as S,q as le,f as c,e as ce,i as I,l as _,k as de,o as d,p as x}from"./iframe-BSBRVPVE.js";import{f as pe}from"./testing.utils-DWJWtQDP.js";import{_ as w}from"./Button-CTGapXRt.js";import{_ as ue}from"./Switch-C5Kw1ztx.js";import{I as me}from"./Badge-zPrvGY8W.js";import{u as ye}from"./useAnimatedMount-C_5MEDrE.js";import{_ as R}from"./Icon-oAHrElHH.js";import{s as ge}from"./IconButton.module-B9c4b2fx.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./button-badge-DjENpC8z.js";import"./log-handlers-Hz0GUguM.js";import"./useContainerAttrs-N38ygdxd.js";const fe="Fermer la bannière",be={info:"Information : ",error:"Erreur : ",success:"Succès : ",warning:"Avertissement : "},ve={info:"info",error:"dangerous",success:"check-circle",warning:"warning"},s={"rte-banner":"_rte-banner_15bk1_1","rte-banner-content":"_rte-banner-content_15bk1_37","rte-banner-title":"_rte-banner-title_15bk1_40","rte-banner-message":"_rte-banner-message_15bk1_49","rte-banner-icon":"_rte-banner-icon_15bk1_74","rte-banner-close-button":"_rte-banner-close-button_15bk1_86","rte-banner-action-button":"_rte-banner-action-button_15bk1_117","rte-sr-only":"_rte-sr-only_15bk1_136"},he=["role","aria-labelledby","aria-describedby","data-type","data-position","data-compact","data-open"],Be=["aria-label"],i=ie({__name:"Banner",props:I({type:{default:"info"},message:{},position:{default:"push"},title:{},closable:{type:Boolean},actionLabel:{},isCompact:{type:Boolean}},{isOpen:{type:Boolean,default:!0},isOpenModifiers:{}}),emits:I(["close","action"],["update:isOpen"]),setup(e,{emit:o}){const r=oe(e,"isOpen"),l=o,{shouldRender:k,isAnimating:te}=ye(()=>r.value,200),E=`banner-title-${_()}`,q=`banner-message-${_()}`,O=de("banner");re([O,()=>e.type],()=>{var C;e.type==="error"&&((C=O.value)==null||C.focus())},{flush:"post"});function se(){r.value=!1,l("close")}return(C,T)=>n(k)?(d(),u("section",{key:0,ref_key:"banner",ref:O,role:e.type==="error"?"alert":"status",class:t(n(s)["rte-banner"]),"aria-labelledby":e.title?E:void 0,"aria-describedby":e.message?q:void 0,"data-type":e.type,"data-position":e.position,"data-compact":e.isCompact||void 0,"data-open":n(te)||void 0,tabindex:"-1"},[m("div",{class:t(n(s)["rte-banner-icon"])},[V(R,{name:n(ve)[e.type],size:32},null,8,["name"])],2),m("div",{class:t(n(s)["rte-banner-content"])},[e.title?(d(),u("span",{key:0,id:E,class:t(n(s)["rte-banner-title"])},[m("span",{class:t(n(s)["rte-sr-only"])},S(n(be)[e.type]),3),le(S(e.title),1)],2)):c("",!0),e.message?(d(),u("div",{key:1,id:q,class:t(n(s)["rte-banner-message"])},[m("span",null,S(e.message),1)],2)):c("",!0)],2),e.actionLabel?(d(),ce(w,{key:0,label:e.actionLabel,hierarchy:"text",size:e.isCompact?"s":"m",onClick:T[0]||(T[0]=we=>l("action"))},null,8,["label","size"])):c("",!0),e.closable||e.position==="overlay"?(d(),u("button",{key:1,type:"button",class:t([n(ge)["icon-button"],n(s)["rte-banner-close-button"]]),"data-size":"m","data-variant":"neutral","data-compact-spacing":"true","aria-label":n(fe),onClick:se},[V(R,{name:"close",size:n(me).m},null,8,["size"])],10,Be)):c("",!0)],10,he)):c("",!0)}});i.__docgenInfo={exportName:"default",displayName:"Banner",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"BannerType | undefined",declarations:[],schema:{kind:"enum",type:"BannerType | undefined",schema:["undefined",'"error"','"success"','"warning"','"info"']},default:'"info"'},{name:"title",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",global:!1,description:"When true, applies the compact banner layout (reduced padding + typography).",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"position",global:!1,description:"",tags:[],required:!1,type:"BannerPosition | undefined",declarations:[],schema:{kind:"enum",type:"BannerPosition | undefined",schema:["undefined",'"push"','"overlay"']},default:'"push"'},{name:"message",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"closable",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"actionLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isOpen",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',declarations:[],schema:[]},{name:"update:isOpen",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isOpen", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"action",description:"",tags:[],type:"[]",signature:'(event: "action"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"title",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"type",type:"BannerType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BannerType | undefined",schema:["undefined",'"error"','"success"','"warning"','"info"']}},{name:"isOpen",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCompact",type:"boolean | undefined",description:"When true, applies the compact banner layout (reduced padding + typography).",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"position",type:"BannerPosition | undefined",description:"",declarations:[],schema:{kind:"enum",type:"BannerPosition | undefined",schema:["undefined",'"push"','"overlay"']}},{name:"message",type:"string",description:"",declarations:[],schema:"string"},{name:"closable",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"actionLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/banner/Banner.vue"};const{expect:p,fn:ae,userEvent:B,waitFor:xe,within:L}=__STORYBOOK_MODULE_TEST__,De={title:"Composants/Banner/Banner",component:i,tags:["autodocs"],argTypes:{title:{control:"text"},message:{control:"text"},type:{control:"select",options:["info","error","success","warning"]},position:{control:"select",options:["push","overlay"]},isCompact:{control:"boolean"},closable:{control:"boolean"},actionLabel:{control:"text"}}},a={args:{title:"La mise à jour est disponible !",message:"Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",type:"info",actionLabel:"Voir les détails",closable:!0}},y={args:{...a.args},render:()=>({components:{Banner:i},template:`
      <div style="display: flex; flex-direction: column; gap: 16px; width: 700px">
        <Banner title="Information" message="Votre demande a été prise en compte." type="info" />
        <Banner title="Erreur" message="L’application est indisponible." type="error" />
        <Banner title="Succès" message="Le fichier a été enregistré." type="success" />
        <Banner title="Attention" message="Une action est requise." type="warning" />
      </div>
    `})},g={args:{...a.args,isCompact:!0,message:"Consultez les nouveautés.",actionLabel:"Visualiser",closable:!0},render:e=>({components:{Banner:i},setup:()=>({args:e}),template:'<div style="display: flex; flex-direction: column; gap: 16px"><Banner v-bind="args" /></div>'})},f={args:{...a.args,closable:!0},render:e=>({components:{Banner:i,Button:w},setup:()=>({args:e,isOpen:x(!1)}),template:`
      <div>
        <Banner v-bind="args" v-model:is-open="isOpen" />
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
      </div>
    `})},b={args:{...a.args,actionLabel:"Voir les détails",onAction:ae()},play:async({args:e,canvasElement:o})=>{await B.click(L(o).getByRole("button",{name:"Voir les détails"})),await p(e.onAction).toHaveBeenCalledOnce()}},v={args:{...a.args,closable:!0},render:e=>({components:{Banner:i,Button:w,Switch:ue},setup:()=>({args:e,isOpen:x(!1),isOverlay:x(!0),widths:["200px","400px","200px","400px","200px","200px","200px","200px","400px"]}),template:`
      <Banner v-bind="args" v-model:is-open="isOpen" :position="isOverlay ? 'overlay' : 'push'" />
      <div style="gap: 16px; display: flex; flex-direction: column; align-items: flex-start; margin-top: 10px">
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
        <Switch v-model:checked="isOverlay" :label="(isOverlay ? 'Overlay' : 'Push') + ' mode'" />
        <div style="width: 100%; display: flex; gap: 16px; flex-wrap: wrap">
          <div
            v-for="(width, index) in widths"
            :key="index"
            :style="{ width, height: '300px', backgroundColor: '#e1e1e0' }"
          />
        </div>
      </div>
    `})},h={tags:["!autodocs"],args:{...a.args,closable:!0,actionLabel:"Voir les détails",onClose:ae()},render:e=>({components:{Banner:i,Button:w},setup:()=>({args:e,isOpen:x(!0)}),template:`
      <Banner v-bind="args" v-model:is-open="isOpen" />
      <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
    `}),play:async({args:e,canvasElement:o})=>{const r=L(o);pe();const l=r.getByRole("status"),k=L(l).getAllByRole("button")[1];await B.tab(),await B.tab(),await p(k).toHaveFocus(),await B.keyboard("{Enter}"),await xe(()=>p(l).not.toBeInTheDocument()),await p(e.onClose).toHaveBeenCalledOnce(),await p(r.getByRole("button",{name:"Show banner"})).toBeInTheDocument()}};var A,D,z;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    title: "La mise à jour est disponible !",
    message: "Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",
    type: "info",
    actionLabel: "Voir les détails",
    closable: true
  }
}`,...(z=(D=a.parameters)==null?void 0:D.docs)==null?void 0:z.source}}};var H,P,N;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: () => ({
    components: {
      Banner
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 16px; width: 700px">
        <Banner title="Information" message="Votre demande a été prise en compte." type="info" />
        <Banner title="Erreur" message="L’application est indisponible." type="error" />
        <Banner title="Succès" message="Le fichier a été enregistré." type="success" />
        <Banner title="Attention" message="Une action est requise." type="warning" />
      </div>
    \`
  })
}`,...(N=(P=y.parameters)==null?void 0:P.docs)==null?void 0:N.source}}};var $,F,M;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true,
    message: "Consultez les nouveautés.",
    actionLabel: "Visualiser",
    closable: true
  },
  render: args => ({
    components: {
      Banner
    },
    setup: () => ({
      args
    }),
    template: \`<div style="display: flex; flex-direction: column; gap: 16px"><Banner v-bind="args" /></div>\`
  })
}`,...(M=(F=g.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var K,U,j;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    closable: true
  },
  render: args => ({
    components: {
      Banner,
      Button
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <div>
        <Banner v-bind="args" v-model:is-open="isOpen" />
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
      </div>
    \`
  })
}`,...(j=(U=f.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};var W,Y,G;b.parameters={...b.parameters,docs:{...(W=b.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    actionLabel: "Voir les détails",
    onAction: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Voir les détails"
    }));
    await expect(args.onAction).toHaveBeenCalledOnce();
  }
}`,...(G=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,X;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    closable: true
  },
  render: args => ({
    components: {
      Banner,
      Button,
      Switch
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      isOverlay: ref(true),
      widths: ["200px", "400px", "200px", "400px", "200px", "200px", "200px", "200px", "400px"]
    }),
    template: \`
      <Banner v-bind="args" v-model:is-open="isOpen" :position="isOverlay ? 'overlay' : 'push'" />
      <div style="gap: 16px; display: flex; flex-direction: column; align-items: flex-start; margin-top: 10px">
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
        <Switch v-model:checked="isOverlay" :label="(isOverlay ? 'Overlay' : 'Push') + ' mode'" />
        <div style="width: 100%; display: flex; gap: 16px; flex-wrap: wrap">
          <div
            v-for="(width, index) in widths"
            :key="index"
            :style="{ width, height: '300px', backgroundColor: '#e1e1e0' }"
          />
        </div>
      </div>
    \`
  })
}`,...(X=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ne;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    closable: true,
    actionLabel: "Voir les détails",
    onClose: fn()
  },
  render: args => ({
    components: {
      Banner,
      Button
    },
    setup: () => ({
      args,
      isOpen: ref(true)
    }),
    template: \`
      <Banner v-bind="args" v-model:is-open="isOpen" />
      <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
    \`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const banner = canvas.getByRole("status");
    const closeButton = within(banner).getAllByRole("button")[1];
    await userEvent.tab();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(banner).not.toBeInTheDocument());
    await expect(args.onClose).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("button", {
      name: "Show banner"
    })).toBeInTheDocument();
  }
}`,...(ne=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};const ze=["Default","Type","Compact","Closable","WithAction","Overlay","KeyboardInteraction"];export{f as Closable,g as Compact,a as Default,h as KeyboardInteraction,v as Overlay,y as Type,b as WithAction,ze as __namedExportsOrder,De as default};
