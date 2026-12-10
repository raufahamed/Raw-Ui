import type { ButtonVariant, ComponentSize } from "@/types/variant";
import type {
  PrimitiveDropdownMenuCheckboxItemProps,
  PrimitiveDropdownMenuContentProps,
  PrimitiveDropdownMenuIconItemProps,
  PrimitiveDropdownMenuItemProps,
  PrimitiveDropdownMenuRadioItemProps,
  PrimitiveDropdownMenuRootProps,
  PrimitiveDropdownMenuTriggerProps,
} from "@primitives/index";
import type { HTMLAttributes, ReactNode } from "react";

export type StyledDropdownMenuRootProps = PrimitiveDropdownMenuRootProps;

export interface StyledDropdownMenuTriggerProps extends PrimitiveDropdownMenuTriggerProps {
  __unsafeClassName?: string;
  variant?: ButtonVariant;
  size?: ComponentSize;
}

export interface StyledDropdownMenuContentProps extends PrimitiveDropdownMenuContentProps {
  __unsafeClassName?: string;
}

export interface StyledDropdownMenuItemProps extends PrimitiveDropdownMenuItemProps {
  __unsafeClassName?: string;
}

export interface StyledDropdownMenuCheckboxItemProps extends PrimitiveDropdownMenuCheckboxItemProps {
  __unsafeClassName?: string;
}

export interface StyledDropdownMenuRadioItemProps extends PrimitiveDropdownMenuRadioItemProps {
  __unsafeClassName?: string;
}

// Icon Item
export interface StyledDropdownMenuIconItemProps extends PrimitiveDropdownMenuIconItemProps {
  __unsafeClassName?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export interface StyledDropdownMenuSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  __unsafeClassName?: string;
}
