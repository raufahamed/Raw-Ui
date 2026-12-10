import {
  getAvailableSide,
  getAvailableSpace,
  getContentPosition,
} from "@primitives/utils/positions/utils";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { ContentSide } from "@primitives/popover/popover.types";
import type { CSSProperties } from "react";
import type { DropdownMenuContentProps } from "./dropdownmenu.types";

import { useDropdownMenuContext } from "./dropdownmenu.context";
import { getMenuItems, handleMenuNavigation } from "./dropdownmenu.utils";

export const UnstyledDropdownMenuContent = forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>((props, ref) => {
  const {
    children,
    side = "bottom",
    align = "start",
    sideoffset: sideOffset = 4,
  } = props;

  const { open, triggerRef, onOpenChange } = useDropdownMenuContext();

  const contentRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState<{
    top: number;
    left: number;
    side: ContentSide;
  } | null>(null);

  // Keeps the internal content ref and the forwarded ref synchronized.
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      contentRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  // Handles ArrowUp and ArrowDown navigation between menu items.
  const handleKeyDown = (event: React.KeyboardEvent) => {
    const contentElement = contentRef.current;

    if (!contentElement) return;

    handleMenuNavigation({
      event,
      container: contentElement,
    });
  };

  // Calculates the menu position and updates it when the viewport scrolls or resizes.
  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }

    const updatePosition = () => {
      const triggerElement = triggerRef.current;
      const contentElement = contentRef.current;

      if (!triggerElement || !contentElement) return;

      const triggerRect = triggerElement.getBoundingClientRect();
      const contentRect = contentElement.getBoundingClientRect();

      const availableSpace = getAvailableSpace({
        triggerRect,
        contentRect,
      });

      const availableSide = getAvailableSide({
        side,
        space: availableSpace,
      });

      const contentPosition = getContentPosition({
        triggerRect,
        contentRect,
        side: availableSide,
        align,
        sideOffset,
      });

      setPosition({
        ...contentPosition,
        side: availableSide,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, side, align, sideOffset, triggerRef]);

  // Closes the menu when the user clicks or taps outside the menu and its trigger.
  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      const clickedInsideContent = contentRef.current?.contains(target);
      const clickedTrigger = triggerRef.current?.contains(target);

      if (clickedInsideContent || clickedTrigger) return;

      onOpenChange(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [open, onOpenChange, triggerRef]);

  // Closes the menu when Escape is pressed and restores focus to the trigger.
  useEffect(() => {
    if (!open) return;

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      onOpenChange(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [open, onOpenChange, triggerRef]);

  // focus on the first menuitem when the content is opened
  useEffect(() => {
    if (!open) return;
    const contentElement = contentRef.current;
    if (!contentElement) return;

    const items = getMenuItems(contentElement);

    if (items.length === 0) return;
    items[0].focus();
  }, [open, position]);

  // Derived values
  if (!open) return null;

  const resolvedSide = position?.side ?? side;

  const contentStyle: CSSProperties = {
    position: "fixed",
    top: position?.top ?? 0,
    left: position?.left ?? 0,
    visibility: position ? "visible" : "hidden",
  };

  return (
    <div
      {...props}
      ref={setRefs}
      role="menu"
      tabIndex={-1}
      data-side={resolvedSide}
      data-align={align}
      onKeyDown={handleKeyDown}
      style={contentStyle}
    >
      {children}
    </div>
  );
});
