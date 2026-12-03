import { tv } from "tailwind-variants";

export const textFieldStyles = tv({
  slots: {
    root: "flex w-full flex-col gap-1",
    message: `
      text-[length:var(--text-field-helper-font-size)]
      leading-4
      text-[var(--text-field-helper-color)]
    `,
  },
  variants: {
    error: {
      true: {
        message: "text-[var(--text-field-error-color)]",
      },
      false: {
        message: "",
      },
    },
  },
});
