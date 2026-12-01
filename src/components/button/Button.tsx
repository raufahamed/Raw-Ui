import { UnstyledButton } from "../../primitives";
import "./button.css";
import type { ButtonProps } from "./button.types";
import { clsx } from "clsx";
import { buttonStyles } from "./button.style";

export const StyledButton = (props: ButtonProps) => {
  const { size = "medium", variant = "primary", __unsafeClassName } = props;
  const className = clsx(buttonStyles({ size, variant }), __unsafeClassName);
  return <UnstyledButton {...props} className={className}></UnstyledButton>;
};
