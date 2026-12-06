import { tv } from "tailwind-variants";

export const checkboxStyles = tv({
  slots: {
    root: `
      checkbox-root
      relative
      inline-flex
      items-center
      justify-center
    `,

    input: `
        peer
        absolute
        inset-0
        z-10
        h-full
        w-full
        cursor-pointer
        opacity-0
        `,

    indicator: `
      checkbox-indicator
      inline-flex
      shrink-0
      items-center
      justify-center
      border
      rounded-[var(--checkbox-border-radius)]
      border-[length:var(--checkbox-border-width)]
      border-[var(--checkbox-border-color)]
      bg-[var(--checkbox-bg)]
      transition-colors

      peer-checked:bg-[var(--checkbox-checked-bg)]
      peer-checked:border-[var(--checkbox-checked-border-color)]

      peer-focus-visible:outline
      peer-focus-visible:outline-2
      peer-focus-visible:outline-[var(--checkbox-focus-color)]
      peer-focus-visible:outline-offset-2

      peer-disabled:cursor-not-allowed
      peer-disabled:bg-[var(--checkbox-disabled-bg)]
      peer-disabled:border-[var(--checkbox-disabled-border-color)]
    `,

    checkIcon: `
      checkbox-check-icon
      text-[var(--checkbox-icon-color)]
    `,

    minusIcon: `
      checkbox-minus-icon
      text-[var(--checkbox-icon-color)]
    `,
  },

  variants: {
    size: {
      small: {
        indicator: "size-[var(--checkbox-small-size)]",
        checkIcon: "size-[var(--checkbox-small-icon-size)]",
        minusIcon: "size-[var(--checkbox-small-icon-size)]",
      },

      medium: {
        indicator: "size-[var(--checkbox-medium-size)]",
        checkIcon: "size-[var(--checkbox-medium-icon-size)]",
        minusIcon: "size-[var(--checkbox-medium-icon-size)]",
      },

      large: {
        indicator: "size-[var(--checkbox-large-size)]",
        checkIcon: "size-[var(--checkbox-large-icon-size)]",
        minusIcon: "size-[var(--checkbox-large-icon-size)]",
      },
    },
  },

  defaultVariants: {
    size: "medium",
  },
});
