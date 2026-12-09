import { tv } from "tailwind-variants";

export const skeletonStyles = tv({
  base: "inline-block bg-[var(--skeleton-background)]",

  variants: {
    variant: {
      text: `
            size-[var(--skeleton-text-size)]
            rounded-[var(--skeleton-radius-small)]
            `,
      circular: `
            size-[var(--skeleton-circular-size)]
            rounded-full
            `,
      rectangular: `
            w-[var(--skeleton-rectangular-width)]
            h-[var(--skeleton-rectangular-height)]
            rounded-[var(--skeleton-radius-medium)]
      `,
    },
    animation: {
      pulse: "skeleton--pulse",
      wave: "skeleton--wave",
      false: "",
    },
  },
  defaultVariants: {
    variant: "text",
    animation: "pulse",
  },
});
