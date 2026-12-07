import { forwardRef } from "react";
import type { UnstyledSwitchProps } from "./switch.type";

export const UnstyledSwitch = forwardRef<HTMLInputElement, UnstyledSwitchProps>(
  (props, ref) => {
    return <input type="checkbox" {...props} ref={ref} />;
  },
);
