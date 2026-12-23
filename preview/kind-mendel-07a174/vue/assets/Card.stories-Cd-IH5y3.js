import{a as ce,T as he}from"./keyboard-test.constants-CjCB-RJa.js";import{a as ve,e as fe}from"./testing.utils-DWJWtQDP.js";import{_ as Ce}from"./Button-sbn3yKld.js";import{d as xe,v as ke,x as Te,w as R,c as Se,r as we,g as Ae,n as Ee,b as Be,f as De,j as p,k as Re,o as He,p as Le}from"./iframe-DCMQJHlb.js";import{S as _e,E as Ie}from"./keyboard.constants-CQQ7178-.js";import{l as Ne,a as We}from"./log-handlers-Dec9J-2e.js";import"./common-button.constants-BqjF-dmT.js";import"./Badge-C_RHerBA.js";import"./Icon-BJYYSaog.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-aaOD429C.js";const pe="480px",ye="Clickable cards must have an accessible name via aria-label, aria-labelledby, or text content.",ue="The disabled prop has no effect on a non-clickable card.",Ke={width:{control:"text",description:"Width of the card (e.g. '480px', '50%'). Defaults to 480px."},cardType:{control:"select",options:["default","outlined"],description:"Type of card styling"},clickable:{control:"boolean",description:"Whether the card is clickable"},disabled:{control:"boolean",description:"Whether the card is disabled"}},qe=[{label:"Extra Small",width:"240px"},{label:"Small",width:"360px"},{label:"Medium",width:"480px"},{label:"Large",width:"600px"},{label:"Extra Large",width:"720px"}],Oe=[{cardType:"default",title:"Default Card",description:"This card uses the default styling with elevation shadow."},{cardType:"outlined",title:"Outlined Card",description:"This card uses outlined styling with a border instead of shadow."}],i={width:pe,cardType:"default",clickable:!1,disabled:!1},$e={...i,clickable:!0},ze={...i,clickable:!0,disabled:!0},Pe={"rte-card":"_rte-card_2of6a_1"},Fe=["data-card-type","data-clickable","data-disabled","aria-disabled","tabindex","role","aria-label","aria-labelledby"],S=xe({__name:"Card",props:{clickable:{type:Boolean},role:{},ariaLabel:{},ariaLabelledby:{},onClick:{type:Function},width:{default:()=>pe},height:{default:"auto"},cardType:{default:"default"},disabled:{type:Boolean}},emits:["click"],setup(e,{emit:a}){const r=a,s=Re("card"),w=Le(!0),l=p(()=>!!e.onClick||e.clickable),A=p(()=>e.disabled&&l.value),ge=p(()=>!!e.ariaLabel||!!e.ariaLabelledby||w.value),T=p(()=>!l.value||ge.value);function E(){var n;s.value&&(w.value=!!((n=s.value.textContent)!=null&&n.trim()))}ke(E),Te(E),R(T,()=>{T.value||Ne("Card",ye)}),R(()=>e.disabled&&!l.value,n=>{n&&We("Card",ue)},{immediate:!0});function B(){l.value&&!A.value&&r("click")}function D(n){return l.value&&n.target===n.currentTarget&&[_e,Ie].includes(n.key)}function be(n){D(n)&&n.preventDefault()}function me(n){D(n)&&B()}return(n,Ve)=>T.value?(He(),Se("div",{key:0,ref:"card",class:Ee(Be(Pe)["rte-card"]),style:Ae({width:e.width,height:e.height}),"data-card-type":e.cardType,"data-clickable":l.value,"data-disabled":A.value,"aria-disabled":l.value?e.disabled:void 0,tabindex:l.value&&!e.disabled?0:-1,role:e.role??(l.value?"button":void 0),"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,onClick:B,onKeydown:be,onKeyup:me},[we(n.$slots,"default")],46,Fe)):De("",!0)}});S.__docgenInfo={exportName:"default",displayName:"Card",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:"DEFAULT_CARD_WIDTH"},{name:"ariaLabelledby",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"clickable",global:!1,description:"",tags:[{name:"deprecated",text:"Listening to `click` already provides clickable behavior."}],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"role",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"height",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"auto"'},{name:"cardType",global:!1,description:"",tags:[],required:!1,type:"CardType",declarations:[],schema:{kind:"enum",type:"CardType",schema:['"default"','"outlined"']},default:'"default"'}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]}],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"disabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"width",type:"string",description:"",declarations:[],schema:"string"},{name:"ariaLabelledby",type:"string",description:"",declarations:[],schema:"string"},{name:"clickable",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"role",type:"string",description:"",declarations:[],schema:"string"},{name:"height",type:"string",description:"",declarations:[],schema:"string"},{name:"cardType",type:"CardType",description:"",declarations:[],schema:{kind:"enum",type:"CardType",schema:['"default"','"outlined"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/card/Card.vue"};const{expect:t,fn:Ye,userEvent:o,waitFor:Ge}=__STORYBOOK_MODULE_TEST__,da={title:"Composants/Card",component:S,tags:["autodocs"],argTypes:Ke,args:{onClick:Ye()}},Me="margin: 0 0 12px 0; font-size: 20px; font-weight: 600",Ue="margin: 0 0 16px 0; color: #666; line-height: 1.5",c="display: flex; flex-direction: column; gap: 16px",d=e=>a=>({components:{Card:S,Button:Ce},setup:()=>({args:a,cardTypeExamples:Oe,widthExamples:qe,titleStyle:Me,textStyle:Ue}),template:e}),y={args:{...i,onClick:void 0},render:d(`
    <Card v-bind="args" data-testid="card">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Card Title</h2>
        <p :style="textStyle">
          This is a sample card with some content. You can add any content you want here, including text, images,
          buttons, or other components.
        </p>
      </div>
    </Card>
  `),play:async({canvas:e})=>{const a=e.getByTestId("card");t(a).toHaveAttribute("data-clickable","false"),t(a).not.toHaveAttribute("role"),t(a).not.toHaveAttribute("aria-disabled")}},u={args:i,render:d(`
    <div style="${c}">
      <Card v-for="{ label, width } in widthExamples" :key="width" v-bind="args" :width="width">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600">{{ label }}</h3>
          <p style="margin: 0; color: #666; font-size: 14px">{{ width }}</p>
        </div>
      </Card>
    </div>
  `)},g={args:i,render:d(`
    <div style="${c}">
      <Card v-for="example in cardTypeExamples" :key="example.cardType" v-bind="args" :card-type="example.cardType">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600">{{ example.title }}</h3>
          <p style="margin: 0; color: #666; line-height: 1.5">{{ example.description }}</p>
        </div>
      </Card>
    </div>
  `)},b={render:d(`
    <div style="background: var(--background-neutral-regular-default); padding: 16px; ${c}">
      <template v-for="{ cardType, title } in cardTypeExamples" :key="cardType">
        <Card :card-type="cardType"><div style="padding: 16px">{{ title }} (static)</div></Card>
        <Card :card-type="cardType" @click="args.onClick">
          <div style="padding: 16px">{{ title }} (clickable)</div>
        </Card>
      </template>
    </div>
  `)},m={tags:["!autodocs"],args:i,render:d(`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card</h2>
        <p :style="textStyle">This card is clickable. Click anywhere on the card to trigger an action.</p>
        <p style="margin: 0; color: #999; font-size: 14px">Check the Actions panel to see the click event.</p>
      </div>
    </Card>
  `),play:async({canvas:e,args:a})=>{const r=e.getByRole("button");t(r).toHaveAttribute("data-clickable","true"),await o.click(e.getByText("Clickable Card")),t(a.onClick).toHaveBeenCalledTimes(1),r.focus(),await o.keyboard(ce),await o.keyboard(he),t(a.onClick).toHaveBeenCalledTimes(3),r.blur()}},h={tags:["!autodocs"],args:$e,beforeEach:ve(`[Card] ${ye}`),play:async({canvasElement:e})=>{await Ge(()=>t(e.querySelector("[data-clickable='true']")).not.toBeInTheDocument())}},v={tags:["!autodocs"],args:i,render:d('<Card v-bind="args" height="80px" aria-label="Accessible card" />'),play:async({canvas:e})=>{t(e.getByRole("button",{name:"Accessible card"})).toBeVisible()}},f={args:ze,render:d(`
    <div style="${c}">
      <Card v-bind="args" card-type="default">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Default Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This card is disabled and cannot be clicked.</p>
        </div>
      </Card>
      <Card v-bind="args" card-type="outlined">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Outlined Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This outlined card is also disabled.</p>
        </div>
      </Card>
    </div>
  `),play:async({canvas:e,args:a})=>{const r=e.getAllByRole("button");t(r).toHaveLength(2);for(const s of r)t(s).toHaveAttribute("data-disabled","true"),t(s).toHaveAttribute("aria-disabled","true"),t(s).toHaveAttribute("tabindex","-1"),s.click();t(a.onClick).not.toHaveBeenCalled()}},C={tags:["!autodocs"],args:{...i,disabled:!0,onClick:void 0},beforeEach:fe(`[Card] ${ue}`),render:d('<Card v-bind="args" data-testid="card"><div>Disabled non-clickable Card</div></Card>'),play:async({canvas:e})=>{const a=e.getByTestId("card");t(a).toHaveAttribute("data-clickable","false"),t(a).toHaveAttribute("data-disabled","false")}},x={args:{...i,onClick:void 0},render:d(`
    <div style="${c}">
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Primary Button</h3>
          <p :style="textStyle">Card with primary button variant</p>
          <Button hierarchy="primary" label="Primary Action" />
        </div>
      </Card>
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Multiple Buttons</h3>
          <p :style="textStyle">Card with multiple button actions</p>
          <div style="display: flex; gap: 8px">
            <Button hierarchy="primary" label="Save" />
            <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
          </div>
        </div>
      </Card>
    </div>
  `)},k={args:i,render:d(`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card with Button</h2>
        <p :style="textStyle">
          This card is clickable. The button inside stops the propagation of its click, so it does not trigger the
          card. Keys pressed in the field or on the button do not trigger the card either.
        </p>
        <input aria-label="Field" />
        <Button hierarchy="primary" label="Action Button" @click.stop />
      </div>
    </Card>
  `),play:async({canvas:e,args:a})=>{const r=e.getByRole("textbox",{name:"Field"});r.focus(),await o.keyboard("a b{Enter}"),t(r).toHaveValue("a b"),e.getByRole("button",{name:"Action Button"}).focus(),await o.keyboard(ce),t(a.onClick).not.toHaveBeenCalled()}};var H,L,_;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultStoryArgs,
    onClick: undefined
  },
  render: renderTemplate(\`
    <Card v-bind="args" data-testid="card">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Card Title</h2>
        <p :style="textStyle">
          This is a sample card with some content. You can add any content you want here, including text, images,
          buttons, or other components.
        </p>
      </div>
    </Card>
  \`),
  play: async ({
    canvas
  }) => {
    const card = canvas.getByTestId("card");
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).not.toHaveAttribute("role");
    expect(card).not.toHaveAttribute("aria-disabled");
  }
}`,...(_=(L=y.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};var I,N,W;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <Card v-for="{ label, width } in widthExamples" :key="width" v-bind="args" :width="width">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600">{{ label }}</h3>
          <p style="margin: 0; color: #666; font-size: 14px">{{ width }}</p>
        </div>
      </Card>
    </div>
  \`)
}`,...(W=(N=u.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var K,q,O;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <Card v-for="example in cardTypeExamples" :key="example.cardType" v-bind="args" :card-type="example.cardType">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600">{{ example.title }}</h3>
          <p style="margin: 0; color: #666; line-height: 1.5">{{ example.description }}</p>
        </div>
      </Card>
    </div>
  \`)
}`,...(O=(q=g.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var $,z,P;b.parameters={...b.parameters,docs:{...($=b.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: renderTemplate(\`
    <div style="background: var(--background-neutral-regular-default); padding: 16px; \${columnStyle}">
      <template v-for="{ cardType, title } in cardTypeExamples" :key="cardType">
        <Card :card-type="cardType"><div style="padding: 16px">{{ title }} (static)</div></Card>
        <Card :card-type="cardType" @click="args.onClick">
          <div style="padding: 16px">{{ title }} (clickable)</div>
        </Card>
      </template>
    </div>
  \`)
}`,...(P=(z=b.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var F,Y,G;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: defaultStoryArgs,
  render: renderTemplate(\`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card</h2>
        <p :style="textStyle">This card is clickable. Click anywhere on the card to trigger an action.</p>
        <p style="margin: 0; color: #999; font-size: 14px">Check the Actions panel to see the click event.</p>
      </div>
    </Card>
  \`),
  play: async ({
    canvas,
    args
  }) => {
    const card = canvas.getByRole("button");
    expect(card).toHaveAttribute("data-clickable", "true");
    await userEvent.click(canvas.getByText("Clickable Card"));
    expect(args.onClick).toHaveBeenCalledTimes(1);
    card.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args.onClick).toHaveBeenCalledTimes(3);
    card.blur();
  }
}`,...(G=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var M,U,V;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  beforeEach: acceptLogError(\`[Card] \${CARD_MISSING_ACCESSIBLE_NAME_ERROR}\`),
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(canvasElement.querySelector("[data-clickable='true']")).not.toBeInTheDocument());
  }
}`,...(V=(U=h.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var j,J,Q;v.parameters={...v.parameters,docs:{...(j=v.parameters)==null?void 0:j.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: defaultStoryArgs,
  render: renderTemplate(\`<Card v-bind="args" height="80px" aria-label="Accessible card" />\`),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("button", {
      name: "Accessible card"
    })).toBeVisible();
  }
}`,...(Q=(J=v.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;f.parameters={...f.parameters,docs:{...(X=f.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: disabledStoryArgs,
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <Card v-bind="args" card-type="default">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Default Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This card is disabled and cannot be clicked.</p>
        </div>
      </Card>
      <Card v-bind="args" card-type="outlined">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Outlined Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This outlined card is also disabled.</p>
        </div>
      </Card>
    </div>
  \`),
  play: async ({
    canvas,
    args
  }) => {
    const cards = canvas.getAllByRole("button");
    expect(cards).toHaveLength(2);
    for (const card of cards) {
      expect(card).toHaveAttribute("data-disabled", "true");
      expect(card).toHaveAttribute("aria-disabled", "true");
      expect(card).toHaveAttribute("tabindex", "-1");
      card.click();
    }
    expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...(ee=(Z=f.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,ne;C.parameters={...C.parameters,docs:{...(ae=C.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...defaultStoryArgs,
    disabled: true,
    onClick: undefined
  },
  beforeEach: expectLogWarn(\`[Card] \${CARD_DISABLED_WITHOUT_CLICKABLE_WARNING}\`),
  render: renderTemplate(\`<Card v-bind="args" data-testid="card"><div>Disabled non-clickable Card</div></Card>\`),
  play: async ({
    canvas
  }) => {
    const card = canvas.getByTestId("card");
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).toHaveAttribute("data-disabled", "false");
  }
}`,...(ne=(te=C.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var re,ie,de;x.parameters={...x.parameters,docs:{...(re=x.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...defaultStoryArgs,
    onClick: undefined
  },
  render: renderTemplate(\`
    <div style="\${columnStyle}">
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Primary Button</h3>
          <p :style="textStyle">Card with primary button variant</p>
          <Button hierarchy="primary" label="Primary Action" />
        </div>
      </Card>
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Multiple Buttons</h3>
          <p :style="textStyle">Card with multiple button actions</p>
          <div style="display: flex; gap: 8px">
            <Button hierarchy="primary" label="Save" />
            <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
          </div>
        </div>
      </Card>
    </div>
  \`)
}`,...(de=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:de.source}}};var le,se,oe;k.parameters={...k.parameters,docs:{...(le=k.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: renderTemplate(\`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card with Button</h2>
        <p :style="textStyle">
          This card is clickable. The button inside stops the propagation of its click, so it does not trigger the
          card. Keys pressed in the field or on the button do not trigger the card either.
        </p>
        <input aria-label="Field" />
        <Button hierarchy="primary" label="Action Button" @click.stop />
      </div>
    </Card>
  \`),
  play: async ({
    canvas,
    args
  }) => {
    const field = canvas.getByRole("textbox", {
      name: "Field"
    });
    field.focus();
    await userEvent.keyboard("a b{Enter}");
    expect(field).toHaveValue("a b");
    canvas.getByRole("button", {
      name: "Action Button"
    }).focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...(oe=(se=k.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};const la=["Default","Widths","CardTypes","OnNeutralBackground","Clickable","ClickableWithoutAccessibleName","ClickableWithAriaLabel","Disabled","DisabledWithoutClickable","WithButtons","ClickableWithContent"];export{g as CardTypes,m as Clickable,v as ClickableWithAriaLabel,k as ClickableWithContent,h as ClickableWithoutAccessibleName,y as Default,f as Disabled,C as DisabledWithoutClickable,b as OnNeutralBackground,u as Widths,x as WithButtons,la as __namedExportsOrder,da as default};
