import type { ButtonVariant, ComponentSize } from "@/types/variant";
import type { ReactNode } from "react";

export interface DialogPanelProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;

  triggerLabel: ReactNode;
  triggerVariant?: ButtonVariant;
  triggerSize?: ComponentSize;

  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}
