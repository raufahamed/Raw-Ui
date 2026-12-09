import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type AccordionType = "single" | "multiple";

export interface AccordionProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  type?: AccordionType;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
  children: ReactNode;
}
export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
  children: ReactNode;
}

export interface AccordionTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}
