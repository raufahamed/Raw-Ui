import type { ComponentSize } from "@/types/variant";
import type { InputHTMLAttributes } from "react";

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "type" | "size"
> {
  size?: ComponentSize;
  __unsafeClassName?: string;
}
