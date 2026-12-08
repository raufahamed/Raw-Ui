import type { ButtonHTMLAttributes, HtmlHTMLAttributes } from "react";

export interface UnstyledDialogProps extends HtmlHTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export type UnstyledDialogTriggerProps =
  ButtonHTMLAttributes<HTMLButtonElement>;

export type UnstyledDialogContentProps = HtmlHTMLAttributes<HTMLDivElement>;

export type UnstyledDialogOverlayProps = HtmlHTMLAttributes<HTMLDivElement>;

export type UnstyledDialogCloseProps = ButtonHTMLAttributes<HTMLButtonElement>;
