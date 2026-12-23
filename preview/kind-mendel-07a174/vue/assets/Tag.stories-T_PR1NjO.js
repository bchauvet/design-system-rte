import{e as K,a as z}from"./testing.utils-DSRoPoQN.js";import{_ as G,i as U,R as $,T as F}from"./Icon-BTJbCSEh.js";import{d as M,w as Y,o as m,h as H,c as J,b as p,f as Q,t as X,g as b,u as y,e as v}from"./iframe-BgqHdDaF.js";import"./preload-helper-Dp1pzeXC.js";const W="Tag: The 'label' prop is required.",Z="_tag_1diw1_1",f={tag:Z,"tag-label":"_tag-label_1diw1_12"},ee=["data-tag-type","data-status","data-color","data-compact-spacing"],u=M({__name:"Tag",props:{tagType:{default:"status"},status:{default:"success"},color:{},compactSpacing:{type:Boolean},label:{},iconName:{}},setup(e){const o={success:"check-circle",information:"info",warning:"warning",alert:"dangerous"},t=v(()=>e.tagType==="status"?o[e.status]??e.iconName:e.iconName),g=v(()=>!t.value||U(t.value));return Y(()=>{g.value?e.label||console.error(W):console.warn(`Tag: Invalid icon name "${t.value}". Please use a valid icon key.`)}),(le,re)=>g.value&&e.label?(m(),H("div",{key:0,class:b(y(f).tag),"data-tag-type":e.tagType,"data-status":e.status,"data-color":e.color,"data-compact-spacing":e.compactSpacing},[t.value?(m(),J(G,{key:0,name:t.value,size:16},null,8,["name"])):p("",!0),Q("span",{class:b(y(f)["tag-label"])},X(e.label),3)],10,ee)):p("",!0)}});u.__docgenInfo={exportName:"default",displayName:"Tag",type:1,props:[{name:"tagType",global:!1,description:"",tags:[],required:!1,type:"TagType",declarations:[],schema:{kind:"enum",type:"TagType",schema:['"status"','"decorative"']},default:'"status"'},{name:"status",global:!1,description:"",tags:[],required:!1,type:"TagStatus",declarations:[],schema:{kind:"enum",type:"TagStatus",schema:['"success"','"information"','"warning"','"alert"']},default:'"success"'},{name:"color",global:!1,description:"",tags:[],required:!1,type:"TagColor",declarations:[],schema:{kind:"enum",type:"TagColor",schema:['"brand"','"neutral"','"neutral-bold"','"bleu-iceberg"','"bleu-iceberg-bold"','"vert-foret"','"vert-foret-bold"','"violet"','"violet-bold"','"bleu-rte"','"bleu-rte-bold"','"bleu-digital"','"bleu-digital-bold"','"marine"','"marine-bold"','"bleu-petrole"','"bleu-petrole-bold"','"bleu-cyan"','"bleu-cyan-bold"','"vert"','"vert-bold"','"vert-indications"','"vert-indications-bold"','"vert-digital"','"vert-digital-bold"','"jaune"','"jaune-bold"','"jaune-ocre"','"jaune-ocre-bold"','"jaune-indications"','"jaune-indications-bold"','"saumon"','"saumon-bold"','"rose"','"rose-bold"','"fuschia"','"fuschia-bold"','"rouge-indication"','"rouge-indication-bold"','"taupe"','"taupe-bold"']}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"iconName",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"status",type:"TagStatus",description:"",declarations:[],schema:{kind:"enum",type:"TagStatus",schema:['"success"','"information"','"warning"','"alert"']}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"compactSpacing",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"color",type:"TagColor",description:"",declarations:[],schema:{kind:"enum",type:"TagColor",schema:['"brand"','"neutral"','"neutral-bold"','"bleu-iceberg"','"bleu-iceberg-bold"','"vert-foret"','"vert-foret-bold"','"violet"','"violet-bold"','"bleu-rte"','"bleu-rte-bold"','"bleu-digital"','"bleu-digital-bold"','"marine"','"marine-bold"','"bleu-petrole"','"bleu-petrole-bold"','"bleu-cyan"','"bleu-cyan-bold"','"vert"','"vert-bold"','"vert-indications"','"vert-indications-bold"','"vert-digital"','"vert-digital-bold"','"jaune"','"jaune-bold"','"jaune-ocre"','"jaune-ocre-bold"','"jaune-indications"','"jaune-indications-bold"','"saumon"','"saumon-bold"','"rose"','"rose-bold"','"fuschia"','"fuschia-bold"','"rouge-indication"','"rouge-indication-bold"','"taupe"','"taupe-bold"']}},{name:"tagType",type:"TagType",description:"",declarations:[],schema:{kind:"enum",type:"TagType",schema:['"status"','"decorative"']}},{name:"iconName",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/tag/Tag.vue"};const ae=[{key:"success",examples:[{status:"success",label:"Validé"},{status:"success",label:"Payé",compactSpacing:!0},{status:"success",label:"Approuvé"},{status:"success",label:"Publié",compactSpacing:!0}]},{key:"information",examples:[{status:"information",label:"Ouvert"},{status:"information",label:"Actif",compactSpacing:!0}]},{key:"warning",examples:[{status:"warning",label:"Expiré"},{status:"warning",label:"Niveau bas",compactSpacing:!0},{status:"warning",label:"En attente"},{status:"warning",label:"Non publié",compactSpacing:!0}]},{key:"alert",examples:[{status:"alert",label:"Erreur"},{status:"alert",label:"Abandonné",compactSpacing:!0},{status:"alert",label:"Suspendu"},{status:"alert",label:"Supprimé",compactSpacing:!0}]}],te=[[{color:"brand",label:"Data",iconName:"database"},{color:"violet",label:"Consommation",iconName:"power-plug"},{color:"vert-digital",label:"Ventes",iconName:"trending-up"},{color:"bleu-digital",label:"Sécurisé",iconName:"lock"},{color:"jaune-indications",label:"Public",iconName:"public"}],[{color:"brand",label:"Data",iconName:"database"},{color:"violet-bold",label:"Consommation",iconName:"power-plug"},{color:"vert-digital-bold",label:"Ventes",iconName:"trending-up"},{color:"bleu-digital-bold",label:"Sécurisé",iconName:"lock"},{color:"jaune-indications-bold",label:"Public",iconName:"public"}]],{expect:d}=__STORYBOOK_MODULE_TEST__,oe=Object.keys($),ne=Object.keys(F),se=["brand","neutral","neutral-bold","bleu-iceberg","bleu-iceberg-bold","vert-foret","vert-foret-bold","violet","violet-bold","bleu-rte","bleu-rte-bold","bleu-digital","bleu-digital-bold","marine","marine-bold","bleu-petrole","bleu-petrole-bold","bleu-cyan","bleu-cyan-bold","vert","vert-bold","vert-indications","vert-indications-bold","vert-digital","vert-digital-bold","jaune","jaune-bold","jaune-ocre","jaune-ocre-bold","jaune-indications","jaune-indications-bold","saumon","saumon-bold","rose","rose-bold","fuschia","fuschia-bold","rouge-indication","rouge-indication-bold","taupe","taupe-bold"],ge={title:"Composants/Tag/Tag",component:u,tags:["autodocs"],argTypes:{tagType:{control:"select",options:["status","decorative"]},status:{control:"select",options:["success","information","warning","alert"]},color:{control:"select",options:se},compactSpacing:{control:"boolean"},iconName:{control:"select",options:[void 0,...oe,...ne],description:"Icon to display on the tag"}}},a={args:{tagType:"status",status:"success",color:"brand",compactSpacing:!1,label:"Tag Label",iconName:void 0},play:async({canvas:e})=>{var o;d((o=e.getByText("Tag Label").previousElementSibling)==null?void 0:o.tagName).toBe("svg")}},n={args:{...a.args,label:""},beforeEach:z(W),play:async({canvasElement:e})=>{d(e.querySelector('[data-tag-type="status"]')).not.toBeInTheDocument()}},s={tags:["!autodocs"],args:{tagType:"decorative",label:"Tag Label",iconName:"not-an-icon"},beforeEach:K('Tag: Invalid icon name "not-an-icon"'),play:async({canvas:e})=>{d(e.queryByText("Tag Label")).not.toBeInTheDocument()}},l={args:{...a.args,tagType:"decorative",color:"jaune",label:"Decorative Tag"}},r={args:{...a.args,tagType:"decorative",color:"jaune",label:"Decorative Tag with Icon",iconName:"check"}},c={args:{...a.args,tagType:"decorative",color:"jaune",compactSpacing:!0,label:"Compact Tag"}},i={args:{...a.args},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>({components:{Tag:u},setup:()=>({tagThemingDecorativeRows:te,tagThemingStatusColumns:ae}),template:`
      <div class="tag-theming">
        <section class="tag-theming__status" aria-label="Status tags">
          <div v-for="{ key, examples } in tagThemingStatusColumns" :key="key" class="tag-theming__status-column">
            <Tag
              v-for="example in examples"
              :key="example.label"
              tag-type="status"
              :status="example.status"
              :label="example.label"
              :compact-spacing="example.compactSpacing"
            />
          </div>
        </section>
        <section
          v-for="(row, rowIndex) in tagThemingDecorativeRows"
          :key="rowIndex"
          class="tag-theming__decorative"
          :aria-label="'Decorative tags row ' + (rowIndex + 1)"
        >
          <Tag
            v-for="example in row"
            :key="example.label"
            tag-type="decorative"
            :color="example.color"
            :label="example.label"
            :icon-name="example.iconName"
          />
        </section>
      </div>
    `})};var T,h,x;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    tagType: "status",
    status: "success",
    color: "brand",
    compactSpacing: false,
    label: "Tag Label",
    iconName: undefined
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getByText("Tag Label").previousElementSibling?.tagName).toBe("svg");
  }
}`,...(x=(h=a.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var k,S,w;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    label: ""
  },
  beforeEach: acceptLogError(TAG_ERROR_NO_LABEL),
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector('[data-tag-type="status"]')).not.toBeInTheDocument();
  }
}`,...(w=(S=n.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var N,I,j;s.parameters={...s.parameters,docs:{...(N=s.parameters)==null?void 0:N.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    tagType: "decorative",
    label: "Tag Label",
    iconName: "not-an-icon"
  },
  beforeEach: expectLogWarn('Tag: Invalid icon name "not-an-icon"'),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByText("Tag Label")).not.toBeInTheDocument();
  }
}`,...(j=(I=s.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var _,D,E;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag"
  }
}`,...(E=(D=l.parameters)==null?void 0:D.docs)==null?void 0:E.source}}};var C,B,L;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag with Icon",
    iconName: "check"
  }
}`,...(L=(B=r.parameters)==null?void 0:B.docs)==null?void 0:L.source}}};var R,q,O;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    compactSpacing: true,
    label: "Compact Tag"
  }
}`,...(O=(q=c.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var P,V,A;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen"
  },
  render: () => ({
    components: {
      Tag
    },
    setup: () => ({
      tagThemingDecorativeRows,
      tagThemingStatusColumns
    }),
    template: \`
      <div class="tag-theming">
        <section class="tag-theming__status" aria-label="Status tags">
          <div v-for="{ key, examples } in tagThemingStatusColumns" :key="key" class="tag-theming__status-column">
            <Tag
              v-for="example in examples"
              :key="example.label"
              tag-type="status"
              :status="example.status"
              :label="example.label"
              :compact-spacing="example.compactSpacing"
            />
          </div>
        </section>
        <section
          v-for="(row, rowIndex) in tagThemingDecorativeRows"
          :key="rowIndex"
          class="tag-theming__decorative"
          :aria-label="'Decorative tags row ' + (rowIndex + 1)"
        >
          <Tag
            v-for="example in row"
            :key="example.label"
            tag-type="decorative"
            :color="example.color"
            :label="example.label"
            :icon-name="example.iconName"
          />
        </section>
      </div>
    \`
  })
}`,...(A=(V=i.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};const me=["Default","WithoutLabel","InvalidIcon","Decorative","WithIcon","Compact","Theming"];export{c as Compact,l as Decorative,a as Default,s as InvalidIcon,i as Theming,r as WithIcon,n as WithoutLabel,me as __namedExportsOrder,ge as default};
