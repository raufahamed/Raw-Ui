import { tv } from "tailwind-variants";

export const toastStyles = tv({
  slots: {
    root: `
        toast-enter
        flex
        items-center
        w-[var(--toast-width)]
        min-h-[var(--toast-min-height)]
        gap-[var(--toast-gap)]
        px-[var(--toast-padding-x)]
        py-[var(--toast-padding-y)]
        border border-[length:var(--toast-border-width)]
        rounded-[var(--toast-border-radius)]
        `,
    icon: `
        shrink-0
        size-[var(--toast-icon-size)]
        `,
    content: `
        flex 
        flex-1
        flex-col
        text-[length:var(--toast-description-font-size)]
        `,
  },
  variants: {
    type: {
      success: {
        root: `
                bg-[var(--toast-success-bg)]
                border-[var(--toast-success-border)]
                text-[var(--toast-success-text)]
                `,
        icon: `text-[var(--toast-success-icon)]`,
      },
      info: {
        root: `
                bg-[var(--toast-info-bg)]
                border-[var(--toast-info-border)]
                text-[var(--toast-info-text)]
                `,
        icon: `text-[var(--toast-info-icon)]`,
      },
      warning: {
        root: `
                bg-[var(--toast-warning-bg)]
                border-[var(--toast-warning-border)]
                text-[var(--toast-warning-text)]
                `,
        icon: `text-[var(--toast-warning-icon)]`,
      },
      error: {
        root: `
                bg-[var(--toast-error-bg)]
                border-[var(--toast-error-border)]
                text-[var(--toast-error-text)]
                `,
        icon: `text-[var(--toast-error-icon)]`,
      },
    },
  },
  defaultVariants: {
    type: "success",
  },
});

export const toastContainerStyles = tv({
  base: `
    fixed 
    z-50
    flex
    flex-col
    gap-3
    `,
  variants: {
    position: {
      "top-left": `
             top-4
             left-4
        `,
      "top-right": `
             top-4
             right-4
        `,
      "bottom-left": `
                bottom-4
                left-4
        `,
      "bottom-right": `
                bottom-4
                right-4
        `,
      "bottom-center": `
                bottom-4
                left-1/2
                -translate-x-1/2
      `,
    },
  },
  defaultVariants: {
    position: "top-right",
  },
});
