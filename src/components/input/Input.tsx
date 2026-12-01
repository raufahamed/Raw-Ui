import { clsx } from "clsx";
import "./input.css";
import type { StyledInputProps } from "./Input.type";
import { forwardRef } from "react";
import { InputStyles } from "./input.style";
import { UnStyledInput } from "@primitives/index";

export const StyledInput = forwardRef<HTMLInputElement, StyledInputProps>(
  (props, ref) => {
    const {
      size = "medium",
      variant = "outline",
      error = false,
      __unsafeClassName,
      ...restProps
    } = props;

    const className = clsx(
      __unsafeClassName,
      InputStyles({ size, variant, error }),
    );
    return <UnStyledInput {...restProps} ref={ref} className={className} />;
  },
);
