import { DropdownItemProps } from '@design-system-rte/core/components/dropdown/dropdown.interface';
import { HeaderAppearance, HeaderIconButtonConfig } from '@design-system-rte/core/components/header/header.interface';
import { SearchBarProps } from '@design-system-rte/core/components/searchbar/searchbar.interface';
type __VLS_Props = {
    homeLink: string;
    logoSrc?: string;
    applicationName?: string;
    compactSpacing?: boolean;
    appearance: HeaderAppearance;
    hasLeftSection: boolean;
    hasSearchbar: boolean;
    searchbarProps?: SearchBarProps;
    searchButtonAriaLabel: string;
    isMenuOpen: boolean;
    menuItems?: DropdownItemProps[];
    menuIconProps?: HeaderIconButtonConfig;
};
type __VLS_PublicProps = {
    "searchValue"?: string;
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        leftSection?(): unknown;
        menu?(): unknown;
    }> & {
        leftSection?(): unknown;
        menu?(): unknown;
    };
    refs: {
        header: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    search: (value: string) => any;
    searchClear: () => any;
    searchActiveChange: (isActive: boolean) => any;
    menuClick: () => any;
    menuClose: () => any;
    "update:searchValue": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onSearch?: ((value: string) => any) | undefined;
    onSearchClear?: (() => any) | undefined;
    onSearchActiveChange?: ((isActive: boolean) => any) | undefined;
    onMenuClick?: (() => any) | undefined;
    onMenuClose?: (() => any) | undefined;
    "onUpdate:searchValue"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    header: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
