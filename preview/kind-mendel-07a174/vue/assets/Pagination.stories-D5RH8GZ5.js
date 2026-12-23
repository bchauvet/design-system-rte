import{a as fe,T as he}from"./keyboard-test.constants-BIaIZTXG.js";import{d as Pe,x as Te,h as l,F as v,j as C,f as xe,g as u,u as g,b as Le,y as Be,e as b,o as c,k as S,t as Ae,i as ke}from"./iframe-BgqHdDaF.js";import{_ as H}from"./Icon-BTJbCSEh.js";import"./keyboard.constants-DvoXqA8G.js";import"./preload-helper-Dp1pzeXC.js";const Ne="Pagination",_e="Première page",Ie="Page précédente",Ge="Page suivante",Ee="Dernière page",Ce=7;function ye(e){return`Page ${e}`}ye.__docgenInfo={exportName:"getPaginationPageLabel",displayName:"getPaginationPageLabel",type:2,props:[{name:"toString",global:!1,description:"Returns a string representation of an object.",tags:[{name:"param",text:"radix Specifies a radix for converting numeric values to strings. This value is only used for numbers."}],required:!0,type:"(radix?: number) => string",declarations:[],schema:{kind:"event",type:"(radix?: number): string"}},{name:"toFixed",global:!1,description:"Returns a string representing a number in fixed-point notation.",tags:[{name:"param",text:"fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive."}],required:!0,type:"(fractionDigits?: number) => string",declarations:[],schema:{kind:"event",type:"(fractionDigits?: number): string"}},{name:"toExponential",global:!1,description:"Returns a string containing a number represented in exponential notation.",tags:[{name:"param",text:"fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive."}],required:!0,type:"(fractionDigits?: number) => string",declarations:[],schema:{kind:"event",type:"(fractionDigits?: number): string"}},{name:"toPrecision",global:!1,description:"Returns a string containing a number represented either in exponential or fixed-point notation with a specified number of digits.",tags:[{name:"param",text:"precision Number of significant digits. Must be in the range 1 - 21, inclusive."}],required:!0,type:"(precision?: number) => string",declarations:[],schema:{kind:"event",type:"(precision?: number): string"}},{name:"valueOf",global:!1,description:"Returns the primitive value of the specified object.",tags:[],required:!0,type:"() => number",declarations:[],schema:{kind:"event",type:"(): number"}},{name:"toLocaleString",global:!1,description:"Converts a number to a string by using the current or specified locale.",tags:[{name:"param",text:"locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used."},{name:"param",text:"options An object that contains one or more properties that specify comparison options."},{name:"param",text:"locales A locale string, array of locale strings, Intl.Locale object, or array of Intl.Locale objects that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used."},{name:"param",text:"options An object that contains one or more properties that specify comparison options."}],required:!0,type:"{ (locales?: string | string[], options?: NumberFormatOptions): string; (locales?: LocalesArgument, options?: NumberFormatOptions): string; }",declarations:[],schema:"{ (locales?: string | string[], options?: NumberFormatOptions): string; (locales?: LocalesArgument, options?: NumberFormatOptions): string; }"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/pagination/pagination.constants.ts"};function f(e,a){return Array.from({length:a-e+1},(o,t)=>({type:"page",page:e+t}))}function ve(e,a,o=Ce){if(!a)return[];if(a<=o)return f(1,a);const t=o-2,I=t-1,y=a-(t-2);if(e<=I)return[...f(1,t),{type:"ellipsis"},{type:"page",page:a}];if(e>=y)return[{type:"page",page:1},{type:"ellipsis"},...f(a-t+1,a)];const m=Math.floor((o-5)/2);return[{type:"page",page:1},{type:"ellipsis"},...f(e-m,e+m),{type:"ellipsis"},{type:"page",page:a}]}ve.__docgenInfo={exportName:"getPaginationItems",displayName:"getPaginationItems",type:2,props:[{name:"toString",global:!1,description:"Returns a string representation of an object.",tags:[{name:"param",text:"radix Specifies a radix for converting numeric values to strings. This value is only used for numbers."}],required:!0,type:"(radix?: number) => string",declarations:[],schema:{kind:"event",type:"(radix?: number): string"}},{name:"toFixed",global:!1,description:"Returns a string representing a number in fixed-point notation.",tags:[{name:"param",text:"fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive."}],required:!0,type:"(fractionDigits?: number) => string",declarations:[],schema:{kind:"event",type:"(fractionDigits?: number): string"}},{name:"toExponential",global:!1,description:"Returns a string containing a number represented in exponential notation.",tags:[{name:"param",text:"fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive."}],required:!0,type:"(fractionDigits?: number) => string",declarations:[],schema:{kind:"event",type:"(fractionDigits?: number): string"}},{name:"toPrecision",global:!1,description:"Returns a string containing a number represented either in exponential or fixed-point notation with a specified number of digits.",tags:[{name:"param",text:"precision Number of significant digits. Must be in the range 1 - 21, inclusive."}],required:!0,type:"(precision?: number) => string",declarations:[],schema:{kind:"event",type:"(precision?: number): string"}},{name:"valueOf",global:!1,description:"Returns the primitive value of the specified object.",tags:[],required:!0,type:"() => number",declarations:[],schema:{kind:"event",type:"(): number"}},{name:"toLocaleString",global:!1,description:"Converts a number to a string by using the current or specified locale.",tags:[{name:"param",text:"locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used."},{name:"param",text:"options An object that contains one or more properties that specify comparison options."},{name:"param",text:"locales A locale string, array of locale strings, Intl.Locale object, or array of Intl.Locale objects that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used."},{name:"param",text:"options An object that contains one or more properties that specify comparison options."}],required:!0,type:"{ (locales?: string | string[], options?: NumberFormatOptions): string; (locales?: LocalesArgument, options?: NumberFormatOptions): string; }",declarations:[],schema:"{ (locales?: string | string[], options?: NumberFormatOptions): string; (locales?: LocalesArgument, options?: NumberFormatOptions): string; }"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/pagination/pagination.utils.ts"};const d={"rte-pagination":"_rte-pagination_a7pbt_1","rte-pagination-nav-control":"_rte-pagination-nav-control_a7pbt_7","rte-pagination-pages":"_rte-pagination-pages_a7pbt_30","rte-pagination-page":"_rte-pagination-page_a7pbt_30","rte-pagination-ellipsis":"_rte-pagination-ellipsis_a7pbt_38"},De=["data-appearance","aria-label"],Se=["data-testid","aria-disabled","data-disabled","aria-label","onClick"],He=["aria-current","data-active","aria-label","data-testid","onClick"],Oe=["data-testid","aria-disabled","data-disabled","aria-label","onClick"],O=16,D=Pe({__name:"Pagination",props:Be({totalPages:{},appearance:{default:"neutral"},hasGoToFirst:{type:Boolean,default:!0},hasGoToPrev:{type:Boolean,default:!0},hasGoToNext:{type:Boolean,default:!0},hasGoToLast:{type:Boolean,default:!0},ariaLabel:{default:()=>Ne}},{activePage:{required:!0},activePageModifiers:{}}),emits:["update:activePage"],setup(e){const a=Te(e,"activePage"),o=b(()=>ve(a.value,e.totalPages)),t=b(()=>[{id:"first",isShown:e.hasGoToFirst,icon:"first-page",label:_e,page:1},{id:"prev",isShown:e.hasGoToPrev,icon:"arrow-chevron-left",label:Ie,page:a.value-1}].filter(({isShown:i})=>i)),I=b(()=>[{id:"next",isShown:e.hasGoToNext,icon:"arrow-chevron-right",label:Ge,page:a.value+1},{id:"last",isShown:e.hasGoToLast,icon:"last-page",label:Ee,page:e.totalPages}].filter(({isShown:i})=>i)),y=b(()=>a.value<=1||void 0),m=b(()=>a.value>=e.totalPages||void 0);function G(i){i>=1&&i<=e.totalPages&&i!==a.value&&(a.value=i)}return(i,we)=>e.totalPages>1?(c(),l("nav",{key:0,class:u(g(d)["rte-pagination"]),"data-testid":"pagination","data-appearance":e.appearance,"aria-label":e.ariaLabel},[(c(!0),l(v,null,C(t.value,n=>(c(),l("button",{key:n.id,type:"button",class:u(g(d)["rte-pagination-nav-control"]),"data-testid":`pagination-go-to-${n.id}`,"aria-disabled":y.value,"data-disabled":y.value,"aria-label":n.label,onClick:E=>G(n.page)},[S(H,{name:n.icon,appearance:"filled",size:O},null,8,["name"])],10,Se))),128)),xe("div",{class:u(g(d)["rte-pagination-pages"])},[(c(!0),l(v,null,C(o.value,(n,E)=>(c(),l(v,{key:n.type==="page"?`page-${n.page}`:`ellipsis-${E}`},[n.type==="page"?(c(),l("button",{key:0,type:"button",class:u(g(d)["rte-pagination-page"]),"aria-current":n.page===a.value?"page":void 0,"data-active":n.page===a.value||void 0,"aria-label":g(ye)(n.page),"data-testid":`pagination-page-${n.page}`,onClick:Re=>G(n.page)},Ae(n.page),11,He)):(c(),l("span",{key:1,class:u(g(d)["rte-pagination-ellipsis"]),"aria-hidden":"true"},"...",2))],64))),128))],2),(c(!0),l(v,null,C(I.value,n=>(c(),l("button",{key:n.id,type:"button",class:u(g(d)["rte-pagination-nav-control"]),"data-testid":`pagination-go-to-${n.id}`,"aria-disabled":m.value,"data-disabled":m.value,"aria-label":n.label,onClick:E=>G(n.page)},[S(H,{name:n.icon,appearance:"filled",size:O},null,8,["name"])],10,Oe))),128))],10,De)):Le("",!0)}});D.__docgenInfo={exportName:"default",displayName:"Pagination",type:1,props:[{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:"PAGINATION_DEFAULT_ARIA_LABEL"},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:"PaginationAppearance",declarations:[],schema:{kind:"enum",type:"PaginationAppearance",schema:['"brand"','"neutral"']},default:'"neutral"'},{name:"totalPages",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"hasGoToFirst",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"hasGoToPrev",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"hasGoToNext",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"hasGoToLast",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"activePage",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:activePage",description:"",tags:[],type:"[value: number]",signature:'(event: "update:activePage", value: number): void',declarations:[],schema:["number"]}],slots:[],exposed:[{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"appearance",type:"PaginationAppearance",description:"",declarations:[],schema:{kind:"enum",type:"PaginationAppearance",schema:['"brand"','"neutral"']}},{name:"activePage",type:"number",description:"",declarations:[],schema:"number"},{name:"totalPages",type:"number",description:"",declarations:[],schema:"number"},{name:"hasGoToFirst",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasGoToPrev",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasGoToNext",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasGoToLast",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pagination/Pagination.vue"};const{expect:r,fn:Fe,userEvent:p,within:qe}=__STORYBOOK_MODULE_TEST__,Ue={title:"Composants/Pagination/Pagination",component:D,tags:["autodocs"],argTypes:{activePage:{control:"number",description:"Current active page (1-based)"},totalPages:{control:"number",description:"Total number of pages"},appearance:{control:"select",options:["brand","neutral"]},hasGoToFirst:{control:"boolean"},hasGoToPrev:{control:"boolean"},hasGoToNext:{control:"boolean"},hasGoToLast:{control:"boolean"},ariaLabel:{control:"text"}},args:{"onUpdate:activePage":Fe()},render:e=>({components:{Pagination:D},setup:()=>({args:e,activePage:ke(e.activePage)}),template:'<Pagination v-bind="args" v-model:active-page="activePage" />'})},s={args:{activePage:1,totalPages:10,appearance:"neutral",hasGoToFirst:!0,hasGoToPrev:!0,hasGoToNext:!0,hasGoToLast:!0}},h={args:{...s.args,appearance:"brand",activePage:1,totalPages:10}},P={args:{...s.args,appearance:"neutral",activePage:5,totalPages:10}},T={args:{...s.args,appearance:"brand",activePage:1,totalPages:10}},x={args:{...s.args,appearance:"brand",activePage:5,totalPages:10}},L={args:{...s.args,appearance:"brand",activePage:10,totalPages:10}},B={args:{...s.args,appearance:"brand",activePage:4,totalPages:7},play:async({canvas:e})=>{r(e.getAllByRole("button",{name:/^Page \d+$/})).toHaveLength(7),r(e.queryByText("...")).not.toBeInTheDocument()}},A={args:{...s.args,activePage:3,totalPages:10,hasGoToFirst:!1,hasGoToPrev:!1,hasGoToNext:!1,hasGoToLast:!1}},k={args:{...s.args,activePage:1,totalPages:1},play:async({canvas:e})=>{r(e.queryByTestId("pagination")).not.toBeInTheDocument()}},N={tags:["!autodocs"],args:{...s.args,appearance:"brand",activePage:1,totalPages:10},play:async({canvas:e,args:a})=>{const o=a["onUpdate:activePage"],t=qe(e.getByRole("navigation",{name:"Pagination"}));r(t.getByTestId("pagination-page-1")).toHaveAttribute("aria-current","page"),r(t.getByLabelText("Première page")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled"),r(t.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled"),await p.click(t.getByLabelText("Page précédente")),r(o).not.toHaveBeenCalled(),await p.click(t.getByTestId("pagination-page-3")),r(o).toHaveBeenLastCalledWith(3),await p.click(t.getByLabelText("Page suivante")),r(o).toHaveBeenLastCalledWith(4),r(t.getByTestId("pagination-page-4")).toHaveAttribute("aria-current","page"),await p.click(t.getByLabelText("Dernière page")),r(o).toHaveBeenLastCalledWith(10),r(t.getByLabelText("Dernière page")).toHaveFocus(),r(t.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled","true"),r(t.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled","true"),t.getByLabelText("Première page").focus(),await p.keyboard(fe),r(o).toHaveBeenLastCalledWith(1)}},_={tags:["!autodocs"],args:{...s.args,appearance:"neutral",activePage:5,totalPages:10},play:async({canvas:e,args:a})=>{r(e.getByLabelText("Page 5")).toHaveAttribute("aria-current","page"),e.getByLabelText("Première page").focus();for(const o of["Page précédente","Page 1","Page 4","Page 5","Page 6"])await p.tab(),r(e.getByLabelText(o)).toHaveFocus();await p.keyboard(he),r(a["onUpdate:activePage"]).toHaveBeenLastCalledWith(6)}};var F,q,w;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    totalPages: 10,
    appearance: "neutral",
    hasGoToFirst: true,
    hasGoToPrev: true,
    hasGoToNext: true,
    hasGoToLast: true
  }
}`,...(w=(q=s.parameters)==null?void 0:q.docs)==null?void 0:w.source}}};var R,M,j;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  }
}`,...(j=(M=h.parameters)==null?void 0:M.docs)==null?void 0:j.source}}};var W,$,K;P.parameters={...P.parameters,docs:{...(W=P.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10
  }
}`,...(K=($=P.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};var U,V,Y;T.parameters={...T.parameters,docs:{...(U=T.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  }
}`,...(Y=(V=T.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var J,z,Z;x.parameters={...x.parameters,docs:{...(J=x.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 5,
    totalPages: 10
  }
}`,...(Z=(z=x.parameters)==null?void 0:z.docs)==null?void 0:Z.source}}};var X,Q,ee;L.parameters={...L.parameters,docs:{...(X=L.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 10,
    totalPages: 10
  }
}`,...(ee=(Q=L.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var ae,te,ne;B.parameters={...B.parameters,docs:{...(ae=B.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(ne=(te=B.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var re,oe,se;A.parameters={...A.parameters,docs:{...(re=A.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    activePage: 3,
    totalPages: 10,
    hasGoToFirst: false,
    hasGoToPrev: false,
    hasGoToNext: false,
    hasGoToLast: false
  }
}`,...(se=(oe=A.parameters)==null?void 0:oe.docs)==null?void 0:se.source}}};var ie,le,ce;k.parameters={...k.parameters,docs:{...(ie=k.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(ce=(le=k.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var ge,pe,ue;N.parameters={...N.parameters,docs:{...(ge=N.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
}`,...(ue=(pe=N.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};var de,me,be;_.parameters={..._.parameters,docs:{...(de=_.parameters)==null?void 0:de.docs,source:{originalSource:`{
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
}`,...(be=(me=_.parameters)==null?void 0:me.docs)==null?void 0:be.source}}};const Ve=["Default","Brand","Neutral","StartPosition","MidPosition","EndPosition","WithoutEllipsis","HiddenEndControls","SinglePage","Interactions","KeyboardNavigation"];export{h as Brand,s as Default,L as EndPosition,A as HiddenEndControls,N as Interactions,_ as KeyboardNavigation,x as MidPosition,P as Neutral,k as SinglePage,T as StartPosition,B as WithoutEllipsis,Ve as __namedExportsOrder,Ue as default};
