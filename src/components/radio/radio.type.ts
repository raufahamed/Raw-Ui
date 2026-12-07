import type { ComponentSize } from "@/types/variant";
import type { InputHTMLAttributes } from "react";

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "className" | "size"
> {
  size?: ComponentSize;
  __unsafeClassName?: string;
}
