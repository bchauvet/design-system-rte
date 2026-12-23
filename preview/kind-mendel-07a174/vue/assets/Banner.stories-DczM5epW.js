import{d as oe,u as re,w as ie,b as n,c as m,a as u,h as V,n as t,t as S,q as le,f as c,e as ce,i as I,l as _,k as pe,o as p,p as x}from"./iframe-DCMQJHlb.js";import{f as de}from"./testing.utils-DWJWtQDP.js";import{_ as w}from"./Button-sbn3yKld.js";import{_ as me}from"./Switch-D33RSVYa.js";import{I as ue}from"./Badge-C_RHerBA.js";import{u as ye}from"./useAnimatedMount-Bihu89Y6.js";import{_ as R}from"./Icon-BJYYSaog.js";import{s as ge}from"./IconButton.module-B9c4b2fx.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-BqjF-dmT.js";import"./button-badge-aaOD429C.js";import"./log-handlers-Dec9J-2e.js";import"./useContainerAttrs-OsCR78Vc.js";const be="Fermer la bannière",fe={info:"Information : ",error:"Erreur : ",success:"Succès : ",warning:"Avertissement : "},ve={info:"info",error:"dangerous",success:"check-circle",warning:"warning"},s={"rte-banner":"_rte-banner_15bk1_1","rte-banner-content":"_rte-banner-content_15bk1_37","rte-banner-title":"_rte-banner-title_15bk1_40","rte-banner-message":"_rte-banner-message_15bk1_49","rte-banner-icon":"_rte-banner-icon_15bk1_74","rte-banner-close-button":"_rte-banner-close-button_15bk1_86","rte-banner-action-button":"_rte-banner-action-button_15bk1_117","rte-sr-only":"_rte-sr-only_15bk1_136"},he=["role","aria-labelledby","aria-describedby","data-type","data-position","data-compact","data-open"],Be=["aria-label"],o=oe({__name:"Banner",props:I({type:{default:"info"},message:{},position:{default:"push"},title:{},closable:{type:Boolean},actionLabel:{},isCompact:{type:Boolean}},{isOpen:{type:Boolean,default:!0},isOpenModifiers:{}}),emits:I(["close","action"],["update:isOpen"]),setup(e,{emit:r}){const i=re(e,"isOpen"),l=r,{shouldRender:O,isAnimating:te}=ye(()=>i.value,200),E=`banner-title-${_()}`,q=`banner-message-${_()}`,k=pe("banner");ie([k,()=>e.type],()=>{var C;e.type==="error"&&((C=k.value)==null||C.focus())},{flush:"post"});function se(){i.value=!1,l("close")}return(C,T)=>n(O)?(p(),m("section",{key:0,ref_key:"banner",ref:k,role:e.type==="error"?"alert":"status",class:t(n(s)["rte-banner"]),"aria-labelledby":e.title?E:void 0,"aria-describedby":e.message?q:void 0,"data-type":e.type,"data-position":e.position,"data-compact":e.isCompact||void 0,"data-open":n(te)||void 0,tabindex:"-1"},[u("div",{class:t(n(s)["rte-banner-icon"])},[V(R,{name:n(ve)[e.type],size:32},null,8,["name"])],2),u("div",{class:t(n(s)["rte-banner-content"])},[e.title?(p(),m("span",{key:0,id:E,class:t(n(s)["rte-banner-title"])},[u("span",{class:t(n(s)["rte-sr-only"])},S(n(fe)[e.type]),3),le(S(e.title),1)],2)):c("",!0),e.message?(p(),m("div",{key:1,id:q,class:t(n(s)["rte-banner-message"])},[u("span",null,S(e.message),1)],2)):c("",!0)],2),e.actionLabel?(p(),ce(w,{key:0,label:e.actionLabel,hierarchy:"text",size:e.isCompact?"s":"m",onClick:T[0]||(T[0]=we=>l("action"))},null,8,["label","size"])):c("",!0),e.closable||e.position==="overlay"?(p(),m("button",{key:1,type:"button",class:t([n(ge)["icon-button"],n(s)["rte-banner-close-button"]]),"data-size":"m","data-variant":"neutral","data-compact-spacing":"true","aria-label":n(be),onClick:se},[V(R,{name:"close",size:n(ue).m},null,8,["size"])],10,Be)):c("",!0)],10,he)):c("",!0)}});o.__docgenInfo={exportName:"default",displayName:"Banner",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"BannerType",declarations:[],schema:{kind:"enum",type:"BannerType",schema:['"error"','"success"','"warning"','"info"']},default:'"info"'},{name:"message",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"position",global:!1,description:"",tags:[],required:!1,type:"BannerPosition",declarations:[],schema:{kind:"enum",type:"BannerPosition",schema:['"push"','"overlay"']},default:'"push"'},{name:"title",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"closable",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"actionLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"isCompact",global:!1,description:"When true, applies the compact banner layout (reduced padding + typography).",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isOpen",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',declarations:[],schema:[]},{name:"update:isOpen",description:"",tags:[],type:"[value: boolean]",signature:'(event: "update:isOpen", value: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"action",description:"",tags:[],type:"[]",signature:'(event: "action"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"type",type:"BannerType",description:"",declarations:[],schema:{kind:"enum",type:"BannerType",schema:['"error"','"success"','"warning"','"info"']}},{name:"isOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"message",type:"string",description:"",declarations:[],schema:"string"},{name:"position",type:"BannerPosition",description:"",declarations:[],schema:{kind:"enum",type:"BannerPosition",schema:['"push"','"overlay"']}},{name:"title",type:"string",description:"",declarations:[],schema:"string"},{name:"closable",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"actionLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"isCompact",type:"boolean",description:"When true, applies the compact banner layout (reduced padding + typography).",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/banner/Banner.vue"};const{expect:d,fn:ae,userEvent:B,waitFor:xe,within:L}=__STORYBOOK_MODULE_TEST__,De={title:"Composants/Banner/Banner",component:o,tags:["autodocs"],argTypes:{title:{control:"text"},message:{control:"text"},type:{control:"select",options:["info","error","success","warning"]},position:{control:"select",options:["push","overlay"]},isCompact:{control:"boolean"},closable:{control:"boolean"},actionLabel:{control:"text"}}},a={args:{title:"La mise à jour est disponible !",message:"Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",type:"info",actionLabel:"Voir les détails",closable:!0}},y={args:{...a.args},render:()=>({components:{Banner:o},template:`
      <div style="display: flex; flex-direction: column; gap: 16px; width: 700px">
        <Banner title="Information" message="Votre demande a été prise en compte." type="info" />
        <Banner title="Erreur" message="L’application est indisponible." type="error" />
        <Banner title="Succès" message="Le fichier a été enregistré." type="success" />
        <Banner title="Attention" message="Une action est requise." type="warning" />
      </div>
    `})},g={args:{...a.args,isCompact:!0,message:"Consultez les nouveautés.",actionLabel:"Visualiser",closable:!0},render:e=>({components:{Banner:o},setup:()=>({args:e}),template:'<div style="display: flex; flex-direction: column; gap: 16px"><Banner v-bind="args" /></div>'})},b={args:{...a.args,closable:!0},render:e=>({components:{Banner:o,Button:w},setup:()=>({args:e,isOpen:x(!1)}),template:`
      <div>
        <Banner v-bind="args" v-model:is-open="isOpen" />
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
      </div>
    `})},f={args:{...a.args,actionLabel:"Voir les détails",onAction:ae()},play:async({args:e,canvasElement:r})=>{await B.click(L(r).getByRole("button",{name:"Voir les détails"})),await d(e.onAction).toHaveBeenCalledOnce()}},v={args:{...a.args,closable:!0},render:e=>({components:{Banner:o,Button:w,Switch:me},setup:()=>({args:e,isOpen:x(!1),isOverlay:x(!0),widths:["200px","400px","200px","400px","200px","200px","200px","200px","400px"]}),template:`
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
    `})},h={tags:["!autodocs"],args:{...a.args,closable:!0,actionLabel:"Voir les détails",onClose:ae()},render:e=>({components:{Banner:o,Button:w},setup:()=>({args:e,isOpen:x(!0)}),template:`
      <Banner v-bind="args" v-model:is-open="isOpen" />
      <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
    `}),play:async({args:e,canvasElement:r})=>{const i=L(r);de();const l=i.getByRole("status"),O=L(l).getAllByRole("button")[1];await B.tab(),await B.tab(),await d(O).toHaveFocus(),await B.keyboard("{Enter}"),await xe(()=>d(l).not.toBeInTheDocument()),await d(e.onClose).toHaveBeenCalledOnce(),await d(i.getByRole("button",{name:"Show banner"})).toBeInTheDocument()}};var A,D,z;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(M=(F=g.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var K,U,j;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(j=(U=b.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};var W,Y,G;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(G=(Y=f.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,X;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(ne=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};const ze=["Default","Type","Compact","Closable","WithAction","Overlay","KeyboardInteraction"];export{b as Closable,g as Compact,a as Default,h as KeyboardInteraction,v as Overlay,y as Type,f as WithAction,ze as __namedExportsOrder,De as default};
