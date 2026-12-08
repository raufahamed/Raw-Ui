import { tv } from "tailwind-variants";

export const dialogStyles = tv({
  slots: {
    overlay: `
      fixed inset-0
      z-[var(--dialog-overlay-z-index)]
      bg-[var(--dialog-overlay-bg)]
    `,

    content: `
      fixed
      left-1/2 top-1/2
      z-[var(--dialog-content-z-index)]
      w-[var(--dialog-width)]
      max-w-[var(--dialog-max-width)]
      -translate-x-1/2 -translate-y-1/2
      rounded-[var(--dialog-border-radius)]
      border border-[var(--dialog-border-color)]
      bg-[var(--dialog-bg)]
      p-[var(--dialog-padding)]
      shadow-[var(--dialog-shadow)]
      outline-none
    `,

    close: `
      absolute right-3 top-3
      flex items-center justify-center
      size-[var(--dialog-close-size)]
      rounded-md
      text-[var(--dialog-close-color)]
      transition-colors
      hover:bg-[var(--dialog-close-hover-bg)]
      hover:text-[var(--dialog-close-hover-color)]
      focus-visible:outline-2
      focus-visible:outline-offset-2
      cursor-pointer
    `,
  },
});
