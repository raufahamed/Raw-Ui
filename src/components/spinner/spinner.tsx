import { forwardRef } from "react";
import type { CSSProperties } from "react";
import clsx from "clsx";
import { spinnerStyles } from "./spinner.style";
import type { SpinnerProps } from "./spinner.type";
import "./spinner.css";

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  (
    {
      variant = "indeterminate",
      value = 0,
      size = "medium",
      color = "primary",
      label,
      __unsafeClassName,
      style,
      ...props
    },
    ref,
  ) => {
    const normalizedValue = Math.min(100, Math.max(0, value));

    const spinnerStyle = {
      ...style,
      ...(variant === "determinate"
        ? { "--spinner-progress": `${normalizedValue}%` }
        : {}),
    } as CSSProperties;

    const styles = spinnerStyles({ variant, size, color });

    return (
      <div className={styles.root()}>
        <span
          {...props}
          ref={ref}
          role="progressbar"
          //   aria-label={label || "Loading"}
          aria-valuemin={variant === "determinate" ? 0 : undefined}
          aria-valuemax={variant === "determinate" ? 100 : undefined}
          aria-valuenow={
            variant === "determinate" ? normalizedValue : undefined
          }
          className={clsx(styles.spinner(), __unsafeClassName)}
          style={spinnerStyle}
        />
        {label && <span className={styles.label()}>{label}</span>}
      </div>
    );
  },
);

Spinner.displayName = "Spinner";
