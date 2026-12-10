import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  getAvailableSide,
  getAvailableSpace,
  getContentPosition,
} from "../utils/positions/utils";
import { usePopoverContext } from "./popover.context";
import type { UnstyledPopoverContentProps } from "./popover.types";

export const UnstyledPopoverContent = forwardRef<
  HTMLDivElement,
  UnstyledPopoverContentProps
>((props, ref) => {
  const {
    children,
    onPointerDown,
    side = "bottom",
    align = "center",
    sideOffset = 8,
    style,
    ...restProps
  } = props;

  const { open, onOpenChange, triggerRef, contentRef } = usePopoverContext();

  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const setRefs = (node: HTMLDivElement | null) => {
    contentRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const updatePosition = useCallback(() => {
    if (!triggerRef.current || !contentRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const contentRect = contentRef.current.getBoundingClientRect();

    const space = getAvailableSpace({
      triggerRect,
      contentRect,
    });

    const actualSide = getAvailableSide({
      side,
      space,
    });

    const nextPosition = getContentPosition({
      triggerRect,
      contentRect,
      side: actualSide,
      align,
      sideOffset,
    });

    console.log("Trigger:", triggerRect);
    console.log("Popover:", contentRect);
    console.log("Calculated position:", nextPosition);

    setPosition(nextPosition);
  }, [triggerRef, contentRef, side, align, sideOffset]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      const clickedInsideContent = contentRef.current?.contains(target);

      const clickedTrigger = triggerRef.current?.contains(target);

      if (!clickedInsideContent && !clickedTrigger) {
        onOpenChange(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, onOpenChange, contentRef, triggerRef]);

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }

    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, side, align, sideOffset, updatePosition]);

  useEffect(() => {
    if (!open) return;

    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  if (!open) return null;

  return (
    <div
      {...restProps}
      ref={setRefs}
      style={{
        ...style,
        position: "fixed",
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? "visible" : "hidden",
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
      }}
    >
      {children}
    </div>
  );
});
