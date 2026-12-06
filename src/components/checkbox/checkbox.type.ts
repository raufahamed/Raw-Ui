import type { ComponentSize } from "@/types/variant";
import type { InputHTMLAttributes } from "react";

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "className"
> {
  size?: ComponentSize;
  indeterminate?: boolean;
  __unsafeClassName?: string;
}
