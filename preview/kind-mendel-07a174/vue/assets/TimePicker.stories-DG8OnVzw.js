import{f as re,d as Kn,a as wn,i as z,e as Un}from"./keyboard-test.constants-CjCB-RJa.js";import{d as En,o as E,c as X,F as Tn,a as k,n as w,b as f,h as J,t as Gn,f as j,u as Wn,y as be,w as ve,A as Yn,e as se,M as ke,g as $n,O as jn,m as we,i as zn,j as v,p as O,l as Xn,k as Jn,s as Qn}from"./iframe-BSBRVPVE.js";import{f as Rn}from"./testing.utils-DWJWtQDP.js";import{c as Ee,d as Zn,a as ea}from"./keyboard.constants-CQQ7178-.js";import{u as na}from"./useContainerAttrs-N38ygdxd.js";import{u as aa}from"./useFocusTrap-B4vu1Zzn.js";import{_ as ta}from"./AssistiveText-DTtrauv3.js";import{_ as sa}from"./Dropdown-BZBPiP94.js";import{_ as ia}from"./Label-CeMRB-3g.js";import{u as ra,_ as oa}from"./useSegmentedInput-CIc_hzwU.js";import{_ as Te}from"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./dom.constants-mb_MuKEi.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./useFloatingPosition-CbjEAEfS.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Divider-CAhFghEk.js";import"./Overlay-BY-qsF3A.js";import"./RequiredIndicator-qWFTDhsA.js";import"./IconButton-DdqRVi46.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./IconButton.module-B9c4b2fx.js";import"./animation-BebxwkA_.js";var y=(e=>(e.HOURS="hh",e.MINUTES="mm",e.SECONDS="ss",e))(y||{});const ie=0,Re={hh:"",mm:"",ss:""},xe=["hh","mm","ss"],q={hh:23,mm:59,ss:59},la="TimePicker is in readOnly mode but the value is not fully set. Please provide a value with all segments (hh, mm, ss) set to non-empty values to avoid unexpected behavior.",da="TimePicker is in error state but no assistiveTextLabel is provided. Please provide assistive text to explain the error.",C=e=>e.toString().padStart(2,"0"),ua=e=>{const a=e[y.HOURS].toString().length,i=1,r=a+i,o=e[y.MINUTES].toString().length,m=r+o+i;return{[y.HOURS]:[0,a],[y.MINUTES]:[r,r+o],[y.SECONDS]:[m,m+e[y.SECONDS].toString().length]}},ca=({vals:e,activeSegment:a,displaySeconds:i=!1})=>{const r=e[y.HOURS],o=e[y.MINUTES],m=e[y.SECONDS];let u=r;return r===""&&o===""&&(!i||m==="")?"":((a!==y.HOURS||o)&&(u+=":"+o),i&&(a===y.SECONDS||m)&&(u+=":"+m),u)},ma={"rte-time-picker-label":"_rte-time-picker-label_1wpg8_1","rte-time-picker-dropdown":"_rte-time-picker-dropdown_1wpg8_19"},S={"rte-time-picker-segment-container":"_rte-time-picker-segment-container_tosmg_1","rte-time-picker-segment-separator":"_rte-time-picker-segment-separator_tosmg_17","rte-time-picker-segment-controls":"_rte-time-picker-segment-controls_tosmg_28","rte-time-picker-segment-controls-button":"_rte-time-picker-segment-controls-button_tosmg_34","rte-time-picker-segment-input":"_rte-time-picker-segment-input_tosmg_47"},pa=["aria-label"],fa=["aria-label","value","readonly","tabindex"],ya=["aria-label"],xn=En({__name:"TimePickerDigit",props:{value:{},label:{},unit:{},withSeparator:{type:Boolean},readOnly:{type:Boolean}},emits:["input","step","leave"],setup(e,{emit:a}){const i=a;function r(u){e.readOnly||i("step",u)}function o(u){(u.key===Ee||u.key===Zn)&&(u.preventDefault(),r(u.key===Ee?1:-1))}function m(u){const g=u.target;/^\d{0,2}$/.test(g.value)?i("input",g.value):g.value=e.value}return(u,g)=>(E(),X(Tn,null,[k("div",{class:w(f(S)["rte-time-picker-segment-container"])},[k("div",{class:w(f(S)["rte-time-picker-segment-controls"])},[k("button",{type:"button",tabindex:"-1",class:w(f(S)["rte-time-picker-segment-controls-button"]),"aria-label":`Augmenter les ${e.label}`,onClick:g[0]||(g[0]=R=>r(1))},[J(Te,{name:"arrow-chevron-up",size:24})],10,pa),k("input",{type:"text",inputmode:"numeric",autocomplete:"off",class:w(f(S)["rte-time-picker-segment-input"]),"aria-label":e.label.charAt(0).toUpperCase()+e.label.slice(1),value:e.value,readonly:e.readOnly,tabindex:e.readOnly?-1:0,onInput:m,onKeydown:o,onBlur:g[1]||(g[1]=R=>i("leave"))},null,42,fa),k("button",{type:"button",tabindex:"-1",class:w(f(S)["rte-time-picker-segment-controls-button"]),"aria-label":`Diminuer les ${e.label}`,onClick:g[2]||(g[2]=R=>r(-1))},[J(Te,{name:"arrow-chevron-down",size:24})],10,ya)],2),k("span",null,Gn(e.unit),1)],2),e.withSeparator?(E(),X("span",{key:0,class:w(f(S)["rte-time-picker-segment-separator"])},":",2)):j("",!0)],64))}});xn.__docgenInfo={exportName:"default",displayName:"TimePickerDigit",type:1,props:[{name:"value",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:'Name of the segment, such as "heures".',tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"unit",global:!1,description:"",tags:[],required:!0,type:'"s" | "m" | "h"',declarations:[],schema:{kind:"enum",type:'"s" | "m" | "h"',schema:['"s"','"m"','"h"']}},{name:"withSeparator",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"input",description:"",tags:[],type:"[value: string]",signature:'(event: "input", value: string): void',declarations:[],schema:["string"]},{name:"leave",description:"",tags:[],type:"[]",signature:'(event: "leave"): void',declarations:[],schema:[]},{name:"step",description:"",tags:[],type:"[direction: 1 | -1]",signature:'(event: "step", direction: 1 | -1): void',declarations:[],schema:[{kind:"enum",type:"1 | -1",schema:["1","-1"]}]}],slots:[],exposed:[{name:"label",type:"string",description:'Name of the segment, such as "heures".',declarations:[],schema:"string"},{name:"value",type:"string",description:"",declarations:[],schema:"string"},{name:"readOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"unit",type:'"s" | "m" | "h"',description:"",declarations:[],schema:{kind:"enum",type:'"s" | "m" | "h"',schema:['"s"','"m"','"h"']}},{name:"withSeparator",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/timepicker/timepickerDigit/TimePickerDigit.vue"};const T=En({inheritAttrs:!1,__name:"TimePicker",props:zn({id:{},required:{type:Boolean},label:{},isHourReadOnly:{type:Boolean},isMinuteReadOnly:{type:Boolean},isSecondReadOnly:{type:Boolean},hourIncrement:{default:1},minuteIncrement:{default:1},secondIncrement:{default:1},displaySeconds:{type:Boolean,default:!0},placeholder:{},isCompact:{type:Boolean},showResetIcon:{type:Boolean},showLabel:{type:Boolean,default:!0},showLabelRequirement:{type:Boolean},assistiveTextLabel:{},errorMessage:{},assistiveAppearance:{default:"description"},showAssistiveIcon:{type:Boolean},assistiveTextLink:{},isError:{type:Boolean},disabled:{type:Boolean},readOnly:{type:Boolean},defaultValue:{}},{value:{},valueModifiers:{}}),emits:["update:value"],setup(e,{expose:a}){const{HOURS:i,MINUTES:r,SECONDS:o}=y,m=Wn(e,"value"),{containerAttrs:u,inputAttrs:g}=na(),R=be(null);function Bn(n){R.value=n}const Q=v(()=>{var n;return((n=R.value)==null?void 0:n.element)??null});a({element:Q});const In=`time-picker-${Xn()}`,Z=v(()=>e.id??In),le=v(()=>`${Z.value}-assistive-text`),h=O(!1),de=O(),ue=Jn("menu");aa(ue,()=>h.value);const ce=v(()=>e.isError&&e.errorMessage||e.assistiveTextLabel),ee=v(()=>h.value?void 0:ce.value),p=be({...m.value??e.defaultValue??Re}),On=v(()=>A.value.every(n=>!p.value[n])),A=v(()=>xe.filter(n=>e.displaySeconds||n!==o)),me=v(()=>[{segment:i,unit:"h",label:"heures"},{segment:r,unit:"m",label:"minutes"},{segment:o,unit:"s",label:"secondes"}].filter(({segment:n})=>A.value.includes(n))),{activeSegment:An,handleInsertText:qn,handleKeyDown:Cn,handleFocus:Ln,handleMouseDown:Pn,handleMouseUp:Dn,resetActiveSegment:pe}=ra({input:()=>Q.value,segments:()=>On.value?[i]:A.value,displayValue:fe,getRange:n=>ua(p.value)[n],getLimits:n=>({min:ie,max:q[n],length:2}),getValue:n=>p.value[n],setValue:ae,stepValue:ge,isSegmentReadOnly:ye}),Hn=v(()=>e.disabled?"":fe(An.value));function fe(n){return ca({vals:p.value,activeSegment:n,displaySeconds:e.displaySeconds})}function ye(n){return{[i]:e.isHourReadOnly,[r]:e.isMinuteReadOnly,[o]:e.isSecondReadOnly}[n]}function ne(n){xe.some(c=>n[c]!==p.value[c])&&(p.value=n,m.value=n)}function ae(n,c){const d={...p.value,[n]:c};e.displaySeconds||(d.ss=d.hh||d.mm?d.ss||"00":""),ne(d)}function ge(n,c){const d={[i]:e.hourIncrement,[r]:e.minuteIncrement,[o]:e.secondIncrement}[n],B=q[n],x=p.value[n];let I=Number(x)+c*d;I>B||!x&&c===1?I=ie:I<ie&&(I=B-B%d),ae(n,C(I))}function Nn(n,c){ae(n,Number(c)>q[n]?`${q[n]}`:c)}function he(){ne({hh:C(Number(p.value.hh)),mm:C(Number(p.value.mm)),ss:C(Number(p.value.ss))})}ve(m,n=>{n&&(p.value={...n})}),ve(()=>e.disabled||e.readOnly,n=>{n&&(h.value=!1)});const te=v(()=>e.readOnly&&A.value.some(n=>!p.value[n])?la:e.isError&&!ce.value?da:void 0);Yn(()=>{te.value&&console.warn(te.value)});function Vn(){var n,c;h.value||(he(),de.value=`${(c=(n=R.value)==null?void 0:n.container)==null?void 0:c.offsetWidth}px`),h.value=!h.value}function Mn(n){n.key===ea&&(n.preventDefault(),h.value=!1)}function _n(){var n;ne({...Re}),pe(),(n=Q.value)==null||n.focus()}function Fn(){h.value=!1,Dn()}return(n,c)=>te.value?j("",!0):(E(),X("div",jn(we({key:0},f(u))),[e.showLabel?(E(),se(ia,{key:0,"html-for":Z.value,label:e.label,required:e.required,"show-label-requirement":e.showLabelRequirement},null,8,["html-for","label","required","show-label-requirement"])):j("",!0),J(sa,{"is-open":h.value,"onUpdate:isOpen":c[0]||(c[0]=d=>h.value=d),"is-list":!1,offset:8,style:$n({width:de.value})},{trigger:ke(()=>[J(oa,we({id:Z.value,ref:Bn,icon:"clock",value:Hn.value,placeholder:e.placeholder,"is-open":h.value,"is-active":h.value,"is-error":e.isError,disabled:e.disabled,"read-only":e.readOnly,required:e.required,"is-compact":e.isCompact,"show-reset-icon":e.showResetIcon,"open-button-label":"Ouvrir le sélecteur d'heure","aria-label":e.showLabel?void 0:e.label,"aria-describedby":ee.value?le.value:void 0},f(g),{onOpen:Vn,onReset:_n,onInputFocus:f(Ln),onLeave:f(pe),onKeydown:f(Cn),onMousedown:f(Pn),onMouseup:Fn,onInsertText:f(qn)}),null,16,["id","value","placeholder","is-open","is-active","is-error","disabled","read-only","required","is-compact","show-reset-icon","aria-label","aria-describedby","onInputFocus","onLeave","onKeydown","onMousedown","onInsertText"])]),default:ke(()=>[k("div",{ref_key:"menu",ref:ue,class:w(f(ma)["rte-time-picker-dropdown"]),role:"dialog","aria-modal":"true","aria-label":"Choisir une heure",onKeydown:Mn},[(E(!0),X(Tn,null,Qn(me.value,(d,B)=>(E(),se(xn,{key:d.segment,value:p.value[d.segment],label:d.label,unit:d.unit,"with-separator":B<me.value.length-1,"read-only":ye(d.segment),onInput:x=>Nn(d.segment,x),onStep:x=>ge(d.segment,x),onLeave:he},null,8,["value","label","unit","with-separator","read-only","onInput","onStep"]))),128))],34)]),_:1},8,["is-open","style"]),ee.value?(E(),se(ta,{key:1,id:le.value,label:ee.value,appearance:e.isError?"error":e.assistiveAppearance,"show-icon":e.showAssistiveIcon,href:e.assistiveTextLink},null,8,["id","label","appearance","show-icon","href"])):j("",!0)],16))}});T.__docgenInfo={exportName:"default",displayName:"TimePicker",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showResetIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"showLabel",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",global:!1,description:"",tags:[],required:!1,type:"AssitiveTextAppearances | undefined",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']},default:'"description"'},{name:"showAssistiveIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"defaultValue",global:!1,description:"",tags:[],required:!1,type:"TimeFormat | undefined",declarations:[],schema:{kind:"enum",type:"TimeFormat | undefined",schema:["undefined",{kind:"object",type:"TimeFormat"}]}},{name:"isHourReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isMinuteReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isSecondReadOnly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hourIncrement",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},default:"1"},{name:"minuteIncrement",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},default:"1"},{name:"secondIncrement",global:!1,description:"",tags:[],required:!1,type:"number | undefined",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},default:"1"},{name:"displaySeconds",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"value",global:!1,description:"",tags:[],required:!1,type:"TimeFormat | undefined",declarations:[],schema:{kind:"enum",type:"TimeFormat | undefined",schema:["undefined",{kind:"object",type:"TimeFormat"}]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:value",description:"",tags:[],type:"[value: TimeFormat | undefined]",signature:'(event: "update:value", value: TimeFormat | undefined): void',declarations:[],schema:[{kind:"enum",type:"TimeFormat | undefined",schema:["undefined",{kind:"object",type:"TimeFormat"}]}]}],slots:[],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"id",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"value",type:"TimeFormat | undefined",description:"",declarations:[],schema:{kind:"enum",type:"TimeFormat | undefined",schema:["undefined",{kind:"object",type:"TimeFormat"}]}},{name:"readOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showResetIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"required",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabel",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",type:"AssitiveTextAppearances | undefined",description:"",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']}},{name:"showAssistiveIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"defaultValue",type:"TimeFormat | undefined",description:"",declarations:[],schema:{kind:"enum",type:"TimeFormat | undefined",schema:["undefined",{kind:"object",type:"TimeFormat"}]}},{name:"isHourReadOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isMinuteReadOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isSecondReadOnly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hourIncrement",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"minuteIncrement",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"secondIncrement",type:"number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]}},{name:"displaySeconds",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"element",type:"HTMLInputElement | null",description:"",declarations:[],schema:{kind:"enum",type:"HTMLInputElement | null",schema:["null",{kind:"object",type:"HTMLInputElement"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/timepicker/TimePicker.vue"};const{userEvent:s,expect:t,waitFor:oe,within:b}=__STORYBOOK_MODULE_TEST__,Ka={title:"Composants/TimePicker/TimePicker",component:T,tags:["autodocs"],argTypes:{assistiveAppearance:{options:["description","success","error"],control:{type:"radio"}},placeholder:{control:{type:"text"}},isCompact:{control:{type:"boolean"}},showResetIcon:{control:{type:"boolean"}}}},Sn=e=>a=>({components:{TimePicker:T},setup:()=>({args:a,time:O(e)}),template:'<TimePicker v-bind="args" v-model:value="time" />'}),l={args:{id:"time-picker",label:"Label",showLabel:!0,required:!0,showLabelRequirement:!0,assistiveTextLabel:"Assistive text",assistiveAppearance:"description",showAssistiveIcon:!0,assistiveTextLink:"https://www.example.com",isError:!1,disabled:!1,readOnly:!1,isHourReadOnly:!1,isMinuteReadOnly:!1,isSecondReadOnly:!1,displaySeconds:!0,placeholder:"Enter time",isCompact:!1,showResetIcon:!1},render:Sn({hh:"",mm:"",ss:""})},L={args:{...l.args,isCompact:!0}},P={args:{...l.args},render:e=>({components:{TimePicker:T},setup:()=>({args:e,defaultValue:{hh:"08",mm:"15",ss:"00"}}),template:'<TimePicker v-bind="args" :default-value="defaultValue" />'})},D={args:{...l.args},render:e=>({components:{TimePicker:T},setup:()=>({args:e,time:O({hh:"12",mm:"30",ss:"45"})}),template:`
      <div style="display: flex; gap: 8px">
        <button @click="time = { hh: '09', mm: '00', ss: '00' }">Set to 09:00:00</button>
        <button @click="time = { hh: '', mm: '', ss: '' }">Clear</button>
      </div>
      <TimePicker v-bind="args" v-model:value="time" />
    `})},H={args:{...l.args,disabled:!0,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{const a=b(e).getByRole("textbox");await t(a).toBeDisabled(),await t(a).toHaveValue(""),await t(a).not.toHaveAttribute("placeholder")}},N={args:{...l.args,readOnly:!0,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{await t(b(e).getByRole("textbox")).toHaveValue("12:30:45")}},V={args:{...l.args,isError:!0,assistiveAppearance:"error",assistiveTextLabel:"Assistive text",errorMessage:"Error message"},play:async({canvasElement:e})=>{var i;const a=b(e);t(a.getByRole("textbox")).toHaveAttribute("aria-describedby","time-picker-assistive-text"),await t((i=a.getByRole("textbox").parentElement)==null?void 0:i.querySelectorAll("svg")).toHaveLength(1)}},M={args:{...l.args,showResetIcon:!0},render:Sn({hh:"12",mm:"30",ss:"45"}),play:async({canvasElement:e})=>{const a=b(e),i=a.getByRole("textbox"),r=a.getByRole("button",{name:"Réinitialiser la valeur"});await oe(()=>t(r.querySelector("svg path")).toHaveStyle({fill:getComputedStyle(i).color})),await t(i).toHaveValue("12:30:45");const o=r.getBoundingClientRect(),m=i.getBoundingClientRect(),u=a.getByRole("button",{name:"Ouvrir le sélecteur d'heure"}).getBoundingClientRect();await t(o.left-m.right).toBeCloseTo(8),await t(u.left-o.right).toBeCloseTo(8),await s.click(r),await t(i).toHaveValue(""),await t(a.queryByRole("button",{name:"Réinitialiser la valeur"})).not.toBeInTheDocument()}},_={args:{...l.args,isHourReadOnly:!0,value:{hh:"12",mm:"10",ss:"15"}}},F={args:{...l.args,isMinuteReadOnly:!0,value:{hh:"12",mm:"30",ss:"15"}}},K={args:{...l.args,isSecondReadOnly:!0,value:{hh:"12",mm:"30",ss:"45"}}},U={args:{...l.args},render:e=>({components:{TimePicker:T},setup:()=>({args:e,time:{hh:"12",mm:"30",ss:"45"}}),template:`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <TimePicker v-bind="args" id="hour-read-only-time-picker" is-hour-read-only :value="time" />
        <TimePicker v-bind="args" id="minute-read-only-time-picker" is-minute-read-only :value="time" />
        <TimePicker v-bind="args" id="second-read-only-time-picker" is-second-read-only :value="time" />
      </div>
    `})},G={tags:["skip-ci"],args:{...l.args,minuteIncrement:15},play:async({canvasElement:e})=>{await Rn();const a=e.querySelector("input");await s.tab(),await s.tab(),await s.keyboard(wn),t(a.value).toBe("00:00:00"),await s.tab(),await s.keyboard(z),t(a.value).toBe("00:15:00"),await s.keyboard(z),t(a.value).toBe("00:30:00")}},W={tags:["skip-ci"],args:{...l.args,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{await Rn();const a=e.querySelector("input");await s.tab(),await s.keyboard("a"),t(a.value).toBe("12:30:45"),await s.keyboard(re),await s.keyboard("3"),t(a.value).toBe("12:03:45"),await s.keyboard("2"),t(a.value).toBe("12:32:45"),await s.keyboard(re),await s.keyboard("2"),t(a.value).toBe("12:32:02"),await s.tab(),await s.keyboard(wn),await s.keyboard(z),t(a.value).toBe("13:32:02"),await s.tab(),await s.keyboard(z),t(a.value).toBe("13:33:02")}},Y={tags:["!autodocs"],args:{...l.args,minuteIncrement:15},render:l.render,play:async({canvasElement:e})=>{const a=b(e).getByRole("textbox",{name:"Label"});a.focus(),await s.keyboard("959"),await t(a).toHaveValue("09:59:"),await s.keyboard("30"),await t(a).toHaveValue("09:59:30"),await s.keyboard(`${re}{ArrowLeft}00{ArrowLeft}{ArrowDown}`),await t(a).toHaveValue("09:45:30"),await s.keyboard("{ArrowRight}"+Kn.repeat(3)),await t(a).toHaveValue("")}},$={tags:["!autodocs"],args:{...l.args,displaySeconds:!1,showResetIcon:!0},render:e=>({components:{TimePicker:T},setup:()=>({args:e,time:O({hh:"",mm:"",ss:""})}),template:'<TimePicker v-bind="args" v-model:value="time" /><p>{{ Object.values(time).join("-") }}</p>'}),play:async({canvasElement:e})=>{const a=b(e),i=a.getByRole("button",{name:"Ouvrir le sélecteur d'heure"});await s.click(i);const r=b(document.body).getByRole("dialog",{name:"Choisir une heure"}),o=b(r).getByRole("textbox",{name:"Heures"});await oe(()=>t(o).toHaveFocus()),await t(b(r).getAllByRole("textbox")).toHaveLength(2),await s.clear(o),await s.type(o,"99"),await t(a.getByText("23-00-00")).toBeInTheDocument(),await s.click(b(r).getByRole("button",{name:"Augmenter les heures"})),await s.click(b(r).getByRole("button",{name:"Diminuer les minutes"})),await t(a.getByRole("textbox",{name:"Label"})).toHaveValue("00:59"),await s.keyboard(Un),await oe(()=>t(r).not.toBeInTheDocument()),await t(i).toHaveFocus()}};var Se,Be,Ie;l.parameters={...l.parameters,docs:{...(Se=l.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    id: "time-picker",
    label: "Label",
    showLabel: true,
    required: true,
    showLabelRequirement: true,
    assistiveTextLabel: "Assistive text",
    assistiveAppearance: "description",
    showAssistiveIcon: true,
    assistiveTextLink: "https://www.example.com",
    isError: false,
    disabled: false,
    readOnly: false,
    isHourReadOnly: false,
    isMinuteReadOnly: false,
    isSecondReadOnly: false,
    displaySeconds: true,
    placeholder: "Enter time",
    isCompact: false,
    showResetIcon: false
  },
  render: buildRender({
    hh: "",
    mm: "",
    ss: ""
  })
}`,...(Ie=(Be=l.parameters)==null?void 0:Be.docs)==null?void 0:Ie.source}}};var Oe,Ae,qe;L.parameters={...L.parameters,docs:{...(Oe=L.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(qe=(Ae=L.parameters)==null?void 0:Ae.docs)==null?void 0:qe.source}}};var Ce,Le,Pe;P.parameters={...P.parameters,docs:{...(Ce=P.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      TimePicker
    },
    setup: () => ({
      args,
      defaultValue: {
        hh: "08",
        mm: "15",
        ss: "00"
      }
    }),
    template: \`<TimePicker v-bind="args" :default-value="defaultValue" />\`
  })
}`,...(Pe=(Le=P.parameters)==null?void 0:Le.docs)==null?void 0:Pe.source}}};var De,He,Ne;D.parameters={...D.parameters,docs:{...(De=D.parameters)==null?void 0:De.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      TimePicker
    },
    setup: () => ({
      args,
      time: ref<TimeFormat>({
        hh: "12",
        mm: "30",
        ss: "45"
      })
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <button @click="time = { hh: '09', mm: '00', ss: '00' }">Set to 09:00:00</button>
        <button @click="time = { hh: '', mm: '', ss: '' }">Clear</button>
      </div>
      <TimePicker v-bind="args" v-model:value="time" />
    \`
  })
}`,...(Ne=(He=D.parameters)==null?void 0:He.docs)==null?void 0:Ne.source}}};var Ve,Me,_e;H.parameters={...H.parameters,docs:{...(Ve=H.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole("textbox");
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue("");
    await expect(input).not.toHaveAttribute("placeholder");
  }
}`,...(_e=(Me=H.parameters)==null?void 0:Me.docs)==null?void 0:_e.source}}};var Fe,Ke,Ue;N.parameters={...N.parameters,docs:{...(Fe=N.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    readOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("textbox")).toHaveValue("12:30:45");
  }
}`,...(Ue=(Ke=N.parameters)==null?void 0:Ke.docs)==null?void 0:Ue.source}}};var Ge,We,Ye;V.parameters={...V.parameters,docs:{...(Ge=V.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    assistiveAppearance: "error",
    assistiveTextLabel: "Assistive text",
    errorMessage: "Error message"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "time-picker-assistive-text");
    await expect(canvas.getByRole("textbox").parentElement?.querySelectorAll("svg")).toHaveLength(1);
  }
}`,...(Ye=(We=V.parameters)==null?void 0:We.docs)==null?void 0:Ye.source}}};var $e,je,ze;M.parameters={...M.parameters,docs:{...($e=M.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showResetIcon: true
  },
  render: buildRender({
    hh: "12",
    mm: "30",
    ss: "45"
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const resetButton = canvas.getByRole("button", {
      name: "Réinitialiser la valeur"
    });
    await waitFor(() => expect(resetButton.querySelector("svg path")).toHaveStyle({
      fill: getComputedStyle(input).color
    }));
    await expect(input).toHaveValue("12:30:45");
    const resetBounds = resetButton.getBoundingClientRect();
    const inputBounds = input.getBoundingClientRect();
    const clockBounds = canvas.getByRole("button", {
      name: "Ouvrir le sélecteur d'heure"
    }).getBoundingClientRect();
    await expect(resetBounds.left - inputBounds.right).toBeCloseTo(8);
    await expect(clockBounds.left - resetBounds.right).toBeCloseTo(8);
    await userEvent.click(resetButton);
    await expect(input).toHaveValue("");
    await expect(canvas.queryByRole("button", {
      name: "Réinitialiser la valeur"
    })).not.toBeInTheDocument();
  }
}`,...(ze=(je=M.parameters)==null?void 0:je.docs)==null?void 0:ze.source}}};var Xe,Je,Qe;_.parameters={..._.parameters,docs:{...(Xe=_.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isHourReadOnly: true,
    value: {
      hh: "12",
      mm: "10",
      ss: "15"
    }
  }
}`,...(Qe=(Je=_.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ze,en,nn;F.parameters={...F.parameters,docs:{...(Ze=F.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isMinuteReadOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "15"
    }
  }
}`,...(nn=(en=F.parameters)==null?void 0:en.docs)==null?void 0:nn.source}}};var an,tn,sn;K.parameters={...K.parameters,docs:{...(an=K.parameters)==null?void 0:an.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isSecondReadOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  }
}`,...(sn=(tn=K.parameters)==null?void 0:tn.docs)==null?void 0:sn.source}}};var rn,on,ln;U.parameters={...U.parameters,docs:{...(rn=U.parameters)==null?void 0:rn.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      TimePicker
    },
    setup: () => ({
      args,
      time: {
        hh: "12",
        mm: "30",
        ss: "45"
      }
    }),
    template: \`
      <div style="display: flex; flex-direction: column; gap: 16px">
        <TimePicker v-bind="args" id="hour-read-only-time-picker" is-hour-read-only :value="time" />
        <TimePicker v-bind="args" id="minute-read-only-time-picker" is-minute-read-only :value="time" />
        <TimePicker v-bind="args" id="second-read-only-time-picker" is-second-read-only :value="time" />
      </div>
    \`
  })
}`,...(ln=(on=U.parameters)==null?void 0:on.docs)==null?void 0:ln.source}}};var dn,un,cn;G.parameters={...G.parameters,docs:{...(dn=G.parameters)==null?void 0:dn.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    minuteIncrement: 15
  },
  play: async ({
    canvasElement
  }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(input.value).toBe("00:00:00");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:15:00");
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:30:00");
  }
}`,...(cn=(un=G.parameters)==null?void 0:un.docs)==null?void 0:cn.source}}};var mn,pn,fn;W.parameters={...W.parameters,docs:{...(mn=W.parameters)==null?void 0:mn.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.keyboard("a");
    expect(input.value).toBe("12:30:45");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("3");
    expect(input.value).toBe("12:03:45");
    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:45");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:02");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:32:02");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:33:02");
  }
}`,...(fn=(pn=W.parameters)==null?void 0:pn.docs)==null?void 0:fn.source}}};var yn,gn,hn;Y.parameters={...Y.parameters,docs:{...(yn=Y.parameters)==null?void 0:yn.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    minuteIncrement: 15
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const field = within(canvasElement).getByRole("textbox", {
      name: "Label"
    });
    field.focus();

    // An hour above 2 needs no second digit.
    await userEvent.keyboard("959");
    await expect(field).toHaveValue("09:59:");
    await userEvent.keyboard("30");
    await expect(field).toHaveValue("09:59:30");
    await userEvent.keyboard(\`\${TESTING_ARROW_RIGHT_KEY}{ArrowLeft}00\${"{ArrowLeft}"}{ArrowDown}\`);
    await expect(field).toHaveValue("09:45:30");
    await userEvent.keyboard("{ArrowRight}" + TESTING_BACKSPACE_KEY.repeat(3));
    await expect(field).toHaveValue("");
  }
}`,...(hn=(gn=Y.parameters)==null?void 0:gn.docs)==null?void 0:hn.source}}};var bn,vn,kn;$.parameters={...$.parameters,docs:{...(bn=$.parameters)==null?void 0:bn.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    displaySeconds: false,
    showResetIcon: true
  },
  render: args => ({
    components: {
      TimePicker
    },
    setup: () => ({
      args,
      time: ref<TimeFormat>({
        hh: "",
        mm: "",
        ss: ""
      })
    }),
    template: \`<TimePicker v-bind="args" v-model:value="time" /><p>{{ Object.values(time).join("-") }}</p>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButton = canvas.getByRole("button", {
      name: "Ouvrir le sélecteur d'heure"
    });
    await userEvent.click(openButton);
    const menu = within(document.body).getByRole("dialog", {
      name: "Choisir une heure"
    });
    const hours = within(menu).getByRole("textbox", {
      name: "Heures"
    });
    await waitFor(() => expect(hours).toHaveFocus());
    await expect(within(menu).getAllByRole("textbox")).toHaveLength(2);
    await userEvent.clear(hours);
    await userEvent.type(hours, "99");
    await expect(canvas.getByText("23-00-00")).toBeInTheDocument();
    await userEvent.click(within(menu).getByRole("button", {
      name: "Augmenter les heures"
    }));
    await userEvent.click(within(menu).getByRole("button", {
      name: "Diminuer les minutes"
    }));
    await expect(canvas.getByRole("textbox", {
      name: "Label"
    })).toHaveValue("00:59");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(openButton).toHaveFocus();
  }
}`,...(kn=(vn=$.parameters)==null?void 0:vn.docs)==null?void 0:kn.source}}};const Ua=["Default","Compact","UncontrolledDefaultValue","ControlledPropUpdate","Disabled","ReadOnly","Error","WithResetIcon","HourReadOnly","MinuteReadOnly","SecondReadOnly","AllSegmentsReadOnly","WithIncrement","KeyboardInteractions","FieldEditing","MenuInteractions"];export{U as AllSegmentsReadOnly,L as Compact,D as ControlledPropUpdate,l as Default,H as Disabled,V as Error,Y as FieldEditing,_ as HourReadOnly,W as KeyboardInteractions,$ as MenuInteractions,F as MinuteReadOnly,N as ReadOnly,K as SecondReadOnly,P as UncontrolledDefaultValue,G as WithIncrement,M as WithResetIcon,Ua as __namedExportsOrder,Ka as default};
