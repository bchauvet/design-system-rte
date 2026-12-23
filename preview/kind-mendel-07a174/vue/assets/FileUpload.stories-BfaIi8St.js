import{d as Pe,l as ze,k as ee,p as C,w as Ve,o as g,c as Z,n as c,b as r,a as y,t as q,e as L,N as je,O as Ge,P as Xe,M as Ze,h as ne,f as ae,j as T,I as Ye,F as Je,s as Qe,y as en}from"./iframe-BSBRVPVE.js";import{_ as He}from"./AssistiveText-DTtrauv3.js";import{_ as nn}from"./Button-CTGapXRt.js";import{_ as an}from"./Label-CeMRB-3g.js";import{g as tn}from"./string.utils-B_KtMSwu.js";import{P as sn}from"./button-badge-DjENpC8z.js";import{_ as re}from"./Icon-oAHrElHH.js";import{_ as rn}from"./IconButton-DdqRVi46.js";import{_ as on}from"./Loader-0V0SJlZ7.js";import{_ as ln}from"./Tooltip-Bk2RiaUI.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./RequiredIndicator-qWFTDhsA.js";import"./IconButton.module-B9c4b2fx.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./keyboard.constants-CQQ7178-.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";const Q={LOADING:"Envoi en cours",SUCCESS:"Fichier envoyé",ERROR:"Erreur"},dn=e=>e<1024?`${e} o`:e<1024**2?`${(e/1024).toFixed(2)} Ko`:e<1024**3?`${(e/1024**2).toFixed(2)} Mo`:`${(e/1024**3).toFixed(2)} Go`,cn=e=>{const n=e.lastIndexOf("."),i=n!==-1?e.substring(n):"";return{baseName:n!==-1?e.substring(0,n):e,fileType:i}},F={"rte-file-upload-file-container":"_rte-file-upload-file-container_bwrvp_1","rte-file-upload-file-appear":"_rte-file-upload-file-appear_bwrvp_1","rte-file-upload-file-remove":"_rte-file-upload-file-remove_bwrvp_1","rte-file-upload-file":"_rte-file-upload-file_bwrvp_1","rte-file-upload-file-icon":"_rte-file-upload-file-icon_bwrvp_24","rte-file-upload-loader-appear":"_rte-file-upload-loader-appear_bwrvp_1","rte-file-upload-file-name-slot":"_rte-file-upload-file-name-slot_bwrvp_31","rte-file-upload-file-name":"_rte-file-upload-file-name_bwrvp_31","rte-file-upload-file-size":"_rte-file-upload-file-size_bwrvp_62","sr-only":"_sr-only_bwrvp_82"},un=["data-is-removing"],pn=["data-is-compact"],mn=["data-is-compact"],fn={key:0,role:"alert"},gn="...",We=Pe({__name:"FileItem",props:{file:{},isError:{type:Boolean},errorMessage:{},isLoading:{type:Boolean},isRemoving:{type:Boolean},isCompact:{type:Boolean}},emits:["remove"],setup(e,{emit:n}){const i=n,o=`file-error-${ze()}`,d=T(()=>e.isLoading?Q.LOADING:e.isError?Q.ERROR:Q.SUCCESS),$=ee("nameSlot"),I=ee("nameElement"),w=C(e.file.name),N=T(()=>w.value!==e.file.name),u=T(()=>N.value?{label:e.file.name,shouldFocusTrigger:!1,triggerStyles:{display:"block",maxWidth:"100%",minWidth:0,overflow:"hidden",width:"100%"}}:void 0);Ve([$,()=>e.file],([p],v,k)=>{if(!p)return;const h=()=>{I.value&&(w.value=O(e.file.name,p.clientWidth,tn(I.value)))},x=new ResizeObserver(h);h(),x.observe(p),k(()=>x.disconnect())},{flush:"post"});function O(p,v,k){if(v>0&&k(p)<=v)return p;const{baseName:h,fileType:x}=cn(p),_=a=>{const l=h.slice(0,Math.ceil(a/2)),t=h.slice(h.length-Math.floor(a/2));return`${l}${gn}${t}${x}`};let R=0,S=h.length;for(;R<S;){const a=Math.ceil((R+S)/2);k(_(a))<=v?R=a:S=a-1}return _(R)}return(p,v)=>(g(),Z("div",{class:c(r(F)["rte-file-upload-file-container"]),"data-is-removing":e.isRemoving},[y("div",{class:c(r(F)["rte-file-upload-file"])},[y("div",{class:c(r(F)["rte-file-upload-file-icon"]),"aria-live":"polite","aria-atomic":"true"},[y("span",{class:c(r(F)["sr-only"])},q(d.value)+" : "+q(e.file.name),3),e.isLoading?(g(),L(on,{key:0,size:"small","aria-hidden":"true"})):e.isError?(g(),L(re,{key:1,name:"error",size:20,color:"var(--content-danger-default)"})):(g(),L(re,{key:2,name:"check-circle",size:20,color:"var(--content-success-default)"}))],2),y("div",{ref_key:"nameSlot",ref:$,class:c(r(F)["rte-file-upload-file-name-slot"])},[(g(),L(je(u.value?ln:r(sn)),Ge(Xe(u.value)),{default:Ze(()=>[y("span",{ref_key:"nameElement",ref:I,class:c(r(F)["rte-file-upload-file-name"]),"data-is-compact":e.isCompact},q(w.value),11,pn)]),_:1},16))],2),y("span",{class:c(r(F)["rte-file-upload-file-size"]),"data-is-compact":e.isCompact},q(r(dn)(e.file.size)),11,mn),ne(rn,{name:"close",appearance:"neutral",hierarchy:"transparent","aria-label":`Supprimer le fichier sélectionné : ${e.file.name}`,"aria-describedby":e.errorMessage?o:void 0,onClick:v[0]||(v[0]=k=>i("remove"))},null,8,["aria-label","aria-describedby"])],2),e.errorMessage?(g(),Z("div",fn,[ne(He,{id:o,label:e.errorMessage,appearance:"error"},null,8,["label"])])):ae("",!0)],10,un))}});We.__docgenInfo={exportName:"default",displayName:"FileItem",type:1,props:[{name:"file",global:!1,description:"",tags:[],required:!0,type:"File",declarations:[],schema:{kind:"object",type:"File"}},{name:"isError",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isLoading",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isRemoving",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"remove",description:"",tags:[],type:"[]",signature:'(event: "remove"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"errorMessage",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"file",type:"File",description:"",declarations:[],schema:{kind:"object",type:"File"}},{name:"isLoading",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isRemoving",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/fileupload/file-item/FileItem.vue"};const E={"rte-file-upload":"_rte-file-upload_1k5f2_1","rte-file-upload-button-slot":"_rte-file-upload-button-slot_1k5f2_10","rte-file-upload-button":"_rte-file-upload-button_1k5f2_10","rte-file-upload-files":"_rte-file-upload-files_1k5f2_25","rte-file-upload-input":"_rte-file-upload-input_1k5f2_30","rte-file-upload-button-compact":"_rte-file-upload-button-compact_1k5f2_42","sr-only":"_sr-only_1k5f2_46"},hn=["id","multiple","aria-label","aria-describedby","aria-invalid","disabled","accept"],yn=300,b=Pe({__name:"FileUpload",props:{id:{},onUpload:{type:Function},label:{},showLabel:{type:Boolean,default:!0},compactSpacing:{type:Boolean},multiple:{type:Boolean},buttonLabel:{},accept:{},uploadErrorMessage:{type:[String,Function],default:"Erreur lors du téléchargement du fichier."},errorFilesMap:{default:()=>[]},showAssistiveText:{type:Boolean,default:!0},required:{type:Boolean},showLabelRequirement:{type:Boolean},assistiveTextLabel:{},assistiveAppearance:{default:"description"},showAssistiveIcon:{type:Boolean},assistiveTextLink:{},isError:{type:Boolean},disabled:{type:Boolean}},emits:["change","removingFile"],setup(e,{emit:n}){const i=n,o=ee("input"),d=en(null);function $(a){d.value=a}const I=`file-upload-${ze()}`,w=T(()=>e.id??I),N=T(()=>`${w.value}-assistive-text`),u=C([]),O=C(""),p=new Set;let v=0;const k=T(()=>e.errorFilesMap.some(Boolean)||u.value.some(({uploadError:a})=>a)),h=T(()=>e.showAssistiveText&&!!e.assistiveTextLabel&&!k.value);function x(){i("change",u.value.map(({file:a})=>a))}function _(a){const t=Array.from(a.target.files??[]).map(m=>({key:v++,file:m,isLoading:!1,isRemoving:!1}));u.value=e.multiple?[...u.value,...t]:t,x(),t.forEach(({key:m})=>R(m))}async function R(a){const l=u.value.find(t=>t.key===a);if(!(!e.onUpload||!l)){l.isLoading=!0;try{await e.onUpload(l.file)}catch(t){l.uploadError=typeof e.uploadErrorMessage=="function"?e.uploadErrorMessage(l.file,t):e.uploadErrorMessage}finally{l.isLoading=!1}}}function S(a){var Y,se;if(a.isRemoving)return;a.isRemoving=!0;const l=u.value.filter(({isRemoving:J})=>!J).length,t=l>1?"s":"";O.value=`${a.file.name} a été supprimé. ${l} fichier${t} restant${t}.`,o.value&&(o.value.value=""),(se=(Y=d.value)==null?void 0:Y.element)==null||se.focus();const m=setTimeout(()=>{p.delete(m),u.value=u.value.filter(({key:J})=>J!==a.key),i("removingFile",a.file),x()},yn);p.add(m)}return Ye(()=>p.forEach(a=>clearTimeout(a))),(a,l)=>(g(),Z("div",{class:c(r(E)["rte-file-upload"])},[y("input",{id:w.value,ref_key:"input",ref:o,type:"file",multiple:e.multiple,class:c(r(E)["rte-file-upload-input"]),"aria-label":e.showLabel?void 0:e.label,"aria-describedby":h.value?N.value:void 0,"aria-invalid":e.isError||void 0,disabled:e.disabled,accept:e.accept,onChange:_},null,42,hn),e.showLabel&&e.label?(g(),L(an,{key:0,"html-for":w.value,label:e.label,required:e.required,"show-label-requirement":e.showLabelRequirement},null,8,["html-for","label","required","show-label-requirement"])):ae("",!0),h.value&&e.assistiveTextLabel?(g(),L(He,{key:1,id:N.value,label:e.assistiveTextLabel,appearance:e.isError?"error":e.assistiveAppearance,"show-icon":e.showAssistiveIcon,href:e.assistiveTextLink},null,8,["id","label","appearance","show-icon","href"])):ae("",!0),y("div",{class:c(r(E)["rte-file-upload-button-slot"])},[ne(nn,{ref:$,disabled:e.disabled,hierarchy:"primary",label:e.buttonLabel,icon:"upload",size:e.compactSpacing?"s":"m",class:c([r(E)["rte-file-upload-button"],{[r(E)["rte-file-upload-button-compact"]]:e.compactSpacing}]),onClick:l[0]||(l[0]=t=>{var m;return(m=o.value)==null?void 0:m.click()})},null,8,["disabled","label","size","class"])],2),y("div",{class:c(r(E)["rte-file-upload-files"])},[(g(!0),Z(Je,null,Qe(u.value,(t,m)=>(g(),L(We,{key:t.key,file:t.file,"is-loading":t.isLoading,"is-removing":t.isRemoving,"is-error":!!t.uploadError||!!e.errorFilesMap[m],"error-message":t.uploadError||e.errorFilesMap[m]||void 0,"is-compact":e.compactSpacing,onRemove:Y=>S(t)},null,8,["file","is-loading","is-removing","is-error","error-message","is-compact","onRemove"]))),128))],2),y("div",{role:"status","aria-atomic":"true",class:c(r(E)["sr-only"])},q(O.value),3)],2))}});b.__docgenInfo={exportName:"default",displayName:"FileUpload",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"compactSpacing",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"multiple",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabel",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",global:!1,description:"",tags:[],required:!1,type:"AssitiveTextAppearances | undefined",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']},default:'"description"'},{name:"showAssistiveIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"buttonLabel",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"accept",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"uploadErrorMessage",global:!1,description:"",tags:[],required:!1,type:"string | ((file: File, error: unknown) => string) | undefined",declarations:[],schema:{kind:"enum",type:"string | ((file: File, error: unknown) => string) | undefined",schema:["undefined","string",{kind:"event",type:"(file: File, error: unknown): string"}]},default:'"Erreur lors du t\\u00E9l\\u00E9chargement du fichier."'},{name:"errorFilesMap",global:!1,description:"",tags:[],required:!1,type:"string[] | undefined",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]},default:"[]"},{name:"showAssistiveText",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"change",description:"Emitted with the whole list, when files are added or removed.",tags:[],type:"[files: File[]]",signature:'(event: "change", files: File[]): void',declarations:[],schema:[{kind:"array",type:"File[]"}]},{name:"removingFile",description:"",tags:[],type:"[file: File]",signature:'(event: "removingFile", file: File): void',declarations:[],schema:[{kind:"object",type:"File"}]}],slots:[],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"compactSpacing",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"id",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"multiple",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"required",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabel",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",type:"AssitiveTextAppearances | undefined",description:"",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']}},{name:"showAssistiveIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"onUpload",type:"((file: File) => Promise<void>) | undefined",description:"Sends a file. The component displays the progress and the result from the returned promise.",declarations:[],schema:{kind:"enum",type:"((file: File) => Promise<void>) | undefined",schema:["undefined",{kind:"event",type:"(file: File): Promise<void>"}]}},{name:"buttonLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"accept",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"uploadErrorMessage",type:"string | ((file: File, error: unknown) => string) | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | ((file: File, error: unknown) => string) | undefined",schema:["undefined","string",{kind:"event",type:"(file: File, error: unknown): string"}]}},{name:"errorFilesMap",type:"string[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]}},{name:"showAssistiveText",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/fileupload/FileUpload.vue"};const{expect:s,fn:oe,userEvent:B,waitFor:te,within:U}=__STORYBOOK_MODULE_TEST__,Pn={title:"Composants/FileUpload",component:b,tags:["autodocs"]},M=(e,n=10)=>new File([new ArrayBuffer(n)],e),D=e=>e.querySelector("input[type='file']"),f={args:{id:"file-upload-1",label:"Uploader vos documents",compactSpacing:!1,showLabel:!0,showLabelRequirement:!1,required:!0,disabled:!1,assistiveTextLabel:"Formats acceptés : .jpg, .png, .pdf",assistiveAppearance:"description",showAssistiveIcon:!0,assistiveTextLink:"#",isError:!1,multiple:!1,buttonLabel:"Sélectionner un fichier"}},P={args:{...f.args,id:"file-upload-2",disabled:!0}},ie=e=>new Promise(n=>setTimeout(n,e)),z={args:{...f.args,id:"file-upload-3",multiple:!0},render:e=>({components:{FileUpload:b},setup:()=>{let n=0;return{args:e,upload:async()=>{const d=n++%2===0;if(await ie(5e3),d)throw new Error("FILE_TOO_LARGE")},getErrorMessage:d=>`${d.name} dépasse la taille maximale autorisée.`}},template:'<FileUpload v-bind="args" :on-upload="upload" :upload-error-message="getErrorMessage" />'})},H={args:{...f.args,id:"file-upload-4",assistiveTextLabel:"Veuillez sélectionner un fichier avant de soumettre."},render:e=>({components:{FileUpload:b},setup:()=>({args:e,files:C([])}),template:`
      <FileUpload
        v-bind="args"
        :is-error="files.length === 0"
        :show-assistive-text="files.length === 0"
        @change="files = $event"
      />
    `})},W={args:{...f.args,id:"file-upload-5",showLabel:!1},play:async({canvasElement:e})=>{await s(U(e).queryByText("Uploader vos documents")).not.toBeInTheDocument(),await s(D(e)).toHaveAccessibleName("Uploader vos documents")}},K={args:{...f.args,id:"file-upload-6",compactSpacing:!0}},vn=1024,V={args:{...f.args,id:"file-upload-7",multiple:!0},render:e=>({components:{FileUpload:b},setup:()=>{const n=C([]);return{args:e,errors:n,validate:o=>{n.value=o.map(d=>d.size>vn?"Ce fichier dépasse la limite de 1Ko.":"")}}},template:'<FileUpload v-bind="args" :error-files-map="errors" @change="validate" />'}),play:async({canvasElement:e})=>{const n=U(e);await B.upload(D(e),[M("petit.txt"),M("grand.txt",2e3)]),await s(n.getAllByRole("alert")).toHaveLength(1),await s(n.getByText("Fichier envoyé : petit.txt")).toBeInTheDocument(),await s(n.getByText("Erreur : grand.txt")).toBeInTheDocument(),await s(n.getByRole("button",{name:"Supprimer le fichier sélectionné : grand.txt"})).toHaveAccessibleDescription("Ce fichier dépasse la limite de 1Ko."),await B.click(n.getByRole("button",{name:"Supprimer le fichier sélectionné : petit.txt"})),await te(()=>s(n.queryByText("petit.txt")).not.toBeInTheDocument()),await s(n.getByText("Erreur : grand.txt")).toBeInTheDocument()}},Ke={buttonLabel:"Sélectionner un fichier",showAssistiveText:!1},A={args:{...Ke,id:"file-upload-min-width",label:"Label"},render:e=>({components:{FileUpload:b},setup:()=>({args:e}),template:`
      <div style="display: inline-block; overflow: visible; outline: 1px dashed #9747ff">
        <FileUpload v-bind="args" />
      </div>
    `}),play:async({canvasElement:e})=>{const n="NomDeFichierLongExample.pdf";await B.upload(D(e),M(n,3*1024*1024));const i=await U(e).findByText(/^.*\.\.\..*\.pdf$/);await B.hover(i),await s(await U(document.body).findByRole("tooltip")).toHaveTextContent(n)}},j={args:{...Ke,id:"file-upload-content-width",label:"Label Label Label Label Label Label Label Label Label Label"},render:A.render},G={args:{...f.args,multiple:!0},render:e=>({components:{FileUpload:b},setup:()=>({args:e,upload:()=>ie(5e3)}),template:'<FileUpload v-bind="args" :on-upload="upload" />'})},X={tags:["!autodocs"],args:{...f.args,multiple:!0,onChange:oe(),onRemovingFile:oe()},render:e=>({components:{FileUpload:b},setup:()=>({args:e,upload:async i=>{if(await ie(300),i.name==="refusé.txt")throw new Error("refused")}}),template:'<FileUpload v-bind="args" :on-upload="upload" />'}),play:async({args:e,canvasElement:n})=>{const i=U(n),o=M("accepté.txt"),d=M("refusé.txt");await B.upload(D(n),o),await B.upload(D(n),d),await s(e.onChange).toHaveBeenLastCalledWith([o,d]),await s(i.getByText("Envoi en cours : refusé.txt")).toBeInTheDocument(),await te(()=>s(i.getByText("Fichier envoyé : accepté.txt")).toBeInTheDocument()),await s(await i.findByRole("alert")).toHaveTextContent("Erreur lors du téléchargement du fichier."),await B.click(i.getByRole("button",{name:"Supprimer le fichier sélectionné : refusé.txt"})),await s(i.getByRole("status")).toHaveTextContent("refusé.txt a été supprimé. 1 fichier restant."),await s(i.getByRole("button",{name:"Sélectionner un fichier"})).toHaveFocus(),await te(()=>s(e.onRemovingFile).toHaveBeenCalledWith(d)),await s(e.onChange).toHaveBeenLastCalledWith([o]),await s(i.queryByRole("alert")).not.toBeInTheDocument()}};var le,de,ce;f.parameters={...f.parameters,docs:{...(le=f.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    id: "file-upload-1",
    label: "Uploader vos documents",
    compactSpacing: false,
    showLabel: true,
    showLabelRequirement: false,
    required: true,
    disabled: false,
    assistiveTextLabel: "Formats acceptés : .jpg, .png, .pdf",
    assistiveAppearance: "description",
    showAssistiveIcon: true,
    assistiveTextLink: "#",
    isError: false,
    multiple: false,
    buttonLabel: "Sélectionner un fichier"
  }
}`,...(ce=(de=f.parameters)==null?void 0:de.docs)==null?void 0:ce.source}}};var ue,pe,me;P.parameters={...P.parameters,docs:{...(ue=P.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-2",
    disabled: true
  }
}`,...(me=(pe=P.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var fe,ge,he;z.parameters={...z.parameters,docs:{...(fe=z.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-3",
    multiple: true
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => {
      let count = 0;
      const upload = async () => {
        const isFailing = count++ % 2 === 0;
        await wait(5000);
        if (isFailing) {
          throw new Error("FILE_TOO_LARGE");
        }
      };
      const getErrorMessage = (file: File) => \`\${file.name} dépasse la taille maximale autorisée.\`;
      return {
        args,
        upload,
        getErrorMessage
      };
    },
    template: \`<FileUpload v-bind="args" :on-upload="upload" :upload-error-message="getErrorMessage" />\`
  })
}`,...(he=(ge=z.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};var ye,ve,be;H.parameters={...H.parameters,docs:{...(ye=H.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-4",
    assistiveTextLabel: "Veuillez sélectionner un fichier avant de soumettre."
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => ({
      args,
      files: ref<File[]>([])
    }),
    template: \`
      <FileUpload
        v-bind="args"
        :is-error="files.length === 0"
        :show-assistive-text="files.length === 0"
        @change="files = $event"
      />
    \`
  })
}`,...(be=(ve=H.parameters)==null?void 0:ve.docs)==null?void 0:be.source}}};var we,ke,xe;W.parameters={...W.parameters,docs:{...(we=W.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-5",
    showLabel: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText("Uploader vos documents")).not.toBeInTheDocument();
    await expect(getInput(canvasElement)).toHaveAccessibleName("Uploader vos documents");
  }
}`,...(xe=(ke=W.parameters)==null?void 0:ke.docs)==null?void 0:xe.source}}};var Fe,Ee,Le;K.parameters={...K.parameters,docs:{...(Fe=K.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-6",
    compactSpacing: true
  }
}`,...(Le=(Ee=K.parameters)==null?void 0:Ee.docs)==null?void 0:Le.source}}};var Te,Be,Re;V.parameters={...V.parameters,docs:{...(Te=V.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "file-upload-7",
    multiple: true
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => {
      const errors = ref<string[]>([]);
      const validate = (files: File[]) => {
        errors.value = files.map(file => file.size > MAX_SIZE ? "Ce fichier dépasse la limite de 1Ko." : "");
      };
      return {
        args,
        errors,
        validate
      };
    },
    template: \`<FileUpload v-bind="args" :error-files-map="errors" @change="validate" />\`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.upload(getInput(canvasElement), [createFile("petit.txt"), createFile("grand.txt", 2000)]);
    await expect(canvas.getAllByRole("alert")).toHaveLength(1);
    await expect(canvas.getByText("Fichier envoyé : petit.txt")).toBeInTheDocument();
    await expect(canvas.getByText("Erreur : grand.txt")).toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Supprimer le fichier sélectionné : grand.txt"
    })).toHaveAccessibleDescription("Ce fichier dépasse la limite de 1Ko.");

    // The errors still match the files when one is removed.
    await userEvent.click(canvas.getByRole("button", {
      name: "Supprimer le fichier sélectionné : petit.txt"
    }));
    await waitFor(() => expect(canvas.queryByText("petit.txt")).not.toBeInTheDocument());
    await expect(canvas.getByText("Erreur : grand.txt")).toBeInTheDocument();
  }
}`,...(Re=(Be=V.parameters)==null?void 0:Be.docs)==null?void 0:Re.source}}};var Ie,Se,qe;A.parameters={...A.parameters,docs:{...(Ie=A.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  args: {
    ...widthArgs,
    id: "file-upload-min-width",
    label: "Label"
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: inline-block; overflow: visible; outline: 1px dashed #9747ff">
        <FileUpload v-bind="args" />
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const name = "NomDeFichierLongExample.pdf";
    await userEvent.upload(getInput(canvasElement), createFile(name, 3 * 1024 * 1024));
    const truncatedName = await within(canvasElement).findByText(/^.*\\.\\.\\..*\\.pdf$/);
    await userEvent.hover(truncatedName);
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent(name);
  }
}`,...(qe=(Se=A.parameters)==null?void 0:Se.docs)==null?void 0:qe.source}}};var Ae,Ce,Ue;j.parameters={...j.parameters,docs:{...(Ae=j.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    ...widthArgs,
    id: "file-upload-content-width",
    label: "Label Label Label Label Label Label Label Label Label Label"
  },
  render: MinWidth.render
}`,...(Ue=(Ce=j.parameters)==null?void 0:Ce.docs)==null?void 0:Ue.source}}};var Me,De,$e;G.parameters={...G.parameters,docs:{...(Me=G.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    multiple: true
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => ({
      args,
      upload: () => wait(5000)
    }),
    template: \`<FileUpload v-bind="args" :on-upload="upload" />\`
  })
}`,...($e=(De=G.parameters)==null?void 0:De.docs)==null?void 0:$e.source}}};var Ne,Oe,_e;X.parameters={...X.parameters,docs:{...(Ne=X.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    multiple: true,
    onChange: fn(),
    onRemovingFile: fn()
  },
  render: args => ({
    components: {
      FileUpload
    },
    setup: () => {
      const upload = async (file: File) => {
        await wait(300);
        if (file.name === "refusé.txt") {
          throw new Error("refused");
        }
      };
      return {
        args,
        upload
      };
    },
    template: \`<FileUpload v-bind="args" :on-upload="upload" />\`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const accepted = createFile("accepté.txt");
    const refused = createFile("refusé.txt");
    await userEvent.upload(getInput(canvasElement), accepted);
    await userEvent.upload(getInput(canvasElement), refused);
    await expect(args.onChange).toHaveBeenLastCalledWith([accepted, refused]);
    await expect(canvas.getByText("Envoi en cours : refusé.txt")).toBeInTheDocument();
    await waitFor(() => expect(canvas.getByText("Fichier envoyé : accepté.txt")).toBeInTheDocument());
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Erreur lors du téléchargement du fichier.");
    await userEvent.click(canvas.getByRole("button", {
      name: "Supprimer le fichier sélectionné : refusé.txt"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("refusé.txt a été supprimé. 1 fichier restant.");
    await expect(canvas.getByRole("button", {
      name: "Sélectionner un fichier"
    })).toHaveFocus();
    await waitFor(() => expect(args.onRemovingFile).toHaveBeenCalledWith(refused));
    await expect(args.onChange).toHaveBeenLastCalledWith([accepted]);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...(_e=(Oe=X.parameters)==null?void 0:Oe.docs)==null?void 0:_e.source}}};const zn=["Default","Disabled","MultipleFiles","WithError","WithoutLabel","CompactSpacing","MaxSizeExceeded","MinWidth","ContentWidth","Async","UploadInteraction"];export{G as Async,K as CompactSpacing,j as ContentWidth,f as Default,P as Disabled,V as MaxSizeExceeded,A as MinWidth,z as MultipleFiles,X as UploadInteraction,H as WithError,W as WithoutLabel,zn as __namedExportsOrder,Pn as default};
