import{a as ve,T as ye}from"./keyboard-test.constants-CjCB-RJa.js";import{d as fe,u as Pe,c as l,F as y,s as C,a as he,n as p,b as d,f as Te,i as Be,j as b,o as c,h as S,t as Le,p as xe}from"./iframe-BSBRVPVE.js";import{_ as D}from"./Icon-oAHrElHH.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";const _e="Pagination",Ae="Première page",Ge="Page précédente",ke="Page suivante",Ee="Dernière page",Ne=7;function Ie(e){return`Page ${e}`}function f(e,a){return Array.from({length:a-e+1},(s,t)=>({type:"page",page:e+t}))}function Ce(e,a,s=Ne){if(!a)return[];if(a<=s)return f(1,a);const t=s-2,E=t-1,v=a-(t-2);if(e<=E)return[...f(1,t),{type:"ellipsis"},{type:"page",page:a}];if(e>=v)return[{type:"page",page:1},{type:"ellipsis"},...f(a-t+1,a)];const m=Math.floor((s-5)/2);return[{type:"page",page:1},{type:"ellipsis"},...f(e-m,e+m),{type:"ellipsis"},{type:"page",page:a}]}const u={"rte-pagination":"_rte-pagination_a7pbt_1","rte-pagination-nav-control":"_rte-pagination-nav-control_a7pbt_7","rte-pagination-pages":"_rte-pagination-pages_a7pbt_30","rte-pagination-page":"_rte-pagination-page_a7pbt_30","rte-pagination-ellipsis":"_rte-pagination-ellipsis_a7pbt_38"},He=["data-appearance","aria-label"],Se=["data-testid","aria-disabled","data-disabled","aria-label","onClick"],De=["aria-current","data-active","aria-label","data-testid","onClick"],we=["data-testid","aria-disabled","data-disabled","aria-label","onClick"],w=16,H=fe({__name:"Pagination",props:Be({totalPages:{},appearance:{default:"neutral"},hasGoToFirst:{type:Boolean,default:!0},hasGoToPrev:{type:Boolean,default:!0},hasGoToNext:{type:Boolean,default:!0},hasGoToLast:{type:Boolean,default:!0},ariaLabel:{default:()=>_e}},{activePage:{required:!0},activePageModifiers:{}}),emits:["update:activePage"],setup(e){const a=Pe(e,"activePage"),s=b(()=>Ce(a.value,e.totalPages)),t=b(()=>[{id:"first",isShown:e.hasGoToFirst,icon:"first-page",label:Ae,page:1},{id:"prev",isShown:e.hasGoToPrev,icon:"arrow-chevron-left",label:Ge,page:a.value-1}].filter(({isShown:i})=>i)),E=b(()=>[{id:"next",isShown:e.hasGoToNext,icon:"arrow-chevron-right",label:ke,page:a.value+1},{id:"last",isShown:e.hasGoToLast,icon:"last-page",label:Ee,page:e.totalPages}].filter(({isShown:i})=>i)),v=b(()=>a.value<=1||void 0),m=b(()=>a.value>=e.totalPages||void 0);function N(i){i>=1&&i<=e.totalPages&&i!==a.value&&(a.value=i)}return(i,qe)=>e.totalPages>1?(c(),l("nav",{key:0,class:p(d(u)["rte-pagination"]),"data-testid":"pagination","data-appearance":e.appearance,"aria-label":e.ariaLabel},[(c(!0),l(y,null,C(t.value,n=>(c(),l("button",{key:n.id,type:"button",class:p(d(u)["rte-pagination-nav-control"]),"data-testid":`pagination-go-to-${n.id}`,"aria-disabled":v.value,"data-disabled":v.value,"aria-label":n.label,onClick:I=>N(n.page)},[S(D,{name:n.icon,appearance:"filled",size:w},null,8,["name"])],10,Se))),128)),he("div",{class:p(d(u)["rte-pagination-pages"])},[(c(!0),l(y,null,C(s.value,(n,I)=>(c(),l(y,{key:n.type==="page"?`page-${n.page}`:`ellipsis-${I}`},[n.type==="page"?(c(),l("button",{key:0,type:"button",class:p(d(u)["rte-pagination-page"]),"aria-current":n.page===a.value?"page":void 0,"data-active":n.page===a.value||void 0,"aria-label":d(Ie)(n.page),"data-testid":`pagination-page-${n.page}`,onClick:Re=>N(n.page)},Le(n.page),11,De)):(c(),l("span",{key:1,class:p(d(u)["rte-pagination-ellipsis"]),"aria-hidden":"true"},"...",2))],64))),128))],2),(c(!0),l(y,null,C(E.value,n=>(c(),l("button",{key:n.id,type:"button",class:p(d(u)["rte-pagination-nav-control"]),"data-testid":`pagination-go-to-${n.id}`,"aria-disabled":m.value,"data-disabled":m.value,"aria-label":n.label,onClick:I=>N(n.page)},[S(D,{name:n.icon,appearance:"filled",size:w},null,8,["name"])],10,we))),128))],10,He)):Te("",!0)}});H.__docgenInfo={exportName:"default",displayName:"Pagination",type:1,props:[{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"PaginationAppearance | undefined",declarations:[],schema:{kind:"enum",type:"PaginationAppearance | undefined",schema:["undefined",'"neutral"','"brand"']},default:'"neutral"'},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:"PAGINATION_DEFAULT_ARIA_LABEL"},{name:"totalPages",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"hasGoToFirst",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"hasGoToPrev",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"hasGoToNext",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"hasGoToLast",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"activePage",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:activePage",description:"",tags:[],type:"[value: number]",signature:'(event: "update:activePage", value: number): void',declarations:[],schema:["number"]}],slots:[],exposed:[{name:"appearance",type:"PaginationAppearance | undefined",description:"",declarations:[],schema:{kind:"enum",type:"PaginationAppearance | undefined",schema:["undefined",'"neutral"','"brand"']}},{name:"ariaLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"activePage",type:"number",description:"",declarations:[],schema:"number"},{name:"totalPages",type:"number",description:"",declarations:[],schema:"number"},{name:"hasGoToFirst",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasGoToPrev",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasGoToNext",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasGoToLast",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pagination/Pagination.vue"};const{expect:r,fn:Oe,userEvent:g,within:Fe}=__STORYBOOK_MODULE_TEST__,Ve={title:"Composants/Pagination/Pagination",component:H,tags:["autodocs"],argTypes:{activePage:{control:"number",description:"Current active page (1-based)"},totalPages:{control:"number",description:"Total number of pages"},appearance:{control:"select",options:["brand","neutral"]},hasGoToFirst:{control:"boolean"},hasGoToPrev:{control:"boolean"},hasGoToNext:{control:"boolean"},hasGoToLast:{control:"boolean"},ariaLabel:{control:"text"}},args:{"onUpdate:activePage":Oe()},render:e=>({components:{Pagination:H},setup:()=>({args:e,activePage:xe(e.activePage)}),template:'<Pagination v-bind="args" v-model:active-page="activePage" />'})},o={args:{activePage:1,totalPages:10,appearance:"neutral",hasGoToFirst:!0,hasGoToPrev:!0,hasGoToNext:!0,hasGoToLast:!0}},P={args:{...o.args,appearance:"brand",activePage:1,totalPages:10}},h={args:{...o.args,appearance:"neutral",activePage:5,totalPages:10}},T={args:{...o.args,appearance:"brand",activePage:1,totalPages:10}},B={args:{...o.args,appearance:"brand",activePage:5,totalPages:10}},L={args:{...o.args,appearance:"brand",activePage:10,totalPages:10}},x={args:{...o.args,appearance:"brand",activePage:4,totalPages:7},play:async({canvas:e})=>{r(e.getAllByRole("button",{name:/^Page \d+$/})).toHaveLength(7),r(e.queryByText("...")).not.toBeInTheDocument()}},_={args:{...o.args,activePage:3,totalPages:10,hasGoToFirst:!1,hasGoToPrev:!1,hasGoToNext:!1,hasGoToLast:!1}},A={args:{...o.args,activePage:1,totalPages:1},play:async({canvas:e})=>{r(e.queryByTestId("pagination")).not.toBeInTheDocument()}},G={tags:["!autodocs"],args:{...o.args,appearance:"brand",activePage:1,totalPages:10},play:async({canvas:e,args:a})=>{const s=a["onUpdate:activePage"],t=Fe(e.getByRole("navigation",{name:"Pagination"}));r(t.getByTestId("pagination-page-1")).toHaveAttribute("aria-current","page"),r(t.getByLabelText("Première page")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled"),r(t.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled"),await g.click(t.getByLabelText("Page précédente")),r(s).not.toHaveBeenCalled(),await g.click(t.getByTestId("pagination-page-3")),r(s).toHaveBeenLastCalledWith(3),await g.click(t.getByLabelText("Page suivante")),r(s).toHaveBeenLastCalledWith(4),r(t.getByTestId("pagination-page-4")).toHaveAttribute("aria-current","page"),await g.click(t.getByLabelText("Dernière page")),r(s).toHaveBeenLastCalledWith(10),r(t.getByLabelText("Dernière page")).toHaveFocus(),r(t.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled","true"),t.getByLabelText("Première page").focus(),await g.keyboard(ve),r(s).toHaveBeenLastCalledWith(1)}},k={tags:["!autodocs"],args:{...o.args,appearance:"neutral",activePage:5,totalPages:10},play:async({canvas:e,args:a})=>{r(e.getByLabelText("Page 5")).toHaveAttribute("aria-current","page"),e.getByLabelText("Première page").focus();for(const s of["Page précédente","Page 1","Page 4","Page 5","Page 6"])await g.tab(),r(e.getByLabelText(s)).toHaveFocus();await g.keyboard(ye),r(a["onUpdate:activePage"]).toHaveBeenLastCalledWith(6)}};var O,F,q;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    totalPages: 10,
    appearance: "neutral",
    hasGoToFirst: true,
    hasGoToPrev: true,
    hasGoToNext: true,
    hasGoToLast: true
  }
}`,...(q=(F=o.parameters)==null?void 0:F.docs)==null?void 0:q.source}}};var R,W,$;P.parameters={...P.parameters,docs:{...(R=P.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  }
}`,...($=(W=P.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var K,M,U;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10
  }
}`,...(U=(M=h.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var V,Y,z;T.parameters={...T.parameters,docs:{...(V=T.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  }
}`,...(z=(Y=T.parameters)==null?void 0:Y.docs)==null?void 0:z.source}}};var Z,X,j;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 5,
    totalPages: 10
  }
}`,...(j=(X=B.parameters)==null?void 0:X.docs)==null?void 0:j.source}}};var J,Q,ee;L.parameters={...L.parameters,docs:{...(J=L.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 10,
    totalPages: 10
  }
}`,...(ee=(Q=L.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var ae,te,ne;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 4,
    totalPages: 7
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.getAllByRole("button", {
      name: /^Page \\d+$/
    })).toHaveLength(7);
    expect(canvas.queryByText("...")).not.toBeInTheDocument();
  }
}`,...(ne=(te=x.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var re,se,oe;_.parameters={..._.parameters,docs:{...(re=_.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    activePage: 3,
    totalPages: 10,
    hasGoToFirst: false,
    hasGoToPrev: false,
    hasGoToNext: false,
    hasGoToLast: false
  }
}`,...(oe=(se=_.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,le,ce;A.parameters={...A.parameters,docs:{...(ie=A.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    activePage: 1,
    totalPages: 1
  },
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByTestId("pagination")).not.toBeInTheDocument();
  }
}`,...(ce=(le=A.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,ge,pe;G.parameters={...G.parameters,docs:{...(de=G.parameters)==null?void 0:de.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  },
  play: async ({
    canvas,
    args
  }) => {
    const onPageChange = args["onUpdate:activePage"];
    const nav = within(canvas.getByRole("navigation", {
      name: "Pagination"
    }));
    expect(nav.getByTestId("pagination-page-1")).toHaveAttribute("aria-current", "page");
    expect(nav.getByLabelText("Première page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled");
    expect(nav.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled");
    await userEvent.click(nav.getByLabelText("Page précédente"));
    expect(onPageChange).not.toHaveBeenCalled();
    await userEvent.click(nav.getByTestId("pagination-page-3"));
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    await userEvent.click(nav.getByLabelText("Page suivante"));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    expect(nav.getByTestId("pagination-page-4")).toHaveAttribute("aria-current", "page");
    await userEvent.click(nav.getByLabelText("Dernière page"));
    expect(onPageChange).toHaveBeenLastCalledWith(10);
    expect(nav.getByLabelText("Dernière page")).toHaveFocus();
    expect(nav.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled", "true");
    nav.getByLabelText("Première page").focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(onPageChange).toHaveBeenLastCalledWith(1);
  }
}`,...(pe=(ge=G.parameters)==null?void 0:ge.docs)==null?void 0:pe.source}}};var ue,me,be;k.parameters={...k.parameters,docs:{...(ue=k.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10
  },
  play: async ({
    canvas,
    args
  }) => {
    expect(canvas.getByLabelText("Page 5")).toHaveAttribute("aria-current", "page");
    canvas.getByLabelText("Première page").focus();
    for (const label of ["Page précédente", "Page 1", "Page 4", "Page 5", "Page 6"]) {
      await userEvent.tab();
      expect(canvas.getByLabelText(label)).toHaveFocus();
    }
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args["onUpdate:activePage"]).toHaveBeenLastCalledWith(6);
  }
}`,...(be=(me=k.parameters)==null?void 0:me.docs)==null?void 0:be.source}}};const Ye=["Default","Brand","Neutral","StartPosition","MidPosition","EndPosition","WithoutEllipsis","HiddenEndControls","SinglePage","Interactions","KeyboardNavigation"];export{P as Brand,o as Default,L as EndPosition,_ as HiddenEndControls,G as Interactions,k as KeyboardNavigation,B as MidPosition,h as Neutral,A as SinglePage,T as StartPosition,x as WithoutEllipsis,Ye as __namedExportsOrder,Ve as default};
