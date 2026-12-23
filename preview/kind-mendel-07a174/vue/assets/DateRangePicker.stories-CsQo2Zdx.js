import{e as ja}from"./keyboard-test.constants-CjCB-RJa.js";import{d as $a,o as w,e as ye,M as xe,a as A,n as k,b as m,c as I,F as N,s as Y,t as Ee,h as ve,m as Te,f as be,y as he,j as S,C as et,u as at,w as Me,v as tt,g as nt,i as Ve,p as F,l as st,k as it}from"./iframe-BSBRVPVE.js";import{w as ot,x as rt,y as Pe,z as dt,A as fe,B as lt,i as J,c as Na,t as ct,u as ut,a as pt,b as mt,_ as gt,e as yt,h as vt,f as Le,j as Oe,l as ft,m as bt,o as M,r as W}from"./DatePicker.stories.util-Blgyg8D9.js";import{_ as ht}from"./AssistiveText-DTtrauv3.js";import{_ as wt}from"./Dropdown-BZBPiP94.js";import{_ as Dt}from"./Icon-oAHrElHH.js";import{_ as kt}from"./Label-CeMRB-3g.js";import{_ as Bt}from"./useSegmentedInput-CIc_hzwU.js";import{_ as Rt}from"./Divider-CAhFghEk.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-CTGapXRt.js";import"./common-button.constants-_H72tDHq.js";import"./Badge-zPrvGY8W.js";import"./button-badge-DjENpC8z.js";import"./IconButton-DdqRVi46.js";import"./IconButton.module-B9c4b2fx.js";import"./string.utils-B_KtMSwu.js";import"./Link-Ba5xXKho.js";import"./link.constants-BIW238oi.js";import"./useFloatingPosition-CbjEAEfS.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-C_5MEDrE.js";import"./Overlay-BY-qsF3A.js";import"./RequiredIndicator-qWFTDhsA.js";import"./animation-BebxwkA_.js";const Wa="490px",Ka="320px",$={"date-range-picker":"_date-range-picker_884f1_1","date-range-picker-dropdown":"_date-range-picker-dropdown_884f1_7","date-range-picker-inputs":"_date-range-picker-inputs_884f1_14","date-range-picker-field":"_date-range-picker-field_884f1_29","date-range-picker-separator":"_date-range-picker-separator_884f1_40","visually-hidden":"_visually-hidden_884f1_46"};function xt(e){const{viewDate:r,selectedDates:n,minDate:t,maxDate:s,disabledDates:u}=e,p=ot(r),D=rt(p),_=Pe(p,-D),B=dt(r),j=fe(new Date);return Array.from({length:B}).map((U,V)=>{const R=Pe(_,V),g=lt(R,r),H=!!(n!=null&&n[0])&&J(R,n[0]),P=!!(n!=null&&n[1])&&J(R,n[1]),l=H||P,y=J(R,j),v=Et(R,n);let d="default";return g?l?d="selected":y&&(d="today"):d="prev/next",{date:R,label:`${R.getDate()}`,cellType:d,isDisabled:Na({date:R,minDate:t,maxDate:s,disabledDates:u}),isInRange:v}})}function Et(e,r){if(r===null)return!1;const[n,t]=r;if(n===null||t===null)return!1;const s=fe(n),u=fe(t),p=fe(e);return p>=s&&p<=u}const Tt="_weekday_1t9pj_96",E={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1t9pj_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1t9pj_20","nav-left":"_nav-left_1t9pj_34","nav-right":"_nav-right_1t9pj_35","month-label":"_month-label_1t9pj_46","month-label-static":"_month-label-static_1t9pj_72","rte-datepicker-dropdown-content":"_rte-datepicker-dropdown-content_1t9pj_77","today-button-wrapper":"_today-button-wrapper_1t9pj_83","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1t9pj_88",weekday:Tt,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1t9pj_108","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1t9pj_115","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1t9pj_115","day-cell-range-links":"_day-cell-range-links_1t9pj_131","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1t9pj_141","day-cell":"_day-cell_1t9pj_131","day-cell__label":"_day-cell__label_1t9pj_264","day-cell__surface":"_day-cell__surface_1t9pj_268","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1t9pj_388","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1t9pj_402","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1t9pj_403","month-cell":"_month-cell_1t9pj_410","month-cell__label":"_month-cell__label_1t9pj_445","year-cell":"_year-cell_1t9pj_507","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1t9pj_594"},It=["data-cell-type","data-day-hovered"],At=["tabindex","disabled","aria-label","aria-selected","aria-current","data-cell-type","data-datepicker-active","onMouseenter","onClick"],Ga=$a({__name:"DateRangePickerMenu",props:{range:{},selectionMode:{},isSelecting:{type:Boolean},isOpen:{type:Boolean},constraints:{},hasActions:{type:Boolean},hasTodayButton:{type:Boolean},todayText:{}},emits:["select","cancel","confirm"],setup(e,{emit:r}){const n=r,t=ct(new Date),s=he(null),u=ut({initialDate:e.range[0]??e.range[1],selectedDate:()=>e.range[0],constraints:()=>e.constraints}),p=he(null);function D(l){p.value=l}const _=S(()=>xt({viewDate:u.viewDate,selectedDates:e.range,...e.constraints}).map(l=>({...l,rangeAttributes:j(l.date)}))),B=S(()=>yt(_.value,7));function j(l){const[y,v]=e.range,d=g(l,y),L=g(l,s.value);return{"data-in-range":U(l)||void 0,"data-in-preview":V(l)||void 0,"data-first-in-preview":(e.selectionMode==="start"?L:e.isSelecting&&d)||void 0,"data-last-in-preview":(e.selectionMode==="end"?L:e.isSelecting&&g(l,v))||void 0,"data-first-in-range":d||void 0,"data-last-in-range":g(l,v)||void 0}}function U(l){const[y,v]=e.range,d=e.selectionMode==="end"&&!!y&&!!s.value&&s.value>=y;return!e.isSelecting&&!d&&R(l,y,v)}function V(l){const[y,v]=e.range;return e.selectionMode==="end"&&y&&s.value&&s.value>=y?R(l,y,s.value):e.isSelecting&&R(l,y,v)}function R(l,y,v){return!!y&&!!v&&l>=y&&l<=v}function g(l,y){return!!y&&J(l,y)}function H(l){u.showDay(l),n("select",l)}async function P(){var l;H(t),await et(),e.isOpen&&((l=p.value)==null||l.focusActiveCell())}return(l,y)=>(w(),ye(gt,{ref:D,calendar:m(u),styles:m(E),"has-actions":e.hasActions,"cancel-text":"Annuler","confirm-text":"Confirmer","has-today-button":e.hasTodayButton,"is-today-disabled":m(Na)({date:m(t),...e.constraints}),"today-text":e.todayText,onToday:P,onMove:y[1]||(y[1]=v=>s.value=m(u).activeDate),onCancel:y[2]||(y[2]=v=>n("cancel")),onConfirm:y[3]||(y[3]=v=>n("confirm"))},{days:xe(()=>[A("div",{class:k(m(E)["rte-datepicker-weekdays"]),"aria-hidden":"true"},[(w(!0),I(N,null,Y(m(pt)(),(v,d)=>(w(),I("div",{key:d,class:k(m(E).weekday)},Ee(v),3))),128))],2),ve(Rt,{appearance:"brand"}),A("div",{class:k([m(E)["rte-datepicker-day-grid"],"rte-datepicker-day-grid"]),role:"grid","aria-label":"Calendrier","aria-multiselectable":"true"},[A("div",{class:k(m(E)["rte-datepicker-day-grid__range-links"]),"aria-hidden":"true"},[(w(!0),I(N,null,Y(_.value,(v,d)=>(w(),I("div",Te({key:v.date.getTime(),class:m(E)["day-cell-range-links"],"data-cell-type":v.cellType,"data-day-hovered":g(v.date,s.value)||void 0},{ref_for:!0},v.rangeAttributes),[d%7===0?(w(),I("div",{key:0,class:k(m(E)["rte-date-rangepicker-link"]),"data-position":"start-line"},null,2)):be("",!0),A("div",{class:k(m(E)["rte-date-rangepicker-link"]),"data-position":"start-cell"},null,2),A("div",{class:k(m(E)["rte-date-rangepicker-link"]),"data-position":"end-cell"},null,2),d%7===6?(w(),I("div",{key:1,class:k(m(E)["rte-date-rangepicker-link"]),"data-position":"end-line"},null,2)):be("",!0)],16,It))),128))],2),A("div",{class:k(m(E)["rte-datepicker-day-grid__cells"]),role:"rowgroup"},[(w(!0),I(N,null,Y(B.value,v=>(w(),I("div",{key:v[0].date.getTime(),style:{display:"contents"},role:"row"},[(w(!0),I(N,null,Y(v,d=>(w(),I("button",Te({key:d.date.getTime(),type:"button",role:"gridcell",class:[m(E)["day-cell"],"day-cell"],tabindex:m(u).isActiveDay(d.date)?0:-1,disabled:d.isDisabled,"aria-label":m(mt)(d.date),"aria-selected":g(d.date,e.range[0])||g(d.date,e.range[1]),"aria-current":m(J)(d.date,m(t))?"date":void 0,"data-cell-type":d.cellType,"data-datepicker-active":m(u).isActiveDay(d.date)||void 0},{ref_for:!0},d.rangeAttributes,{onMouseenter:L=>s.value=d.date,onMouseleave:y[0]||(y[0]=L=>s.value=null),onClick:L=>H(d.date)}),[A("span",{class:k(m(E)["day-cell__surface"]),"aria-hidden":"true"},null,2),A("span",{class:k(m(E)["day-cell__label"])},Ee(d.label),3)],16,At))),128))]))),128))],2)],2)]),_:1},8,["calendar","styles","has-actions","has-today-button","is-today-disabled","today-text"]))}});Ga.__docgenInfo={exportName:"default",displayName:"DateRangePickerMenu",type:1,props:[{name:"range",global:!1,description:"",tags:[],required:!0,type:"[Date | null, Date | null]",declarations:[],schema:{kind:"array",type:"[Date | null, Date | null]"}},{name:"selectionMode",global:!1,description:"Date chosen by the next click.",tags:[],required:!0,type:'"start" | "end"',declarations:[],schema:{kind:"enum",type:'"start" | "end"',schema:['"start"','"end"']}},{name:"isSelecting",global:!1,description:"A date of the range has been chosen in the calendar, or is still missing.",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isOpen",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"constraints",global:!1,description:"",tags:[],required:!0,type:"DatepickerDisabledConstraints",declarations:[],schema:{kind:"object",type:"DatepickerDisabledConstraints"}},{name:"hasActions",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasTodayButton",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"cancel",description:"",tags:[],type:"[]",signature:'(event: "cancel"): void',declarations:[],schema:[]},{name:"select",description:"",tags:[],type:"[date: Date]",signature:'(event: "select", date: Date): void',declarations:[],schema:[{kind:"object",type:"Date"}]},{name:"confirm",description:"",tags:[],type:"[]",signature:'(event: "confirm"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"isOpen",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"hasTodayButton",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",type:"string",description:"",declarations:[],schema:"string"},{name:"selectionMode",type:'"start" | "end"',description:"Date chosen by the next click.",declarations:[],schema:{kind:"enum",type:'"start" | "end"',schema:['"start"','"end"']}},{name:"hasActions",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"range",type:"[Date | null, Date | null]",description:"",declarations:[],schema:{kind:"array",type:"[Date | null, Date | null]"}},{name:"isSelecting",type:"boolean",description:"A date of the range has been chosen in the calendar, or is still missing.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"constraints",type:"DatepickerDisabledConstraints",description:"",declarations:[],schema:{kind:"object",type:"DatepickerDisabledConstraints"}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/daterangepicker/dateRangePickerMenu/DateRangePickerMenu.vue"};const Ct=["aria-labelledby","data-is-disabled"],Ht=["id"],K=$a({inheritAttrs:!1,__name:"DateRangePicker",props:Ve({id:{},defaultValue:{},hasAction:{type:Boolean},minDate:{},maxDate:{},disabledDates:{},width:{default:()=>Wa},hasTodayButton:{type:Boolean},todayText:{default:"Aujourd'hui"},isCompact:{type:Boolean},placeholder:{default:()=>ft},label:{},required:{type:Boolean},showResetIcon:{type:Boolean},showLabelRequirement:{type:Boolean},assistiveTextLabel:{},errorMessage:{},assistiveAppearance:{default:"description"},showAssistiveIcon:{type:Boolean},assistiveTextLink:{},isError:{type:Boolean},disabled:{type:Boolean},readonly:{type:Boolean}},{value:{},valueModifiers:{}}),emits:Ve(["validate","cancel"],["update:value"]),setup(e,{expose:r,emit:n}){const t=at(e,"value"),s=n,u=`date-range-picker-${st()}`,p=S(()=>e.id??u),D=S(()=>`${p.value}-label`),_=S(()=>`${p.value}-assistive-text`),B=F(!1),j=F(0),U=F(),V=S(()=>B.value?void 0:e.isError&&e.errorMessage||e.assistiveTextLabel),R=S(()=>bt({minDate:e.minDate,maxDate:e.maxDate,disabledDates:e.disabledDates})),g=he(Ce(t.value??e.defaultValue)),H=F("start"),P=F(!1);let l=g.value;const y=it("inputs"),v=F(!1),d={start:Ae("start",{label:"Date de début",openButtonLabel:"Ouvrir le sélecteur de date de début"}),end:Ae("end",{label:"Date de fin",openButtonLabel:"Ouvrir le sélecteur de date de fin"})},L=[d.start,d.end];let De=d.start;const Ua=S(()=>{var i;return((i=d.start.component.value)==null?void 0:i.element)??null}),za=S(()=>{var i;return((i=d.end.component.value)==null?void 0:i.element)??null});r({startElement:Ua,endElement:za}),Q();function Ae(i,f){const c=he(null);return{...vt({input:()=>{var O;return((O=c.value)==null?void 0:O.element)??null},constraints:()=>R.value,onEdit:O=>He(i==="start"?[O,g.value[1]]:[g.value[0],O])}),...f,bound:i,component:c,setComponent:O=>{c.value=O}}}function Ce(i){return[Le(i==null?void 0:i[0]),Le(i==null?void 0:i[1])]}function ke(i,f){return Oe(i[0],f[0])&&Oe(i[1],f[1])}function Q(){d.start.setDate(g.value[0]),d.end.setDate(g.value[1])}function He(i){ke(g.value,i)||(g.value=i,t.value=i)}function z(i){He(i),Q()}Me(t,i=>{const f=Ce(i);i!==void 0&&!ke(g.value,f)&&(g.value=f,Q())});function qe(){if(!e.disabled)return;B.value=!1;const i=g.value.every(f=>f===null);g.value=[null,null],Q(),i||(t.value=null)}tt(qe),Me(()=>e.disabled,qe);function Ya(i){var c;if(De=i,B.value){Be();return}const f=!!g.value[0]&&!g.value[1];H.value=f?"end":i.bound,P.value=f,l=g.value,U.value=`${(c=y.value)==null?void 0:c.offsetWidth}px`,j.value++,B.value=!0}function Fe(){var i,f;B.value=!1,(f=(i=De.component.value)==null?void 0:i.openButton)==null||f.focus({preventScroll:!0})}function Be(){B.value&&(B.value=!1,e.hasAction&&!ke(l,g.value)&&_e())}function _e(){z(l),s("cancel")}function Ja(){_e(),Fe()}function Se(){s("validate"),Fe()}function Qa(i){const[f,c]=g.value;P.value=!0,H.value==="end"&&!(f&&i<f)?(z([f,i]),H.value="start"):H.value==="start"&&!f&&c&&i<=c?z([i,c]):(z([i,null]),H.value="end"),!e.hasAction&&g.value[0]&&g.value[1]&&Se()}function Xa(i){var f,c;z(i.bound==="start"?[null,null]:[g.value[0],null]),i.resetActiveSegment(),B.value=!1,(c=(f=i.component.value)==null?void 0:f.element)==null||c.focus()}function Za(i){Be(),i.handleMouseDown()}return(i,f)=>(w(),I("div",Te({class:m($)["date-range-picker"],style:{width:e.width,minWidth:m(Ka)}},i.$attrs),[ve(kt,{id:D.value,"html-for":`${p.value}-start-input`,label:e.label,required:e.required,"show-label-requirement":e.showLabelRequirement},null,8,["id","html-for","label","required","show-label-requirement"]),A("div",{class:k(m($)["date-range-picker-dropdown"])},[ve(wt,{"is-open":B.value,"is-list":!1,offset:8,"has-max-width":!1,style:nt({width:U.value}),onClose:Be},{trigger:xe(()=>[A("div",{ref_key:"inputs",ref:y,class:k(m($)["date-range-picker-inputs"]),role:"group","aria-labelledby":D.value,"data-is-disabled":e.disabled||void 0,onFocusin:f[0]||(f[0]=c=>v.value=!0),onFocusout:f[1]||(f[1]=c=>v.value=!1)},[(w(),I(N,null,Y(L,c=>(w(),I(N,{key:c.bound},[c.bound==="end"?(w(),ye(Dt,{key:0,name:"arrow-double-right",size:20,class:k(m($)["date-range-picker-separator"])},null,8,["class"])):be("",!0),A("span",{id:`${p.value}-${c.bound}-label`,class:k(m($)["visually-hidden"])},Ee(c.label),11,Ht),A("div",{class:k(m($)["date-range-picker-field"])},[ve(Bt,{id:`${p.value}-${c.bound}-input`,ref_for:!0,ref:c.setComponent,icon:"calendar-month",value:c.displayValue.value,placeholder:e.placeholder,"is-open":B.value&&m(De)===c,"is-active":v.value,"is-error":e.isError,disabled:e.disabled,"read-only":e.readonly,required:e.required,"is-compact":e.isCompact,"fixed-width":!1,"show-reset-icon":e.showResetIcon,"open-button-label":c.openButtonLabel,"aria-labelledby":`${D.value} ${p.value}-${c.bound}-label`,"aria-describedby":V.value?_.value:void 0,onOpen:Re=>Ya(c),onReset:Re=>Xa(c),onInputFocus:c.handleFocus,onLeave:c.resetActiveSegment,onKeydown:c.handleKeyDown,onMousedown:Re=>Za(c),onMouseup:c.handleMouseUp,onInsertText:c.handleInsertText},null,8,["id","value","placeholder","is-open","is-active","is-error","disabled","read-only","required","is-compact","show-reset-icon","open-button-label","aria-labelledby","aria-describedby","onOpen","onReset","onInputFocus","onLeave","onKeydown","onMousedown","onMouseup","onInsertText"])],2)],64))),64))],42,Ct)]),default:xe(()=>[(w(),ye(Ga,{key:j.value,range:g.value,"selection-mode":H.value,"is-selecting":P.value,"is-open":B.value,constraints:R.value,"has-actions":e.hasAction,"has-today-button":e.hasTodayButton,"today-text":e.todayText,onSelect:Qa,onCancel:Ja,onConfirm:Se},null,8,["range","selection-mode","is-selecting","is-open","constraints","has-actions","has-today-button","today-text"]))]),_:1},8,["is-open","style"])],2),V.value?(w(),ye(ht,{key:0,id:_.value,label:V.value,appearance:e.isError?"error":e.assistiveAppearance,"show-icon":e.showAssistiveIcon,href:e.assistiveTextLink},null,8,["id","label","appearance","show-icon","href"])):be("",!0)],16))}});K.__docgenInfo={exportName:"default",displayName:"DateRangePicker",type:1,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"defaultValue",global:!1,description:"",tags:[],required:!1,type:"DateRangePickerValue | undefined",declarations:[],schema:{kind:"enum",type:"DateRangePickerValue | undefined",schema:["undefined","null",{kind:"array",type:"[Date | null, Date | null]"}]}},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"disabled",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"width",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:"DATERANGEPICKER_DEFAULT_WIDTH"},{name:"showResetIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:"DATEPICKER_DEFAULT_PLACEHOLDER"},{name:"required",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",global:!1,description:"",tags:[],required:!1,type:"AssitiveTextAppearances | undefined",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']},default:'"description"'},{name:"showAssistiveIcon",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readonly",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"hasAction",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"minDate",global:!1,description:"",tags:[],required:!1,type:"Date | undefined",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"maxDate",global:!1,description:"",tags:[],required:!1,type:"Date | undefined",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"disabledDates",global:!1,description:"",tags:[],required:!1,type:"Date[] | undefined",declarations:[],schema:{kind:"enum",type:"Date[] | undefined",schema:["undefined",{kind:"array",type:"Date[]"}]}},{name:"hasTodayButton",global:!1,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",global:!1,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},default:`"Aujourd'hui"`},{name:"value",global:!1,description:"",tags:[],required:!1,type:"DateRangePickerValue | undefined",declarations:[],schema:{kind:"enum",type:"DateRangePickerValue | undefined",schema:["undefined","null",{kind:"array",type:"[Date | null, Date | null]"}]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",declarations:[],schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",declarations:[],schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"cancel",description:"",tags:[],type:"[]",signature:'(event: "cancel"): void',declarations:[],schema:[]},{name:"update:value",description:"",tags:[],type:"[value: DateRangePickerValue | undefined]",signature:'(event: "update:value", value: DateRangePickerValue | undefined): void',declarations:[],schema:[{kind:"enum",type:"DateRangePickerValue | undefined",schema:["undefined","null",{kind:"array",type:"[Date | null, Date | null]"}]}]},{name:"validate",description:"",tags:[],type:"[]",signature:'(event: "validate"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"disabled",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"id",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isCompact",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"width",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"value",type:"DateRangePickerValue | undefined",description:"",declarations:[],schema:{kind:"enum",type:"DateRangePickerValue | undefined",schema:["undefined","null",{kind:"array",type:"[Date | null, Date | null]"}]}},{name:"showResetIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"placeholder",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"required",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"showLabelRequirement",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLabel",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"errorMessage",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"assistiveAppearance",type:"AssitiveTextAppearances | undefined",description:"",declarations:[],schema:{kind:"enum",type:"AssitiveTextAppearances | undefined",schema:["undefined",'"error"','"link"','"description"','"success"']}},{name:"showAssistiveIcon",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"assistiveTextLink",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"isError",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"readonly",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"defaultValue",type:"DateRangePickerValue | undefined",description:"",declarations:[],schema:{kind:"enum",type:"DateRangePickerValue | undefined",schema:["undefined","null",{kind:"array",type:"[Date | null, Date | null]"}]}},{name:"hasAction",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"minDate",type:"Date | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"maxDate",type:"Date | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date | undefined",schema:["undefined",{kind:"object",type:"Date"}]}},{name:"disabledDates",type:"Date[] | undefined",description:"",declarations:[],schema:{kind:"enum",type:"Date[] | undefined",schema:["undefined",{kind:"array",type:"Date[]"}]}},{name:"hasTodayButton",type:"boolean | undefined",description:"",declarations:[],schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]}},{name:"todayText",type:"string | undefined",description:"",declarations:[],schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]}},{name:"startElement",type:"HTMLInputElement | null",description:"",declarations:[],schema:{kind:"enum",type:"HTMLInputElement | null",schema:["null",{kind:"object",type:"HTMLInputElement"}]}},{name:"endElement",type:"HTMLInputElement | null",description:"",declarations:[],schema:{kind:"enum",type:"HTMLInputElement | null",schema:["null",{kind:"object",type:"HTMLInputElement"}]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/pickers/daterangepicker/DateRangePicker.vue"};const{expect:a,fn:we,userEvent:o,waitFor:T,within:b}=__STORYBOOK_MODULE_TEST__,on={title:"Composants/DateRangePicker/DateRangePicker",component:K,tags:["autodocs"],argTypes:{width:{control:"text"}}},Ie=e=>e?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(e):"aucune",qt=e=>e?`${e[0]?Ie(e[0]):"Choisir une date début"} - ${e[1]?Ie(e[1]):"Choisir une date fin"}`:"aucune",x=e=>r=>({components:{DateRangePicker:K},setup:()=>({args:r,range:F(e),formatRange:qt}),template:`
      <p style="font-family: Arial, sans-serif">Date sélectionnée: {{ formatRange(range) }}</p>
      <DateRangePicker v-bind="args" v-model:value="range" />
    `}),C=new Date,q=[new Date(C.getFullYear(),C.getMonth(),C.getDate()),new Date(C.getFullYear(),C.getMonth(),C.getDate()+7)],G=e=>e.querySelectorAll("input"),h={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:Wa,required:!1,showLabelRequirement:!1,todayText:"Aujourd'hui",isCompact:!1,placeholder:"Choisir une date",showResetIcon:!1},render:x(q)},X={args:{...h.args,value:void 0},render:e=>({components:{DateRangePicker:K},setup:()=>({args:{...e,value:void 0},defaultRange:q}),template:'<DateRangePicker v-bind="args" :default-value="defaultRange" />'})},Z={args:{...h.args,value:null},render:e=>({components:{DateRangePicker:K},setup:()=>({args:e,range:F(q),otherRange:[new Date(2026,5,1),new Date(2026,5,10)]}),template:`
      <div style="display: flex; gap: 8px">
        <button @click="range = otherRange">Set range</button>
        <button @click="range = null">Clear</button>
      </div>
      <DateRangePicker v-bind="args" v-model:value="range" />
    `})},ee={args:{...h.args,showResetIcon:!0},render:x(q),play:async({canvasElement:e})=>{const r=b(e),[n,t]=G(e),s=()=>r.getAllByRole("button",{name:"Réinitialiser la valeur"}),u=W(n);await o.click(s()[1]),await T(()=>a(W(t)).toBe("")),a(W(n)).toBe(u),a(r.getByText(`Date sélectionnée: ${Ie((q==null?void 0:q[0])??null)} - Choisir une date fin`)).toBeVisible(),a(s()).toHaveLength(1),await o.click(s()[0]),await T(()=>a(W(n)).toBe("")),a(r.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible(),a(r.queryByRole("button",{name:"Réinitialiser la valeur"})).not.toBeInTheDocument()}},ae={args:{...h.args,width:Ka},render:x(q)},te={args:{...h.args,disabled:!0},render:x(q),play:async({canvasElement:e})=>{await a(b(e).getByText("Date sélectionnée: aucune")).toBeInTheDocument()}},ne={args:h.args,tags:["!autodocs"],render:e=>({components:{DateRangePicker:K},setup:()=>({args:e,disabled:F(!1),range:F(q)}),template:`
      <button @click="disabled = !disabled">Basculer la désactivation</button>
      <DateRangePicker v-bind="args" v-model:value="range" :disabled="disabled" />
    `}),play:async({canvasElement:e})=>{const n=b(e).getByRole("button",{name:"Basculer la désactivation"}),t=G(e);await a(t[0]).not.toHaveValue(""),await o.click(n),await a(t[0]).toBeDisabled(),await o.click(n);for(const s of t)await a(s).toBeEnabled(),await a(s).toHaveValue("")}},se={args:{...h.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:x(q),play:async({canvasElement:e})=>{const[r,n]=G(e);a(r).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),a(n).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},ie={tags:["!autodocs"],args:{...h.args,value:null},render:x([null,null]),play:async({canvasElement:e})=>{const[r,n]=G(e);await a(r).toHaveAttribute("placeholder","Choisir une date"),await a(n).toHaveAttribute("placeholder","Choisir une date"),a(r).toBeInTheDocument(),a(n).toBeInTheDocument(),await o.click(r);for(const t of"15062026")await o.keyboard(t);await o.click(n);for(const t of"22062026")await o.keyboard(t);a(W(r)).toBe("15/06/2026"),a(W(n)).toBe("22/06/2026")}},oe={tags:["!autodocs"],args:{...h.args,value:null,hasAction:!0},render:x([null,null]),play:async({canvasElement:e})=>{const n=b(e).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await o.click(n[0]);const t=await M(),s=t.querySelector("[role='dialog']");a(s).toBeInTheDocument(),a(b(t).queryByRole("button",{name:"Aujourd'hui"})).not.toBeInTheDocument();const u=t.querySelectorAll(".day-cell:not([disabled])");a(u.length).toBeGreaterThan(1),await o.click(u[0]),await o.click(u[1]),await o.click(b(t).getByRole("button",{name:/confirmer/i})),await T(()=>{a(s).not.toBeInTheDocument()})}},re={tags:["!autodocs"],args:{...h.args,value:null,hasTodayButton:!0,todayText:"Date du jour"},render:x([null,null]),play:async({canvasElement:e})=>{const r=b(e);await o.click(r.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const n=await M(),t=b(n),s=t.getByRole("button",{name:"Date du jour"});a(s).toBeEnabled(),await o.click(t.getByRole("button",{name:"Mois précédent"})),await o.click(t.getByRole("button",{name:/afficher les mois/i})),await T(()=>a(n.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await o.tab({shift:!0}),a(s).toHaveFocus(),await o.tab({shift:!0}),a(t.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await o.click(t.getByRole("button",{name:/afficher les années/i})),await T(()=>a(n.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await o.tab({shift:!0}),a(s).toHaveFocus(),await o.tab({shift:!0}),a(t.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await o.tab(),a(s).toHaveFocus();const u=()=>T(()=>{const p=n.querySelector(".day-cell[data-datepicker-active='true']");a(p).toHaveFocus(),a(p).toHaveAttribute("aria-selected","true"),a(p).toHaveTextContent(String(new Date().getDate()))});await o.keyboard("{Enter}"),await u(),await o.tab({shift:!0}),a(s).toHaveFocus(),await o.keyboard(" "),await u(),await o.click(t.getByRole("button",{name:"Mois précédent"})),await o.click(s),await u()}},de={tags:["!autodocs"],args:{...h.args,value:null,hasTodayButton:!0,disabledDates:[new Date]},render:x([new Date(C.getFullYear(),C.getMonth(),C.getDate()-1),new Date(C.getFullYear(),C.getMonth(),C.getDate()-1)]),play:async({canvasElement:e})=>{const r=b(e);await o.click(r.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const n=await M();a(b(n).getByRole("button",{name:"Aujourd'hui"})).toBeDisabled();const t=n.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await T(()=>a(t).toHaveFocus()),await o.tab({shift:!0}),a(b(n).getByRole("button",{name:"Année suivante"})).toHaveFocus(),await o.tab(),a(t).toHaveFocus()}},le={tags:["!autodocs"],args:{...h.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:x([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:e})=>{const n=b(e).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await o.click(n[0]);const t=await M(),s=t.querySelector("[role='dialog']");a(s).toBeInTheDocument(),await T(()=>{const p=t.querySelector('.day-cell[data-datepicker-active="true"]');a(p).toBeInTheDocument(),a(p).toHaveFocus()});const u=t.querySelectorAll(".day-cell[disabled]");a(u.length).toBeGreaterThan(0)}},ce={tags:["!autodocs"],args:{...h.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:x([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:e})=>{const n=b(e).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await o.click(n[0]);const t=await M(),s=t.querySelector("[role='dialog']");a(s).toBeInTheDocument();const u=t.querySelectorAll(".day-cell[disabled]");a(u.length).toBeGreaterThanOrEqual(3)}},ue={args:{...h.args,value:null,readonly:!0,hasAction:!0},render:x([new Date(2026,4,10),new Date(2026,4,18)])},pe={tags:["skip-ci","!autodocs"],args:{...h.args,value:null,hasAction:!0},render:x([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:e})=>{const t=b(e).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await o.click(t);const s=await M(),u=s.querySelector("[role='dialog']");a(u).toBeInTheDocument(),await o.tab(),await T(()=>{a(b(s).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await o.tab(),await T(()=>{a(b(s).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await o.tab(),await T(()=>{a(b(s).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await o.keyboard(ja),await T(()=>{a(s).not.toBeInTheDocument(),a(t).toHaveFocus()})}},me={tags:["!autodocs"],args:{...h.args,hasAction:!1,onValidate:we(),onCancel:we()},render:x([new Date(2026,4,10),new Date(2026,4,18)]),play:async({args:e,canvasElement:r})=>{const n=b(r),[t,s]=G(r),u=n.getByRole("button",{name:"Ouvrir le sélecteur de date de début"});await o.click(u);let p=await M();const D=_=>b(p).getByRole("gridcell",{name:_});await a(D("dimanche 10 mai 2026")).toHaveAttribute("aria-selected","true"),await a(D("mardi 12 mai 2026")).toHaveAttribute("data-in-range","true"),await o.click(D("vendredi 15 mai 2026")),await a(s).toHaveValue(""),await o.click(D("mardi 5 mai 2026")),await a(t).toHaveValue("05 / 05 / 2026"),await o.hover(D("vendredi 8 mai 2026")),await a(D("jeudi 7 mai 2026")).toHaveAttribute("data-in-preview","true"),await a(e.onValidate).not.toHaveBeenCalled(),await o.click(D("vendredi 8 mai 2026")),await T(()=>a(p).not.toBeInTheDocument()),await a(s).toHaveValue("08 / 05 / 2026"),await a(e.onValidate).toHaveBeenCalledTimes(1),await a(u).toHaveFocus(),await o.click(n.getByRole("button",{name:"Ouvrir le sélecteur de date de fin"})),p=await M(),await o.click(D("samedi 9 mai 2026")),await a(t).toHaveValue("05 / 05 / 2026"),await a(s).toHaveValue("09 / 05 / 2026"),await a(e.onCancel).not.toHaveBeenCalled()}},ge={tags:["!autodocs"],args:{...h.args,hasAction:!0,onValidate:we(),onCancel:we()},render:x([new Date(2026,4,10),new Date(2026,4,18)]),play:async({args:e,canvasElement:r})=>{const n=b(r),[t,s]=G(r);t.focus(),await o.keyboard("11");for(const u of[p=>o.click(b(p).getByRole("button",{name:"Annuler"})),()=>o.keyboard(ja),()=>o.click(n.getByText(/Date sélectionnée/))]){await o.click(n.getByRole("button",{name:"Ouvrir le sélecteur de date de début"}));const p=await M();await o.click(b(p).getByRole("gridcell",{name:"mercredi 13 mai 2026"})),await a(t).toHaveValue("13 / 05 / 2026"),await a(s).toHaveValue(""),await u(p),await T(()=>a(p).not.toBeInTheDocument()),await a(t).toHaveValue("11 / 05 / 2026"),await a(s).toHaveValue("18 / 05 / 2026")}await a(e.onCancel).toHaveBeenCalledTimes(3),await a(e.onValidate).not.toHaveBeenCalled()}};var je,$e,Ne;h.parameters={...h.parameters,docs:{...(je=h.parameters)==null?void 0:je.docs,source:{originalSource:`{
  args: {
    id: "date-range-picker",
    label: "Période",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasAction: true,
    width: DATERANGEPICKER_DEFAULT_WIDTH,
    required: false,
    showLabelRequirement: false,
    todayText: "Aujourd'hui",
    isCompact: false,
    placeholder: "Choisir une date",
    showResetIcon: false
  },
  render: buildRender(defaultRange)
}`,...(Ne=($e=h.parameters)==null?void 0:$e.docs)==null?void 0:Ne.source}}};var We,Ke,Ge;X.parameters={...X.parameters,docs:{...(We=X.parameters)==null?void 0:We.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined
  },
  render: args => ({
    components: {
      DateRangePicker
    },
    setup: () => ({
      args: {
        ...args,
        value: undefined
      },
      defaultRange
    }),
    template: \`<DateRangePicker v-bind="args" :default-value="defaultRange" />\`
  })
}`,...(Ge=(Ke=X.parameters)==null?void 0:Ke.docs)==null?void 0:Ge.source}}};var Ue,ze,Ye;Z.parameters={...Z.parameters,docs:{...(Ue=Z.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null
  },
  render: args => ({
    components: {
      DateRangePicker
    },
    setup: () => ({
      args,
      range: ref<DateRangeValue>(defaultRange),
      otherRange: [new Date(2026, 5, 1), new Date(2026, 5, 10)]
    }),
    template: \`
      <div style="display: flex; gap: 8px">
        <button @click="range = otherRange">Set range</button>
        <button @click="range = null">Clear</button>
      </div>
      <DateRangePicker v-bind="args" v-model:value="range" />
    \`
  })
}`,...(Ye=(ze=Z.parameters)==null?void 0:ze.docs)==null?void 0:Ye.source}}};var Je,Qe,Xe;ee.parameters={...ee.parameters,docs:{...(Je=ee.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showResetIcon: true
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [startInput, endInput] = getRangeInputs(canvasElement);
    const getResetButtons = () => canvas.getAllByRole("button", {
      name: "Réinitialiser la valeur"
    });
    const startValue = normalizedDateInputValue(startInput as HTMLInputElement);
    await userEvent.click(getResetButtons()[1]);
    await waitFor(() => expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe(""));
    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(startValue);
    expect(canvas.getByText(\`Date sélectionnée: \${formatDate(defaultRange?.[0] ?? null)} - Choisir une date fin\`)).toBeVisible();
    expect(getResetButtons()).toHaveLength(1);
    await userEvent.click(getResetButtons()[0]);
    await waitFor(() => expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(""));
    expect(canvas.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible();
    expect(canvas.queryByRole("button", {
      name: "Réinitialiser la valeur"
    })).not.toBeInTheDocument();
  }
}`,...(Xe=(Qe=ee.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};var Ze,ea,aa;ae.parameters={...ae.parameters,docs:{...(Ze=ae.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(aa=(ea=ae.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var ta,na,sa;te.parameters={...te.parameters,docs:{...(ta=te.parameters)==null?void 0:ta.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("Date sélectionnée: aucune")).toBeInTheDocument();
  }
}`,...(sa=(na=te.parameters)==null?void 0:na.docs)==null?void 0:sa.source}}};var ia,oa,ra;ne.parameters={...ne.parameters,docs:{...(ia=ne.parameters)==null?void 0:ia.docs,source:{originalSource:`{
  args: Default.args,
  tags: ["!autodocs"],
  render: args => ({
    components: {
      DateRangePicker
    },
    setup: () => ({
      args,
      disabled: ref(false),
      range: ref<DateRangeValue>(defaultRange)
    }),
    template: \`
      <button @click="disabled = !disabled">Basculer la désactivation</button>
      <DateRangePicker v-bind="args" v-model:value="range" :disabled="disabled" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", {
      name: "Basculer la désactivation"
    });
    const fields = getRangeInputs(canvasElement);
    await expect(fields[0]).not.toHaveValue("");
    await userEvent.click(toggle);
    await expect(fields[0]).toBeDisabled();
    await userEvent.click(toggle);
    for (const field of fields) {
      await expect(field).toBeEnabled();
      await expect(field).toHaveValue("");
    }
  }
}`,...(ra=(oa=ne.parameters)==null?void 0:oa.docs)==null?void 0:ra.source}}};var da,la,ca;se.parameters={...se.parameters,docs:{...(da=se.parameters)==null?void 0:da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    assistiveTextLabel: "Champ en erreur",
    assistiveAppearance: "error"
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    expect(startInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
    expect(endInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
  }
}`,...(ca=(la=se.parameters)==null?void 0:la.docs)==null?void 0:ca.source}}};var ua,pa,ma;ie.parameters={...ie.parameters,docs:{...(ua=ie.parameters)==null?void 0:ua.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    await expect(startInput).toHaveAttribute("placeholder", "Choisir une date");
    await expect(endInput).toHaveAttribute("placeholder", "Choisir une date");
    expect(startInput).toBeInTheDocument();
    expect(endInput).toBeInTheDocument();
    await userEvent.click(startInput as HTMLElement);
    for (const digit of "15062026") {
      await userEvent.keyboard(digit);
    }
    await userEvent.click(endInput as HTMLElement);
    for (const digit of "22062026") {
      await userEvent.keyboard(digit);
    }
    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe("15/06/2026");
    expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe("22/06/2026");
  }
}`,...(ma=(pa=ie.parameters)==null?void 0:pa.docs)==null?void 0:ma.source}}};var ga,ya,va;oe.parameters={...oe.parameters,docs:{...(ga=oe.parameters)==null?void 0:ga.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    expect(within(dropdown).queryByRole("button", {
      name: "Aujourd'hui"
    })).not.toBeInTheDocument();
    const dayButtons = dropdown.querySelectorAll(".day-cell:not([disabled])");
    expect(dayButtons.length).toBeGreaterThan(1);
    await userEvent.click(dayButtons[0] as HTMLElement);
    await userEvent.click(dayButtons[1] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", {
      name: /confirmer/i
    }));
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });
  }
}`,...(va=(ya=oe.parameters)==null?void 0:ya.docs)==null?void 0:va.source}}};var fa,ba,ha;re.parameters={...re.parameters,docs:{...(fa=re.parameters)==null?void 0:fa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasTodayButton: true,
    todayText: "Date du jour"
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    })[0]);
    const dropdown = await getDropdown();
    const menu = within(dropdown);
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
    const expectTodayCellFocused = () => waitFor(() => {
      const activeCell = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
      expect(activeCell).toHaveFocus();
      expect(activeCell).toHaveAttribute("aria-selected", "true");
      expect(activeCell).toHaveTextContent(String(new Date().getDate()));
    });
    await userEvent.keyboard("{Enter}");
    await expectTodayCellFocused();
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayCellFocused();
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await userEvent.click(todayButton);
    await expectTodayCellFocused();
  }
}`,...(ha=(ba=re.parameters)==null?void 0:ba.docs)==null?void 0:ha.source}}};var wa,Da,ka;de.parameters={...de.parameters,docs:{...(wa=de.parameters)==null?void 0:wa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasTodayButton: true,
    disabledDates: [new Date()]
  },
  render: buildRender([new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1), new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    })[0]);
    const dropdown = await getDropdown();
    expect(within(dropdown).getByRole("button", {
      name: "Aujourd'hui"
    })).toBeDisabled();
    const activeCell = dropdown.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(within(dropdown).getByRole("button", {
      name: "Année suivante"
    })).toHaveFocus();
    await userEvent.tab();
    expect(activeCell).toHaveFocus();
  }
}`,...(ka=(Da=de.parameters)==null?void 0:Da.docs)==null?void 0:ka.source}}};var Ba,Ra,xa;le.parameters={...le.parameters,docs:{...(Ba=le.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2026, 4, 1),
    maxDate: new Date(2026, 5, 30),
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 5), new Date(2026, 4, 12)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThan(0);
  }
}`,...(xa=(Ra=le.parameters)==null?void 0:Ra.docs)==null?void 0:xa.source}}};var Ea,Ta,Ia;ce.parameters={...ce.parameters,docs:{...(Ea=ce.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2026, 4, 12), new Date(2026, 4, 15), new Date(2026, 4, 20)],
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThanOrEqual(3);
  }
}`,...(Ia=(Ta=ce.parameters)==null?void 0:Ta.docs)==null?void 0:Ia.source}}};var Aa,Ca,Ha;ue.parameters={...ue.parameters,docs:{...(Aa=ue.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Ha=(Ca=ue.parameters)==null?void 0:Ca.docs)==null?void 0:Ha.source}}};var qa,Fa,_a;pe.parameters={...pe.parameters,docs:{...(qa=pe.parameters)==null?void 0:qa.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    const firstOpenButton = openButtons[0];
    await userEvent.click(firstOpenButton);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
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
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(firstOpenButton).toHaveFocus();
    });
  }
}`,...(_a=(Fa=pe.parameters)==null?void 0:Fa.docs)==null?void 0:_a.source}}};var Sa,Ma,Va;me.parameters={...me.parameters,docs:{...(Sa=me.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    hasAction: false,
    onValidate: fn(),
    onCancel: fn()
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [startInput, endInput] = getRangeInputs(canvasElement);
    const openButton = canvas.getByRole("button", {
      name: "Ouvrir le sélecteur de date de début"
    });
    await userEvent.click(openButton);
    let dropdown = await getDropdown();
    const getDay = (name: string) => within(dropdown).getByRole("gridcell", {
      name
    });
    await expect(getDay("dimanche 10 mai 2026")).toHaveAttribute("aria-selected", "true");
    await expect(getDay("mardi 12 mai 2026")).toHaveAttribute("data-in-range", "true");
    await userEvent.click(getDay("vendredi 15 mai 2026"));
    await expect(endInput).toHaveValue("");

    // A day before the start becomes the new start.
    await userEvent.click(getDay("mardi 5 mai 2026"));
    await expect(startInput).toHaveValue("05 / 05 / 2026");
    await userEvent.hover(getDay("vendredi 8 mai 2026"));
    await expect(getDay("jeudi 7 mai 2026")).toHaveAttribute("data-in-preview", "true");
    await expect(args.onValidate).not.toHaveBeenCalled();
    await userEvent.click(getDay("vendredi 8 mai 2026"));
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    await expect(endInput).toHaveValue("08 / 05 / 2026");
    await expect(args.onValidate).toHaveBeenCalledTimes(1);
    await expect(openButton).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", {
      name: "Ouvrir le sélecteur de date de fin"
    }));
    dropdown = await getDropdown();
    await userEvent.click(getDay("samedi 9 mai 2026"));
    await expect(startInput).toHaveValue("05 / 05 / 2026");
    await expect(endInput).toHaveValue("09 / 05 / 2026");
    await expect(args.onCancel).not.toHaveBeenCalled();
  }
}`,...(Va=(Ma=me.parameters)==null?void 0:Ma.docs)==null?void 0:Va.source}}};var Pa,La,Oa;ge.parameters={...ge.parameters,docs:{...(Pa=ge.parameters)==null?void 0:Pa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    hasAction: true,
    onValidate: fn(),
    onCancel: fn()
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [startInput, endInput] = getRangeInputs(canvasElement);

    // The dates typed before the opening are kept.
    startInput.focus();
    await userEvent.keyboard("11");
    for (const cancel of [(dropdown: HTMLElement) => userEvent.click(within(dropdown).getByRole("button", {
      name: "Annuler"
    })), () => userEvent.keyboard(TESTING_ESCAPE_KEY), () => userEvent.click(canvas.getByText(/Date sélectionnée/))]) {
      await userEvent.click(canvas.getByRole("button", {
        name: "Ouvrir le sélecteur de date de début"
      }));
      const dropdown = await getDropdown();
      await userEvent.click(within(dropdown).getByRole("gridcell", {
        name: "mercredi 13 mai 2026"
      }));
      await expect(startInput).toHaveValue("13 / 05 / 2026");
      await expect(endInput).toHaveValue("");
      await cancel(dropdown);
      await waitFor(() => expect(dropdown).not.toBeInTheDocument());
      await expect(startInput).toHaveValue("11 / 05 / 2026");
      await expect(endInput).toHaveValue("18 / 05 / 2026");
    }
    await expect(args.onCancel).toHaveBeenCalledTimes(3);
    await expect(args.onValidate).not.toHaveBeenCalled();
  }
}`,...(Oa=(La=ge.parameters)==null?void 0:La.docs)==null?void 0:Oa.source}}};const rn=["Default","UncontrolledDefaultValue","ControlledPropUpdate","ResetDates","MinWidth","Disabled","ClearsRangeOnDisable","Error","EmptyValue","WithAction","TodayButton","TodayButtonDisabled","WithMinMax","DisabledDates","Readonly","TabNavigation","WithoutAction","CanceledSelection"];export{ge as CanceledSelection,ne as ClearsRangeOnDisable,Z as ControlledPropUpdate,h as Default,te as Disabled,ce as DisabledDates,ie as EmptyValue,se as Error,ae as MinWidth,ue as Readonly,ee as ResetDates,pe as TabNavigation,re as TodayButton,de as TodayButtonDisabled,X as UncontrolledDefaultValue,oe as WithAction,le as WithMinMax,me as WithoutAction,rn as __namedExportsOrder,on as default};
