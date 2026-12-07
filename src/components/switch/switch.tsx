import { forwardRef } from "react";
import type { SwitchProps } from "./switch.type";
import { switchStyles } from "./switch.style";
import { UnstyledSwitch } from "@primitives/index";
import "./switch.css";
import { clsx } from "clsx";

export const StyledSwitch = forwardRef<HTMLInputElement, SwitchProps>(
  (props, ref) => {
    const { size = "medium", __unsafeClassName, ...rest } = props;

    const styles = switchStyles({ size });
    const className = clsx(styles.input(), __unsafeClassName);

    return (
      <span className={styles.root()}>
        <UnstyledSwitch
          {...rest}
          ref={ref}
          role="switch"
          className={className}
        />
        <span className={styles.track()}>
          <span className={styles.thumb()}></span>
        </span>
      </span>
    );
  },
);
