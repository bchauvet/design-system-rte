import{d as C,c as _,r as G,o as T,n as S,j as q}from"./iframe-BSBRVPVE.js";import"./preload-helper-Dp1pzeXC.js";const N=["data-gridtype"],t=C({__name:"Grid",props:{gridType:{default:"fluid"}},setup(e){return(d,l)=>(T(),_("div",{class:"rte-grid","data-gridtype":e.gridType},[G(d.$slots,"default")],8,N))}});t.__docgenInfo={exportName:"default",displayName:"Grid",type:1,props:[{name:"gridType",global:!1,description:"",tags:[],required:!1,type:"GridType | undefined",declarations:[],schema:{kind:"enum",type:"GridType | undefined",schema:["undefined",'"fluid"','"fixed-narrow"','"fixed-wide"']},default:'"fluid"'},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"gridType",type:"GridType | undefined",description:"",declarations:[],schema:{kind:"enum",type:"GridType | undefined",schema:["undefined",'"fluid"','"fixed-narrow"','"fixed-wide"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/grid/Grid.vue"};const o=C({__name:"GridCol",props:{xxs:{},xs:{},s:{},m:{},l:{},xl:{}},setup(e){const d=e,l=["xxs","xs","s","m","l","xl"],w=q(()=>l.filter(n=>d[n]).map(n=>`rte-col-${n}-${d[n]}`));return(n,B)=>(T(),_("div",{class:S(["rte-col",w.value])},[G(n.$slots,"default")],2))}});o.__docgenInfo={exportName:"default",displayName:"GridCol",type:1,props:[{name:"xxs",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"xs",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"s",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"m",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"l",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"xl",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"s",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"m",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"l",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"xs",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"xxs",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"xl",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/grid/GridCol.vue"};const{expect:R}=__STORYBOOK_MODULE_TEST__,O=12,I={title:"Composants/Grid",component:t,tags:["autodocs"],argTypes:{gridType:{control:"select",options:["fluid","fixed-narrow","fixed-wide"]}},decorators:[()=>({template:'<div class="sb-css-grid-container"><story /></div>'})],render:e=>({components:{Grid:t,GridCol:o},setup:()=>({args:e,COLUMN_NUMBER:O}),template:`
      <Grid v-bind="args" data-testid="grid">
        <GridCol v-for="column in COLUMN_NUMBER" :key="column" />
      </Grid>
    `})},s={args:{gridType:"fluid"}},r={args:{gridType:"fixed-wide"}},a={args:{gridType:"fixed-narrow"}},E=[{xxs:1,xs:1,s:3,m:4,l:4,xl:12},{xxs:1,xs:3,s:3,m:4,l:8,xl:12},{xxs:2,xs:2,s:3,m:4,l:10,xl:12},{xxs:2,xs:6,s:6,m:4,l:12,xl:12}],i={args:{gridType:"fluid"},render:e=>({components:{Grid:t,GridCol:o},setup:()=>({args:e,responsiveColumns:E}),template:`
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
    `}),play:async({canvas:e})=>{R(e.getByTestId("grid").firstElementChild).toHaveClass("rte-col","rte-col-xxs-1","rte-col-xl-12")}};var u,m,p;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    gridType: "fluid"
  }
}`,...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,f,y;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    gridType: "fixed-wide"
  }
}`,...(y=(f=r.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var g,x,b;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    gridType: "fixed-narrow"
  }
}`,...(b=(x=a.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var h,v,k;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(k=(v=i.parameters)==null?void 0:v.docs)==null?void 0:k.source}}};const K=["Fluid","FixedWide","FixedNarrow","ResponsiveColumns"];export{a as FixedNarrow,r as FixedWide,s as Fluid,i as ResponsiveColumns,K as __namedExportsOrder,I as default};
