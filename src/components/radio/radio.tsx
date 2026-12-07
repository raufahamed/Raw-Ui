import type { CheckboxProps } from "@components/checkbox";
import { forwardRef } from "react";
import { radioStyles } from "./radio.style";
import { UnstyledRadiobox } from "@primitives/index";
import { clsx } from "tailwind-variants";
import "./radio.css";

export const StyledRadiobox = forwardRef<HTMLInputElement, CheckboxProps>(
  (props, ref) => {
    const { size = "medium", __unsafeClassName, ...rest } = props;

    const styles = radioStyles({ size });
    const className = clsx(styles.input(), __unsafeClassName);
    return (
      <span className={styles.root()}>
        <UnstyledRadiobox {...rest} ref={ref} className={className} />
        <span className={styles.indicator()}>
          <span className={styles.innerCircle()}></span>
        </span>
      </span>
    );
  },
);
