import { forwardRef } from "react";
import clsx from "clsx";
import { checkboxStyles } from "./checkbox.style";
import { UnstyledCheckbox } from "@primitives/index";
import { CheckIcon, MinusIcon } from "./Icon";
import type { CheckboxProps } from "./checkbox.type";
import "./checkbox.css";

export const StyledCheckbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (props, ref) => {
    const {
      size = "medium",
      indeterminate = false,
      __unsafeClassName,
      ...rest
    } = props;

    const styles = checkboxStyles({ size });

    return (
      <span className={styles.root()}>
        <UnstyledCheckbox
          {...rest}
          ref={ref}
          className={clsx(styles.input(), __unsafeClassName)}
        />

        <span
          className={styles.indicator()}
          data-indeterminate={indeterminate}
          aria-hidden="true"
        >
          {indeterminate ? (
            <MinusIcon className={styles.minusIcon()} />
          ) : (
            <CheckIcon className={styles.checkIcon()} />
          )}
        </span>
      </span>
    );
  },
);
