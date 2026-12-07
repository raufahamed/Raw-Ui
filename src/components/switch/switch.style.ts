import { tv } from "tailwind-variants";

export const switchStyles = tv({
  slots: {
    root: `
        group
        relative
        inline-flex
        items-center
        justify-center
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
    track: `
        inline-flex
        items-center
        rounded-[var(--switch-border-radius)]
        border-[length:var(--switch-border-width)]
        border-transparent
        bg-[var(--switch-bg)]
        p-[var(--switch-thumb-offset)]
        transition-colors
        group-has-[:checked]:bg-[var(--switch-checked-bg)]

        group-has-[:focus-visible]:outline
        group-has-[:focus-visible]:outline-2 
        group-has-[:focus-visible]:outline-[var(--switch-focus-color)]
        group-has-[:focus-visible]:outline-offset-2

        group-has-[:disabled]:cursor-not-allowed
        group-has-[:disabled]:bg-[var(--switch-disabled-bg)]
        group-has-[:disabled]:group-has:[:checked]:bg-[var(--switch-disabled-checked-bg)]
        `,
    thumb: `
            block
            shrink-0
            rounded-full
            bg-[var(--switch-thumb-color)]
            transition-transform
            group-has-[:disabled]:bg-[var(--switch-disabled-thumb-color)]
            group-has-[:checked]:translate-x-[var(--switch-thumb-travel)]
        `,
  },
  variants: {
    size: {
      small: {
        track: `
            w-[var(--switch-small-width)]
            h-[var(--switch-small-height)]
            `,
        thumb: `
            size-[var(--switch-small-thumb-size)] 
            [--switch-thumb-travel:var(--switch-small-thumb-travel)]
        `,
      },
      medium: {
        track: `
            w-[var(--switch-medium-width)]
            h-[var(--switch-medium-height)]
            `,
        thumb: `
            size-[var(--switch-medium-thumb-size)]
            [--switch-thumb-travel:var(--switch-medium-thumb-travel)]
            `,
      },
      large: {
        track: `
            w-[var(--switch-large-width)]
            h-[var(--switch-large-height)]
            `,
        thumb: `
            size-[var(--switch-large-thumb-size)]
            [--switch-thumb-travel:var(--switch-large-thumb-travel)]
            `,
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});
