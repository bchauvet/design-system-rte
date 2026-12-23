import{T as wt,a as nt}from"./keyboard-test.constants-CjCB-RJa.js";import{d as rt,o as w,e as xt,M as St,a as Bt,n as it,b as ot,h as st,p as y,w as At,A as X,c as A,F as Z,s as qt,f as _,j as h,g as Ct}from"./iframe-DCMQJHlb.js";import{a as W}from"./log-handlers-Dec9J-2e.js";import{_ as Rt}from"./Icon-BJYYSaog.js";import{_ as Dt}from"./Tooltip-CXyVK4h8.js";import"./keyboard.constants-CQQ7178-.js";import"./preload-helper-Dp1pzeXC.js";import"./useFloatingPosition-hGRvW5YM.js";import"./dom.constants-mb_MuKEi.js";import"./useAnimatedMount-Bihu89Y6.js";import"./Overlay-AGvZiqip.js";const lt=e=>e.id??e.name,ct=e=>{if(e.length<2)return"The component requires at least 2 icon buttons.";if(e.some(a=>a.trim().length===0))return"Icon button IDs must not be empty.";if(new Set(e).size!==e.length)return"Icon button IDs must be unique."},dt=({ids:e,selectedIds:a,selectionMode:t})=>{if(new Set(a).size!==a.length)return"Selected IDs must be unique.";if(a.some(n=>!e.includes(n)))return"Selected IDs must belong to the icon button group.";if(t==="single-strict"&&a.length!==1)return"In single-strict mode, exactly one icon button must be selected.";if(t==="single"&&a.length>1)return"In single mode, at most one icon button must be selected."},ut=({isControlled:e,selectionMode:a,controlledSelection:t})=>e&&(a==="multiple"?!Array.isArray(t):t!==null&&typeof t!="string")?a==="multiple"?"In multiple mode, selectedIds must be an array.":"In single modes, selectedId must be a string or null.":void 0,mt=({ids:e,selectedIds:a,selectionMode:t})=>{const n=e.filter(r=>a.includes(r));return t==="multiple"?n:n.length>0?n.slice(0,1):t==="single-strict"?e.slice(0,1):[]},pt=({ids:e,selectedIds:a,clickedId:t,selectionMode:n})=>e.includes(t)?n==="single-strict"?[t]:n==="single"?a.includes(t)?[]:[t]:e.filter(r=>r===t?!a.includes(r):a.includes(r)):[...a],Et=({isCurrentAndLastActive:e,isDisabled:a,appearance:t})=>a?"var(--border-disabled)":e?"var(--background-default)":t==="neutral"?"var(--border-divider)":"var(--border-brand-default)",gt=({orientation:e="horizontal",...a})=>{const t=e==="vertical";return{boxSizing:"border-box",zIndex:1,alignSelf:"stretch",backgroundColor:Et(a),height:t?"1px":"auto",width:t?"auto":"1px"}};lt.__docgenInfo={exportName:"getIconButtonId",displayName:"getIconButtonId",type:2,props:[{name:"id",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"name",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};ct.__docgenInfo={exportName:"validateIconButtonConfiguration",displayName:"validateIconButtonConfiguration",type:2,props:[{name:"length",global:!1,description:"Gets the length of the array. This is a number one higher than the highest element defined in an array.",tags:[],required:!0,type:"number",declarations:[],schema:"number"},{name:"toString",global:!1,description:"Returns a string representation of an array.",tags:[],required:!0,type:"() => string",declarations:[],schema:{kind:"event",type:"(): string"}},{name:"toLocaleString",global:!1,description:"Returns a string representation of an array. The elements are converted to string using their toLocaleString methods.",tags:[],required:!0,type:"{ (): string; (locales: string | string[], options?: NumberFormatOptions & DateTimeFormatOptions): string; }",declarations:[],schema:"{ (): string; (locales: string | string[], options?: NumberFormatOptions & DateTimeFormatOptions): string; }"},{name:"concat",global:!1,description:"Combines two or more arrays.",tags:[{name:"param",text:"items Additional items to add to the end of array1."},{name:"param",text:"items Additional items to add to the end of array1."}],required:!0,type:"{ (...items: ConcatArray<string>[]): string[]; (...items: (string | ConcatArray<string>)[]): string[]; }",declarations:[],schema:"{ (...items: ConcatArray<string>[]): string[]; (...items: (string | ConcatArray<string>)[]): string[]; }"},{name:"join",global:!1,description:"Adds all the elements of an array separated by the specified separator string.",tags:[{name:"param",text:"separator A string used to separate one element of an array from the next in the resulting String. If omitted, the array elements are separated with a comma."}],required:!0,type:"(separator?: string) => string",declarations:[],schema:{kind:"event",type:"(separator?: string): string"}},{name:"slice",global:!1,description:"Returns a section of an array.",tags:[{name:"param",text:"start The beginning of the specified portion of the array."},{name:"param",text:"end The end of the specified portion of the array. This is exclusive of the element at the index 'end'."}],required:!0,type:"(start?: number, end?: number) => string[]",declarations:[],schema:{kind:"event",type:"(start?: number, end?: number): string[]"}},{name:"indexOf",global:!1,description:"Returns the index of the first occurrence of a value in an array.",tags:[{name:"param",text:"searchElement The value to locate in the array."},{name:"param",text:"fromIndex The array index at which to begin the search. If fromIndex is omitted, the search starts at index 0."}],required:!0,type:"(searchElement: string, fromIndex?: number) => number",declarations:[],schema:{kind:"event",type:"(searchElement: string, fromIndex?: number): number"}},{name:"lastIndexOf",global:!1,description:"Returns the index of the last occurrence of a specified value in an array.",tags:[{name:"param",text:"searchElement The value to locate in the array."},{name:"param",text:"fromIndex The array index at which to begin the search. If fromIndex is omitted, the search starts at the last index in the array."}],required:!0,type:"(searchElement: string, fromIndex?: number) => number",declarations:[],schema:{kind:"event",type:"(searchElement: string, fromIndex?: number): number"}},{name:"every",global:!1,description:"Determines whether all the members of an array satisfy the specified test.",tags:[{name:"param",text:`predicate A function that accepts up to three arguments. The every method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value false, or until the end of the array.`},{name:"param",text:`thisArg An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.`},{name:"param",text:`predicate A function that accepts up to three arguments. The every method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value false, or until the end of the array.`},{name:"param",text:`thisArg An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.`}],required:!0,type:"{ <S extends string>(predicate: (value: string, index: number, array: readonly string[]) => value is S, thisArg?: any): this is readonly S[]; (predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any): boolean; }",declarations:[],schema:"{ <S extends string>(predicate: (value: string, index: number, array: readonly string[]) => value is S, thisArg?: any): this is readonly S[]; (predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any): boolean; }"},{name:"some",global:!1,description:"Determines whether the specified callback function returns true for any element of an array.",tags:[{name:"param",text:`predicate A function that accepts up to three arguments. The some method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value true, or until the end of the array.`},{name:"param",text:`thisArg An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.`}],required:!0,type:"(predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any) => boolean",declarations:[],schema:{kind:"event",type:"(predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any): boolean"}},{name:"forEach",global:!1,description:"Performs the specified action for each element in an array.",tags:[{name:"param",text:"callbackfn A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array."},{name:"param",text:"thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value."}],required:!0,type:"(callbackfn: (value: string, index: number, array: readonly string[]) => void, thisArg?: any) => void",declarations:[],schema:{kind:"event",type:"(callbackfn: (value: string, index: number, array: readonly string[]) => void, thisArg?: any): void"}},{name:"map",global:!1,description:"Calls a defined callback function on each element of an array, and returns an array that contains the results.",tags:[{name:"param",text:"callbackfn A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array."},{name:"param",text:"thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value."}],required:!0,type:"<U>(callbackfn: (value: string, index: number, array: readonly string[]) => U, thisArg?: any) => U[]",declarations:[],schema:{kind:"event",type:"<U>(callbackfn: (value: string, index: number, array: readonly string[]) => U, thisArg?: any): U[]"}},{name:"filter",global:!1,description:"Returns the elements of an array that meet the condition specified in a callback function.",tags:[{name:"param",text:"predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array."},{name:"param",text:"thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value."},{name:"param",text:"predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array."},{name:"param",text:"thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value."}],required:!0,type:"{ <S extends string>(predicate: (value: string, index: number, array: readonly string[]) => value is S, thisArg?: any): S[]; (predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any): string[]; }",declarations:[],schema:"{ <S extends string>(predicate: (value: string, index: number, array: readonly string[]) => value is S, thisArg?: any): S[]; (predicate: (value: string, index: number, array: readonly string[]) => unknown, thisArg?: any): string[]; }"},{name:"reduce",global:!1,description:"Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.",tags:[{name:"param",text:"callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array."},{name:"param",text:"initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value."},{name:"param",text:"callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array."},{name:"param",text:"initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value."}],required:!0,type:"{ (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string): string; (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string, initialValue: string): string; <U>(callbackfn: (previousValue: U, curr...",declarations:[],schema:"{ (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string): string; (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string, initialValue: string): string; <U>(callbackfn: (previousValue: U, curr..."},{name:"reduceRight",global:!1,description:"Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.",tags:[{name:"param",text:"callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array."},{name:"param",text:"initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value."},{name:"param",text:"callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array."},{name:"param",text:"initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value."}],required:!0,type:"{ (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string): string; (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string, initialValue: string): string; <U>(callbackfn: (previousValue: U, curr...",declarations:[],schema:"{ (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string): string; (callbackfn: (previousValue: string, currentValue: string, currentIndex: number, array: readonly string[]) => string, initialValue: string): string; <U>(callbackfn: (previousValue: U, curr..."},{name:"find",global:!1,description:`Returns the value of the first element in the array where predicate is true, and undefined
otherwise.`,tags:[{name:"param",text:`predicate find calls predicate once for each element of the array, in ascending
order, until it finds one where predicate returns true. If such an element is found, find
immediately returns that element value. Otherwise, find returns undefined.`},{name:"param",text:`thisArg If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.`}],required:!0,type:"{ <S extends string>(predicate: (value: string, index: number, obj: readonly string[]) => value is S, thisArg?: any): S; (predicate: (value: string, index: number, obj: readonly string[]) => unknown, thisArg?: any): string; }",declarations:[],schema:"{ <S extends string>(predicate: (value: string, index: number, obj: readonly string[]) => value is S, thisArg?: any): S; (predicate: (value: string, index: number, obj: readonly string[]) => unknown, thisArg?: any): string; }"},{name:"findIndex",global:!1,description:`Returns the index of the first element in the array where predicate is true, and -1
otherwise.`,tags:[{name:"param",text:`predicate find calls predicate once for each element of the array, in ascending
order, until it finds one where predicate returns true. If such an element is found,
findIndex immediately returns that element index. Otherwise, findIndex returns -1.`},{name:"param",text:`thisArg If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.`}],required:!0,type:"(predicate: (value: string, index: number, obj: readonly string[]) => unknown, thisArg?: any) => number",declarations:[],schema:{kind:"event",type:"(predicate: (value: string, index: number, obj: readonly string[]) => unknown, thisArg?: any): number"}},{name:"entries",global:!1,description:"Returns an iterable of key, value pairs for every entry in the array",tags:[],required:!0,type:"() => ArrayIterator<[number, string]>",declarations:[],schema:{kind:"event",type:"(): ArrayIterator<[number, string]>"}},{name:"keys",global:!1,description:"Returns an iterable of keys in the array",tags:[],required:!0,type:"() => ArrayIterator<number>",declarations:[],schema:{kind:"event",type:"(): ArrayIterator<number>"}},{name:"values",global:!1,description:"Returns an iterable of values in the array",tags:[],required:!0,type:"() => ArrayIterator<string>",declarations:[],schema:{kind:"event",type:"(): ArrayIterator<string>"}},{name:"includes",global:!1,description:"Determines whether an array includes a certain element, returning true or false as appropriate.",tags:[{name:"param",text:"searchElement The element to search for."},{name:"param",text:"fromIndex The position in this array at which to begin searching for searchElement."}],required:!0,type:"(searchElement: string, fromIndex?: number) => boolean",declarations:[],schema:{kind:"event",type:"(searchElement: string, fromIndex?: number): boolean"}},{name:"flatMap",global:!1,description:`Calls a defined callback function on each element of an array. Then, flattens the result into
a new array.
This is identical to a map followed by flat with depth 1.`,tags:[{name:"param",text:`callback A function that accepts up to three arguments. The flatMap method calls the
callback function one time for each element in the array.`},{name:"param",text:`thisArg An object to which the this keyword can refer in the callback function. If
thisArg is omitted, undefined is used as the this value.`}],required:!0,type:"<U, This = undefined>(callback: (this: This, value: string, index: number, array: string[]) => U | readonly U[], thisArg?: This) => U[]",declarations:[],schema:{kind:"event",type:"<U, This = undefined>(callback: (this: This, value: string, index: number, array: string[]) => U | readonly U[], thisArg?: This): U[]"}},{name:"flat",global:!1,description:`Returns a new array with all sub-array elements concatenated into it recursively up to the
specified depth.`,tags:[{name:"param",text:"depth The maximum recursion depth"}],required:!0,type:"<A, D extends number = 1>(this: A, depth?: D) => FlatArray<A, D>[]",declarations:[],schema:{kind:"event",type:"<A, D extends number = 1>(this: A, depth?: D): FlatArray<A, D>[]"}},{name:"__@iterator@37850",global:!1,description:"Iterator of values in the array.",tags:[],required:!0,type:"() => ArrayIterator<string>",declarations:[],schema:{kind:"event",type:"(): ArrayIterator<string>"}},{name:"__@unscopables@67722",global:!1,description:`Is an object whose properties have the value 'true'
when they will be absent when used in a 'with' statement.`,tags:[],required:!0,type:"{ readonly [x: number]: boolean; readonly length?: boolean; toString?: boolean; toLocaleString?: boolean; concat?: boolean; join?: boolean; slice?: boolean; indexOf?: boolean; lastIndexOf?: boolean; every?: boolean; ... 15 more ...; readonly [Symbol.unscopables]?: boolean; }",declarations:[],schema:"{ readonly [x: number]: boolean; readonly length?: boolean; toString?: boolean; toLocaleString?: boolean; concat?: boolean; join?: boolean; slice?: boolean; indexOf?: boolean; lastIndexOf?: boolean; every?: boolean; ... 15 more ...; readonly [Symbol.unscopables]?: boolean; }"}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};dt.__docgenInfo={exportName:"validateIconButtonSelection",displayName:"validateIconButtonSelection",type:2,props:[{name:"ids",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"selectedIds",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:"IconButtonGroupSelectionMode",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};ut.__docgenInfo={exportName:"validateSelectionShape",displayName:"validateSelectionShape",type:2,props:[{name:"isControlled",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:'"multiple" | "single" | "single-strict"',declarations:[],schema:{kind:"enum",type:'"multiple" | "single" | "single-strict"',schema:['"multiple"','"single"','"single-strict"']}},{name:"controlledSelection",global:!1,description:"",tags:[],required:!0,type:"string | readonly string[]",declarations:[],schema:{kind:"enum",type:"string | readonly string[]",schema:["string",{kind:"array",type:"readonly string[]"}]}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};mt.__docgenInfo={exportName:"normalizeIconButtonSelection",displayName:"normalizeIconButtonSelection",type:2,props:[{name:"ids",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"selectedIds",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:"IconButtonGroupSelectionMode",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};pt.__docgenInfo={exportName:"computeNextIconButtonSelection",displayName:"computeNextIconButtonSelection",type:2,props:[{name:"ids",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"selectedIds",global:!1,description:"",tags:[],required:!0,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"clickedId",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:"IconButtonGroupSelectionMode",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};gt.__docgenInfo={exportName:"computedDividerStyle",displayName:"computedDividerStyle",type:2,props:[{name:"isCurrentAndLastActive",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:'"neutral" | "brand"',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:'"horizontal" | "vertical"',declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/core/components/icon-button-group/icon-button-group.utils.ts"};const ht={"rte-icon-button-group":"_rte-icon-button-group_dpytw_1","rte-icon-button-group__item":"_rte-icon-button-group__item_dpytw_33"},Tt=["data-compact-spacing","data-first","data-last","data-orientation","aria-label","aria-pressed","disabled","data-active","data-appearance","data-is-all-disabled"],yt=rt({__name:"IconButtonGroupItem",props:{name:{},label:{},appearance:{},orientation:{},tooltipPosition:{},isActive:{type:Boolean},isFirst:{type:Boolean},isLast:{type:Boolean},isCompact:{type:Boolean},isDisabled:{type:Boolean},isGroupDisabled:{type:Boolean}},emits:["click"],setup(e,{emit:a}){const t=a;return(n,r)=>(w(),xt(Dt,{label:e.label,"should-focus-trigger":!1,"prevent-opening":e.isDisabled,position:e.tooltipPosition},{default:St(()=>[Bt("button",{class:it(ot(ht)["rte-icon-button-group__item"]),type:"button","data-compact-spacing":e.isCompact,"data-first":e.isFirst,"data-last":e.isLast,"data-orientation":e.orientation,"aria-label":e.label,"aria-pressed":e.isActive,disabled:e.isDisabled,"data-active":e.isActive,"data-appearance":e.appearance,"data-is-all-disabled":e.isGroupDisabled,onClick:r[0]||(r[0]=c=>t("click"))},[st(Rt,{name:e.name,size:e.isCompact?20:24,appearance:e.isActive?"filled":"outlined"},null,8,["name","size","appearance"])],10,Tt)]),_:1},8,["label","prevent-opening","position"]))}});yt.__docgenInfo={exportName:"default",displayName:"IconButtonGroupItem",type:1,props:[{name:"name",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"label",global:!1,description:"",tags:[],required:!0,type:"string",declarations:[],schema:"string"},{name:"appearance",global:!1,description:"",tags:[],required:!0,type:'"neutral" | "brand"',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"orientation",global:!1,description:"",tags:[],required:!0,type:'"horizontal" | "vertical"',declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}},{name:"tooltipPosition",global:!1,description:"",tags:[],required:!0,type:"Position",declarations:[],schema:{kind:"enum",type:"Position",schema:['"top"','"right"','"auto"','"bottom"','"left"']}},{name:"isActive",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isFirst",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isLast",global:!1,description:"",tags:[],required:!0,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isGroupDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"click",description:"",tags:[],type:"[]",signature:'(event: "click"): void',declarations:[],schema:[]}],slots:[],exposed:[{name:"name",type:"string",description:"",declarations:[],schema:"string"},{name:"isCompact",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:'"neutral" | "brand"',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"label",type:"string",description:"",declarations:[],schema:"string"},{name:"orientation",type:'"horizontal" | "vertical"',description:"",declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}},{name:"isDisabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"tooltipPosition",type:"Position",description:"",declarations:[],schema:{kind:"enum",type:"Position",schema:['"top"','"right"','"auto"','"bottom"','"left"']}},{name:"isActive",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isLast",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isFirst",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"isGroupDisabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonGroup/iconButtonGroupItem/IconButtonGroupItem.vue"};const Vt=["data-is-disabled","data-orientation","data-compact-spacing","data-appearance","aria-label"],b=rt({__name:"IconButtonGroup",props:{iconButtons:{},selectionMode:{},selectedId:{},defaultSelectedId:{},selectedIds:{},defaultSelectedIds:{},isDisabled:{type:Boolean},orientation:{default:"horizontal"},tooltipPosition:{default:"top"},isCompact:{type:Boolean},appearance:{default:"brand"},ariaLabel:{}},emits:["update:selectedId","update:selectedIds"],setup(e,{emit:a}){const t=a,n=h(()=>e.selectionMode==="multiple"),r=h(()=>e.iconButtons.map(lt)),c=h(()=>n.value?e.selectedIds:e.selectedId),m=h(()=>n.value?e.defaultSelectedIds:e.defaultSelectedId),p=h(()=>c.value!==void 0);function f(s){return s==null?[]:typeof s=="string"?[s]:s}const j=y(f(m.value)),Q=h(()=>mt({ids:r.value,selectedIds:j.value,selectionMode:e.selectionMode}));At([r,()=>e.selectionMode],()=>{p.value||(j.value=Q.value)},{immediate:!0});const k=h(()=>p.value?f(c.value):Q.value),H=h(()=>ct(r.value)??ut({isControlled:p.value,selectionMode:e.selectionMode,controlledSelection:c.value})??dt({ids:r.value,selectedIds:k.value,selectionMode:e.selectionMode}));X(()=>{p.value&&m.value!==void 0&&W("IconButtonGroup",n.value?"Use selectedIds or defaultSelectedIds, not both. selectedIds takes precedence.":"Use selectedId or defaultSelectedId, not both. selectedId takes precedence.")}),X(()=>{var s;H.value?W("IconButtonGroup",H.value):(s=e.ariaLabel)!=null&&s.trim()||W("IconButtonGroup","Missing required aria-label for accessibility.")});const vt=h(()=>e.orientation==="vertical"&&e.tooltipPosition==="auto"?"left":e.tooltipPosition);function K(s){return k.value.includes(r.value[s])}function It(s){return gt({isCurrentAndLastActive:K(s)&&K(s+1),isDisabled:e.isDisabled,appearance:e.appearance,orientation:e.orientation})}function kt(s){const I=pt({ids:r.value,selectedIds:k.value,clickedId:s,selectionMode:e.selectionMode});I.length===k.value.length&&I.every(g=>k.value.includes(g))||(p.value||(j.value=I),n.value?t("update:selectedIds",I):t("update:selectedId",I[0]??null))}return(s,I)=>H.value?_("",!0):(w(),A("div",{key:0,class:it(ot(ht)["rte-icon-button-group"]),role:"group","data-is-disabled":e.isDisabled,"data-orientation":e.orientation,"data-compact-spacing":e.isCompact,"data-appearance":e.appearance,"aria-label":e.ariaLabel},[(w(!0),A(Z,null,qt(e.iconButtons,(B,g)=>(w(),A(Z,{key:r.value[g]},[st(yt,{name:B.name,label:B.label,appearance:e.appearance,orientation:e.orientation,"tooltip-position":vt.value,"is-active":K(g),"is-first":g===0,"is-last":g===e.iconButtons.length-1,"is-compact":e.isCompact,"is-disabled":B.isDisabled||e.isDisabled,"is-group-disabled":e.isDisabled,onClick:Mt=>kt(r.value[g])},null,8,["name","label","appearance","orientation","tooltip-position","is-active","is-first","is-last","is-compact","is-disabled","is-group-disabled","onClick"]),g<e.iconButtons.length-1?(w(),A("div",{key:0,style:Ct(It(g))},null,4)):_("",!0)],64))),128))],10,Vt))}});b.__docgenInfo={exportName:"default",displayName:"IconButtonGroup",type:1,props:[{name:"iconButtons",global:!1,description:"",tags:[],required:!0,type:"IconButtonItem[]",declarations:[],schema:{kind:"array",type:"IconButtonItem[]"}},{name:"selectionMode",global:!1,description:"",tags:[],required:!0,type:"IconButtonGroupSelectionMode",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}},{name:"selectedId",global:!1,description:"Selected button in the single modes, to bind with `v-model:selected-id`.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"defaultSelectedId",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"selectedIds",global:!1,description:"Selected buttons in the multiple mode, to bind with `v-model:selected-ids`.",tags:[],required:!1,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"defaultSelectedIds",global:!1,description:"",tags:[],required:!1,type:"readonly string[]",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"isDisabled",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"orientation",global:!1,description:"",tags:[],required:!1,type:'"horizontal" | "vertical"',declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']},default:'"horizontal"'},{name:"tooltipPosition",global:!1,description:"",tags:[],required:!1,type:"Position",declarations:[],schema:{kind:"enum",type:"Position",schema:['"top"','"right"','"auto"','"bottom"','"left"']},default:'"top"'},{name:"isCompact",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",global:!1,description:"",tags:[],required:!1,type:'"neutral" | "brand"',declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']},default:'"brand"'},{name:"ariaLabel",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:selectedId",description:"",tags:[],type:"[selectedId: string]",signature:'(event: "update:selectedId", selectedId: string): void',declarations:[],schema:["string"]},{name:"update:selectedIds",description:"",tags:[],type:"[selectedIds: string[]]",signature:'(event: "update:selectedIds", selectedIds: string[]): void',declarations:[],schema:[{kind:"array",type:"string[]"}]}],slots:[],exposed:[{name:"isCompact",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"appearance",type:'"neutral" | "brand"',description:"",declarations:[],schema:{kind:"enum",type:'"neutral" | "brand"',schema:['"neutral"','"brand"']}},{name:"iconButtons",type:"IconButtonItem[]",description:"",declarations:[],schema:{kind:"array",type:"IconButtonItem[]"}},{name:"ariaLabel",type:"string",description:"",declarations:[],schema:"string"},{name:"orientation",type:'"horizontal" | "vertical"',description:"",declarations:[],schema:{kind:"enum",type:'"horizontal" | "vertical"',schema:['"horizontal"','"vertical"']}},{name:"selectionMode",type:"IconButtonGroupSelectionMode",description:"",declarations:[],schema:{kind:"enum",type:"IconButtonGroupSelectionMode",schema:['"multiple"','"single"','"single-strict"']}},{name:"selectedId",type:"string",description:"Selected button in the single modes, to bind with `v-model:selected-id`.",declarations:[],schema:"string"},{name:"defaultSelectedId",type:"string",description:"",declarations:[],schema:"string"},{name:"selectedIds",type:"readonly string[]",description:"Selected buttons in the multiple mode, to bind with `v-model:selected-ids`.",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"defaultSelectedIds",type:"readonly string[]",description:"",declarations:[],schema:{kind:"array",type:"readonly string[]"}},{name:"isDisabled",type:"boolean",description:"",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"tooltipPosition",type:"Position",description:"",declarations:[],schema:{kind:"enum",type:"Position",schema:['"top"','"right"','"auto"','"bottom"','"left"']}}],sourceFiles:"/home/runner/work/design-system-rte/design-system-rte/packages/vue/src/components/iconButtonGroup/IconButtonGroup.vue"};const{expect:i,fn:$,userEvent:o,within:u}=__STORYBOOK_MODULE_TEST__,$t={title:"Composants/IconButtonGroup/IconButtonGroup",component:b,tags:["autodocs"],argTypes:{selectionMode:{control:{type:"radio"},options:["single","single-strict","multiple"]},isDisabled:{control:{type:"boolean"}},isCompact:{control:{type:"boolean"}},appearance:{control:{type:"radio"},options:["brand","neutral"]}}},bt=[{name:"format-align-left",label:"Align Left"},{name:"format-align-center",label:"Align Center"},{name:"format-align-right",label:"Align Right"},{name:"format-align-justify",label:"Align Justify"}],Gt=[{name:"visibility-show",label:"Read only"},{name:"edit",label:"Edit"}],S=[{name:"mic",label:"Microphone"},{name:"volume-up",label:"Volume"},{name:"video-camera",label:"Video Camera"}],d=e=>u(u(e).getByRole("group")).queryAllByRole("button",{pressed:!0}).map(a=>a.getAttribute("aria-label")),l={args:{iconButtons:Gt,selectionMode:"single",isDisabled:!1,isCompact:!1,appearance:"brand",ariaLabel:"Icon selection",defaultSelectedId:"visibility-show","onUpdate:selectedId":$(),"onUpdate:selectedIds":$()}},v={args:{...l.args,iconButtons:bt,selectionMode:"single-strict",defaultSelectedId:"format-align-left"}},x={args:{...l.args,iconButtons:S,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["mic"]}},q={args:{...l.args,isDisabled:!0},play:async({canvasElement:e,args:a})=>{for(const t of u(e).getAllByRole("button"))await i(t).toBeDisabled(),await o.click(t);await i(a["onUpdate:selectedId"]).not.toHaveBeenCalled()}},Y=(e,a)=>({args:{...v.args,iconButtons:bt.map((t,n)=>({...t,isDisabled:n%2===1})),...e},play:async({canvasElement:t})=>{const n=u(t);await i(n.getByRole("button",{name:"Align Center"})).toBeDisabled(),n.getByRole("button",{name:"Align Left"}).focus(),await o.tab(),await i(n.getByRole("button",{name:"Align Right"})).toHaveFocus(),await o.keyboard(nt),await i(d(t)).toEqual(a)}}),C=Y({selectionMode:"single"},["Align Right"]),R=Y({},["Align Right"]),D=Y({selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["format-align-left"]},["Align Left","Align Right"]),E={args:{...l.args,orientation:"vertical",tooltipPosition:"left"}},T={args:{...l.args,appearance:"neutral"}},V={args:{...l.args,isCompact:!0}},G={args:{...v.args},render:e=>({components:{IconButtonGroup:b},setup:()=>({args:e}),template:`
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        <template v-for="orientation in ['horizontal', 'vertical']" :key="orientation">
          <div v-for="isCompact in [false, true]" :key="isCompact" style="display: flex; height: 240px">
            <IconButtonGroup
              v-bind="args"
              :orientation="orientation"
              :is-compact="isCompact"
              :aria-label="orientation + (isCompact ? ' compact' : ' standard')"
            />
          </div>
        </template>
      </div>
    `}),play:async({canvasElement:e})=>{const a=u(e);for(const t of["horizontal","vertical"])for(const[n,r]of[["standard",40],["compact",32]]){const c=a.getByRole("group",{name:`${t} ${n}`}),{width:m,height:p}=c.getBoundingClientRect(),f=r*4+3;await i([m,p]).toEqual(t==="horizontal"?[f,r]:[r,f])}}};async function J(e,a){const t=console.warn,n=$();console.warn=n;try{await e(),await i(n).toHaveBeenCalledWith(`[IconButtonGroup] ${a}`)}finally{console.warn=t}}const M={tags:["!autodocs"],args:{...l.args},render:e=>({components:{IconButtonGroup:b},setup:()=>({args:e,ariaLabel:y(e.ariaLabel)}),template:`
      <button type="button" @click="ariaLabel = undefined">Remove group label</button>
      <IconButtonGroup v-bind="args" :aria-label="ariaLabel" />
    `}),play:async({canvasElement:e})=>{const a=u(e);await J(()=>o.click(a.getByRole("button",{name:"Remove group label"})),"Missing required aria-label for accessibility."),await i(a.getByRole("group")).not.toHaveAttribute("aria-label")}},P={tags:["!autodocs"],args:{...v.args},play:async({canvasElement:e})=>{const a=u(e).getAllByRole("button");a[0].focus(),await o.tab(),await i(a[1]).toHaveFocus(),await o.keyboard(wt),await i(d(e)).toEqual(["Align Center"]),await o.keyboard(nt),await i(d(e)).toEqual(["Align Center"])}},ft=e=>({tags:["!autodocs"],args:{...l.args,defaultSelectedId:void 0,iconButtons:S},render:a=>({components:{IconButtonGroup:b},setup:()=>{const t=y("mic"),n=y(["mic"]);return{args:a,selectedId:t,selectedIds:n,getProps:c=>{const m=e?["selectedId","selectedIds"]:["defaultSelectedId","defaultSelectedIds"];return c==="multiple"?{[m[1]]:n.value}:{[m[0]]:t.value}},isControlled:e}},template:`
      <IconButtonGroup
        v-for="mode in ['single', 'single-strict', 'multiple']"
        :key="mode"
        v-bind="{ ...args, ...getProps(mode) }"
        :selection-mode="mode"
        :aria-label="mode"
        @update:selected-id="(id) => isControlled && (selectedId = id)"
        @update:selected-ids="(ids) => isControlled && (selectedIds = ids)"
      />
    `}),play:async({canvasElement:a,args:t})=>{const n=c=>u(u(a).getByRole("group",{name:c})).getAllByRole("button"),r=async(c,m)=>{const p=n(c).map(f=>f.getAttribute("aria-pressed")==="true");await i(p).toEqual(m)};await o.click(n("single")[0]),await r("single",[!1,!1,!1]),await i(t["onUpdate:selectedId"]).toHaveBeenLastCalledWith(null),await o.click(n("single")[1]),await r("single",[!1,!0,!1]),await i(t["onUpdate:selectedId"]).toHaveBeenLastCalledWith("volume-up"),await o.click(n("single-strict")[2]),await o.click(n("single-strict")[2]),await r("single-strict",[!1,!1,!0]),await i(t["onUpdate:selectedId"]).toHaveBeenCalledTimes(3),await o.click(n("multiple")[2]),await r("multiple",[!0,!1,!0]),await i(t["onUpdate:selectedIds"]).toHaveBeenLastCalledWith(["mic","video-camera"]),await o.click(n("multiple")[0]),await r("multiple",[!1,!1,!0])}}),U={args:{...l.args,defaultSelectedId:void 0,selectedId:"visibility-show"},render:e=>({components:{IconButtonGroup:b},setup:()=>({args:e,selectedId:y(e.selectedId)}),template:'<IconButtonGroup v-bind="args" v-model:selected-id="selectedId" />'})},z={args:{...l.args}},L=ft(!0),N=ft(!1),F={tags:["!autodocs"],args:{...x.args},render:e=>({components:{IconButtonGroup:b},setup:()=>({args:e,buttons:y(S),mode:y("multiple"),mediaButtons:S}),template:`
      <IconButtonGroup v-bind="args" :icon-buttons="buttons" :selection-mode="mode" />
      <button type="button" @click="buttons = [...buttons].reverse()">Reverse items</button>
      <button type="button" @click="buttons = buttons.slice(1)">Remove first</button>
      <button type="button" @click="buttons = []">Clear items</button>
      <button type="button" @click="buttons = mediaButtons">Restore items</button>
      <button type="button" @click="mode = 'single-strict'">Use strict mode</button>
    `}),play:async({canvasElement:e,args:a})=>{const t=u(e),n=r=>o.click(t.getByRole("button",{name:r}));await n("Volume"),await i(d(e)).toEqual(["Microphone","Volume"]),await n("Reverse items"),await i(d(e)).toEqual(["Volume","Microphone"]),await n("Restore items"),await n("Remove first"),await i(d(e)).toEqual(["Volume"]),await n("Restore items"),await i(d(e)).toEqual(["Volume"]),await J(()=>n("Clear items"),"The component requires at least 2 icon buttons."),await i(t.queryByRole("group")).not.toBeInTheDocument(),await n("Restore items"),await i(d(e)).toEqual([]),await n("Use strict mode"),await i(d(e)).toEqual(["Microphone"]),await i(a["onUpdate:selectedIds"]).toHaveBeenCalledOnce()}},O={tags:["!autodocs"],args:{...l.args,iconButtons:S,defaultSelectedId:void 0,selectedId:"mic"},render:e=>({components:{IconButtonGroup:b},setup:()=>({args:e,selectedId:y("mic")}),template:`
      <IconButtonGroup v-bind="args" :selected-id="selectedId" />
      <button type="button" @click="selectedId = 'volume-up'">Select volume</button>
      <button type="button" @click="selectedId = 'unknown'">Select unknown</button>
    `}),play:async({canvasElement:e,args:a})=>{const t=u(e);await o.click(t.getByRole("button",{name:"Volume"})),await i(a["onUpdate:selectedId"]).toHaveBeenCalledWith("volume-up"),await i(d(e)).toEqual(["Microphone"]),await o.click(t.getByRole("button",{name:"Select volume"})),await i(d(e)).toEqual(["Volume"]),await J(()=>o.click(t.getByRole("button",{name:"Select unknown"})),"Selected IDs must belong to the icon button group."),await i(t.queryByRole("group")).not.toBeInTheDocument()}};var ee,te,ae;l.parameters={...l.parameters,docs:{...(ee=l.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    iconButtons: viewButtons,
    selectionMode: "single",
    isDisabled: false,
    isCompact: false,
    appearance: "brand",
    ariaLabel: "Icon selection",
    defaultSelectedId: "visibility-show",
    "onUpdate:selectedId": fn(),
    "onUpdate:selectedIds": fn()
  }
}`,...(ae=(te=l.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var ne,re,ie;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: alignButtons,
    selectionMode: "single-strict",
    defaultSelectedId: "format-align-left"
  }
}`,...(ie=(re=v.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var oe,se,le;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: mediaButtons,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["mic"]
  }
}`,...(le=(se=x.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};var ce,de,ue;q.parameters={...q.parameters,docs:{...(ce=q.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    for (const button of within(canvasElement).getAllByRole("button")) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
    }
    await expect(args["onUpdate:selectedId"]).not.toHaveBeenCalled();
  }
}`,...(ue=(de=q.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};var me,pe,ge;C.parameters={...C.parameters,docs:{...(me=C.parameters)==null?void 0:me.docs,source:{originalSource:`getPartiallyDisabledStory({
  selectionMode: "single"
}, ["Align Right"])`,...(ge=(pe=C.parameters)==null?void 0:pe.docs)==null?void 0:ge.source}}};var he,ye,be;R.parameters={...R.parameters,docs:{...(he=R.parameters)==null?void 0:he.docs,source:{originalSource:'getPartiallyDisabledStory({}, ["Align Right"])',...(be=(ye=R.parameters)==null?void 0:ye.docs)==null?void 0:be.source}}};var fe,ve,Ie;D.parameters={...D.parameters,docs:{...(fe=D.parameters)==null?void 0:fe.docs,source:{originalSource:`getPartiallyDisabledStory({
  selectionMode: "multiple",
  defaultSelectedId: undefined,
  defaultSelectedIds: ["format-align-left"]
}, ["Align Left", "Align Right"])`,...(Ie=(ve=D.parameters)==null?void 0:ve.docs)==null?void 0:Ie.source}}};var ke,we,xe;E.parameters={...E.parameters,docs:{...(ke=E.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: "vertical",
    tooltipPosition: "left"
  }
}`,...(xe=(we=E.parameters)==null?void 0:we.docs)==null?void 0:xe.source}}};var Se,Be,Ae;T.parameters={...T.parameters,docs:{...(Se=T.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  }
}`,...(Ae=(Be=T.parameters)==null?void 0:Be.docs)==null?void 0:Ae.source}}};var qe,Ce,Re;V.parameters={...V.parameters,docs:{...(qe=V.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(Re=(Ce=V.parameters)==null?void 0:Ce.docs)==null?void 0:Re.source}}};var De,Ee,Te;G.parameters={...G.parameters,docs:{...(De=G.parameters)==null?void 0:De.docs,source:{originalSource:`{
  args: {
    ...SingleStrict.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        <template v-for="orientation in ['horizontal', 'vertical']" :key="orientation">
          <div v-for="isCompact in [false, true]" :key="isCompact" style="display: flex; height: 240px">
            <IconButtonGroup
              v-bind="args"
              :orientation="orientation"
              :is-compact="isCompact"
              :aria-label="orientation + (isCompact ? ' compact' : ' standard')"
            />
          </div>
        </template>
      </div>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const orientation of ["horizontal", "vertical"]) {
      for (const [variant, itemSize] of [["standard", 40] as const, ["compact", 32] as const]) {
        const group = canvas.getByRole("group", {
          name: \`\${orientation} \${variant}\`
        });
        const {
          width,
          height
        } = group.getBoundingClientRect();
        const length = itemSize * 4 + 3;
        await expect([width, height]).toEqual(orientation === "horizontal" ? [length, itemSize] : [itemSize, length]);
      }
    }
  }
}`,...(Te=(Ee=G.parameters)==null?void 0:Ee.docs)==null?void 0:Te.source}}};var Ve,Ge,Me;M.parameters={...M.parameters,docs:{...(Ve=M.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      ariaLabel: ref(args.ariaLabel)
    }),
    template: \`
      <button type="button" @click="ariaLabel = undefined">Remove group label</button>
      <IconButtonGroup v-bind="args" :aria-label="ariaLabel" />
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expectWarningDuring(() => userEvent.click(canvas.getByRole("button", {
      name: "Remove group label"
    })), "Missing required aria-label for accessibility.");
    await expect(canvas.getByRole("group")).not.toHaveAttribute("aria-label");
  }
}`,...(Me=(Ge=M.parameters)==null?void 0:Ge.docs)==null?void 0:Me.source}}};var Pe,Ue,ze;P.parameters={...P.parameters,docs:{...(Pe=P.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...SingleStrict.args
  },
  play: async ({
    canvasElement
  }) => {
    const buttons = within(canvasElement).getAllByRole("button");
    buttons[0].focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
  }
}`,...(ze=(Ue=P.parameters)==null?void 0:Ue.docs)==null?void 0:ze.source}}};var Le,Ne,Fe;U.parameters={...U.parameters,docs:{...(Le=U.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    defaultSelectedId: undefined,
    selectedId: "visibility-show"
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      selectedId: ref(args.selectedId)
    }),
    template: \`<IconButtonGroup v-bind="args" v-model:selected-id="selectedId" />\`
  })
}`,...(Fe=(Ne=U.parameters)==null?void 0:Ne.docs)==null?void 0:Fe.source}}};var Oe,je,He;z.parameters={...z.parameters,docs:{...(Oe=z.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  args: {
    ...Default.args
  }
}`,...(He=(je=z.parameters)==null?void 0:je.docs)==null?void 0:He.source}}};var Ke,We,$e;L.parameters={...L.parameters,docs:{...(Ke=L.parameters)==null?void 0:Ke.docs,source:{originalSource:"getSelectionStory(true)",...($e=(We=L.parameters)==null?void 0:We.docs)==null?void 0:$e.source}}};var Ye,Je,Qe;N.parameters={...N.parameters,docs:{...(Ye=N.parameters)==null?void 0:Ye.docs,source:{originalSource:"getSelectionStory(false)",...(Qe=(Je=N.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Xe,Ze,_e;F.parameters={...F.parameters,docs:{...(Xe=F.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Multiple.args
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      buttons: ref(mediaButtons),
      mode: ref("multiple"),
      mediaButtons
    }),
    template: \`
      <IconButtonGroup v-bind="args" :icon-buttons="buttons" :selection-mode="mode" />
      <button type="button" @click="buttons = [...buttons].reverse()">Reverse items</button>
      <button type="button" @click="buttons = buttons.slice(1)">Remove first</button>
      <button type="button" @click="buttons = []">Clear items</button>
      <button type="button" @click="buttons = mediaButtons">Restore items</button>
      <button type="button" @click="mode = 'single-strict'">Use strict mode</button>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const click = (name: string) => userEvent.click(canvas.getByRole("button", {
      name
    }));
    await click("Volume");
    await expect(getPressed(canvasElement)).toEqual(["Microphone", "Volume"]);
    await click("Reverse items");
    await expect(getPressed(canvasElement)).toEqual(["Volume", "Microphone"]);
    await click("Restore items");
    await click("Remove first");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await expectWarningDuring(() => click("Clear items"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual([]);
    await click("Use strict mode");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);
    await expect(args["onUpdate:selectedIds"]).toHaveBeenCalledOnce();
  }
}`,...(_e=(Ze=F.parameters)==null?void 0:Ze.docs)==null?void 0:_e.source}}};var et,tt,at;O.parameters={...O.parameters,docs:{...(et=O.parameters)==null?void 0:et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    iconButtons: mediaButtons,
    defaultSelectedId: undefined,
    selectedId: "mic"
  },
  render: args => ({
    components: {
      IconButtonGroup
    },
    setup: () => ({
      args,
      selectedId: ref<string | null>("mic")
    }),
    template: \`
      <IconButtonGroup v-bind="args" :selected-id="selectedId" />
      <button type="button" @click="selectedId = 'volume-up'">Select volume</button>
      <button type="button" @click="selectedId = 'unknown'">Select unknown</button>
    \`
  }),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    // The parent does not follow the event: nothing changes.
    await userEvent.click(canvas.getByRole("button", {
      name: "Volume"
    }));
    await expect(args["onUpdate:selectedId"]).toHaveBeenCalledWith("volume-up");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);
    await userEvent.click(canvas.getByRole("button", {
      name: "Select volume"
    }));
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await expectWarningDuring(() => userEvent.click(canvas.getByRole("button", {
      name: "Select unknown"
    })), "Selected IDs must belong to the icon button group.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
  }
}`,...(at=(tt=O.parameters)==null?void 0:tt.docs)==null?void 0:at.source}}};const Yt=["Default","SingleStrict","Multiple","Disabled","PartiallyDisabled","PartiallyDisabledSingleStrict","PartiallyDisabledMultiple","Vertical","Neutral","Compact","LayoutVariants","MissingGroupLabel","KeyboardInteraction","Controlled","Uncontrolled","ControlledKeyboardInteraction","UncontrolledKeyboardInteraction","ListUpdates","ControlledUpdates"];export{V as Compact,U as Controlled,L as ControlledKeyboardInteraction,O as ControlledUpdates,l as Default,q as Disabled,P as KeyboardInteraction,G as LayoutVariants,F as ListUpdates,M as MissingGroupLabel,x as Multiple,T as Neutral,C as PartiallyDisabled,D as PartiallyDisabledMultiple,R as PartiallyDisabledSingleStrict,v as SingleStrict,z as Uncontrolled,N as UncontrolledKeyboardInteraction,E as Vertical,Yt as __namedExportsOrder,$t as default};
