import { TabProps as CoreTabProps } from '@design-system-rte/core/components/tab/tab.interface';
interface TabProps extends Omit<CoreTabProps, "selectedTabId" | "disabled"> {
    ariaLabel?: string;
    ariaLabelledby?: string;
}
type __VLS_Props = TabProps;
type __VLS_PublicProps = {
    "selectedTabId"?: string;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selectedTabId": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:selectedTabId"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    container: HTMLDivElement;
}, any>;
export default _default;
