import { DynamicTabItemOption, DynamicTabProps as CoreDynamicTabProps } from '@design-system-rte/core/components/dynamic-tab/dynamic-tab.interface';
type DynamicTabCallback = "onChangeActiveTab" | "onUpdateTabs";
type __VLS_Props = Omit<CoreDynamicTabProps, "options" | "selectedTabId" | DynamicTabCallback>;
type __VLS_PublicProps = {
    "options": DynamicTabItemOption[];
    "selectedTabId"?: string;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:options": (value: DynamicTabItemOption[]) => any;
    "update:selectedTabId": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:options"?: ((value: DynamicTabItemOption[]) => any) | undefined;
    "onUpdate:selectedTabId"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    container: HTMLDivElement;
    list: HTMLUListElement;
    moreButton: HTMLButtonElement;
}, HTMLDivElement>;
export default _default;
