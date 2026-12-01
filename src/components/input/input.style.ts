import { tv } from "tailwind-variants";

export const InputStyles = tv({
  base: `
        w-full
        border
        rounded-[var(--input-border-radius)]
        text-[var(--input-text-color)]
        placeholder:text-[var(--input-placeholder-color)]
        outline-none
        transition-colors
        focus:border-[var(--input-focus-color)]
        focus:ring-2
        focus:ring-[var(--input-focus-color)]/20
        disabled:cursor-not-allowed
        disabled:bg-[var(--input-disabled-bg)]
        disabled:opacity-70
    `,
  variants: {
    size: {
      small: `
        min-h-[var(--input-small-min-height)]
        px-[var(--input-small-padding-x)]
        py-[var(--input-small-padding-y)]
        text-[length:var(--input-small-font-size)]
      `,
      medium: `
        min-h-[var(--input-medium-min-height)]
        px-[var(--input-medium-padding-x)]
        py-[var(--input-medium-padding-y)]
        text-[length:var(--input-medium-font-size)]
      `,
      large: `
        min-h-[var(--input-large-min-height)]
        px-[var(--input-large-padding-x)]
        py-[var(--input-large-padding-y)]
        text-[length:var(--input-large-font-size)]
      `,
    },
    variant: {
      outline: "bg-[var(--input-outline-bg)]",
      filled: "bg-[var(--input-filled-bg)]",
    },
    error: {
      true: `
        border-[var(--input-error-color)]
        focus:border-[var(--input-error-color)]
        focus:ring-[var(--input-error-color)]/20
      `,
      false: "",
    },
  },
  defaultVariants: {
    size: "medium",
    variant: "outline",
    error: false,
  },
});
