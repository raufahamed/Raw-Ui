import { tv } from "tailwind-variants";

export const spinnerStyles = tv({
  slots: {
    root: "flex items-center justify-center gap-3",
    spinner: "relative inline-block shrink-0 rounded-full",
    label: "text-inherit",
  },

  variants: {
    size: {
      small: {
        spinner: "size-[var(--spinner-size-small)]",
        label: "text-sm",
      },
      medium: {
        spinner: "size-[var(--spinner-size-medium)]",
        label: "text-md",
      },
      large: {
        spinner: "size-[var(--spinner-size-large)]",
        label: "text-xl",
      },
    },

    color: {
      primary: {
        spinner: "text-[var(--spinner-color-primary)]",
      },
      secondary: {
        spinner: "text-[var(--spinner-color-secondary)]",
      },
      inherit: {
        spinner: "text-inherit",
      },
    },

    variant: {
      indeterminate: {
        spinner:
          "border-[length:var(--spinner-stroke-width)] border-solid border-[var(--spinner-track-color)] [border-top-color:currentColor] animate-[spinner-rotate_var(--spinner-animation-duration)_linear_infinite] motion-reduce:animate-none",
      },
      determinate: {
        spinner: "spinner--determinate",
      },
    },
  },

  defaultVariants: {
    size: "medium",
    color: "primary",
    variant: "indeterminate",
  },
});
