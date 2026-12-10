import { forwardRef, useRef, useState } from "react";
import type {
  DropdownMenuRootProps,
  DropdownMenuTriggerProps,
} from "./dropdownmenu.types";
import {
  DropdownMenuContext,
  useDropdownMenuContext,
  type DropdownContextValue,
} from "./dropdownmenu.context";

export const UnstyledDropdownMenuRoot = (props: DropdownMenuRootProps) => {
  const {
    children,
    open,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    closeOnSelect = true,
  } = props;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const handleOpenChange = (nextOpen: boolean) => {
    if (disabled && nextOpen) return;

    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const contextValue: DropdownContextValue = {
    open: isOpen,
    onOpenChange: handleOpenChange,
    disabled,
    triggerRef,
    closeOnSelect,
  };

  return (
    <DropdownMenuContext.Provider value={contextValue}>
      {children}
    </DropdownMenuContext.Provider>
  );
};

export const UnstyledDropdownMenuTrigger = forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>((props, ref) => {
  const { children, disabled = false } = props;

  const {
    open,
    onOpenChange,
    disabled: rootDisabled,
    triggerRef,
  } = useDropdownMenuContext();

  const isDisabled = disabled || rootDisabled;

  const handleClick = () => {
    if (isDisabled) return;
    onOpenChange?.(!open);
  };

  const setRefs = (node: HTMLButtonElement) => {
    triggerRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  return (
    <button
      {...props}
      ref={setRefs}
      type="button"
      disabled={isDisabled}
      aria-haspopup="menu"
      aria-expanded={open}
      onClick={handleClick}
    >
      {children}
    </button>
  );
});
