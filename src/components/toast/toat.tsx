import { clsx } from "clsx";
import { toastStyles } from "./toast.style";
import type { ToastProps } from "./toast.type";
import { ToastIcon } from "./toast.icon";
import "./toast.css";

export const Toast = (props: ToastProps) => {
  const { message, type = "success", __unsafeClassName } = props;
  const styles = toastStyles({ type });
  const className = clsx(styles.root(), __unsafeClassName);
  return (
    <div className={className} role="status">
      <ToastIcon type={type} className={styles.icon()} />
      <div className={styles.content()}>{message}</div>
    </div>
  );
};
