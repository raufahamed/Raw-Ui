import type { LabelHTMLAttributes } from "react";

export interface StyledLabelProps extends Omit<
  LabelHTMLAttributes<HTMLLabelElement>,
  "className"
> {
  __unsafeClassName?: string;
}
