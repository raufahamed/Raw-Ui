import { tv } from "tailwind-variants";

export const alertStyle = tv({
  slots: {
    root: `
        flex
        items-start
        gap-[var(--alert-gap)]
        w-full
        border
        rounded-[var(--alert-border-radius)]
        border-[length:var(--alert-border-width)]
        px-[var(--alert-padding-x)]
        py-[var(--alert-padding-y)]
        `,
    icon: `
        shrink-0
        size-5
        mt-0.5
        `,
    content: `
        flex 
        flex-1
        flex-col
        gap-1
    `,
    title: `
       font-semibold
       text-md
    `,
    description: `
        text-sm
        leading-relaxed
    `,
    closeButton: `
        shrink-0
        inline-flex
        items-center
        justify-center
        size-[var(--alert-close-size)]
        rounded
        text-[var(--alert-close-color)]
        hover:bg-[var(--alert-close-hover-bg)]
        transition-colors
        cursor-pointer
    `,
  },
  variants: {
    variant: {
      info: {
        root: `
                bg-[var(--alert-info-bg)]
                border-[var(--alert-info-border)]
                text-[var(--alert-info-text)]
                `,
        icon: `text-[var(--alert-info-icon)]`,
      },
      success: {
        root: `
                bg-[var(--alert-success-bg)]
                border-[var(--alert-success-border)]
                text-[var(--alert-success-text)]
                `,
        icon: `text-[var(--alert-success-icon)]`,
      },
      warning: {
        root: `
                bg-[var(--alert-warning-bg)]
                border-[var(--alert-warning-border)]
                text-[var(--alert-warning-text)]
                `,
        icon: `text-[var(--alert-warning-icon)]`,
      },
      error: {
        root: `
                bg-[var(--alert-error-bg)]
                border-[var(--alert-error-border)]
                text-[var(--alert-error-text)]
                `,
        icon: `text-[var(--alert-error-icon)]`,
      },
    },
  },
  defaultVariants: {
    variant: "info",
  },
});
