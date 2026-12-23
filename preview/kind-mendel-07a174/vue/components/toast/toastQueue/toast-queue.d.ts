import { ToastType } from '@design-system-rte/core/components/toast/toast.interface';
interface QueuedToast {
    id: string;
    hasActionButton: boolean;
    type: ToastType;
}
export interface ToastQueue {
    /** Adds the toast, or moves it if it is already in the queue. */
    add: (toast: QueuedToast) => void;
    remove: (id: string) => void;
    has: (id: string) => boolean;
    /** Only the first toast of the queue is displayed. */
    isFirst: (id: string) => boolean;
    /** Announces the message to screen readers. Returns a function that cancels it. */
    announce: (message: string) => () => void;
}
export declare function provideToastQueue(): {
    announcement: import('vue').Ref<string, string>;
};
export declare function useToastQueue(): ToastQueue;
export {};
