import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import type {
  UnstyledDialogCloseProps,
  UnstyledDialogContentProps,
  UnstyledDialogOverlayProps,
  UnstyledDialogProps,
  UnstyledDialogTriggerProps,
} from "./dialog.type";
import { DialogContext, useDialogContext } from "./dialog.context";
import { getFocusableElements, trapFocus } from "@primitives/utils";

export const UnstyledDialog = forwardRef<HTMLDivElement, UnstyledDialogProps>(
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
    const openRef = useRef(isOpen);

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
      if (openRef.current && !isOpen) {
        triggerRef.current?.focus();
      }
      openRef.current = isOpen;
    }, [isOpen]);

    useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          handleOpenChange(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [isOpen, handleOpenChange]);

    return (
      <DialogContext
        value={{
          open: isOpen,
          onOpenChange: handleOpenChange,
          triggerRef,
        }}
      >
        <div {...restProps} ref={ref}>
          {children}
        </div>
      </DialogContext>
    );
  },
);

export const UnstyledDialogTrigger = forwardRef<
  HTMLButtonElement,
  UnstyledDialogTriggerProps
>((props, ref) => {
  const { onOpenChange, triggerRef } = useDialogContext();

  const setRefs = (node: HTMLButtonElement | null) => {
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
      onClick={(event) => {
        props.onClick?.(event);
        onOpenChange(true);
      }}
    />
  );
});

export const UnstyledDialogContent = forwardRef<
  HTMLDivElement,
  UnstyledDialogContentProps
>((props, ref) => {
  const { open } = useDialogContext();
  const contentRef = useRef<HTMLDivElement>(null);

  const setRefs = (node: HTMLDivElement | null) => {
    contentRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    if (open) {
      contentRef.current?.focus();
    }
  }, [open]);

  /* focus trapping  */

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        if (!contentRef.current) return;
        const { firstElement, lastElement } = getFocusableElements(
          contentRef?.current,
        );
        trapFocus({
          event,
          firstElement,
          lastElement,
          container: contentRef.current,
        });
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      {...props}
      tabIndex={-1}
      ref={setRefs}
      role="dialog"
      aria-modal="true"
    />
  );
});

export const UnstyledDialogOverlay = forwardRef<
  HTMLDivElement,
  UnstyledDialogOverlayProps
>((props, ref) => {
  const { open, onOpenChange } = useDialogContext();

  if (!open) return null;

  return (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      onClick={(event) => {
        props.onClick?.(event);

        if (event.target === event.currentTarget) {
          onOpenChange(false);
        }
      }}
    />
  );
});

export const UnstyledDialogClose = forwardRef<
  HTMLButtonElement,
  UnstyledDialogCloseProps
>((props, ref) => {
  const { onOpenChange } = useDialogContext();

  return (
    <button
      {...props}
      ref={ref}
      type="button"
      onClick={(event) => {
        props.onClick?.(event);
        onOpenChange(false);
      }}
    />
  );
});
