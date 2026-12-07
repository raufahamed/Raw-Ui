import type { HtmlHTMLAttributes } from "react";
import type React from "react";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<
  HtmlHTMLAttributes<HTMLDivElement>,
  "className" | "title"
> {
  title: React.ReactNode;
  description?: React.ReactNode;
  __unsafeClassName?: string;
  variant?: AlertVariant;
  onClose?: () => void;
}
