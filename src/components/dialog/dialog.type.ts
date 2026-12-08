import type { ButtonVariant, ComponentSize } from "@/types/variant";
import type {
  UnstyledDialogCloseProps,
  UnstyledDialogContentProps,
  UnstyledDialogOverlayProps,
  UnstyledDialogProps,
  UnstyledDialogTriggerProps,
} from "@primitives/dialog/dialog.type";

export type DialogProps = UnstyledDialogProps;

export interface DialogTriggerProps extends Omit<
  UnstyledDialogTriggerProps,
  "className"
> {
  variant?: ButtonVariant;
  __unsafeClassName?: string;
  size?: ComponentSize;
}

export interface DialogContentProps extends Omit<
  UnstyledDialogContentProps,
  "className"
> {
  __unsafeClassName?: string;
}

export interface DialogOverlayProps extends Omit<
  UnstyledDialogOverlayProps,
  "className"
> {
  __unsafeClassName?: string;
}

export interface DialogCloseProps extends Omit<
  UnstyledDialogCloseProps,
  "className"
> {
  __unsafeClassName?: string;
}
