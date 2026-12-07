import { tv } from "tailwind-variants";

export const radioStyles = tv({
  slots: {
    root: `
      group
      relative
      inline-flex
      items-center
      justify-center
      align-middle
    `,

    input: `
      absolute
      inset-0
      z-10
      h-full
      w-full
      cursor-pointer
      opacity-0
      disabled:cursor-not-allowed
    `,

    indicator: `
      radio-indicator
      inline-flex
      shrink-0
      items-center
      justify-center
      rounded-full
      border-[length:var(--radio-border-width)]
      border-[var(--radio-border-color)]
      bg-[var(--radio-bg)]
      transition-colors

      group-has-[:checked]:border-[var(--radio-border-checked-color)]

      group-has-[:focus-visible]:outline
      group-has-[:focus-visible]:outline-2
      group-has-[:focus-visible]:outline-[var(--radio-focus-color)]
      group-has-[:focus-visible]:outline-offset-2

      group-has-[:disabled]:cursor-not-allowed
      group-has-[:disabled]:bg-[var(--radio-disabled-bg)]
      group-has-[:disabled]:border-[var(--radio-disabled-border-color)]
    `,

    innerCircle: `
      rounded-full
      bg-[var(--radio-indicator-color)]
      hidden
      group-has-[:checked]:block
      group-has-[:disabled]:bg-[var(--radio-disabled-indicator-color)]
    `,
  },

  variants: {
    size: {
      small: {
        indicator: "size-[var(--radio-small-size)]",
        innerCircle: "size-[calc(var(--radio-small-size)*0.5)]",
      },
      medium: {
        indicator: "size-[var(--radio-medium-size)]",
        innerCircle: "size-[calc(var(--radio-medium-size)*0.5)]",
      },
      large: {
        indicator: "size-[var(--radio-large-size)]",
        innerCircle: "size-[calc(var(--radio-large-size)*0.5)]",
      },
    },
  },

  defaultVariants: {
    size: "medium",
  },
});
