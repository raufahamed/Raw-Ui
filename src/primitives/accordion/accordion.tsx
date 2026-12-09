import type { MouseEvent } from "react";
import { forwardRef, useId, useState } from "react";
import { normalizeOpenItems } from "./accordin.utils";
import {
  AccordionContext,
  AccordionItemContext,
  useAccordionContext,
  useAccordionItemContext,
} from "./accordion.context";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.type";

export const UnstyledAccordion = forwardRef<HTMLDivElement, AccordionProps>(
  (props, ref) => {
    const {
      type = "single",
      value,
      defaultValue,
      onValueChange,
      disabled = false,
      children,
      ...divProps
    } = props;

    const [internalOpenItems, setInternalOpenItems] = useState<string[]>(() =>
      normalizeOpenItems(defaultValue ?? [], type),
    );

    const isControlled = value !== undefined;

    const currentOpenItems = isControlled ? value : internalOpenItems;

    const openItems = normalizeOpenItems(currentOpenItems, type);

    const toggleItem = (itemValue: string) => {
      if (disabled) return;

      const isOpen = openItems.includes(itemValue);

      let nextOpenItems: string[];

      if (type === "multiple") {
        nextOpenItems = isOpen
          ? openItems.filter((item) => item !== itemValue)
          : [...openItems, itemValue];
      } else {
        nextOpenItems = isOpen ? [] : [itemValue];
      }

      if (!isControlled) {
        setInternalOpenItems(nextOpenItems);
      }

      onValueChange?.(nextOpenItems);
    };

    const contextValue = {
      type,
      openItems,
      disabled,
      toggleItem,
    };

    return (
      <AccordionContext.Provider value={contextValue}>
        <div ref={ref} {...divProps}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  },
);

export const UnstyledAccordionItem = forwardRef<
  HTMLDivElement,
  AccordionItemProps
>((props, ref) => {
  const { value, disabled = false, children, ...divProps } = props;

  const { openItems, disabled: accordionDisabled } = useAccordionContext();

  const isOpen = openItems.includes(value);
  const isDisabled = accordionDisabled || disabled;

  const triggerId = useId();
  const contentId = useId();

  const contextValue = {
    value,
    disabled: isDisabled,
    isOpen,
    triggerId,
    contentId,
  };

  return (
    <AccordionItemContext.Provider value={contextValue}>
      <div ref={ref} {...divProps}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});

export const UnstyledAccordionTrigger = forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>((props, ref) => {
  const {
    children,
    disabled = false,
    type: buttonType = "button",
    onClick,
    ...buttonProps
  } = props;

  const { toggleItem } = useAccordionContext();

  const {
    value,
    disabled: itemDisabled,
    isOpen,
    triggerId,
    contentId,
  } = useAccordionItemContext();

  const isDisabled = itemDisabled || disabled;
  const state = isOpen ? "open" : "closed";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    if (event.defaultPrevented || isDisabled) return;

    toggleItem(value);
  };

  return (
    <button
      ref={ref}
      {...buttonProps}
      type={buttonType}
      id={triggerId}
      disabled={isDisabled}
      aria-expanded={isOpen}
      aria-controls={contentId}
      data-state={state}
      onClick={handleClick}
    >
      {children}
    </button>
  );
});

export const UnstyledAccordionContent = forwardRef<
  HTMLDivElement,
  AccordionContentProps
>((props, ref) => {
  const { children, ...divProps } = props;

  const { isOpen, triggerId, contentId } = useAccordionItemContext();

  const state = isOpen ? "open" : "closed";

  return (
    <div
      ref={ref}
      {...divProps}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      hidden={!isOpen}
      data-state={state}
    >
      {children}
    </div>
  );
});
