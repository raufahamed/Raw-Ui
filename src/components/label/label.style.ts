import { tv } from "tailwind-variants";

export const labelStyles = tv({
  base: `
    inline-block
    text-[length:var(--label-font-size)]
    font-[var(--label-font-weight)]
    leading-[var(--label-line-height)]
    text-[var(--label-text-color)]
    `,
});
