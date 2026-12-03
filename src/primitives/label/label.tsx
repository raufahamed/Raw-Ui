import { forwardRef } from "react";
import type { UnstyledLabelProps } from "./label.type";

export const UnstyledLabel = forwardRef<HTMLLabelElement, UnstyledLabelProps>(
  (props, ref) => {
    return <label {...props} ref={ref} />;
  },
);
