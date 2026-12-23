import{D as Je,p as m,E as Xe,d as _e,A as Ze,w as I,I as et,b as y,e as C,M as Qe,f as F,j as B,l as tt,o as E,a as D,m as nt,n as R,t as Y,c as at,h as ot,r as st,F as it}from"./iframe-BycyvtMk.js";import{e as rt}from"./testing.utils-DWJWtQDP.js";import{_ as v}from"./Button-BdvZHfbF.js";import{_ as ct}from"./Drawer-DUNZaeom.js";import{_ as ut,i as lt,R as dt,T as mt}from"./Icon-CpCh9Xrb.js";import{_ as pt}from"./Modal-D069mseb.js";import{I as yt,a as gt}from"./Badge-BLaheDos.js";import{a as ft}from"./keyboard.constants-CQQ7178-.js";import{a as bt}from"./log-handlers-Dec9J-2e.js";import{u as wt}from"./useAnimatedMount-DikmK8EA.js";import{_ as Bt}from"./IconButton-BVdD1FV5.js";import{_ as Le}from"./Overlay-BMYPA-sA.js";import"./preload-helper-Dp1pzeXC.js";import"./common-button.constants-BqjF-dmT.js";import"./button-badge-Ddovu7m1.js";import"./BaseHeader-DkxpSExD.js";import"./Divider-BzDyUyLf.js";import"./useFocusTrap-BLeHVuTb.js";import"./dom.constants-mb_MuKEi.js";import"./IconButton.module-B9c4b2fx.js";const vt="Fermer le toast",ht=3e3,Tt=5e3,kt=8e3,Ot={short:ht,medium:Tt,long:kt},te={info:"Information :",error:"Erreur :",success:"Succès :",neutral:"Notification :",warning:"Avertissement :"},Et="_toast_wa9na_14",T={"sr-only":"_sr-only_wa9na_1",toast:Et,"toast-message":"_toast-message_wa9na_74","toast-icon":"_toast-icon_wa9na_89","toast-content":"_toast-content_wa9na_92"},Ue=e=>{const{hasActionButton:n,type:a}=e;if(n)switch(a){case"error":return 1;case"warning":return 3;case"success":return 5;case"info":return 6;default:return 7}else switch(a){case"error":return 2;case"warning":return 4;case"success":return 8;case"info":return 9;default:return 10}};Ue.__docgenInfo={exportName:"getToastPriority",displayName:"getToastPriority",type:2,props:[{name:"hasActionButton",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"type",global:!1,description:"",tags:[],required:!0,type:'"error" | "neutral" | "success" | "warning" | "info"',declarations:[],schema:{kind:"enum",type:'"error" | "neutral" | "success" | "warning" | "info"',schema:['"error"','"neutral"','"success"','"warning"','"info"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/toast/toast.utils.ts"};const Dt=100,qe=Symbol("toast-queue");function Rt(){const e=m([]),n=m("");function a(o){e.value=e.value.filter(i=>i.id!==o)}return Xe(qe,{add:o=>{const i={id:o.id,priority:Ue(o)};e.value=[...e.value.filter(({id:r})=>r!==o.id),i].sort((r,f)=>r.priority-f.priority)},remove:a,has:o=>e.value.some(i=>i.id===o),isFirst:o=>{var i;return((i=e.value[0])==null?void 0:i.id)===o},announce:o=>{n.value="";const i=setTimeout(()=>{n.value=o},Dt);return()=>clearTimeout(i)}}),{announcement:n}}function xt(){const e=Je(qe,void 0);if(!e)throw new Error("Toast component must be used within a ToastQueueProvider");return e}const At=["data-type","data-position","data-alignment","data-open"],w=_e({inheritAttrs:!1,__name:"Toast",props:{message:{},isOpen:{type:Boolean,default:!0},type:{default:"neutral"},duration:{default:"medium"},placement:{default:"bottom-right"},closable:{type:Boolean,default:!0},autoDismiss:{type:Boolean},iconName:{},showLeftIcon:{type:Boolean,default:!0},showActionButton:{type:Boolean,default:!0},actionButtonLabel:{}},emits:["update:isOpen","close","actionButtonClick"],setup(e,{emit:n}){const a=n,o=tt(),i=xt(),r=B(()=>i.isFirst(o)),{shouldRender:f,isAnimating:$e}=wt(()=>r.value,300),O=B(()=>!!e.actionButtonLabel&&e.showActionButton),je=B(()=>e.autoDismiss&&!O.value),Ke=B(()=>e.closable||O.value||!e.autoDismiss),x=m(!1),K=m(!1);let A=null;const Ve=B(()=>e.placement.split("-")[0]),We=B(()=>e.placement.split("-")[1]),Z=B(()=>{if(e.showLeftIcon)return e.type!=="neutral"?gt[e.type]:e.iconName&&lt(e.iconName)?e.iconName:void 0});Ze(()=>{!e.closable&&O.value&&bt("Toast","Toast is not closable but has an action button, making it closable by default.")}),I([()=>e.isOpen,O,()=>e.type],([u,p,b],[z])=>{u&&(!z||i.has(o))?i.add({id:o,hasActionButton:p,type:b}):u||V()},{immediate:!0}),I(()=>r.value?`${te[e.type]} ${e.message}`:void 0,(u,p,b)=>{u&&b(i.announce(u))},{immediate:!0}),I([()=>je.value&&r.value&&!x.value&&!K.value,()=>e.duration],([u],p,b)=>{if(u){const z=setTimeout(W,Ot[e.duration]);b(()=>clearTimeout(z))}},{immediate:!0}),I(r,u=>{u||(ee(),x.value=!1)});function ee(){const u=A;A=null,u instanceof HTMLElement&&u.focus()}function V(){ee(),i.remove(o)}function W(){r.value&&(V(),a("update:isOpen",!1),a("close"))}function ze(u){K.value=!0,A??(A=u.relatedTarget)}function Ye(u){const p=u.currentTarget;u.relatedTarget&&p.contains(u.relatedTarget)||(K.value=!1,A=null)}function Ge(u){u.key===ft&&e.closable&&(u.stopPropagation(),W())}return et(V),(u,p)=>y(f)?(E(),C(Le,{key:0},{default:Qe(()=>[D("div",nt({class:y(T).toast,"data-type":e.type,"data-position":Ve.value,"data-alignment":We.value,"data-open":y($e)||void 0},u.$attrs,{onMouseenter:p[1]||(p[1]=b=>x.value=!0),onMouseleave:p[2]||(p[2]=b=>x.value=!1),onFocusin:ze,onFocusout:Ye,onKeydownCapture:Ge}),[D("div",{class:R(y(T)["toast-content"])},[Z.value?(E(),C(ut,{key:0,name:Z.value,size:y(yt).xl,class:R(y(T)["toast-icon"])},null,8,["name","size","class"])):F("",!0),D("span",{class:R(y(T)["sr-only"])},Y(y(te)[e.type]),3),D("span",{class:R(y(T)["toast-message"])},Y(e.message),3)],2),O.value&&e.actionButtonLabel?(E(),C(v,{key:0,hierarchy:"text","is-reversed":e.type==="neutral",label:e.actionButtonLabel,onClick:p[0]||(p[0]=b=>a("actionButtonClick"))},null,8,["is-reversed","label"])):F("",!0),Ke.value?(E(),C(Bt,{key:1,"data-testid":"toast-close-button",name:"close",appearance:e.type==="neutral"?"brand":"neutral",hierarchy:"transparent","is-reversed":e.type==="neutral","aria-label":y(vt),onClick:W},null,8,["appearance","is-reversed","aria-label"])):F("",!0)],16,At)]),_:1})):F("",!0)}});w.__docgenInfo={exportName:"default",displayName:"Toast",type:1,props:[{name:"type",global:!1,description:"",tags:[],required:!1,type:"ToastType",declarations:[],schema:{kind:"enum",type:"ToastType",schema:['"error"','"neutral"','"success"','"warning"','"info"']},default:'"neutral"'},{name:"isOpen",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"message",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"closable",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"iconName",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"duration",global:!1,description:"",tags:[],required:!1,type:"ToastDuration",declarations:[],schema:{kind:"enum",type:"ToastDuration",schema:['"medium"','"short"','"long"']},default:'"medium"'},{name:"placement",global:!1,description:"",tags:[],required:!1,type:"ToastPlacement",declarations:[],schema:{kind:"enum",type:"ToastPlacement",schema:['"top-right"','"top-left"','"top-center"','"bottom-right"','"bottom-left"','"bottom-center"']},default:'"bottom-right"'},{name:"autoDismiss",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showLeftIcon",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"showActionButton",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]},default:"true"},{name:"actionButtonLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',declarations:[],schema:[]},{name:"update:isOpen",description:"",tags:[],type:"[isOpen: boolean]",signature:'(event: "update:isOpen", isOpen: boolean): void',declarations:[],schema:[{kind:"enum",type:"boolean",schema:["false","true"]}]},{name:"actionButtonClick",description:"",tags:[],type:"[]",signature:'(event: "actionButtonClick"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"type",type:"ToastType",description:"",declarations:[],schema:{kind:"enum",type:"ToastType",schema:['"error"','"neutral"','"success"','"warning"','"info"']}},{name:"isOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"message",type:"string",description:"",declarations:[],schema:"string"},{name:"closable",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"iconName",type:"string",description:"",declarations:[],schema:"string"},{name:"duration",type:"ToastDuration",description:"",declarations:[],schema:{kind:"enum",type:"ToastDuration",schema:['"medium"','"short"','"long"']}},{name:"placement",type:"ToastPlacement",description:"",declarations:[],schema:{kind:"enum",type:"ToastPlacement",schema:['"top-right"','"top-left"','"top-center"','"bottom-right"','"bottom-left"','"bottom-center"']}},{name:"autoDismiss",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showLeftIcon",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"showActionButton",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"actionButtonLabel",type:"string",description:"",declarations:[],schema:"string"}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/toast/Toast.vue"};const h=_e({__name:"ToastQueueProvider",setup(e){const{announcement:n}=Rt();return(a,o)=>(E(),at(it,null,[ot(Le,null,{default:Qe(()=>[D("div",{role:"status","aria-atomic":"true",class:R(y(T)["sr-only"])},Y(y(n)),3)]),_:1}),st(a.$slots,"default")],64))}});h.__docgenInfo={exportName:"default",displayName:"ToastQueueProvider",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/toast/toastQueue/ToastQueueProvider.vue"};const{expect:t,fn:J,userEvent:s,waitFor:l,within:c}=__STORYBOOK_MODULE_TEST__,It=Object.keys(dt),Ct=Object.keys(mt),Xt={title:"Composants/Toast",tags:["autodocs"],component:w,argTypes:{message:{control:"text"},type:{control:"select",options:["info","success","warning","error","neutral"]},placement:{control:"select",options:["top-right","top-left","top-center","bottom-right","bottom-left","bottom-center"]},closable:{control:"boolean"},isOpen:{control:"boolean"},autoDismiss:{control:"boolean"},duration:{control:"select",options:["short","medium","long"]},iconName:{control:"select",options:[...It,...Ct].sort((e,n)=>e.localeCompare(n)),description:"Nom de l’icône à afficher sur le badge"},showLeftIcon:{control:"boolean"},showActionButton:{control:"boolean"},actionButtonLabel:{control:"text"}}},k=3e3,g={name:"Fermer le toast"},G="Information : Une mise à jour est disponible",j=e=>new Promise(n=>setTimeout(n,e)),X=(e="")=>n=>({components:{Button:v,Toast:w,ToastQueueProvider:h},setup:()=>({args:n,isOpen:m(!1)}),template:`
      <Button label="Toggle toast" style="margin-bottom: 16px" @click="isOpen = !isOpen" />
      <ToastQueueProvider>
        <Toast v-bind="args" v-model:is-open="isOpen" ${e} />
      </ToastQueueProvider>
    `}),d={args:{message:"Une mise à jour est disponible",type:"info",autoDismiss:!1,closable:!0},render:X('action-button-label="Mettre à jour"')},N={tags:["!autodocs"],args:{message:"Notification",duration:"short",showActionButton:!1},render:d.render,play:async({canvasElement:e})=>{await s.click(c(e).getByRole("button",{name:"Toggle toast"}));const n=c(document.body),a=await n.findByText("Notification"),o=n.getByRole("button",g);await j(k+500),await t(a).toBeVisible(),await s.click(o),await l(()=>t(a).not.toBeInTheDocument()),await t(n.getByRole("status")).toBeInTheDocument()}},M={tags:["!autodocs"],args:{message:"Notification",autoDismiss:!1,closable:!1,showActionButton:!1},render:d.render,play:async({canvasElement:e})=>{await s.click(c(e).getByRole("button",{name:"Toggle toast"}));const n=c(document.body),a=await n.findByText("Notification");await s.click(n.getByRole("button",g)),await l(()=>t(a).not.toBeInTheDocument())}},S={args:{...d.args,autoDismiss:!0,duration:"short",placement:"bottom-center"},render:e=>({components:{Button:v,Toast:w,ToastQueueProvider:h},setup:()=>({args:e,open:m({error:!1,warning:!1,success:!1,info:!1,neutral:!1}),toasts:[{type:"error",button:{hierarchy:"primary",isCritical:!0}},{type:"warning",button:{hierarchy:"secondary"}},{type:"success",button:{hierarchy:"primary"}},{type:"info",button:{hierarchy:"secondary"}},{type:"neutral",button:{appearance:"neutral",hierarchy:"transparent"},iconName:"settings"}],getMessage:n=>`${n[0].toUpperCase()}${n.slice(1)} toast`}),template:`
      <div style="display: flex; gap: 12px">
        <Button
          v-for="{ type, button } in toasts"
          :key="type"
          v-bind="button"
          :label="'Toggle ' + type + ' toast'"
          @click="open[type] = !open[type]"
        />
      </div>
      <ToastQueueProvider>
        <Toast
          v-for="{ type, iconName } in toasts"
          :key="type"
          v-bind="args"
          v-model:is-open="open[type]"
          :type="type"
          :message="getMessage(type)"
          :icon-name="iconName"
          action-button-label="Mettre à jour"
        />
      </ToastQueueProvider>
    `}),play:async({canvasElement:e})=>{const n=c(e),a=c(document.body);await s.click(n.getByRole("button",{name:"Toggle info toast"}));const o=await a.findByText("Info toast");await s.click(n.getByRole("button",{name:"Toggle error toast"}));const i=await a.findByText("Error toast");await l(()=>t(o).not.toBeInTheDocument()),await s.click(a.getByRole("button",g)),await l(()=>t(i).not.toBeInTheDocument()),await t(await a.findByText("Info toast")).toBeInTheDocument()}},H={tags:["!autodocs"],args:{...d.args,onClose:J()},render:d.render,play:async({canvasElement:e,args:n})=>{const a=c(document.body),o=c(e).getByRole("button",{name:"Toggle toast"}),i=a.getByRole("status");await t(i).toBeEmptyDOMElement(),await t(n.onClose).not.toHaveBeenCalled(),await s.click(o),await l(()=>t(i).toHaveTextContent(G)),await t(a.getAllByRole("status")).toHaveLength(1);const r=a.getByRole("button",{name:"Mettre à jour"}),f=a.getByRole("button",g);await s.tab(),await t(r).toHaveFocus(),await s.tab(),await t(f).toHaveFocus(),await s.tab({shift:!0}),await t(r).toHaveFocus(),await s.keyboard("{Escape}"),await l(()=>t(f).not.toBeInTheDocument()),await t(o).toHaveFocus(),await t(n.onClose).toHaveBeenCalledOnce(),await s.click(o),await l(()=>t(i).toBeEmptyDOMElement()),await l(()=>t(i).toHaveTextContent(G))}},P={tags:["!autodocs"],args:{...d.args},render:e=>({components:{Button:v,Drawer:ct,Modal:pt,Toast:w,ToastQueueProvider:h},setup:()=>({args:e,isModalOpen:m(!1),isDrawerOpen:m(!1),isToastOpen:m(!1)}),template:`
      <ToastQueueProvider>
        <Button label="Ouvrir Modal" @click="isModalOpen = true" />
        <Button label="Ouvrir Drawer" @click="isDrawerOpen = true" />
        <Modal id="toast-announcement-modal" v-model:is-open="isModalOpen" title="Modal avec toast">
          <Button label="Afficher le toast" @click="isToastOpen = true" />
          <template #primaryButton><Button label="Annuler" @click="isModalOpen = false" /></template>
        </Modal>
        <Drawer
          id="toast-announcement-drawer"
          v-model:is-open="isDrawerOpen"
          title="Drawer avec toast"
          primary-button-label="Annuler"
          @click-primary-button="isDrawerOpen = false"
        >
          <template #content><Button label="Afficher le toast" @click="isToastOpen = true" /></template>
        </Drawer>
        <Toast v-bind="args" v-model:is-open="isToastOpen" />
      </ToastQueueProvider>
    `}),play:async({canvasElement:e})=>{const n=c(e),a=c(document.body),o=a.getByRole("status");await t(o).toBeEmptyDOMElement();for(const i of["Modal","Drawer"]){await s.click(n.getByRole("button",{name:`Ouvrir ${i}`}));const r=await a.findByRole("dialog",{name:`${i} avec toast`});await l(()=>t(e.closest('[aria-hidden="true"][inert]')).not.toBeNull()),await t(a.getByRole("status")).toBe(o),await s.click(c(r).getByRole("button",{name:"Afficher le toast"})),await l(()=>t(o).toHaveTextContent(G)),await t(o.closest('[aria-hidden="true"], [inert]')).toBeNull();const f=a.getByRole("button",g);f.focus(),await s.keyboard("{Escape}"),await l(()=>t(f).not.toBeInTheDocument()),await t(r).toHaveAttribute("data-open","true"),await s.click(c(r).getByRole("button",{name:"Fermer"})),await l(()=>t(r).not.toBeInTheDocument()),await l(()=>t(e.closest('[aria-hidden="true"], [inert]')).toBeNull())}}},_={tags:["!autodocs"],args:{...d.args,closable:!1},render:d.render,beforeEach:rt("Toast is not closable but has an action button"),play:async({canvasElement:e})=>{const n=c(e).getByRole("button",{name:"Toggle toast"});await s.click(n);const a=c(document.body),o=await a.findByRole("button",{name:"Mettre à jour"});await s.tab(),await t(o).toHaveFocus(),await s.keyboard("{Escape}"),await j(350),await t(o).toBeVisible(),await t(o).toHaveFocus(),await s.click(a.getByRole("button",g)),await l(()=>t(o).not.toBeInTheDocument()),await t(n).toHaveFocus()}},Q={tags:["!autodocs","toast-focus"],args:{...d.args,onClose:J()},render:e=>({components:{Button:v,Toast:w,ToastQueueProvider:h},setup:()=>({args:e,isOpen:m(!1),isPriorityOpen:m(!1)}),template:`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <ToastQueueProvider>
        <Toast
          v-bind="args"
          v-model:is-open="isOpen"
          action-button-label="Afficher une erreur"
          @action-button-click="isPriorityOpen = true"
        />
        <Toast v-model:is-open="isPriorityOpen" message="Erreur prioritaire" type="error" />
      </ToastQueueProvider>
    `}),play:async({canvasElement:e,args:n})=>{const a=c(e).getByRole("button",{name:"Afficher le toast"}),o=c(document.body);await s.click(a);const i=await o.findByRole("button",{name:"Afficher une erreur"});await s.tab(),await t(i).toHaveFocus(),await s.keyboard("{Enter}"),await l(()=>t(i).not.toBeInTheDocument()),await t(a).toHaveFocus(),await s.click(o.getByRole("button",g)),await t(await o.findByRole("button",{name:"Afficher une erreur"})).toBeInTheDocument(),await t(n.onClose).not.toHaveBeenCalled()}},L={tags:["!autodocs","toast-focus"],args:{...d.args,onClose:J(()=>document.activeElement)},render:e=>({components:{Button:v,Toast:w,ToastQueueProvider:h},setup:()=>{const n=m(!1),a=m();return{args:e,isOpen:n,target:a,focusTarget:()=>{var o;return(o=a.value)==null?void 0:o.focus()}}},template:`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <input ref="target" aria-label="Cible du callback" />
      <ToastQueueProvider>
        <Toast v-bind="args" v-model:is-open="isOpen" @close="focusTarget" />
      </ToastQueueProvider>
    `}),play:async({canvasElement:e,args:n})=>{const a=c(e),o=a.getByRole("button",{name:"Afficher le toast"}),i=a.getByRole("textbox",{name:"Cible du callback"});await s.click(o);const r=await c(document.body).findByRole("button",g);r.focus(),await s.keyboard("{Enter}"),await t(n.onClose).toHaveReturnedWith(o),await t(i).toHaveFocus(),await l(()=>t(r).not.toBeInTheDocument()),await t(i).toHaveFocus()}},U={tags:["!autodocs","toast-focus"],args:{...d.args,autoDismiss:!0,duration:"short"},render:e=>({components:{Button:v,Toast:w,ToastQueueProvider:h},setup:()=>({args:e,isOpen:m(!1)}),template:`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <Button label="Autre élément" />
      <ToastQueueProvider><Toast v-bind="args" v-model:is-open="isOpen" /></ToastQueueProvider>
    `}),play:async({canvasElement:e})=>{const n=c(e),a=c(document.body),o=n.getByRole("button",{name:"Afficher le toast"}),i=n.getByRole("button",{name:"Autre élément"});await s.click(o);let r=await a.findByRole("button",g);r.focus(),await s.tab({shift:!0}),await t(i).toHaveFocus(),await s.tab(),await t(r).toHaveFocus(),await s.click(r),await l(()=>t(r).not.toBeInTheDocument()),await t(i).toHaveFocus(),await s.click(o),r=await a.findByRole("button",g),r.focus(),await s.tab({shift:!0}),await t(i).toHaveFocus(),await l(()=>t(r).not.toBeInTheDocument(),{timeout:k+1e3}),await t(i).toHaveFocus()}},q={tags:["!autodocs"],args:{...d.args,autoDismiss:!0,duration:"short"},render:X(),play:async({canvasElement:e})=>{const n=c(e).getByRole("button",{name:"Toggle toast"});await s.click(n);const a=await c(document.body).findByRole("button",g);await s.tab(),await t(a).toHaveFocus(),await j(k+500),await t(a).toBeInTheDocument(),await t(a).toHaveFocus(),await s.tab({shift:!0}),await t(n).toHaveFocus(),await l(()=>t(a).not.toBeInTheDocument(),{timeout:k+1e3})}},$={tags:["!autodocs"],args:{...d.args,autoDismiss:!0,duration:"short"},render:X(),play:async({canvasElement:e})=>{await s.click(c(e).getByRole("button",{name:"Toggle toast"}));const n=await c(document.body).findByRole("button",g);await s.hover(n),await j(k+500),await t(n).toBeInTheDocument(),await s.unhover(n),await l(()=>t(n).not.toBeInTheDocument(),{timeout:k+1e3})}};var ne,ae,oe;d.parameters={...d.parameters,docs:{...(ne=d.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    message: "Une mise à jour est disponible",
    type: "info",
    autoDismiss: false,
    closable: true
  },
  render: renderToast(\`action-button-label="Mettre à jour"\`)
}`,...(oe=(ae=d.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var se,ie,re;N.parameters={...N.parameters,docs:{...(se=N.parameters)==null?void 0:se.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    message: "Notification",
    duration: "short",
    showActionButton: false
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    }));
    const body = within(document.body);
    const message = await body.findByText("Notification");
    const closeButton = body.getByRole("button", CLOSE_BUTTON);
    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(message).toBeVisible();
    await userEvent.click(closeButton);
    await waitFor(() => expect(message).not.toBeInTheDocument());
    await expect(body.getByRole("status")).toBeInTheDocument();
  }
}`,...(re=(ie=N.parameters)==null?void 0:ie.docs)==null?void 0:re.source}}};var ce,ue,le;M.parameters={...M.parameters,docs:{...(ce=M.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    message: "Notification",
    autoDismiss: false,
    closable: false,
    showActionButton: false
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    }));
    const body = within(document.body);
    const message = await body.findByText("Notification");
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(message).not.toBeInTheDocument());
  }
}`,...(le=(ue=M.parameters)==null?void 0:ue.docs)==null?void 0:le.source}}};var de,me,pe;S.parameters={...S.parameters,docs:{...(de=S.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    autoDismiss: true,
    duration: "short",
    placement: "bottom-center"
  },
  render: args => ({
    components: {
      Button,
      Toast,
      ToastQueueProvider
    },
    setup: () => ({
      args,
      open: ref<Record<string, boolean>>({
        error: false,
        warning: false,
        success: false,
        info: false,
        neutral: false
      }),
      toasts: [{
        type: "error",
        button: {
          hierarchy: "primary",
          isCritical: true
        }
      }, {
        type: "warning",
        button: {
          hierarchy: "secondary"
        }
      }, {
        type: "success",
        button: {
          hierarchy: "primary"
        }
      }, {
        type: "info",
        button: {
          hierarchy: "secondary"
        }
      }, {
        type: "neutral",
        button: {
          appearance: "neutral",
          hierarchy: "transparent"
        },
        iconName: "settings"
      }],
      getMessage: (type: string) => \`\${type[0].toUpperCase()}\${type.slice(1)} toast\`
    }),
    template: \`
      <div style="display: flex; gap: 12px">
        <Button
          v-for="{ type, button } in toasts"
          :key="type"
          v-bind="button"
          :label="'Toggle ' + type + ' toast'"
          @click="open[type] = !open[type]"
        />
      </div>
      <ToastQueueProvider>
        <Toast
          v-for="{ type, iconName } in toasts"
          :key="type"
          v-bind="args"
          v-model:is-open="open[type]"
          :type="type"
          :message="getMessage(type)"
          :icon-name="iconName"
          action-button-label="Mettre à jour"
        />
      </ToastQueueProvider>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle info toast"
    }));
    const infoToast = await body.findByText("Info toast");

    // An error goes first, then the other toast comes back.
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle error toast"
    }));
    const errorToast = await body.findByText("Error toast");
    await waitFor(() => expect(infoToast).not.toBeInTheDocument());
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(errorToast).not.toBeInTheDocument());
    await expect(await body.findByText("Info toast")).toBeInTheDocument();
  }
}`,...(pe=(me=S.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var ye,ge,fe;H.parameters={...H.parameters,docs:{...(ye=H.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onClose: fn()
  },
  render: Default.render,
  play: async ({
    canvasElement,
    args
  }) => {
    const body = within(document.body);
    const toggleButton = within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    });
    const announcement = body.getByRole("status");
    await expect(announcement).toBeEmptyDOMElement();
    // A toast that is closed from the start has nothing to say.
    await expect(args.onClose).not.toHaveBeenCalled();
    await userEvent.click(toggleButton);
    await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
    await expect(body.getAllByRole("status")).toHaveLength(1);
    const actionButton = body.getByRole("button", {
      name: "Mettre à jour"
    });
    const closeButton = body.getByRole("button", CLOSE_BUTTON);
    await userEvent.tab();
    await expect(actionButton).toHaveFocus();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(toggleButton).toHaveFocus();
    await expect(args.onClose).toHaveBeenCalledOnce();

    // The same message is announced again.
    await userEvent.click(toggleButton);
    await waitFor(() => expect(announcement).toBeEmptyDOMElement());
    await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
  }
}`,...(fe=(ge=H.parameters)==null?void 0:ge.docs)==null?void 0:fe.source}}};var be,we,Be;P.parameters={...P.parameters,docs:{...(be=P.parameters)==null?void 0:be.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      Button,
      Drawer,
      Modal,
      Toast,
      ToastQueueProvider
    },
    setup: () => ({
      args,
      isModalOpen: ref(false),
      isDrawerOpen: ref(false),
      isToastOpen: ref(false)
    }),
    template: \`
      <ToastQueueProvider>
        <Button label="Ouvrir Modal" @click="isModalOpen = true" />
        <Button label="Ouvrir Drawer" @click="isDrawerOpen = true" />
        <Modal id="toast-announcement-modal" v-model:is-open="isModalOpen" title="Modal avec toast">
          <Button label="Afficher le toast" @click="isToastOpen = true" />
          <template #primaryButton><Button label="Annuler" @click="isModalOpen = false" /></template>
        </Modal>
        <Drawer
          id="toast-announcement-drawer"
          v-model:is-open="isDrawerOpen"
          title="Drawer avec toast"
          primary-button-label="Annuler"
          @click-primary-button="isDrawerOpen = false"
        >
          <template #content><Button label="Afficher le toast" @click="isToastOpen = true" /></template>
        </Drawer>
        <Toast v-bind="args" v-model:is-open="isToastOpen" />
      </ToastQueueProvider>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const announcement = body.getByRole("status");
    await expect(announcement).toBeEmptyDOMElement();
    for (const overlay of ["Modal", "Drawer"]) {
      await userEvent.click(canvas.getByRole("button", {
        name: \`Ouvrir \${overlay}\`
      }));
      const dialog = await body.findByRole("dialog", {
        name: \`\${overlay} avec toast\`
      });
      await waitFor(() => expect(canvasElement.closest('[aria-hidden="true"][inert]')).not.toBeNull());
      await expect(body.getByRole("status")).toBe(announcement);
      await userEvent.click(within(dialog).getByRole("button", {
        name: "Afficher le toast"
      }));
      await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
      await expect(announcement.closest('[aria-hidden="true"], [inert]')).toBeNull();
      const closeToastButton = body.getByRole("button", CLOSE_BUTTON);
      closeToastButton.focus();
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(closeToastButton).not.toBeInTheDocument());
      await expect(dialog).toHaveAttribute("data-open", "true");
      await userEvent.click(within(dialog).getByRole("button", {
        name: "Fermer"
      }));
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() => expect(canvasElement.closest('[aria-hidden="true"], [inert]')).toBeNull());
    }
  }
}`,...(Be=(we=P.parameters)==null?void 0:we.docs)==null?void 0:Be.source}}};var ve,he,Te;_.parameters={..._.parameters,docs:{...(ve=_.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    closable: false
  },
  render: Default.render,
  beforeEach: expectLogWarn("Toast is not closable but has an action button"),
  play: async ({
    canvasElement
  }) => {
    const toggleButton = within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    });
    await userEvent.click(toggleButton);
    const body = within(document.body);
    const actionButton = await body.findByRole("button", {
      name: "Mettre à jour"
    });
    await userEvent.tab();
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await wait(350);
    await expect(actionButton).toBeVisible();
    await expect(actionButton).toHaveFocus();
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(actionButton).not.toBeInTheDocument());
    await expect(toggleButton).toHaveFocus();
  }
}`,...(Te=(he=_.parameters)==null?void 0:he.docs)==null?void 0:Te.source}}};var ke,Oe,Ee;Q.parameters={...Q.parameters,docs:{...(ke=Q.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  tags: ["!autodocs", "toast-focus"],
  args: {
    ...Default.args,
    onClose: fn()
  },
  render: args => ({
    components: {
      Button,
      Toast,
      ToastQueueProvider
    },
    setup: () => ({
      args,
      isOpen: ref(false),
      isPriorityOpen: ref(false)
    }),
    template: \`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <ToastQueueProvider>
        <Toast
          v-bind="args"
          v-model:is-open="isOpen"
          action-button-label="Afficher une erreur"
          @action-button-click="isPriorityOpen = true"
        />
        <Toast v-model:is-open="isPriorityOpen" message="Erreur prioritaire" type="error" />
      </ToastQueueProvider>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const showButton = within(canvasElement).getByRole("button", {
      name: "Afficher le toast"
    });
    const body = within(document.body);
    await userEvent.click(showButton);
    const actionButton = await body.findByRole("button", {
      name: "Afficher une erreur"
    });
    await userEvent.tab();
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(actionButton).not.toBeInTheDocument());
    await expect(showButton).toHaveFocus();
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await expect(await body.findByRole("button", {
      name: "Afficher une erreur"
    })).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
  }
}`,...(Ee=(Oe=Q.parameters)==null?void 0:Oe.docs)==null?void 0:Ee.source}}};var De,Re,xe;L.parameters={...L.parameters,docs:{...(De=L.parameters)==null?void 0:De.docs,source:{originalSource:`{
  tags: ["!autodocs", "toast-focus"],
  args: {
    ...Default.args,
    onClose: fn(() => document.activeElement)
  },
  render: args => ({
    components: {
      Button,
      Toast,
      ToastQueueProvider
    },
    setup: () => {
      const isOpen = ref(false);
      const target = ref<HTMLInputElement>();
      return {
        args,
        isOpen,
        target,
        focusTarget: () => target.value?.focus()
      };
    },
    template: \`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <input ref="target" aria-label="Cible du callback" />
      <ToastQueueProvider>
        <Toast v-bind="args" v-model:is-open="isOpen" @close="focusTarget" />
      </ToastQueueProvider>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const showButton = canvas.getByRole("button", {
      name: "Afficher le toast"
    });
    const target = canvas.getByRole("textbox", {
      name: "Cible du callback"
    });
    await userEvent.click(showButton);
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    closeButton.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClose).toHaveReturnedWith(showButton);
    await expect(target).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(target).toHaveFocus();
  }
}`,...(xe=(Re=L.parameters)==null?void 0:Re.docs)==null?void 0:xe.source}}};var Ae,Ie,Ce;U.parameters={...U.parameters,docs:{...(Ae=U.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  tags: ["!autodocs", "toast-focus"],
  args: {
    ...Default.args,
    autoDismiss: true,
    duration: "short"
  },
  render: args => ({
    components: {
      Button,
      Toast,
      ToastQueueProvider
    },
    setup: () => ({
      args,
      isOpen: ref(false)
    }),
    template: \`
      <Button label="Afficher le toast" @click="isOpen = true" />
      <Button label="Autre élément" />
      <ToastQueueProvider><Toast v-bind="args" v-model:is-open="isOpen" /></ToastQueueProvider>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const showButton = canvas.getByRole("button", {
      name: "Afficher le toast"
    });
    const otherButton = canvas.getByRole("button", {
      name: "Autre élément"
    });
    await userEvent.click(showButton);
    let closeButton = await body.findByRole("button", CLOSE_BUTTON);
    closeButton.focus();
    await userEvent.tab({
      shift: true
    });
    await expect(otherButton).toHaveFocus();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.click(closeButton);
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(otherButton).toHaveFocus();
    await userEvent.click(showButton);
    closeButton = await body.findByRole("button", CLOSE_BUTTON);
    closeButton.focus();
    await userEvent.tab({
      shift: true
    });
    await expect(otherButton).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), {
      timeout: AUTO_DISMISS_SHORT_MS + 1000
    });
    await expect(otherButton).toHaveFocus();
  }
}`,...(Ce=(Ie=U.parameters)==null?void 0:Ie.docs)==null?void 0:Ce.source}}};var Fe,Ne,Me;q.parameters={...q.parameters,docs:{...(Fe=q.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    autoDismiss: true,
    duration: "short"
  },
  render: renderToast(),
  play: async ({
    canvasElement
  }) => {
    const toggleButton = within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    });
    await userEvent.click(toggleButton);
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(closeButton).toBeInTheDocument();
    await expect(closeButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    await expect(toggleButton).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), {
      timeout: AUTO_DISMISS_SHORT_MS + 1000
    });
  }
}`,...(Me=(Ne=q.parameters)==null?void 0:Ne.docs)==null?void 0:Me.source}}};var Se,He,Pe;$.parameters={...$.parameters,docs:{...(Se=$.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    autoDismiss: true,
    duration: "short"
  },
  render: renderToast(),
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Toggle toast"
    }));
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    await userEvent.hover(closeButton);
    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(closeButton).toBeInTheDocument();
    await userEvent.unhover(closeButton);
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), {
      timeout: AUTO_DISMISS_SHORT_MS + 1000
    });
  }
}`,...(Pe=(He=$.parameters)==null?void 0:He.docs)==null?void 0:Pe.source}}};const Zt=["Default","ManualDismissByDefault","CloseButtonWithoutAutoDismiss","Multiple","KeyboardInteraction","AnnouncementsWithModalOverlays","EscapeDoesNotCloseNonClosableToast","FocusRestorationWhenQueued","ConsumerControlsFocusOnClose","FocusRestorationAfterLeavingToast","AutoDismissPausesOnKeyboardFocus","AutoDismissPausesOnHover"];export{P as AnnouncementsWithModalOverlays,$ as AutoDismissPausesOnHover,q as AutoDismissPausesOnKeyboardFocus,M as CloseButtonWithoutAutoDismiss,L as ConsumerControlsFocusOnClose,d as Default,_ as EscapeDoesNotCloseNonClosableToast,U as FocusRestorationAfterLeavingToast,Q as FocusRestorationWhenQueued,H as KeyboardInteraction,N as ManualDismissByDefault,S as Multiple,Zt as __namedExportsOrder,Xt as default};
