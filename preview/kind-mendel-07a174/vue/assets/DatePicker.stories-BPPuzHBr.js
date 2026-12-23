import{g as va,a as wa,t as ba,u as fa,s as E,i as ha,b as Ba,c as Da,_ as ka,d as xa,e as Ta,f as Se,h as Ea,D as qe,j as Pe,k as Ra,l as ea,m as Ha,n as B,o as g,p as G,q as Ve,r as H,v as ta}from"./DatePicker.stories.util-Blgyg8D9.js";import{f as ve,g as k,e as _,d as ye,h as O,i as fe}from"./keyboard-test.constants-CjCB-RJa.js";import{d as aa,y as Y,o as R,e as xe,M as Te,a as L,n as C,b as m,c as V,F as he,s as Be,t as De,h as ge,j as M,u as Aa,w as ke,v as Fa,g as Ca,f as Ia,m as Ne,i as Le,p as I,l as Sa}from"./iframe-BSBRVPVE.js";import{f as qa}from"./testing.utils-DWJWtQDP.js";import{u as Pa}from"./useContainerAttrs-N38ygdxd.js";import{_ as Va}from"./AssistiveText-DTtrauv3.js";import{_ as Na}from"./Dropdown-BZBPiP94.js";import{_ as La}from"./Label-CeMRB-3g.js";import{_ as Ma}from"./useSegmentedInput-CIc_hzwU.js";import{_ as _a}from"./Divider-CAhFghEk.js";import"./keyboard.constants-CQQ7178-.js";import"./Button-CTGapXRt.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./Icon-oAHrElHH.js";import"./preload-helper-Dp1pzeXC.js";import"./button-badge-DjENpC8z.js";import"./IconButton-DdqRVi46.js";import"./IconButton.module-B9c4b2fx.js";import"./string.utils-B_KtMSwu.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";import"./RequiredIndicator-qWFTDhsA.js";import"./animation-BebxwkA_.js";const Wa={"rte-date-picker":"_rte-date-picker_1e0u2_1","rte-date-picker-header":"_rte-date-picker-header_1e0u2_1"},Ka=["aria-label"],Oa=["tabindex","disabled","aria-selected","aria-current","data-cell-type","data-datepicker-active","onClick"],na=aa({__name:"DatePickerMenu",props:{selectedDate:{},constraints:{},hasActions:{type:Boolean},cancelText:{},confirmText:{},hasTodayButton:{type:Boolean},todayText:{}},emits:["preview","select","cancel","confirm"],setup(a,{emit:r}){var D;const n=r,i=va().map((p,h)=>({label:p,shortLabel:wa()[h]})),o=ba(new Date),d=Y(((D=a.selectedDate)==null?void 0:D.getDate())??null),u=fa({initialDate:a.selectedDate,selectedDate:()=>a.selectedDate,constraints:()=>a.constraints,onNavigate:p=>{const h=xa({anchorDay:d.value,viewDate:p,constraints:a.constraints});return h&&n("preview",h),h}}),v=M(()=>Ta(u.dayCells,7)),w=Y(null);function S(p){w.value=p}function F(p){d.value=p.getDate(),u.showDay(p),n("select",p)}function P(){var p;F(o),a.hasActions&&((p=w.value)==null||p.focusActiveCell())}return(p,h)=>(R(),xe(ka,{ref:S,calendar:m(u),styles:m(E),"has-actions":a.hasActions,"cancel-text":a.cancelText,"confirm-text":a.confirmText,"has-today-button":a.hasTodayButton,"is-today-disabled":m(Da)({date:m(o),...a.constraints}),"today-text":a.todayText,onToday:P,onCancel:h[0]||(h[0]=x=>n("cancel")),onConfirm:h[1]||(h[1]=x=>n("confirm"))},{days:Te(()=>[L("div",{class:C([m(E)["rte-datepicker-day-grid"],"rte-datepicker-day-grid"]),role:"grid","aria-label":"Calendrier"},[L("div",{class:C(m(E)["rte-datepicker-weekdays"]),role:"row"},[(R(!0),V(he,null,Be(m(i),x=>(R(),V("div",{key:x.label,class:C(m(E).weekday),role:"columnheader","aria-label":x.label},De(x.shortLabel),11,Ka))),128))],2),L("div",{class:C(m(E)["calendar-divider"]),"aria-hidden":"true"},[ge(_a,{appearance:"brand"})],2),(R(!0),V(he,null,Be(v.value,x=>(R(),V("div",{key:x[0].date.getTime(),class:C(m(E)["day-row"]),role:"row"},[(R(!0),V(he,null,Be(x,b=>(R(),V("button",{key:b.date.getTime(),type:"button",role:"gridcell",class:C([m(E)["day-cell"],"day-cell"]),tabindex:m(u).isActiveDay(b.date)?0:-1,disabled:b.isDisabled,"aria-selected":!!a.selectedDate&&m(ha)(b.date,a.selectedDate),"aria-current":b.isCurrent?"date":void 0,"data-cell-type":b.cellType,"data-datepicker-active":m(u).isActiveDay(b.date)||void 0,onClick:we=>F(b.date)},[L("span",{class:C(m(E)["day-cell__surface"]),"aria-hidden":"true"},null,2),L("span",{class:C(m(E)["visually-hidden"])},De(m(Ba)(b.date)),3),L("span",{class:C(m(E)["day-cell__label"]),"aria-hidden":"true"},De(b.label),3)],10,Oa))),128))],2))),128))],2)]),_:1},8,["calendar","styles","has-actions","cancel-text","confirm-text","has-today-button","is-today-disabled","today-text"]))}});na.__docgenInfo={exportName:"default",displayName:"DatePickerMenu",type:1,props:[{name:"selectedDate",global:!1,description:"",tags:[],required:!0,type:"Date | null",declarations:[],schema:{kind:"enum",type:"Date | null",schema:["null",{kind:"object",type:"Date"}]}},{name:"constraints",global:!1,description:"",tags:[],required:!0,type:"DatepickerDisabledConstraints",declarations:[],schema:{kind:"object",type:"DatepickerDisabledConstraints"}},{name:"hasActions",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"cancelText",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"confirmText",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"hasTodayButton",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"cancel",description:"",tags:[],type:"[]",signature:'(event: "cancel"): void',declarations:[],schema:[]},{name:"select",description:"",tags:[],type:"[date: Date]",signature:'(event: "select", date: Date): void',declarations:[],schema:[{kind:"object",type:"Date"}]},{name:"confirm",description:"",tags:[],type:"[]",signature:'(event: "confirm"): void',declarations:[],schema:[]},{name:"preview",description:"The selected date follows the displayed month.",tags:[],type:"[date: Date]",signature:'(event: "preview", date: Date): void',declarations:[],schema:[{kind:"object",type:"Date"}]}],slots:[],exposed:[{name:"hasTodayButton",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",type:"string",description:"",declarations:[],schema:"string"},{name:"hasActions",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"cancelText",type:"string",description:"",declarations:[],schema:"string"},{name:"confirmText",type:"string",description:"",declarations:[],schema:"string"},{name:"constraints",type:"DatepickerDisabledConstraints",description:"",declarations:[],schema:{kind:"object",type:"DatepickerDisabledConstraints"}},{name:"selectedDate",type:"Date | null",description:"",declarations:[],schema:{kind:"enum",type:"Date | null",schema:["null",{kind:"object",type:"Date"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/datepicker/datePickerMenu/DatePickerMenu.vue"};const A=aa({inheritAttrs:!1,__name:"DatePicker",props:Le({id:{},isError:{type:Boolean},hasActions:{type:Boolean,default:!0},cancelText:{default:""},confirmText:{default:""},width:{default:()=>qe},hasTodayButton:{type:Boolean},todayText:{default:"Aujourd'hui"},isCompact:{type:Boolean},placeholder:{default:()=>ea},minDate:{},maxDate:{},disabledDates:{},label:{},required:{type:Boolean},showResetIcon:{type:Boolean},showLabelRequirement:{type:Boolean},assistiveTextLabel:{},errorMessage:{},assistiveAppearance:{default:"description"},showAssistiveIcon:{type:Boolean},assistiveTextLink:{},disabled:{type:Boolean},readonly:{type:Boolean},defaultValue:{}},{value:{},valueModifiers:{}}),emits:Le(["validate","cancel"],["update:value"]),setup(a,{expose:r,emit:n}){const i=Aa(a,"value"),o=n,{containerAttrs:d,inputAttrs:u}=Pa(),v=Y(null);function w(c){v.value=c}const S=M(()=>{var c;return((c=v.value)==null?void 0:c.element)??null});r({element:S});const F=`datepicker-${Sa()}`,P=M(()=>a.id??F),D=M(()=>`${P.value}-assistive-text`),p=I(!1),h=I(0),x=I(),b=M(()=>p.value?void 0:a.isError&&a.errorMessage||a.assistiveTextLabel),we=M(()=>Ha({minDate:a.minDate,maxDate:a.maxDate,disabledDates:a.disabledDates})),q=Y(Se(i.value??a.defaultValue)),N=Y(null),{displayValue:oa,setDate:W,handleInsertText:ia,handleKeyDown:ra,handleFocus:sa,handleMouseDown:la,handleMouseUp:ca,resetActiveSegment:Ee}=Ea({input:()=>S.value,constraints:()=>we.value,onEdit:Re});W(q.value);function Re(c){Pe(q.value,c)||(q.value=c,i.value=c)}function be(c){W(c),Re(c)}ke(i,c=>{const f=Se(c);c!==void 0&&!Pe(q.value,f)&&(q.value=f,W(f))});function He(){a.disabled&&(p.value=!1,be(null))}Fa(He),ke(()=>a.disabled,He);function da(){var c,f;x.value=`${(f=(c=v.value)==null?void 0:c.container)==null?void 0:f.offsetWidth}px`,h.value++,p.value=!0}function Ae(){var c,f;p.value=!1,(f=(c=v.value)==null?void 0:c.openButton)==null||f.focus({preventScroll:!0})}ke(p,c=>{!c&&N.value&&(N.value=null,W(q.value))});function Fe(c){N.value=c,W(c)}function ua(c){a.hasActions?Fe(c):Ce(c)}function Ce(c){c&&(N.value=null,be(c)),o("validate"),Ae()}function ma(){o("cancel"),Ae()}function pa(){var c;be(null),Ee(),p.value=!1,(c=S.value)==null||c.focus()}function ya(){p.value=!1,ca()}function ga(){p.value||Ee()}return(c,f)=>(R(),V("div",Ne({class:m(Wa)["rte-date-picker"],style:{minWidth:m(qe),width:typeof a.width=="number"?`${a.width}px`:a.width}},m(d)),[ge(La,{"html-for":P.value,label:a.label,required:a.required,"show-label-requirement":a.showLabelRequirement},null,8,["html-for","label","required","show-label-requirement"]),ge(Na,{"is-open":p.value,"onUpdate:isOpen":f[1]||(f[1]=Ie=>p.value=Ie),"is-list":!1,offset:8,style:Ca({width:x.value})},{trigger:Te(()=>[ge(Ma,Ne({id:P.value,ref:w,icon:"calendar-month",value:m(oa),placeholder:a.placeholder,"is-open":p.value,"is-active":p.value,"is-error":a.isError,disabled:a.disabled,"read-only":a.readonly,required:a.required,"is-compact":a.isCompact,"fixed-width":!1,"show-reset-icon":a.showResetIcon,"open-button-label":m(Ra)(q.value),"aria-describedby":b.value?D.value:void 0},m(u),{onOpen:da,onReset:pa,onInputFocus:m(sa),onLeave:ga,onKeydown:m(ra),onMousedown:m(la),onMouseup:ya,onInsertText:m(ia)}),null,16,["id","value","placeholder","is-open","is-active","is-error","disabled","read-only","required","is-compact","show-reset-icon","open-button-label","aria-describedby","onInputFocus","onKeydown","onMousedown","onInsertText"])]),default:Te(()=>[(R(),xe(na,{key:h.value,"selected-date":N.value??q.value,constraints:we.value,"has-actions":a.hasActions,"cancel-text":a.cancelText.trim()||"Annuler","confirm-text":a.confirmText.trim()||"Confirmer","has-today-button":a.hasTodayButton,"today-text":a.todayText,onPreview:Fe,onSelect:ua,onCancel:ma,onConfirm:f[0]||(f[0]=Ie=>Ce(N.value))},null,8,["selected-date","constraints","has-actions","cancel-text","confirm-text","has-today-button","today-text"]))]),_:1},8,["is-open","style"]),b.value?(R(),xe(Va,{key:0,id:D.value,label:b.value,appearance:a.isError?"error":a.assistiveAppearance,"show-icon":a.showAssistiveIcon,href:a.assistiveTextLink},null,8,["id","label","appearance","show-icon","href"])):Ia("",!0)],16))}});A.__docgenInfo={exportName:"default",displayName:"DatePicker",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string | number | undefined",declarations:[],schema:{kind:"enum",type:"string | number | undefined",schema:["undefined","string","number"]},default:"DATEPICKER_DEFAULT_WIDTH"},{name:"showResetIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:"DATEPICKER_DEFAULT_PLACEHOLDER"},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",global:!1,description:"",tags:[],required:!1,type:"AssitiveTextAppearances | undefined",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']},default:'"description"'},{name:"showAssistiveIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readonly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"defaultValue",global:!1,description:"",tags:[],required:!1,type:"Date | null | undefined",declarations:[],schema:{kind:"enum",type:"Date | null | undefined",schema:["undefined","null",{kind:"object",type:"Date"}]}},{name:"minDate",global:!1,description:"",tags:[],required:!1,type:"Date | undefined",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"maxDate",global:!1,description:"",tags:[],required:!1,type:"Date | undefined",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"disabledDates",global:!1,description:"",tags:[],required:!1,type:"readonly Date[] | undefined",declarations:[],schema:{kind:"enum",type:"readonly Date[] | undefined",schema:["undefined",{kind:"array",type:"readonly Date[]"}]}},{name:"hasTodayButton",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:`"Aujourd'hui"`},{name:"hasActions",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},default:"true"},{name:"cancelText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'""'},{name:"confirmText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:'""'},{name:"value",global:!1,description:"",tags:[],required:!1,type:"Date | null | undefined",declarations:[],schema:{kind:"enum",type:"Date | null | undefined",schema:["undefined","null",{kind:"object",type:"Date"}]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"cancel",description:"",tags:[],type:"[]",signature:'(event: "cancel"): void',declarations:[],schema:[]},{name:"update:value",description:"",tags:[],type:"[value: Date | null | undefined]",signature:'(event: "update:value", value: Date | null | undefined): void',declarations:[],schema:[{kind:"enum",type:"Date | null | undefined",schema:["undefined","null",{kind:"object",type:"Date"}]}]},{name:"validate",description:"",tags:[],type:"[]",signature:'(event: "validate"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"id",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"width",type:"string | number | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | number | undefined",schema:["undefined","string","number"]}},{name:"value",type:"Date | null | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | null | undefined",schema:["undefined","null",{kind:"object",type:"Date"}]}},{name:"showResetIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"required",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",type:"AssitiveTextAppearances | undefined",description:"",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']}},{name:"showAssistiveIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readonly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"defaultValue",type:"Date | null | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | null | undefined",schema:["undefined","null",{kind:"object",type:"Date"}]}},{name:"minDate",type:"Date | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"maxDate",type:"Date | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"disabledDates",type:"readonly Date[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"readonly Date[] | undefined",schema:["undefined",{kind:"array",type:"readonly Date[]"}]}},{name:"hasTodayButton",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"hasActions",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"cancelText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"confirmText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"element",type:"HTMLInputElement | null",description:"",declarations:[],schema:{kind:"enum",type:"HTMLInputElement | null",schema:["null",{kind:"object",type:"HTMLInputElement"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/datepicker/DatePicker.vue"};const{userEvent:t,expect:e,fn:$,within:l,waitFor:s}=__STORYBOOK_MODULE_TEST__,hn={title:"Composants/DatePicker/DatePicker",component:A,tags:["autodocs"],argTypes:{confirmText:{control:"text"},cancelText:{control:"text"}}},Ya=a=>a?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(a):"aucune",T=a=>({components:{DatePicker:A},setup:()=>({args:a,date:I(null),formatLongDate:Ya}),template:`
    <p style="font-family: Arial, sans-serif">Date sélectionnée: {{ formatLongDate(date) }}</p>
    <DatePicker v-bind="args" v-model:value="date" />
  `}),y={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0,showResetIcon:!1,confirmText:void 0,cancelText:void 0},render:T},j={args:{...y.args,hasTodayButton:!0,todayText:"Date du jour"},render:T,play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=await g(),n=l(r);e(n.getByRole("button",{name:"Annuler"})).toBeInTheDocument();const i=n.getByRole("button",{name:"Date du jour"});e(i).toBeEnabled(),await t.click(n.getByRole("button",{name:"Mois précédent"})),await t.click(n.getByRole("button",{name:/afficher les mois/i})),await s(()=>e(r.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(i).toHaveFocus(),await t.tab({shift:!0}),e(n.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.click(n.getByRole("button",{name:/afficher les années/i})),await s(()=>e(r.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(i).toHaveFocus(),await t.tab({shift:!0}),e(n.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await t.tab(),e(i).toHaveFocus();const o=()=>s(()=>e(n.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await t.keyboard("{Enter}"),await o(),await t.tab({shift:!0}),e(i).toHaveFocus(),await t.keyboard(" "),await o(),await t.click(i),await o(),await t.click(n.getByRole("button",{name:"Confirmer"})),await s(()=>e(H(a.querySelector("input"))).toBe(ta(new Date)))}},K={args:{...y.args,cancelText:"Revenir",confirmText:"Appliquer",onCancel:$(),onValidate:$()},render:T,play:async({args:a,canvasElement:r})=>{const n=l(r).getByRole("button",{name:B}),i=r.querySelector("input");await t.click(n);const o=await g();await t.click(l(o).getByRole("button",{name:"Revenir"})),await s(()=>e(o).not.toBeInTheDocument()),e(a.onCancel).toHaveBeenCalledTimes(1),e(a.onValidate).not.toHaveBeenCalled(),await t.click(n);const d=l(await g());await t.click(d.getByRole("gridcell",{current:"date"})),await t.click(d.getByRole("button",{name:"Appliquer"})),e(a.onValidate).toHaveBeenCalledTimes(1),await s(()=>e(H(i)).toBe(ta(new Date)))}},U={args:{...y.args,cancelText:"",confirmText:"   "},render:T,play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=l(await g());e(r.getByRole("button",{name:"Annuler"})).toBeInTheDocument(),e(r.getByRole("button",{name:"Confirmer"})).toBeInTheDocument()}},z={tags:["!autodocs"],args:{...K.args,hasActions:!1},render:T,play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=l(await g());e(r.queryAllByRole("button",{name:/^(Revenir|Appliquer|Annuler|Confirmer)$/})).toHaveLength(0)}},J={tags:["!autodocs"],args:{...y.args},render:()=>({components:{DatePicker:A},setup:()=>{const a=new Date,r=new Date(a.getFullYear(),a.getMonth(),a.getDate()+1),n=new Date(a.getFullYear(),a.getMonth(),a.getDate()-1);return{today:a,tomorrow:r,yesterday:n}},template:`
      <div>
        <section data-case="default">
          <DatePicker id="today-default" label="Date" />
        </section>
        <section data-case="min">
          <DatePicker id="today-min" label="Date" has-today-button :min-date="tomorrow" :default-value="tomorrow" />
        </section>
        <section data-case="max">
          <DatePicker id="today-max" label="Date" has-today-button :max-date="yesterday" :default-value="yesterday" />
        </section>
        <section data-case="disabled">
          <DatePicker
            id="today-disabled"
            label="Date"
            has-today-button
            :disabled-dates="[today]"
            :default-value="yesterday"
          />
        </section>
      </div>
    `}),play:async({canvasElement:a})=>{for(const r of["default","min","max","disabled"]){const n=a.querySelector(`[data-case="${r}"]`);await t.click(l(n).getByRole("button",{name:B}));const i=await g(),o=l(i),d=o.queryByRole("button",{name:"Aujourd'hui"});if(await s(()=>{e(i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),r==="default")e(d).not.toBeInTheDocument();else{e(d).toBeDisabled();const u=i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await s(()=>e(u).toHaveFocus()),await t.tab({shift:!0}),e(o.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.tab(),e(u).toHaveFocus()}await t.keyboard(_),await s(()=>e(i).not.toBeInTheDocument())}}},Q={args:{...y.args,isCompact:!0},play:async({canvasElement:a})=>{var n;const r=l(a).getByRole("textbox",{name:"Date"});e(r).toHaveAttribute("placeholder",ea),e((n=r.parentElement)==null?void 0:n.getBoundingClientRect().height).toBe(24)}},X={args:{...y.args,placeholder:"Choisir une date",showResetIcon:!0},render:T,play:async({canvasElement:a})=>{const r=l(a),n=r.getByRole("textbox",{name:"Date"});await t.click(n),e(n).toHaveAttribute("placeholder","Choisir une date"),await t.keyboard("15"),e(n).not.toHaveAttribute("placeholder"),await t.click(r.getByRole("button",{name:"Réinitialiser la valeur"})),e(n).toHaveValue(""),e(n).toHaveAttribute("placeholder","Choisir une date")}},Z={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...y.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=await g(),n=l(r);G(n.getByRole("grid",{name:"Calendrier"}),7);const i=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await s(()=>{Ve(n.getByRole("grid",{name:"Calendrier"}),i)});const o=n.getByRole("status");e(o).toHaveAttribute("aria-atomic","true"),e(o).toHaveAttribute("aria-live","polite"),e(o.childElementCount).toBe(0),e(o.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(o).toHaveTextContent(/^Mars 2026$/);const d=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(l(d).getByText("15")).toBeInTheDocument(),e(l(d).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(l(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(l(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await s(()=>{for(const u of n.getAllByRole("gridcell")){const v=l(u).getByText(/^\d+$/);e(v).toBeVisible(),e(v).toHaveAttribute("aria-hidden","true"),e(u).not.toHaveAttribute("aria-hidden","true"),e(u).not.toHaveAttribute("aria-label")}}),await s(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await t.keyboard(ve),await s(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(o).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await t.keyboard(k),await s(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(o).toHaveTextContent("Mars 2026")}),await t.click(n.getByRole("button",{name:"Mois suivant"})),await s(()=>e(o).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await t.click(n.getByRole("button",{name:"Année suivante"})),await s(()=>e(o).toHaveTextContent("Avril 2027")),await t.click(n.getByRole("button",{name:"Année précédente"})),await s(()=>e(o).toHaveTextContent("Avril 2026")),await t.click(n.getByRole("button",{name:"Mois précédent"})),await s(()=>e(o).toHaveTextContent("Mars 2026")),await t.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await s(()=>e(o).toHaveTextContent(/^2026$/)),G(n.getByRole("grid",{name:"Mois"}),3),await t.click(n.getByRole("button",{name:"Année suivante"})),await s(()=>e(o).toHaveTextContent(/^2027$/)),await t.click(n.getByRole("button",{name:"Année précédente"})),await s(()=>e(o).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const u of["février","janvier","décembre"])await t.keyboard(k),await s(()=>e(n.getByRole("gridcell",{name:u})).toHaveFocus());e(o).toHaveTextContent(/^2025$/),await t.click(n.getByRole("button",{name:"2025, afficher les années"})),await s(()=>e(o).toHaveTextContent("2020 – 2030")),G(n.getByRole("grid",{name:"Années"}),3),await t.click(n.getByRole("button",{name:"Décennie suivante"})),await s(()=>e(o).toHaveTextContent("2030 – 2040")),await t.click(n.getByRole("button",{name:"Décennie précédente"})),await s(()=>e(o).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let u=2024;u>=2019;u--)await t.keyboard(k),await s(()=>e(n.getByRole("gridcell",{name:String(u)})).toHaveFocus());e(o).toHaveTextContent("2010 – 2020"),e(r.querySelector('[aria-live="polite"]')).toBe(o),await t.click(n.getByRole("gridcell",{name:"2019"})),await t.click(n.getByRole("gridcell",{name:"mars"})),await s(()=>{const u=n.getByRole("grid",{name:"Calendrier"});G(u,7),Ve(u,i)})}},ee={args:{...y.args,disabled:!0}},te={args:{...y.args,isError:!0},play:async({canvasElement:a})=>{const r=l(a);e(r.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},ae={args:{...y.args,value:void 0},render:a=>({components:{DatePicker:A},setup:()=>({args:{...a,value:void 0},defaultValue:new Date(2026,5,15)}),template:'<DatePicker v-bind="args" :default-value="defaultValue" />'})},ne={tags:["!autodocs"],args:{...y.args,value:null},render:T,play:async({canvasElement:a})=>{qa(),await t.tab();for(const n of"15062023")await t.keyboard(n);const r=a.querySelector("input");e(H(r)).toBe("15/06/2023"),await t.keyboard(O),e(H(r)).toBe("15/06/2022"),await t.keyboard(fe),e(H(r)).toBe("15/06/2023"),await t.keyboard(k),await t.keyboard(fe),e(H(r)).toBe("15/07/2023"),await t.keyboard(k),await t.keyboard(fe),e(H(r)).toBe("16/07/2023"),await t.keyboard(ve),await t.keyboard(O),await t.keyboard(O),e(H(r)).toBe("16/05/2023")}},oe={args:{...y.args,value:null},render:a=>({components:{DatePicker:A},setup:()=>({args:a,date:I(new Date(2026,5,10)),otherDate:new Date(2026,5,22)}),template:`
      <div style="display: flex; gap: 8px">
        <button @click="date = otherDate">Set to 22/06/2026</button>
        <button @click="date = null">Clear</button>
      </div>
      <DatePicker v-bind="args" v-model:value="date" />
    `})},ie={tags:["skip-ci","!autodocs"],args:{...y.args,value:null,hasActions:!0},render:T,play:async({canvasElement:a})=>{const n=l(a).getByRole("button",{name:B});await t.click(n);let i=await g(),o=i.querySelector("[role='dialog']");e(o).toBeInTheDocument();const d=i.querySelectorAll(".day-cell");e(d.length).toBeGreaterThan(0),await t.click(d[10]),await t.click(l(i).getByRole("button",{name:/confirmer/i})),await s(()=>{e(o).not.toBeInTheDocument()}),await t.click(n),i=await g(),o=i.querySelector("[role='dialog']"),e(o).toBeInTheDocument();const u=i.querySelector(".day-cell[data-datepicker-active='true']");e(u).toBeInTheDocument(),e(u).toHaveFocus(),await t.keyboard("{Escape}")}},re={tags:["!autodocs"],args:{...y.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=await g(),n=l(r),i=n.getByRole("gridcell",{selected:!0}),o=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await s(()=>e(i).toHaveFocus()),await t.tab({shift:!0}),await s(()=>e(o).toHaveFocus()),await t.tab(),await s(()=>e(i).toHaveFocus())}},se={tags:["skip-ci","!autodocs"],args:{...y.args,value:null,hasActions:!0},render:T,play:async({canvasElement:a})=>{const n=l(a).getByRole("button",{name:B});await t.click(n);let i=await g();await t.tab(),await s(()=>{e(l(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab(),await s(()=>{e(l(i).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await t.tab(),await s(()=>{e(l(i).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const o=l(i);e(o.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const d=i.querySelector('[data-datepicker-tab="month-label"]');e(d).toBeTruthy(),await t.click(d),await s(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(o.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(o.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(o.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(o.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const u=i.querySelector('[data-datepicker-tab="month-label"]');e(u).toBeTruthy(),await t.click(u),await s(()=>{e(i.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(o.getByText("Sélectionner une année")).toBeInTheDocument(),e(o.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(i.querySelector(".month-label-static")).toBeInTheDocument(),e(i.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(i.querySelectorAll(".year-cell").length).toBe(11),await t.keyboard(_),await s(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await t.click(n),i=await g(),await s(()=>{const D=i.querySelector('.day-cell[data-datepicker-active="true"]');e(D).toBeInTheDocument(),e(D).toHaveFocus()});const v=i.querySelector('.day-cell[data-datepicker-active="true"]');await t.tab();const w=l(i).getByRole("button",{name:/^annuler$/i});e(w).toHaveFocus(),await t.keyboard(O),e(w).toHaveFocus(),await t.tab({shift:!0}),e(v).toHaveFocus(),await t.keyboard(ve),await s(()=>{const D=i.querySelector('.day-cell[data-datepicker-active="true"]');e(D).toBeInTheDocument(),e(D).toHaveFocus(),e(D).not.toBe(v)}),await t.keyboard(_),await s(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await t.click(n),i=await g();const S=i.querySelector('[data-datepicker-tab="month-label"]');e(S).toBeTruthy(),await t.click(S),await s(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const F=i.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(F).toBeTruthy(),await s(()=>{e(F).toHaveFocus()}),await t.tab(),await s(()=>{e(l(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab({shift:!0}),e(F).toHaveFocus();const P=l(i).getByRole("button",{name:/année suivante/i});await t.tab({shift:!0}),e(P).toHaveFocus(),await t.tab(),e(F).toHaveFocus()}},le={tags:["!autodocs"],args:{...y.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:T,play:async({canvasElement:a})=>{const r=l(a),n=r.getByRole("button",{name:B});n.focus();const i=a.querySelector("input");await t.click(r.getByRole("textbox")),await t.keyboard("03012020"),await s(()=>e(H(i)).toBe("03/01/2020")),await t.click(n);let o=await g(),d=o.querySelector("[role='dialog']");e(d).toBeInTheDocument(),await s(()=>{const w=o.querySelector('.day-cell[data-datepicker-active="true"]');e(w).toBeInTheDocument(),e(w).toHaveFocus()});const u=o.querySelectorAll(".day-cell[disabled]");e(u.length).toBe(2),await t.keyboard(_),await s(()=>{e(d).not.toBeInTheDocument(),e(n).toHaveFocus()}),await t.tab({shift:!0}),await t.keyboard(ye),await t.keyboard(k),await t.keyboard(ye),await t.keyboard(k),await t.keyboard(ye);for(const w of"20082024")await t.keyboard(w);await t.click(n),o=await g(),d=o.querySelector("[role='dialog']"),e(d).toBeInTheDocument(),await s(()=>{const w=o.querySelector('.day-cell[data-datepicker-active="true"]');e(w).toBeInTheDocument(),e(w).toHaveFocus()});const v=o.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(7),await t.keyboard(_),await s(()=>{e(d).not.toBeInTheDocument(),e(n).toHaveFocus()})}},ce={tags:["!autodocs"],args:{...y.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:T,play:async({canvasElement:a})=>{const r=l(a),n=r.getByRole("button",{name:B});n.focus();const i=a.querySelector("input");await t.click(r.getByRole("textbox")),await t.keyboard("14062023"),await s(()=>e(H(i)).toBe("14/06/2023")),await t.click(n);const o=await g(),d=o.querySelector("[role='dialog']");e(d).toBeInTheDocument(),await s(()=>{const v=o.querySelector('.day-cell[data-datepicker-active="true"]');e(v).toBeInTheDocument(),e(v).toHaveFocus()});const u=o.querySelectorAll(".day-cell[disabled]");e(u.length).toBe(2)}},de={tags:["!autodocs"],args:{...y.args,"onUpdate:value":$()},render:a=>({components:{DatePicker:A},setup:()=>({args:a,date:I(new Date(2024,1,29))}),template:`
      <button @click="date = null">Effacer</button>
      <DatePicker v-bind="args" v-model:value="date" />
    `}),play:async({canvasElement:a})=>{const r=l(a),n=r.getByRole("textbox",{name:"Date"});n.focus(),await t.keyboard(ye),await e(n).toHaveValue("jj / 02 / 2024"),await t.keyboard("a4"),await e(n).toHaveValue("04 / 02 / 2024"),await t.keyboard("7"),await e(n).toHaveValue("04 / 07 / 2024"),await t.keyboard("2025"),await e(n).toHaveValue("04 / 07 / 2025"),await t.keyboard(`${k}2${k}${k}31`),await e(n).toHaveValue("31 / 02 / 2025"),await e(r.getByRole("button",{name:"Ouvrir le calendrier"})).toBeVisible(),await t.keyboard("06"),await t.keyboard(`${k}${k}30`),await e(r.getByRole("button",{name:"Changer la date, 30/06/2025"})).toBeVisible(),await t.click(r.getByRole("button",{name:"Effacer"})),await s(()=>e(n).toHaveValue(""))}},ue={tags:["!autodocs"],args:{...y.args,onCancel:$(),onValidate:$()},render:a=>({components:{DatePicker:A},setup:()=>({args:a,date:I(new Date(2026,0,31))}),template:'<DatePicker v-bind="args" v-model:value="date" /><p>{{ date.getMonth() + 1 }}</p>'}),play:async({args:a,canvasElement:r})=>{const n=l(r),i=n.getByRole("textbox",{name:"Date"}),o=n.getByRole("button",{name:B});await t.click(o);let d=await g();await t.click(l(d).getByRole("button",{name:"Mois suivant"})),await e(i).toHaveValue("28 / 02 / 2026"),await t.click(l(d).getByRole("button",{name:"Mois suivant"})),await e(i).toHaveValue("31 / 03 / 2026"),await t.keyboard(_),await s(()=>e(d).not.toBeInTheDocument()),await e(i).toHaveValue("31 / 01 / 2026"),await e(o).toHaveFocus(),await e(a.onCancel).toHaveBeenCalledTimes(1),await t.click(o),d=await g(),await t.click(l(d).getByRole("gridcell",{name:"jeudi 15 janvier 2026"})),await e(i).toHaveValue("15 / 01 / 2026"),await t.click(n.getByText("1")),await s(()=>e(d).not.toBeInTheDocument()),await e(i).toHaveValue("31 / 01 / 2026"),await e(a.onValidate).not.toHaveBeenCalled()}},me={tags:["!autodocs"],args:{...y.args},render:a=>({components:{DatePicker:A},setup:()=>({args:a,date:I(new Date(2026,0,31)),disabled:I(!1)}),template:`
      <button @click="disabled = !disabled">Basculer la désactivation</button>
      <DatePicker v-bind="args" v-model:value="date" :disabled="disabled" />
      <p>{{ date === null ? "Vide" : "Renseignée" }}</p>
    `}),play:async({canvasElement:a})=>{const r=l(a),n=r.getByRole("button",{name:"Basculer la désactivation"});await t.click(n),await e(r.getByRole("textbox")).toBeDisabled(),await e(r.getByText("Vide")).toBeVisible(),await t.click(n),await e(r.getByRole("textbox")).toHaveValue("")}},pe={tags:["!autodocs"],args:{...y.args,maxDate:new Date(2026,1,20),disabledDates:[new Date(2026,0,31),new Date(2026,1,1),new Date(2026,1,2)]},render:a=>({components:{DatePicker:A},setup:()=>({args:{...a,value:void 0},defaultValue:new Date(2026,0,30)}),template:'<DatePicker v-bind="args" :default-value="defaultValue" />'}),play:async({canvasElement:a})=>{await t.click(l(a).getByRole("button",{name:B}));const r=l(await g());await s(()=>e(r.getByRole("gridcell",{name:"vendredi 30 janvier 2026"})).toHaveFocus()),await t.keyboard(ve),await s(()=>e(r.getByRole("gridcell",{name:"mardi 3 février 2026"})).toHaveFocus()),await t.keyboard(O.repeat(4)),await e(r.getByRole("gridcell",{name:"mardi 17 février 2026"})).toHaveFocus()}};var Me,_e,We;y.parameters={...y.parameters,docs:{...(Me=y.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    id: "default-datepicker",
    label: "Date",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasActions: true,
    required: false,
    showLabelRequirement: false,
    hasTodayButton: false,
    isCompact: false,
    placeholder: undefined,
    showResetIcon: false,
    confirmText: undefined,
    cancelText: undefined
  },
  render: renderWithValue
}`,...(We=(_e=y.parameters)==null?void 0:_e.docs)==null?void 0:We.source}}};var Ke,Oe,Ye;j.parameters={...j.parameters,docs:{...(Ke=j.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    hasTodayButton: true,
    todayText: "Date du jour"
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    expect(menu.getByRole("button", {
      name: "Annuler"
    })).toBeInTheDocument();
    const todayButton = menu.getByRole("button", {
      name: "Date du jour"
    });
    expect(todayButton).toBeEnabled();
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await userEvent.click(menu.getByRole("button", {
      name: /afficher les mois/i
    }));
    await waitFor(() => expect(dropdown.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(menu.getByRole("button", {
      name: "Année suivante"
    })).toHaveFocus();
    await userEvent.click(menu.getByRole("button", {
      name: /afficher les années/i
    }));
    await waitFor(() => expect(dropdown.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(menu.getByRole("button", {
      name: "Décennie suivante"
    })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();
    const expectTodayFocused = () => waitFor(() => expect(menu.getByRole("gridcell", {
      current: "date",
      selected: true
    })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expectTodayFocused();
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayFocused();
    await userEvent.click(todayButton);
    await expectTodayFocused();
    await userEvent.click(menu.getByRole("button", {
      name: "Confirmer"
    }));
    await waitFor(() => expect(normalizedDateInputValue(canvasElement.querySelector("input"))).toBe(formatDate(new Date())));
  }
}`,...(Ye=(Oe=j.parameters)==null?void 0:Oe.docs)==null?void 0:Ye.source}}};var $e,Ge,je;K.parameters={...K.parameters,docs:{...($e=K.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    cancelText: "Revenir",
    confirmText: "Appliquer",
    onCancel: fn(),
    onValidate: fn()
  },
  render: renderWithValue,
  play: async ({
    args,
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    const input = canvasElement.querySelector("input");
    await userEvent.click(trigger);
    const dropdown = await getDropdown();
    await userEvent.click(within(dropdown).getByRole("button", {
      name: "Revenir"
    }));
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    expect(args.onCancel).toHaveBeenCalledTimes(1);
    expect(args.onValidate).not.toHaveBeenCalled();
    await userEvent.click(trigger);
    const reopenedMenu = within(await getDropdown());
    await userEvent.click(reopenedMenu.getByRole("gridcell", {
      current: "date"
    }));
    await userEvent.click(reopenedMenu.getByRole("button", {
      name: "Appliquer"
    }));
    expect(args.onValidate).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe(formatDate(new Date())));
  }
}`,...(je=(Ge=K.parameters)==null?void 0:Ge.docs)==null?void 0:je.source}}};var Ue,ze,Je;U.parameters={...U.parameters,docs:{...(Ue=U.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    cancelText: "",
    confirmText: "   "
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const menu = within(await getDropdown());
    expect(menu.getByRole("button", {
      name: "Annuler"
    })).toBeInTheDocument();
    expect(menu.getByRole("button", {
      name: "Confirmer"
    })).toBeInTheDocument();
  }
}`,...(Je=(ze=U.parameters)==null?void 0:ze.docs)==null?void 0:Je.source}}};var Qe,Xe,Ze;z.parameters={...z.parameters,docs:{...(Qe=z.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...CustomActionTexts.args,
    hasActions: false
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const menu = within(await getDropdown());
    expect(menu.queryAllByRole("button", {
      name: /^(Revenir|Appliquer|Annuler|Confirmer)$/
    })).toHaveLength(0);
  }
}`,...(Ze=(Xe=z.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var et,tt,at;J.parameters={...J.parameters,docs:{...(et=J.parameters)==null?void 0:et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: () => ({
    components: {
      DatePicker
    },
    setup: () => {
      const today = new Date();
      const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
      const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
      return {
        today,
        tomorrow,
        yesterday
      };
    },
    template: \`
      <div>
        <section data-case="default">
          <DatePicker id="today-default" label="Date" />
        </section>
        <section data-case="min">
          <DatePicker id="today-min" label="Date" has-today-button :min-date="tomorrow" :default-value="tomorrow" />
        </section>
        <section data-case="max">
          <DatePicker id="today-max" label="Date" has-today-button :max-date="yesterday" :default-value="yesterday" />
        </section>
        <section data-case="disabled">
          <DatePicker
            id="today-disabled"
            label="Date"
            has-today-button
            :disabled-dates="[today]"
            :default-value="yesterday"
          />
        </section>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    for (const testCase of ["default", "min", "max", "disabled"]) {
      const host = canvasElement.querySelector<HTMLElement>(\`[data-case="\${testCase}"]\`)!;
      await userEvent.click(within(host).getByRole("button", {
        name: calendarTriggerAccessibleName
      }));
      const dropdown = await getDropdown();
      const menu = within(dropdown);
      const todayButton = menu.queryByRole("button", {
        name: "Aujourd'hui"
      });
      await waitFor(() => {
        expect(dropdown.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus();
      });
      if (testCase === "default") {
        expect(todayButton).not.toBeInTheDocument();
      } else {
        expect(todayButton).toBeDisabled();
        const activeCell = dropdown.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
        await waitFor(() => expect(activeCell).toHaveFocus());
        await userEvent.tab({
          shift: true
        });
        expect(menu.getByRole("button", {
          name: "Année suivante"
        })).toHaveFocus();
        await userEvent.tab();
        expect(activeCell).toHaveFocus();
      }
      await userEvent.keyboard(TESTING_ESCAPE_KEY);
      await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    }
  }
}`,...(at=(tt=J.parameters)==null?void 0:tt.docs)==null?void 0:at.source}}};var nt,ot,it;Q.parameters={...Q.parameters,docs:{...(nt=Q.parameters)==null?void 0:nt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  },
  play: async ({
    canvasElement
  }) => {
    const field = within(canvasElement).getByRole("textbox", {
      name: "Date"
    });
    expect(field).toHaveAttribute("placeholder", DATEPICKER_DEFAULT_PLACEHOLDER);
    expect(field.parentElement?.getBoundingClientRect().height).toBe(24);
  }
}`,...(it=(ot=Q.parameters)==null?void 0:ot.docs)==null?void 0:it.source}}};var rt,st,lt;X.parameters={...X.parameters,docs:{...(rt=X.parameters)==null?void 0:rt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    placeholder: "Choisir une date",
    showResetIcon: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("textbox", {
      name: "Date"
    });
    await userEvent.click(field);
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
    await userEvent.keyboard("15");
    expect(field).not.toHaveAttribute("placeholder");
    await userEvent.click(canvas.getByRole("button", {
      name: "Réinitialiser la valeur"
    }));
    expect(field).toHaveValue("");
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
  }
}`,...(lt=(st=X.parameters)==null?void 0:st.docs)==null?void 0:lt.source}}};var ct,dt,ut;Z.parameters={...Z.parameters,docs:{...(ct=Z.parameters)==null?void 0:ct.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  parameters: {
    a11y: {
      test: "error",
      options: {
        runOnly: {
          type: "rule",
          values: ["aria-required-parent", "aria-required-children"]
        }
      }
    }
  },
  args: {
    ...Default.args,
    value: undefined,
    defaultValue: new Date(2026, 2, 31),
    disabledDates: [new Date(2026, 2, 16)]
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Calendrier"
    }), 7);
    const weekdayNames = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
    await waitFor(() => {
      expectCalendarWeekdayHeaders(menu.getByRole("grid", {
        name: "Calendrier"
      }), weekdayNames);
    });
    const period = menu.getByRole("status");
    expect(period).toHaveAttribute("aria-atomic", "true");
    expect(period).toHaveAttribute("aria-live", "polite");
    expect(period.childElementCount).toBe(0);
    expect(period.closest("button")).toBeNull();
    expect(menu.getByRole("button", {
      name: "Mars 2026, afficher les mois"
    }).closest("[aria-live]")).toBeNull();
    expect(period).toHaveTextContent(/^Mars 2026$/);
    const sundayCell = menu.getByRole("gridcell", {
      name: "dimanche 15 mars 2026"
    });
    expect(within(sundayCell).getByText("15")).toBeInTheDocument();
    expect(within(sundayCell).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden", "true");
    expect(menu.getByRole("gridcell", {
      name: "lundi 16 mars 2026"
    })).toBeDisabled();
    expect(within(menu.getByRole("gridcell", {
      name: "lundi 23 février 2026"
    })).getByText("23")).toBeInTheDocument();
    expect(within(menu.getByRole("gridcell", {
      name: "mercredi 1 avril 2026"
    })).getByText("1")).toBeInTheDocument();
    await waitFor(() => {
      for (const cell of menu.getAllByRole("gridcell")) {
        const dayNumber = within(cell).getByText(/^\\d+$/);
        expect(dayNumber).toBeVisible();
        expect(dayNumber).toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-label");
      }
    });
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mardi 31 mars 2026",
        selected: true
      })).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mercredi 1 avril 2026"
      })).toHaveFocus();
      expect(period).toHaveTextContent("Avril 2026");
    });
    expect(menu.getByRole("gridcell", {
      name: "mardi 31 mars 2026",
      selected: true
    })).toBeInTheDocument();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mardi 31 mars 2026"
      })).toHaveFocus();
      expect(period).toHaveTextContent("Mars 2026");
    });
    await userEvent.click(menu.getByRole("button", {
      name: "Mois suivant"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^Avril 2026$/));
    expect(menu.getByRole("button", {
      name: "Avril 2026, afficher les mois"
    }).closest("[aria-live]")).toBeNull();
    await userEvent.click(menu.getByRole("button", {
      name: "Année suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2027"));
    await userEvent.click(menu.getByRole("button", {
      name: "Année précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2026"));
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Mars 2026"));
    await userEvent.click(menu.getByRole("button", {
      name: "Mars 2026, afficher les mois"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Mois"
    }), 3);
    await userEvent.click(menu.getByRole("button", {
      name: "Année suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2027$/));
    await userEvent.click(menu.getByRole("button", {
      name: "Année précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    menu.getByRole("gridcell", {
      name: "mars"
    }).focus();
    expect(menu.getByRole("gridcell", {
      name: "mars"
    })).toHaveFocus();
    for (const month of ["février", "janvier", "décembre"]) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", {
        name: month
      })).toHaveFocus());
    }
    expect(period).toHaveTextContent(/^2025$/);
    await userEvent.click(menu.getByRole("button", {
      name: "2025, afficher les années"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Années"
    }), 3);
    await userEvent.click(menu.getByRole("button", {
      name: "Décennie suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2030 – 2040"));
    await userEvent.click(menu.getByRole("button", {
      name: "Décennie précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    menu.getByRole("gridcell", {
      name: "2025"
    }).focus();
    for (let year = 2024; year >= 2019; year--) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", {
        name: String(year)
      })).toHaveFocus());
    }
    expect(period).toHaveTextContent("2010 – 2020");
    expect(dropdown.querySelector('[aria-live="polite"]')).toBe(period);
    await userEvent.click(menu.getByRole("gridcell", {
      name: "2019"
    }));
    await userEvent.click(menu.getByRole("gridcell", {
      name: "mars"
    }));
    await waitFor(() => {
      const grid = menu.getByRole("grid", {
        name: "Calendrier"
      });
      expectCalendarGridStructure(grid, 7);
      expectCalendarWeekdayHeaders(grid, weekdayNames);
    });
  }
}`,...(ut=(dt=Z.parameters)==null?void 0:dt.docs)==null?void 0:ut.source}}};var mt,pt,yt;ee.parameters={...ee.parameters,docs:{...(mt=ee.parameters)==null?void 0:mt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(yt=(pt=ee.parameters)==null?void 0:pt.docs)==null?void 0:yt.source}}};var gt,vt,wt;te.parameters={...te.parameters,docs:{...(gt=te.parameters)==null?void 0:gt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "default-datepicker-assistive-text");
  }
}`,...(wt=(vt=te.parameters)==null?void 0:vt.docs)==null?void 0:wt.source}}};var bt,ft,ht;ae.parameters={...ae.parameters,docs:{...(bt=ae.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args: {
        ...args,
        value: undefined
      },
      defaultValue: new Date(2026, 5, 15)
    }),
    template: \`<DatePicker v-bind="args" :default-value="defaultValue" />\`
  })
}`,...(ht=(ft=ae.parameters)==null?void 0:ft.docs)==null?void 0:ht.source}}};var Bt,Dt,kt;ne.parameters={...ne.parameters,docs:{...(Bt=ne.parameters)==null?void 0:Bt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    for (const digit of "15062023") {
      await userEvent.keyboard(digit);
    }
    const input = canvasElement.querySelector("input");
    expect(normalizedDateInputValue(input)).toBe("15/06/2023");
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2022");
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2023");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/07/2023");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/07/2023");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/05/2023");
  }
}`,...(kt=(Dt=ne.parameters)==null?void 0:Dt.docs)==null?void 0:kt.source}}};var xt,Tt,Et;oe.parameters={...oe.parameters,docs:{...(xt=oe.parameters)==null?void 0:xt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args,
      date: ref<Date | null>(new Date(2026, 5, 10)),
      otherDate: new Date(2026, 5, 22)
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <button @click="date = otherDate">Set to 22/06/2026</button>
        <button @click="date = null">Clear</button>
      </div>
      <DatePicker v-bind="args" v-model:value="date" />
    \`
  })
}`,...(Et=(Tt=oe.parameters)==null?void 0:Tt.docs)==null?void 0:Et.source}}};var Rt,Ht,At;ie.parameters={...ie.parameters,docs:{...(Rt=ie.parameters)==null?void 0:Rt.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    const dayButtons = dropdown.querySelectorAll(".day-cell");
    expect(dayButtons.length).toBeGreaterThan(0);
    await userEvent.click(dayButtons[10] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", {
      name: /confirmer/i
    }));
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    const activeDayButton = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
    expect(activeDayButton).toBeInTheDocument();
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard("{Escape}");
  }
}`,...(At=(Ht=ie.parameters)==null?void 0:Ht.docs)==null?void 0:At.source}}};var Ft,Ct,It;re.parameters={...re.parameters,docs:{...(Ft=re.parameters)==null?void 0:Ft.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: new Date(new Date().getFullYear() + 1, 5, 15),
    minDate: new Date(new Date().getFullYear() + 1, 0, 1),
    hasTodayButton: true
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    const activeCell = menu.getByRole("gridcell", {
      selected: true
    });
    const nextYear = menu.getByRole("button", {
      name: /^année suivante$/i
    });
    expect(menu.getByRole("button", {
      name: "Aujourd'hui"
    })).toBeDisabled();
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    await waitFor(() => expect(nextYear).toHaveFocus());
    await userEvent.tab();
    await waitFor(() => expect(activeCell).toHaveFocus());
  }
}`,...(It=(Ct=re.parameters)==null?void 0:Ct.docs)==null?void 0:It.source}}};var St,qt,Pt;se.parameters={...se.parameters,docs:{...(St=se.parameters)==null?void 0:St.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^annuler$/i
      })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^confirmer$/i
      })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /année précédente/i
      })).toHaveFocus();
    });
    const menuDropdown = within(dropdown);
    expect(menuDropdown.getByRole("button", {
      name: /année précédente/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /mois précédent/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /mois suivant/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /année suivante/i
    })).toBeInTheDocument();
    const dayHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(dayHeaderLabel).toBeTruthy();
    await userEvent.click(dayHeaderLabel!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    expect(dropdown.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument();
    expect(menuDropdown.queryAllByRole("button", {
      name: /année précédente/i
    })).toHaveLength(1);
    expect(menuDropdown.queryAllByRole("button", {
      name: /année suivante/i
    })).toHaveLength(1);
    expect(menuDropdown.queryByRole("button", {
      name: /mois précédent/i
    })).not.toBeInTheDocument();
    expect(menuDropdown.queryByRole("button", {
      name: /mois suivant/i
    })).not.toBeInTheDocument();
    const yearHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(yearHeaderLabel).toBeTruthy();
    await userEvent.click(yearHeaderLabel!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument();
    });
    expect(dropdown.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument();
    expect(menuDropdown.getByText("Sélectionner une année")).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /décennie précédente/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /décennie suivante/i
    })).toBeInTheDocument();
    expect(dropdown.querySelector(".month-label-static")).toBeInTheDocument();
    expect(dropdown.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument();
    expect(dropdown.querySelectorAll(".year-cell").length).toBe(11);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const activeDayButton = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
    await userEvent.tab();
    const cancelButton = within(dropdown).getByRole("button", {
      name: /^annuler$/i
    });
    expect(cancelButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(cancelButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      const nextActive = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(nextActive).toBeInTheDocument();
      expect(nextActive).toHaveFocus();
      expect(nextActive).not.toBe(activeDayButton);
    });
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    const monthHeaderButton = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(monthHeaderButton).toBeTruthy();
    await userEvent.click(monthHeaderButton!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    const activeMonthCell = dropdown.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])") as HTMLButtonElement | null;
    expect(activeMonthCell).toBeTruthy();
    await waitFor(() => {
      expect(activeMonthCell).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^annuler$/i
      })).toHaveFocus();
    });
    await userEvent.tab({
      shift: true
    });
    expect(activeMonthCell).toHaveFocus();
    const nextYearNav = within(dropdown).getByRole("button", {
      name: /année suivante/i
    });
    await userEvent.tab({
      shift: true
    });
    expect(nextYearNav).toHaveFocus();
    await userEvent.tab();
    expect(activeMonthCell).toHaveFocus();
  }
}`,...(Pt=(qt=se.parameters)==null?void 0:qt.docs)==null?void 0:Pt.source}}};var Vt,Nt,Lt;le.parameters={...le.parameters,docs:{...(Vt=le.parameters)==null?void 0:Vt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2020, 0, 1),
    maxDate: new Date(2024, 7, 25),
    hasActions: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    calendarButton.focus();
    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("03012020");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("03/01/2020"));
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    for (const digit of "20082024") {
      await userEvent.keyboard(digit);
    }
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCellsEnd = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCellsEnd.length).toBe(7);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
  }
}`,...(Lt=(Nt=le.parameters)==null?void 0:Nt.docs)==null?void 0:Lt.source}}};var Mt,_t,Wt;ce.parameters={...ce.parameters,docs:{...(Mt=ce.parameters)==null?void 0:Mt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2023, 5, 15), new Date(2023, 5, 20)],
    hasActions: true
  },
  render: renderWithValue,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    calendarButton.focus();
    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("14062023");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("14/06/2023"));
    await userEvent.click(calendarButton);
    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);
  }
}`,...(Wt=(_t=ce.parameters)==null?void 0:_t.docs)==null?void 0:Wt.source}}};var Kt,Ot,Yt;de.parameters={...de.parameters,docs:{...(Kt=de.parameters)==null?void 0:Kt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    "onUpdate:value": fn()
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args,
      date: ref<Date | null>(new Date(2024, 1, 29))
    }),
    template: \`
      <button @click="date = null">Effacer</button>
      <DatePicker v-bind="args" v-model:value="date" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole<HTMLInputElement>("textbox", {
      name: "Date"
    });
    field.focus();

    // The other numbers are kept while one of them is missing.
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await expect(field).toHaveValue("jj / 02 / 2024");
    await userEvent.keyboard("a4");
    await expect(field).toHaveValue("04 / 02 / 2024");

    // A day above 3 needs no second digit.
    await userEvent.keyboard("7");
    await expect(field).toHaveValue("04 / 07 / 2024");
    await userEvent.keyboard("2025");
    await expect(field).toHaveValue("04 / 07 / 2025");

    // 31/02 does not exist.
    await userEvent.keyboard(\`\${TESTING_ARROW_LEFT_KEY}2\${TESTING_ARROW_LEFT_KEY}\${TESTING_ARROW_LEFT_KEY}31\`);
    await expect(field).toHaveValue("31 / 02 / 2025");
    await expect(canvas.getByRole("button", {
      name: "Ouvrir le calendrier"
    })).toBeVisible();
    await userEvent.keyboard("06");
    await userEvent.keyboard(\`\${TESTING_ARROW_LEFT_KEY}\${TESTING_ARROW_LEFT_KEY}30\`);
    await expect(canvas.getByRole("button", {
      name: "Changer la date, 30/06/2025"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Effacer"
    }));
    await waitFor(() => expect(field).toHaveValue(""));
  }
}`,...(Yt=(Ot=de.parameters)==null?void 0:Ot.docs)==null?void 0:Yt.source}}};var $t,Gt,jt;ue.parameters={...ue.parameters,docs:{...($t=ue.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onCancel: fn(),
    onValidate: fn()
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args,
      date: ref<Date | null>(new Date(2026, 0, 31))
    }),
    template: \`<DatePicker v-bind="args" v-model:value="date" /><p>{{ date.getMonth() + 1 }}</p>\`
  }),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("textbox", {
      name: "Date"
    });
    const trigger = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    await userEvent.click(trigger);
    let dropdown = await getDropdown();
    // The selected day follows the month, and comes back after a shorter one.
    await userEvent.click(within(dropdown).getByRole("button", {
      name: "Mois suivant"
    }));
    await expect(field).toHaveValue("28 / 02 / 2026");
    await userEvent.click(within(dropdown).getByRole("button", {
      name: "Mois suivant"
    }));
    await expect(field).toHaveValue("31 / 03 / 2026");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    await expect(field).toHaveValue("31 / 01 / 2026");
    await expect(trigger).toHaveFocus();
    await expect(args.onCancel).toHaveBeenCalledTimes(1);
    await userEvent.click(trigger);
    dropdown = await getDropdown();
    await userEvent.click(within(dropdown).getByRole("gridcell", {
      name: "jeudi 15 janvier 2026"
    }));
    await expect(field).toHaveValue("15 / 01 / 2026");
    await userEvent.click(canvas.getByText("1"));
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    await expect(field).toHaveValue("31 / 01 / 2026");
    await expect(args.onValidate).not.toHaveBeenCalled();
  }
}`,...(jt=(Gt=ue.parameters)==null?void 0:Gt.docs)==null?void 0:jt.source}}};var Ut,zt,Jt;me.parameters={...me.parameters,docs:{...(Ut=me.parameters)==null?void 0:Ut.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args,
      date: ref<Date | null>(new Date(2026, 0, 31)),
      disabled: ref(false)
    }),
    template: \`
      <button @click="disabled = !disabled">Basculer la désactivation</button>
      <DatePicker v-bind="args" v-model:value="date" :disabled="disabled" />
      <p>{{ date === null ? "Vide" : "Renseignée" }}</p>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", {
      name: "Basculer la désactivation"
    });
    await userEvent.click(toggle);
    await expect(canvas.getByRole("textbox")).toBeDisabled();
    await expect(canvas.getByText("Vide")).toBeVisible();
    await userEvent.click(toggle);
    await expect(canvas.getByRole("textbox")).toHaveValue("");
  }
}`,...(Jt=(zt=me.parameters)==null?void 0:zt.docs)==null?void 0:Jt.source}}};var Qt,Xt,Zt;pe.parameters={...pe.parameters,docs:{...(Qt=pe.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxDate: new Date(2026, 1, 20),
    disabledDates: [new Date(2026, 0, 31), new Date(2026, 1, 1), new Date(2026, 1, 2)]
  },
  render: args => ({
    components: {
      DatePicker
    },
    setup: () => ({
      args: {
        ...args,
        value: undefined
      },
      defaultValue: new Date(2026, 0, 30)
    }),
    template: \`<DatePicker v-bind="args" :default-value="defaultValue" />\`
  }),
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "vendredi 30 janvier 2026"
    })).toHaveFocus());
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "mardi 3 février 2026"
    })).toHaveFocus());
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY.repeat(4));
    await expect(menu.getByRole("gridcell", {
      name: "mardi 17 février 2026"
    })).toHaveFocus();
  }
}`,...(Zt=(Xt=pe.parameters)==null?void 0:Xt.docs)==null?void 0:Zt.source}}};const Bn=["Default","TodayButton","CustomActionTexts","EmptyActionTexts","HiddenActions","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates","FieldEditing","CanceledSelection","ClearsDateOnDisable","KeyboardSkipsDisabledDays"];export{Z as AccessibleDateAnnouncements,ue as CanceledSelection,me as ClearsDateOnDisable,Q as Compact,oe as ControlledPropUpdate,K as CustomActionTexts,y as Default,ee as Disabled,ce as DisabledDates,U as EmptyActionTexts,te as Error,de as FieldEditing,z as HiddenActions,pe as KeyboardSkipsDisabledDays,X as Placeholder,se as TabNavigation,re as TabNavigationSkipsDisabled,j as TodayButton,J as TodayButtonConstraints,ne as TypingDate,ae as UncontrolledDefaultValue,ie as WithAction,le as WithMinMax,Bn as __namedExportsOrder,hn as default};
