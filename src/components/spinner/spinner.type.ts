import type { ComponentSize } from "@/types/variant";
import type { HtmlHTMLAttributes, ReactNode } from "react";

export type SpinnerVariant = "indeterminate" | "determinate";
export type SpinnerColor = "primary" | "secondary" | "inherit";

export interface SpinnerProps extends Omit<
  HtmlHTMLAttributes<HTMLDivElement>,
  "className"
> {
  variant?: SpinnerVariant;
  color?: SpinnerColor;
  value?: number;
  size?: ComponentSize;
  label?: ReactNode;
  __unsafeClassName?: string;
}
