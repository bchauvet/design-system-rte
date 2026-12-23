import{g as A,f as he,h as Te,i as Be}from"./keyboard-test.constants-CjCB-RJa.js";import{d as K,o as u,c as f,n as d,b as l,a as b,t as I,h as Ae,f as N,r as Ne,j as P,A as Oe,F as Ke,s as Pe,k as qe,e as D,M as De,p as O}from"./iframe-BSBRVPVE.js";import{e as He,f as ke}from"./testing.utils-DWJWtQDP.js";import{_ as ze}from"./Button-CTGapXRt.js";import{_ as Fe}from"./IconButton-DdqRVi46.js";import{a as Ie}from"./dom.constants-mb_MuKEi.js";import{T as Le,A as H,b as z,c as F,d as L}from"./keyboard.constants-CQQ7178-.js";import{I as Ve}from"./Badge-zPrvGY8W.js";import{_ as We}from"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-_H72tDHq.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";const $e="Progression",Ye="terminée",Ge="",Me="partiellement complétée",V={complete:Ye,unvisited:Ge,incomplete:Me},xe=(e,t,i)=>{let n=e;for(let o=0;o<t.length;o++){n=(n+i+t.length)%t.length;const s=t[n];if(!s.matches(":disabled")&&s.getAttribute("aria-disabled")!=="true"){s.focus();return}}},Ue=(e,t)=>{xe(e,t,1)},je=(e,t)=>{xe(e,t,-1)},Qe=(e,t)=>{var a;const i=document.activeElement,n=Array.from(document.querySelectorAll(Ie)),o=Array.from(n).indexOf(i);let s=o===n.length-1?0:o+1;for(;(a=n[s])!=null&&a.classList.contains(e)&&(t!=null&&t.contains(n[s]));)s===n.length-1?s=0:s++;n[s].focus()},Je=(e,t)=>{var a;const i=document.activeElement,n=Array.from(document.querySelectorAll(Ie)),o=Array.from(n).indexOf(i);let s=o===0?n.length-1:o-1;for(;(a=n[s])!=null&&a.classList.contains(e)&&(t!=null&&t.contains(n[s]));)s===0?s=n.length-1:s--;n[s].focus()},Xe=e=>{const{completionState:t,clickableCompleteStep:i}=e;return t==="complete"&&i||t==="unvisited"||t==="incomplete"},Ze="_stepper_1oua5_1",et={stepper:Ze},tt="_stepperItem_zr0bt_14",nt="_stepButton_zr0bt_22",at="_stepNumber_zr0bt_29",it="_stepCompleteIndicator_zr0bt_30",st="_stepName_zr0bt_67",y={"sr-only":"_sr-only_zr0bt_1",stepperItem:tt,stepButton:nt,stepNumber:at,stepCompleteIndicator:it,stepName:st},ot=["data-completion-state","data-orientation","data-clickable","data-active"],rt=["aria-current","disabled","tabindex"],ct=["data-completion-state"],Ee=K({__name:"StepperItem",props:{totalSteps:{},number:{},name:{},completionState:{default:"unvisited"},orientation:{default:"horizontal"},clickableCompleteStep:{type:Boolean},onClick:{type:Function},isActive:{type:Boolean}},setup(e){const t=P(()=>!!e.onClick&&Xe({completionState:e.completionState,clickableCompleteStep:e.clickableCompleteStep}));function i(){var n;t.value&&!e.isActive&&((n=e.onClick)==null||n.call(e))}return(n,o)=>(u(),f("li",{class:d(l(y).stepperItem),"data-completion-state":e.completionState,"data-orientation":e.orientation,"data-clickable":t.value,"data-active":e.isActive},[b("button",{class:d(l(y).stepButton),type:"button","aria-current":e.isActive?"step":void 0,disabled:!t.value&&!e.isActive,tabindex:e.isActive?0:-1,onClick:i},[b("span",{class:d(l(y)["sr-only"])},I(`Étape ${e.number} sur ${e.totalSteps}, `),3),e.completionState==="complete"&&!e.isActive?(u(),f("div",{key:0,class:d(l(y).stepCompleteIndicator)},[Ae(We,{name:"check",size:l(Ve).m},null,8,["size"])],2)):(u(),f("div",{key:1,class:d(l(y).stepNumber),"data-completion-state":e.completionState,"aria-hidden":"true"},[b("span",null,I(e.number),1)],10,ct)),b("span",{class:d(l(y).stepName)},I(e.name),3),l(V)[e.completionState]?(u(),f("span",{key:2,class:d(l(y)["sr-only"])},I(`, ${l(V)[e.completionState]}`),3)):N("",!0)],10,rt),Ne(n.$slots,"default")],10,ot))}});Ee.__docgenInfo={exportName:"default",displayName:"StepperItem",type:1,props:[{name:"totalSteps",global:!1,description:"",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"number",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']},default:'"horizontal"'},{name:"name",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isActive",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"completionState",global:!1,description:"",tags:[],required:!1,type:"STEP_COMPLETION_STATE",declarations:[],schema:{kind:"enum",type:"STEP_COMPLETION_STATE",schema:['"unvisited"','"incomplete"','"complete"']},default:'"unvisited"'},{name:"clickableCompleteStep",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"number",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"orientation",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"onClick",type:"(() => void) | undefined",description:"",declarations:[],schema:{kind:"enum",type:"(() => void) | undefined",schema:["undefined",{kind:"event",type:"(): void"}]}},{name:"name",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isActive",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"completionState",type:"STEP_COMPLETION_STATE",description:"",declarations:[],schema:{kind:"enum",type:"STEP_COMPLETION_STATE",schema:['"unvisited"','"incomplete"','"complete"']}},{name:"clickableCompleteStep",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"totalSteps",type:"number",description:"",declarations:[],schema:"number"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/stepper/stepperItem/StepperItem.vue"};const lt="_stepSeparatorContainer_nco2y_1",pt="_stepSeparator_nco2y_1",W={stepSeparatorContainer:lt,stepSeparator:pt},dt=["data-orientation"],ut=["data-complete","data-orientation"],_e=K({__name:"StepperSeparator",props:{isComplete:{type:Boolean},orientation:{}},setup(e){return(t,i)=>(u(),f("div",{class:d(l(W).stepSeparatorContainer),"aria-hidden":"true","data-orientation":e.orientation},[b("div",{class:d(l(W).stepSeparator),"data-complete":e.isComplete,"data-orientation":e.orientation},null,10,ut)],10,dt))}});_e.__docgenInfo={exportName:"default",displayName:"StepperSeparator",type:1,props:[{name:"isComplete",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"orientation",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"isComplete",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/stepper/stepperItem/stepperseparator/StepperSeparator.vue"};const mt=["aria-label"],yt=["data-orientation"],S=K({__name:"Stepper",props:{activeStepId:{},steps:{},orientation:{default:"horizontal"}},setup(e){const t=qe("stepper"),i=P(()=>e.steps.length>=2&&e.steps.length<=7);Oe(()=>{i.value||console.warn("Stepper component requires between 2 and 7 steps to function properly.")});function n(a){a.key===Le?o(a):[H,z,F,L].includes(a.key)&&s(a)}function o(a){a.preventDefault(),(a.shiftKey?Je:Qe)(y.stepButton,t.value)}function s(a){a.preventDefault(),a.stopPropagation();const m=Array.from(t.value.querySelectorAll("button")),p=m.findIndex(Ce=>Ce===document.activeElement),[k,Re]=e.orientation==="horizontal"?[H,z]:[F,L];a.key===k?je(p,m):a.key===Re&&Ue(p,m)}return(a,m)=>i.value?(u(),f("nav",{key:0,ref_key:"stepper",ref:t,"aria-label":l($e),style:{width:"100%",height:"100%"},onKeydown:n},[b("ol",{class:d(l(et).stepper),"data-orientation":e.orientation},[(u(!0),f(Ke,null,Pe(e.steps,(p,k)=>(u(),D(Ee,{key:p.id,number:k+1,name:p.name,"completion-state":p.completionState,orientation:e.orientation,"on-click":p.onClick,"is-active":p.id===e.activeStepId,"clickable-complete-step":p.clickableCompleteStep,"total-steps":e.steps.length},{default:De(()=>[k<e.steps.length-1?(u(),D(_e,{key:0,"is-complete":p.completionState==="complete",orientation:e.orientation},null,8,["is-complete","orientation"])):N("",!0)]),_:2},1032,["number","name","completion-state","orientation","on-click","is-active","clickable-complete-step","total-steps"]))),128))],10,yt)],40,mt)):N("",!0)}});S.__docgenInfo={exportName:"default",displayName:"Stepper",type:1,props:[{name:"activeStepId",global:!1,description:"",tags:[],required:!0,type:"string | null",declarations:[],schema:{kind:"enum",type:"string | null",schema:["null","string"]}},{name:"steps",global:!1,description:"",tags:[],required:!0,type:"Step[]",declarations:[],schema:{kind:"array",type:"Step[]"}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:"Direction | undefined",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']},default:'"horizontal"'},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"orientation",type:"Direction | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Direction | undefined",schema:["undefined",'"horizontal"','"vertical"']}},{name:"activeStepId",type:"string | null",description:"",declarations:[],schema:{kind:"enum",type:"string | null",schema:["null","string"]}},{name:"steps",type:"Step[]",description:"",declarations:[],schema:{kind:"array",type:"Step[]"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/stepper/Stepper.vue"};const{expect:r,fn:vt,userEvent:c}=__STORYBOOK_MODULE_TEST__,Tt={title:"Composants/Stepper/Stepper",component:S,tags:["autodocs"],argTypes:{steps:{control:"object"},orientation:{control:{type:"select"},options:["horizontal","vertical"]},activeStepId:{control:"text"}}},v=[{id:"1",name:"Étape 1",completionState:"complete"},{id:"2",name:"Étape 2",completionState:"incomplete"},{id:"3",name:"Étape 3",completionState:"unvisited"},{id:"4",name:"Étape 4",completionState:"unvisited"},{id:"5",name:"Étape 5",completionState:"unvisited"},{id:"6",name:"Étape 6",completionState:"unvisited"},{id:"7",name:"Étape 7",completionState:"unvisited"}],q=e=>t=>({components:{Stepper:S},setup:()=>({args:t}),template:`<div style="${e}"><Stepper v-bind="args" /></div>`}),h={args:{steps:v.slice(0,3),orientation:"horizontal",activeStepId:"2"},render:q("width: 300px"),play:async({canvas:e})=>{r(e.getByRole("navigation",{name:"Progression"})).toBeVisible(),r(e.getAllByRole("listitem")).toHaveLength(3)}},x={args:{...h.args,orientation:"vertical"},render:q("height: 300px")},E={args:{steps:v,orientation:"horizontal",activeStepId:"3"},render:e=>({components:{Stepper:S},setup:()=>({args:e,widths:[160,274,384,488,592,680]}),template:`
      <div style="display: flex; flex-direction: column; gap: 24px">
        <div v-for="(width, index) in widths" :key="width" :style="{ width: width + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    `})},_={args:{steps:v,orientation:"vertical",activeStepId:"3"},render:e=>({components:{Stepper:S},setup:()=>({args:e,heights:[144,240,336,424,512,584]}),template:`
      <div style="display: flex; flex-direction: row; gap: 8px">
        <div v-for="(height, index) in heights" :key="height" :style="{ height: height + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    `})},w={tags:["!autodocs"],args:{steps:v.slice(0,1),activeStepId:"1"},beforeEach:He("Stepper component requires between 2 and 7 steps"),play:async({canvas:e})=>{r(e.queryByRole("navigation")).not.toBeInTheDocument()}},we=e=>t=>({components:{Stepper:S},setup:()=>{const i=O(t.activeStepId),n=t.steps.map(o=>({...o,clickableCompleteStep:!0,onClick:()=>{i.value=o.id}}));return{args:t,activeStepId:i,clickableSteps:n}},template:`
      <div style="width: ${e}; padding: 16px">
        <Stepper v-bind="args" :steps="clickableSteps" :active-step-id="activeStepId" />
      </div>
      <p>Contenu de l'étape {{ activeStepId }}</p>
    `}),R={args:{steps:v.slice(0,4),orientation:"horizontal",activeStepId:"3"},render:we("400px"),play:async({canvas:e})=>{const t=e.getByRole("button",{name:/^Étape 1 sur 4, Étape 1\s*, terminée$/}),i=e.getByRole("button",{name:/^Étape 2 sur 4, Étape 2\s*, partiellement complétée$/}),n=e.getByRole("button",{name:"Étape 3 sur 4, Étape 3"});for(const o of[t,i,n])await c.click(o),r(o).toHaveAttribute("aria-current","step");r(t).not.toHaveAttribute("aria-current"),r(t.querySelector("svg")).toHaveAttribute("aria-hidden","true")}},C={args:{steps:v.slice(0,4).map(e=>({...e,completionState:"unvisited"})),activeStepId:"1"},render:e=>({components:{Button:ze,IconButton:Fe,Stepper:S},setup:()=>{const t=O([]),i=O(0),n=P(()=>{var a;return((a=t.value[i.value])==null?void 0:a.id)??null}),o=a=>{t.value[i.value].completionState=a,i.value++},s=()=>{t.value=e.steps.map(a=>({...a})),i.value=0};return s(),{activeStepId:n,currentSteps:t,leaveStep:o,reset:s}},template:`
      <div style="width: 400px; padding: 16px">
        <Stepper :steps="currentSteps" :active-step-id="activeStepId" />
      </div>
      <p>{{ activeStepId ? "Contenu de l'étape " + activeStepId : "Processus terminé !" }}</p>
      <div style="display: flex; gap: 8px">
        <Button :disabled="!activeStepId" label="Valider" @click="leaveStep('complete')" />
        <Button :disabled="!activeStepId" label="Valider partiellement" @click="leaveStep('incomplete')" />
        <IconButton hierarchy="text" name="reload" aria-label="Recommencer" @click="reset" />
      </div>
    `}),play:async({canvas:e})=>{await c.click(e.getByRole("button",{name:"Valider"})),await c.click(e.getByRole("button",{name:"Valider partiellement"})),r(e.getByRole("button",{name:/^Étape 1 sur 4.*terminée$/})).toBeInTheDocument(),r(e.getByRole("button",{name:/^Étape 2 sur 4.*partiellement complétée$/})).toBeInTheDocument(),r(e.getByRole("button",{name:"Étape 3 sur 4, Étape 3"})).toHaveAttribute("aria-current","step")}},T={tags:["!autodocs"],args:{steps:v,orientation:"horizontal",activeStepId:"3"},render:we("700px"),play:async({canvas:e})=>{const t=e.getAllByRole("button");await ke(),await c.tab(),r(t[2]).toHaveFocus(),await c.keyboard(A),r(t[1]).toHaveFocus(),await c.keyboard(A),r(t[0]).toHaveFocus(),await c.keyboard(A),r(t[6]).toHaveFocus(),await c.keyboard(he),r(t[0]).toHaveFocus(),await c.click(t[0]),r(t[0]).toHaveAttribute("aria-current","step")}},g={tags:["!autodocs"],args:{steps:v.slice(0,3).map((e,t)=>({...e,clickableCompleteStep:!0,onClick:t===1?void 0:vt()})),orientation:"horizontal",activeStepId:"1"},render:q("width: 300px; height: 300px"),play:async({canvas:e,args:t})=>{const[i,n,o]=e.getAllByRole("button"),s=t.orientation==="vertical",a=s?Te:he,m=s?Be:A;r(n).toBeDisabled(),await ke(),await c.tab(),r(i).toHaveFocus(),await c.keyboard(a),r(o).toHaveFocus(),await c.keyboard(m),r(i).toHaveFocus(),await c.keyboard(m),r(o).toHaveFocus(),await c.keyboard(a),r(i).toHaveFocus(),await c.click(i),r(t.steps[0].onClick).not.toHaveBeenCalled(),await c.click(o),r(t.steps[2].onClick).toHaveBeenCalledTimes(1)}},B={tags:["!autodocs"],args:{...g.args,orientation:"vertical"},render:g.render,play:g.play};var $,Y,G;h.parameters={...h.parameters,docs:{...($=h.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    steps: steps.slice(0, 3),
    orientation: "horizontal",
    activeStepId: "2"
  },
  render: renderInContainer("width: 300px"),
  play: async ({
    canvas
  }) => {
    expect(canvas.getByRole("navigation", {
      name: "Progression"
    })).toBeVisible();
    expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  }
}`,...(G=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var M,U,j;x.parameters={...x.parameters,docs:{...(M=x.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: "vertical"
  },
  render: renderInContainer("height: 300px")
}`,...(j=(U=x.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};var Q,J,X;E.parameters={...E.parameters,docs:{...(Q=E.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    steps,
    orientation: "horizontal",
    activeStepId: "3"
  },
  render: args => ({
    components: {
      Stepper
    },
    setup: () => ({
      args,
      widths: [160, 274, 384, 488, 592, 680]
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 24px">
        <div v-for="(width, index) in widths" :key="width" :style="{ width: width + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    \`
  })
}`,...(X=(J=E.parameters)==null?void 0:J.docs)==null?void 0:X.source}}};var Z,ee,te;_.parameters={..._.parameters,docs:{...(Z=_.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    steps,
    orientation: "vertical",
    activeStepId: "3"
  },
  render: args => ({
    components: {
      Stepper
    },
    setup: () => ({
      args,
      heights: [144, 240, 336, 424, 512, 584]
    }),
    template: \`
      <div style="display: flex; flex-direction: row; gap: 8px">
        <div v-for="(height, index) in heights" :key="height" :style="{ height: height + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    \`
  })
}`,...(te=(ee=_.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ae,ie;w.parameters={...w.parameters,docs:{...(ne=w.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    steps: steps.slice(0, 1),
    activeStepId: "1"
  },
  beforeEach: expectLogWarn("Stepper component requires between 2 and 7 steps"),
  play: async ({
    canvas
  }) => {
    expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
  }
}`,...(ie=(ae=w.parameters)==null?void 0:ae.docs)==null?void 0:ie.source}}};var se,oe,re;R.parameters={...R.parameters,docs:{...(se=R.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    steps: steps.slice(0, 4),
    orientation: "horizontal",
    activeStepId: "3"
  },
  render: renderClickableSteps("400px"),
  play: async ({
    canvas
  }) => {
    const completeStep = canvas.getByRole("button", {
      name: /^Étape 1 sur 4, Étape 1\\s*, terminée$/
    });
    const incompleteStep = canvas.getByRole("button", {
      name: /^Étape 2 sur 4, Étape 2\\s*, partiellement complétée$/
    });
    const unvisitedStep = canvas.getByRole("button", {
      name: "Étape 3 sur 4, Étape 3"
    });
    for (const step of [completeStep, incompleteStep, unvisitedStep]) {
      await userEvent.click(step);
      expect(step).toHaveAttribute("aria-current", "step");
    }
    expect(completeStep).not.toHaveAttribute("aria-current");
    expect(completeStep.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  }
}`,...(re=(oe=R.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var ce,le,pe;C.parameters={...C.parameters,docs:{...(ce=C.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    steps: steps.slice(0, 4).map(step => ({
      ...step,
      completionState: "unvisited"
    })),
    activeStepId: "1"
  },
  render: args => ({
    components: {
      Button,
      IconButton,
      Stepper
    },
    setup: () => {
      const currentSteps = ref<Step[]>([]);
      const activeIndex = ref(0);
      const activeStepId = computed(() => currentSteps.value[activeIndex.value]?.id ?? null);
      const leaveStep = (completionState: Step["completionState"]) => {
        currentSteps.value[activeIndex.value].completionState = completionState;
        activeIndex.value++;
      };
      const reset = () => {
        currentSteps.value = args.steps.map(step => ({
          ...step
        }));
        activeIndex.value = 0;
      };
      reset();
      return {
        activeStepId,
        currentSteps,
        leaveStep,
        reset
      };
    },
    template: \`
      <div style="width: 400px; padding: 16px">
        <Stepper :steps="currentSteps" :active-step-id="activeStepId" />
      </div>
      <p>{{ activeStepId ? "Contenu de l'étape " + activeStepId : "Processus terminé !" }}</p>
      <div style="display: flex; gap: 8px">
        <Button :disabled="!activeStepId" label="Valider" @click="leaveStep('complete')" />
        <Button :disabled="!activeStepId" label="Valider partiellement" @click="leaveStep('incomplete')" />
        <IconButton hierarchy="text" name="reload" aria-label="Recommencer" @click="reset" />
      </div>
    \`
  }),
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Valider"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Valider partiellement"
    }));
    expect(canvas.getByRole("button", {
      name: /^Étape 1 sur 4.*terminée$/
    })).toBeInTheDocument();
    expect(canvas.getByRole("button", {
      name: /^Étape 2 sur 4.*partiellement complétée$/
    })).toBeInTheDocument();
    expect(canvas.getByRole("button", {
      name: "Étape 3 sur 4, Étape 3"
    })).toHaveAttribute("aria-current", "step");
  }
}`,...(pe=(le=C.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};var de,ue,me;T.parameters={...T.parameters,docs:{...(de=T.parameters)==null?void 0:de.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    steps,
    orientation: "horizontal",
    activeStepId: "3"
  },
  render: renderClickableSteps("700px"),
  play: async ({
    canvas
  }) => {
    const allSteps = canvas.getAllByRole("button");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(allSteps[2]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[6]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expect(allSteps[0]).toHaveFocus();
    await userEvent.click(allSteps[0]);
    expect(allSteps[0]).toHaveAttribute("aria-current", "step");
  }
}`,...(me=(ue=T.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var ye,ve,fe;g.parameters={...g.parameters,docs:{...(ye=g.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    steps: steps.slice(0, 3).map((step, index) => ({
      ...step,
      clickableCompleteStep: true,
      onClick: index === 1 ? undefined : fn()
    })),
    orientation: "horizontal",
    activeStepId: "1"
  },
  render: renderInContainer("width: 300px; height: 300px"),
  play: async ({
    canvas,
    args
  }) => {
    const [firstStep, disabledStep, lastStep] = canvas.getAllByRole("button");
    const isVertical = args.orientation === "vertical";
    const nextKey = isVertical ? TESTING_ARROW_DOWN_KEY : TESTING_ARROW_RIGHT_KEY;
    const previousKey = isVertical ? TESTING_ARROW_UP_KEY : TESTING_ARROW_LEFT_KEY;
    expect(disabledStep).toBeDisabled();
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(firstStep).toHaveFocus();
    await userEvent.keyboard(nextKey);
    expect(lastStep).toHaveFocus();
    await userEvent.keyboard(previousKey);
    expect(firstStep).toHaveFocus();
    await userEvent.keyboard(previousKey);
    expect(lastStep).toHaveFocus();
    await userEvent.keyboard(nextKey);
    expect(firstStep).toHaveFocus();
    await userEvent.click(firstStep);
    expect(args.steps[0].onClick).not.toHaveBeenCalled();
    await userEvent.click(lastStep);
    expect(args.steps[2].onClick).toHaveBeenCalledTimes(1);
  }
}`,...(fe=(ve=g.parameters)==null?void 0:ve.docs)==null?void 0:fe.source}}};var ge,Se,be;B.parameters={...B.parameters,docs:{...(ge=B.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...KeyboardNavigationWithDisabledSteps.args,
    orientation: "vertical"
  },
  render: KeyboardNavigationWithDisabledSteps.render,
  play: KeyboardNavigationWithDisabledSteps.play
}`,...(be=(Se=B.parameters)==null?void 0:Se.docs)==null?void 0:be.source}}};const Bt=["Default","Vertical","Sizes","VerticalSizes","InvalidStepCount","NonLinearProgression","LinearProgression","KeyboardNavigation","KeyboardNavigationWithDisabledSteps","VerticalKeyboardNavigationWithDisabledSteps"];export{h as Default,w as InvalidStepCount,T as KeyboardNavigation,g as KeyboardNavigationWithDisabledSteps,C as LinearProgression,R as NonLinearProgression,E as Sizes,x as Vertical,B as VerticalKeyboardNavigationWithDisabledSteps,_ as VerticalSizes,Bt as __namedExportsOrder,Tt as default};
