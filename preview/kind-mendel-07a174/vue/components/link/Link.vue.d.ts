import { LinkProps as CoreLinkProps } from '@design-system-rte/core/components/link/link.interface';
import { LinkComponent } from '../../provider/navigation';
interface LinkProps extends CoreLinkProps {
    href?: string;
    /** Link component of the router for this link only. Takes precedence over NavigationProvider. */
    customLinkComponent?: LinkComponent;
    ariaLabel?: string;
}
declare const _default: import('vue').DefineComponent<LinkProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<LinkProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
