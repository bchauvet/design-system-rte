import type { ToastType } from "@design-system-rte/core/components/toast/toast.interface";
import { getToastPriority } from "@design-system-rte/core/components/toast/toast.utils";
import { inject, provide, ref, type InjectionKey } from "vue";

const ANNOUNCEMENT_DELAY = 100;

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

const TOAST_QUEUE: InjectionKey<ToastQueue> = Symbol("toast-queue");

export function provideToastQueue() {
  const queue = ref<{ id: string; priority: number }[]>([]);
  const announcement = ref("");

  function remove(id: string) {
    queue.value = queue.value.filter((toast) => toast.id !== id);
  }

  provide(TOAST_QUEUE, {
    add: (toast) => {
      const item = { id: toast.id, priority: getToastPriority(toast) };
      queue.value = [...queue.value.filter(({ id }) => id !== toast.id), item].sort((a, b) => a.priority - b.priority);
    },
    remove,
    has: (id) => queue.value.some((toast) => toast.id === id),
    isFirst: (id) => queue.value[0]?.id === id,
    announce: (message) => {
      // Emptied first, so that the same message is announced again.
      announcement.value = "";
      const timeoutId = setTimeout(() => {
        announcement.value = message;
      }, ANNOUNCEMENT_DELAY);
      return () => clearTimeout(timeoutId);
    },
  });

  return { announcement };
}

export function useToastQueue(): ToastQueue {
  const toastQueue = inject(TOAST_QUEUE, undefined);
  if (!toastQueue) {
    throw new Error("Toast component must be used within a ToastQueueProvider");
  }
  return toastQueue;
}
