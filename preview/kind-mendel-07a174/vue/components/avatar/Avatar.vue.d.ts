import { AvatarColorType, AvatarLayout, AvatarSize, AvatarStatus, AvatarType } from '@design-system-rte/core/components/avatar/avatar.interface';
import { DecorativeColor } from '@design-system-rte/core/components/common/common-types';
interface AvatarProps {
    id?: string;
    type?: AvatarType;
    size?: AvatarSize;
    status?: AvatarStatus;
    layout?: AvatarLayout;
    initials?: string;
    imgSrc?: string;
    alt?: string;
    colorType?: AvatarColorType;
    decorativeColor?: DecorativeColor;
    ariaLabel?: string;
    /** Set by `@click`. Declared as a prop so that the avatar knows whether it is listened to. */
    onClick?: () => void;
}
declare const _default: import('vue').DefineComponent<AvatarProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: () => any;
}, string, import('vue').PublicProps, Readonly<AvatarProps> & Readonly<{
    onClick?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
