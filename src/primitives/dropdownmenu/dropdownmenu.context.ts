import { createContext, useContext, type RefObject } from "react";

export interface DropdownContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  closeOnSelect: boolean;
}

export const DropdownMenuContext = createContext<DropdownContextValue | null>(
  null,
);

export const useDropdownMenuContext = () => {
  const context = useContext(DropdownMenuContext);

  if (!context) {
    throw new Error("DropdownMenu components must be used within DropdownMenu");
  }
  return context;
};
