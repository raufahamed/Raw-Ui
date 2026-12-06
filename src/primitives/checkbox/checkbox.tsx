import { forwardRef } from "react";
import type { UnstyledCheckboxProps } from "./checkbox.type";

export const UnstyledCheckbox = forwardRef<
  HTMLInputElement,
  UnstyledCheckboxProps
>((props, ref) => {
  return <input type="checkbox" {...props} ref={ref} />;
});
