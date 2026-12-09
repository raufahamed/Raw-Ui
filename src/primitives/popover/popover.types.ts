import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  HtmlHTMLAttributes,
} from "react";

export type ContentSide = "top" | "bottom" | "left" | "right";

export type ContentAlign = "start" | "center" | "end";

export interface UnstyledPopoverProps extends HtmlHTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export type UnstyledPopoverTriggerProps =
  ButtonHTMLAttributes<HTMLButtonElement>;

export interface UnstyledPopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  side?: ContentSide;
  align?: ContentAlign;
  sideOffset?: number;
}
