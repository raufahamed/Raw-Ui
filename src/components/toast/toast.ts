import { toastStore } from "./toast.store";
import type { ToastOptions } from "./toast.type";

export const toast = (options: ToastOptions) => {
  return toastStore.addToast(options);
};
