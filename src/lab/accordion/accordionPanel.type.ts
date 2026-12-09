import type { AccordionType } from "@primitives/accordion/accordion.type";
import type { ReactNode } from "react";

export interface AccordionPanelItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
}

export interface AccordionPanelProps {
  type?: AccordionType;
  items: AccordionPanelItem[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
}
