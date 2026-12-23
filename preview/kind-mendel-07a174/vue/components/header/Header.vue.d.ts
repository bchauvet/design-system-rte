import { HeaderProps as CoreHeaderProps } from '@design-system-rte/core/components/header/header.interface';
type HeaderCallback = "onActionButtonClick" | "onIconButtonClick" | "onSearchActiveChange" | "onMobileMenuClick" | "onMobileMenuClose";
type __VLS_Props = Omit<CoreHeaderProps, "isMobileMenuOpen" | HeaderCallback>;
type __VLS_PublicProps = {
    "isMobileMenuOpen"?: boolean;
    "searchValue"?: string;
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Replaces the logo, the name and the version of the application. */
        leftSection?(): unknown;
        /** Displayed after the avatar. */
        rightSection?(): unknown;
        /** Content of the mobile menu. Takes precedence over mobileMenuItems. */
        mobileMenu?(): unknown;
    }> & {
        /** Replaces the logo, the name and the version of the application. */
        leftSection?(): unknown;
        /** Displayed after the avatar. */
        rightSection?(): unknown;
        /** Content of the mobile menu. Takes precedence over mobileMenuItems. */
        mobileMenu?(): unknown;
    };
    refs: {};
    rootEl: HTMLElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    search: (value: string) => any;
    searchClear: () => any;
    searchActiveChange: (isActive: boolean) => any;
    "update:searchValue": (value: string) => any;
    actionButtonClick: () => any;
    iconButtonClick: (iconName: string) => any;
    "update:isMobileMenuOpen": (value: boolean) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onSearch?: ((value: string) => any) | undefined;
    onSearchClear?: (() => any) | undefined;
    onSearchActiveChange?: ((isActive: boolean) => any) | undefined;
    "onUpdate:searchValue"?: ((value: string) => any) | undefined;
    onActionButtonClick?: (() => any) | undefined;
    onIconButtonClick?: ((iconName: string) => any) | undefined;
    "onUpdate:isMobileMenuOpen"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
