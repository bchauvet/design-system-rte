import { StepperProps as CoreStepperProps } from '@design-system-rte/core/components/stepper/stepper.interface';
interface StepperProps extends CoreStepperProps {
    activeStepId: string | null;
}
declare const _default: import('vue').DefineComponent<StepperProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<StepperProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    stepper: HTMLElement;
}, any>;
export default _default;
