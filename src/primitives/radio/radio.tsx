import { forwardRef } from "react";
import type { UnstyledRadioProps } from "./radio.type";

export const UnstyledRadiobox = forwardRef<
  HTMLInputElement,
  UnstyledRadioProps
>((props, ref) => {
  return <input type="radio" ref={ref} {...props} />;
});
