import type { ComponentSize } from "@/types/variant";
import type { InputHTMLAttributes } from "react";

type InputVariant = "outline" | "filled";

export interface StyledInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "size"
> {
  size?: ComponentSize;
  variant?: InputVariant;
  error?: boolean;
  __unsafeClassName?: string;
}
