import { tv } from "tailwind-variants";

export const popoverStyles = tv({
  slots: {
    root: "",
    trigger: "",
    content: [
      "z-[var(--popover-z-index)]",
      "min-w-[var(--popover-min-width)]",
      "max-w-[var(--popover-max-width)]",
      "rounded-[var(--popover-border-radius)]",
      "border-[length:var(--popover-border-width)]",
      "border-[var(--popover-border-color)]",
      "p-[var(--popover-padding)]",
      "transition-colors",
      "duration-[var(--popover-transition-duration)]",
    ],
  },
  variants: {
    background: {
      default: {
        content: "bg-[var(--popover-background-default)]",
      },
      slate: {
        content: "bg-[var(--popover-background-slate)]",
      },
      gray: {
        content: "bg-[var(--popover-background-gray)]",
      },
      blue: {
        content: "bg-[var(--popover-background-blue)]",
      },
      green: {
        content: "bg-[var(--popover-background-green)]",
      },
      yellow: {
        content: "bg-[var(--popover-background-yellow)]",
      },
      red: {
        content: "bg-[var(--popover-background-red)]",
      },
      purple: {
        content: "bg-[var(--popover-background-purple)]",
      },
      dark: {
        content: "bg-[var(--popover-background-dark)]",
      },
      transparent: {
        content: "bg-transparent",
      },
    },
  },
  defaultVariants: {
    background: "default",
  },
});
