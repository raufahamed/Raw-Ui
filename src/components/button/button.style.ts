import { tv } from "tailwind-variants";

export const buttonStyles = tv({
  base: `
  inline-flex 
  items-center 
  justify-center 
  rounded-md
  border
  font-medium
  transition-colors
  cursor-pointer
  disabled:cursor-not-allowed
  disabled:opacity-50
  `,
  variants: {
    size: {
      small: `
            min-h-[var(--button-small-min-height)]
            px-[var(--button-small-padding-x)]
            py-[var(--button-small-padding-y)]
            text-xs
        `,
      medium: `
            min-h-[var(--button-medium-min-height)]
            px-[var(--button-medium-padding-x)]
            py-[var(--button-medium-padding-y)]
            text-sm
        `,
      large: `
            min-h-[var(--button-large-min-height)]
            px-[var(--button-large-padding-x)]
            py-[var(--button-large-padding-y)]
            text-base
        `,
    },
    variant: {
      primary: `
        bg-[var(--button-primary-bg)]
        text-[var(--button-primary-text)]
        border-[var(--button-primary-border)]
        hover:bg-[var(--button-primary-hover)]
        active:bg-[var(--button-primary-active)]
    `,
      secondary: `
        bg-[var(--button-secondary-bg)]
        text-[var(--button-secondary-text)]
        border-[var(--button-secondary-border)]
        hover:bg-[var(--button-secondary-hover)]
        active:bg-[var(--button-secondary-active)]

    `,
      outline: `
        bg-[var(--button-outline-bg)]
        text-[var(--button-outline-text)]
        border-[var(--button-outline-border)]
        hover:bg-[var(--button-outline-hover)]
        active:bg-[var(--button-outline-active)]

    `,
      ghost: `
        bg-[var(--button-ghost-bg)]
        text-[var(--button-ghost-text)]
        border-[var(--button-ghost-border)]
        hover:bg-[var(--button-ghost-hover)]
        active:bg-[var(--button-ghost-active)]

  `,
    },
    defaultVariants: {
      size: "medium",
      variant: "primary",
    },
  },
});
