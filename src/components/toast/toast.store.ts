import type { ToastOptions, ToastPosition, ToastType } from "./toast.type";

export interface ToastItem extends Omit<ToastOptions, "type" | "position"> {
  id: number;
  type: ToastType;
  position: ToastPosition;
}

let toasts: ToastItem[] = [];
let nextId = 1;

const listeners = new Set<() => void>();

const notify = () => {
  listeners.forEach((listener) => listener());
};

export const toastStore = {
  getToasts: () => toasts,

  subscribe: (listener: () => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  addToast: (options: ToastOptions) => {
    const newToast: ToastItem = {
      id: nextId++,
      type: "success",
      duration: 3000,
      position: "top-right",
      ...options,
    };

    toasts = [...toasts, newToast];
    notify();

    return newToast.id;
  },

  removeToast: (id: number) => {
    toasts = toasts.filter((toast) => toast.id !== id);
    notify();
  },
};
