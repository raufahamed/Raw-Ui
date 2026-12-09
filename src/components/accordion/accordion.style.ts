import { tv } from "tailwind-variants";

export const accordionStyles = tv({
  slots: {
    root: "w-full",

    item: "border-b border-[var(--accordion-item-border-color)]",
    trigger:
      "group flex w-full items-center justify-between text-left cursor-pointer p-[var(--accordion-trigger-padding)]",

    triggerContent: "inline-flex items-center gap-3",

    leftIcon: "inline-flex shrink-0 items-center",

    rightIcon: "inline-flex shrink-0 items-center ",

    content:
      "grid grid-rows-[0fr] transition-[grid-template-rows] duration-[var(--accordion-animation-duration)] ease-in-out data-[state=open]:grid-rows-[1fr]",

    contentInner: "overflow-hidden p-[var(--accordion-content-padding)]",
  },
});
