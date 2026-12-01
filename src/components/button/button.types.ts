import type { ButtonHTMLAttributes } from "react";
import type { ButtonVariant, ComponentSize } from "../../types/variant";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className"
> {
  size?: ComponentSize;
  variant?: ButtonVariant;
  __unsafeClassName?: string;
}
