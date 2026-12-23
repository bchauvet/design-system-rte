import{d as k,c as _,r as G,o as T,n as S,j as q}from"./iframe-DCMQJHlb.js";import"./preload-helper-Dp1pzeXC.js";const N=["data-gridtype"],i=k({__name:"Grid",props:{gridType:{default:"fluid"}},setup(e){return(s,l)=>(T(),_("div",{class:"rte-grid","data-gridtype":e.gridType},[G(s.$slots,"default")],8,N))}});i.__docgenInfo={exportName:"default",displayName:"Grid",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"gridType",global:!1,description:"",tags:[],required:!1,type:"GridType",declarations:[],schema:{kind:"enum",type:"GridType",schema:['"fluid"','"fixed-narrow"','"fixed-wide"']},default:'"fluid"'}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"gridType",type:"GridType",description:"",declarations:[],schema:{kind:"enum",type:"GridType",schema:['"fluid"','"fixed-narrow"','"fixed-wide"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/grid/Grid.vue"};const d=k({__name:"GridCol",props:{xxs:{},xs:{},s:{},m:{},l:{},xl:{}},setup(e){const s=e,l=["xxs","xs","s","m","l","xl"],w=q(()=>l.filter(n=>s[n]).map(n=>`rte-col-${n}-${s[n]}`));return(n,B)=>(T(),_("div",{class:S(["rte-col",w.value])},[G(n.$slots,"default")],2))}});d.__docgenInfo={exportName:"default",displayName:"GridCol",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"xxs",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"xs",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"s",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"m",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"l",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"},{name:"xl",global:!1,description:"",tags:[],required:!1,type:"number",declarations:[],schema:"number"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"xxs",type:"number",description:"",declarations:[],schema:"number"},{name:"xs",type:"number",description:"",declarations:[],schema:"number"},{name:"s",type:"number",description:"",declarations:[],schema:"number"},{name:"m",type:"number",description:"",declarations:[],schema:"number"},{name:"l",type:"number",description:"",declarations:[],schema:"number"},{name:"xl",type:"number",description:"",declarations:[],schema:"number"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/grid/GridCol.vue"};const{expect:R}=__STORYBOOK_MODULE_TEST__,O=12,I={title:"Composants/Grid",component:i,tags:["autodocs"],argTypes:{gridType:{control:"select",options:["fluid","fixed-narrow","fixed-wide"]}},decorators:[()=>({template:'<div class="sb-css-grid-container"><story /></div>'})],render:e=>({components:{Grid:i,GridCol:d},setup:()=>({args:e,COLUMN_NUMBER:O}),template:`
      <Grid v-bind="args" data-testid="grid">
        <GridCol v-for="column in COLUMN_NUMBER" :key="column" />
      </Grid>
    `})},r={args:{gridType:"fluid"}},a={args:{gridType:"fixed-wide"}},t={args:{gridType:"fixed-narrow"}},E=[{xxs:1,xs:1,s:3,m:4,l:4,xl:12},{xxs:1,xs:3,s:3,m:4,l:8,xl:12},{xxs:2,xs:2,s:3,m:4,l:10,xl:12},{xxs:2,xs:6,s:6,m:4,l:12,xl:12}],o={args:{gridType:"fluid"},render:e=>({components:{Grid:i,GridCol:d},setup:()=>({args:e,responsiveColumns:E}),template:`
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
    `}),play:async({canvas:e})=>{R(e.getByTestId("grid").firstElementChild).toHaveClass("rte-col","rte-col-xxs-1","rte-col-xl-12")}};var p,c,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    gridType: "fluid"
  }
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var u,y,g;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    gridType: "fixed-wide"
  }
}`,...(g=(y=a.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var f,x,b;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    gridType: "fixed-narrow"
  }
}`,...(b=(x=t.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var v,h,C;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    gridType: "fluid"
  },
  render: args => ({
    components: {
      Grid,
      GridCol
    },
    setup: () => ({
      args,
      responsiveColumns
    }),
    template: \`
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
    \`
  }),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByTestId("grid").firstElementChild).toHaveClass("rte-col", "rte-col-xxs-1", "rte-col-xl-12");
  }
}`,...(C=(h=o.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};const K=["Fluid","FixedWide","FixedNarrow","ResponsiveColumns"];export{t as FixedNarrow,a as FixedWide,r as Fluid,o as ResponsiveColumns,K as __namedExportsOrder,I as default};
