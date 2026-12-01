import { forwardRef } from "react";
import type { UnStyledInputProps } from "./input.type";

export const UnStyledInput = forwardRef<HTMLInputElement, UnStyledInputProps>(
  (props, ref) => {
    const inputType = props.type ?? "text";
    return <input {...props} ref={ref} type={inputType} />;
  },
);
