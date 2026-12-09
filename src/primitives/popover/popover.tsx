import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  UnstyledPopoverProps,
  UnstyledPopoverTriggerProps,
} from "./popover.types";
import { PopoverContext, usePopoverContext } from "./popover.context";

export const UnstyledPopover = forwardRef<HTMLDivElement, UnstyledPopoverProps>(
  (props, ref) => {
    const {
      open,
      defaultOpen = false,
      onOpenChange,
      children,
      ...restProps
    } = props;

    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const triggerRef = useRef<HTMLButtonElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const handleOpenChange = useCallback(
      (nextOpen: boolean) => {
        if (!isControlled) {
          setInternalOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
      },
      [isControlled, onOpenChange],
    );

    useEffect(() => {
      if (!isOpen) return;

      const handlekeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          handleOpenChange(false);
          triggerRef.current?.focus();
        }
      };

      document.addEventListener("keydown", handlekeyDown);
      return () => {
        document.removeEventListener("keydown", handlekeyDown);
      };
    }, [isOpen, handleOpenChange]);

    return (
      <PopoverContext
        value={{
          open: isOpen,
          onOpenChange: handleOpenChange,
          triggerRef,
          contentRef,
        }}
      >
        <div {...restProps} ref={ref}>
          {children}
        </div>
      </PopoverContext>
    );
  },
);

export const UnstyledPopoverTrigger = forwardRef<
  HTMLButtonElement,
  UnstyledPopoverTriggerProps
>((props, ref) => {
  const { open, onOpenChange, triggerRef } = usePopoverContext();

  const setRefs = (node: HTMLButtonElement | null) => {
    triggerRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    props.onClick?.(event);

    if (event.defaultPrevented) return;
    onOpenChange(!open);
  };

  return (
    <button
      {...props}
      ref={setRefs}
      type="button"
      aria-expanded={open}
      onClick={handleClick}
    />
  );
});
