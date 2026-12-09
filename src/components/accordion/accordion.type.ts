import type {
  PrimitiveAccordionContentProps,
  PrimitiveAccordionItemProps,
  PrimitiveAccordionProps,
  PrimitiveAccordionTriggerProps,
} from "@primitives/index";
import type { ReactNode } from "react";

export interface AccordionProps extends Omit<
  PrimitiveAccordionProps,
  "className"
> {
  __unsafeClassName?: string;
}

export interface AccordionItemProps extends Omit<
  PrimitiveAccordionItemProps,
  "className"
> {
  __unsafeClassName?: string;
}

export interface AccordionTriggerProps extends Omit<
  PrimitiveAccordionTriggerProps,
  "className"
> {
  __unsafeClassName?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export interface AccordionContentProps extends Omit<
  PrimitiveAccordionContentProps,
  "className"
> {
  __unsafeClassName?: string;
}
