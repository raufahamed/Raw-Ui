import { useEffect, useSyncExternalStore } from "react";
import { toastStore } from "./toast.store";
import { Toast } from "./toat";
import { POSTIONS } from "./toast.type";
import { toastContainerStyles } from "./toast.style";
import "./toast.css";

export const ToastContainer = () => {
  const toasts = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getToasts,
  );

  const filteredToasts = POSTIONS.map((position) =>
    toasts.filter((toast) => toast.position === position),
  );

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => {
        toastStore.removeToast(toast.id);
      }, toast.duration),
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts]);

  return (
    <>
      {filteredToasts.map((toasts, index) => (
        <div
          key={POSTIONS[index]}
          className={toastContainerStyles({ position: POSTIONS[index] })}
        >
          {toasts.map((toast) => (
            <Toast key={toast.id} message={toast.message} type={toast.type} />
          ))}
        </div>
      ))}
    </>
  );
};
