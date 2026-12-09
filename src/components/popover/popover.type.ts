import type { ButtonVariant, ComponentSize } from "@/types/variant";
import type {
  UnstyledPopoverContentProps,
  UnstyledPopoverProps,
  UnstyledPopoverTriggerProps,
} from "@primitives/popover/popover.types";

export type PopoverBackground =
  | "default"
  | "slate"
  | "gray"
  | "blue"
  | "green"
  | "yellow"
  | "red"
  | "purple"
  | "dark"
  | "transparent";
export interface PopoverProps extends UnstyledPopoverProps {
  __unsafeClassName?: string;
}

export interface PopoverTriggerProps extends Omit<
  UnstyledPopoverTriggerProps,
  "className"
> {
  variant?: ButtonVariant;
  size?: ComponentSize;
  __unsafeClassName?: string;
}

export interface PopoverContentProps extends Omit<
  UnstyledPopoverContentProps,
  "className"
> {
  background?: PopoverBackground;
  __unsafeClassName?: string;
}
