import type { ComponentSize } from "@/types/variant";
import type { InputHTMLAttributes } from "react";

type InputVariant = "outline" | "filled";

type InputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "search"
  | "tel"
  | "url";

export interface StyledInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "size" | "type"
> {
  size?: ComponentSize;
  variant?: InputVariant;
  error?: boolean;
  type?: InputType;
  __unsafeClassName?: string;
}
