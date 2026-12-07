import { forwardRef } from "react";
import type { UnstyledAlertProps } from "./alert.type";

export const UnstyledAlert = forwardRef<HTMLDivElement, UnstyledAlertProps>(
  (props, ref) => {
    return <div {...props} ref={ref} />;
  },
);
