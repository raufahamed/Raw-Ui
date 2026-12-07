import { forwardRef } from "react";
import type { AlertProps } from "./alert.type";
import { alertStyle } from "./alert.style";
import { UnstyledAlert } from "@primitives/index";
import clsx from "clsx";
import "./alert.css";
import { AlertIcon, CloseIcon } from "./alert.icon";

export const StyledAlert = forwardRef<HTMLDivElement, AlertProps>(
  (props, ref) => {
    const {
      title,
      description,
      onClose,
      variant = "info",
      __unsafeClassName,
      ...restProps
    } = props;

    const styles = alertStyle({ variant });
    const className = clsx(styles.root(), __unsafeClassName);
    return (
      <UnstyledAlert {...restProps} ref={ref} className={className}>
        <AlertIcon variant={variant} />
        <div className={styles.content()}>
          <div className={styles.title()}>{title}</div>
          <div className={styles.description()}>{description}</div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="dismiss-alert"
            className={styles.closeButton()}
          >
            <CloseIcon />
          </button>
        )}
      </UnstyledAlert>
    );
  },
);
