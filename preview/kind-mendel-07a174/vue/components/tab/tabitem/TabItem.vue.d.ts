import { TabItemProps as CoreTabItemProps } from '@design-system-rte/core/components/tab/tab.interface';
interface TabItemProps extends CoreTabItemProps {
    /** Only one tab of the list can be reached with the Tab key. */
    isFocusable: boolean;
}
declare const _default: import('vue').DefineComponent<TabItemProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: () => any;
    navigate: (direction: "next" | "previous") => any;
}, string, import('vue').PublicProps, Readonly<TabItemProps> & Readonly<{
    onClick?: (() => any) | undefined;
    onNavigate?: ((direction: "next" | "previous") => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    button: HTMLButtonElement;
}, any>;
export default _default;
