import { tv } from "tailwind-variants";

export const typographyStyles = tv({
  base: "font-sans",

  variants: {
    variant: {
      header1:
        "text-[length:var(--typography-header1-font-size)] leading-[var(--typography-header1-line-height)]",
      header2:
        "text-[length:var(--typography-header2-font-size)] leading-[var(--typography-header2-line-height)]",
      header3:
        "text-[length:var(--typography-header3-font-size)] leading-[var(--typography-header3-line-height)]",
      subtitle1:
        "text-[length:var(--typography-subtitle1-font-size)] leading-[var(--typography-subtitle1-line-height)]",
      subtitle2:
        "text-[length:var(--typography-subtitle2-font-size)] leading-[var(--typography-subtitle2-line-height)]",
      body1:
        "text-[length:var(--typography-body1-font-size)] leading-[var(--typography-body1-line-height)]",
      body2:
        "text-[length:var(--typography-body2-font-size)] leading-[var(--typography-body2-line-height)]",
      caption:
        "text-[length:var(--typography-caption-font-size)] leading-[var(--typography-caption-line-height)]",
      overline:
        "text-[length:var(--typography-overline-font-size)] leading-[var(--typography-overline-line-height)]",
    },

    weight: {
      normal: "font-[var(--typography-font-weight-normal)]",
      medium: "font-[var(--typography-font-weight-medium)]",
      semibold: "font-[var(--typography-font-weight-semibold)]",
      bold: "font-[var(--typography-font-weight-bold)]",
    },

    color: {
      primary: "text-[var(--typography-color-primary)]",
      secondary: "text-[var(--typography-color-secondary)]",
      tertiary: "text-[var(--typography-color-tertiary)]",
      disabled: "text-[var(--typography-color-disabled)]",
      success: "text-[var(--typography-color-success)]",
      warning: "text-[var(--typography-color-warning)]",
      error: "text-[var(--typography-color-error)]",
      info: "text-[var(--typography-color-info)]",
      inherit: "text-inherit",
    },
  },

  defaultVariants: {
    variant: "body1",
    weight: "normal",
    color: "primary",
  },
});
