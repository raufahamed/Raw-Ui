import { forwardRef } from "react";
import type { StyledLabelProps } from "./label.type";
import { UnstyledLabel } from "@primitives/label/label";
import { clsx } from "tailwind-variants";
import { labelStyles } from "./label.style";
import "./label.css";

export const StyledLabel = forwardRef<HTMLLabelElement, StyledLabelProps>(
  (props, ref) => {
    const { __unsafeClassName, ...resProps } = props;

    const className = clsx(__unsafeClassName, labelStyles());

    return <UnstyledLabel {...resProps} ref={ref} className={className} />;
  },
);
