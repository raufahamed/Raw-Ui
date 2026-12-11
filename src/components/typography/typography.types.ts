import type { ElementType, ComponentPropsWithoutRef } from "react";

export type TypographyVariant =
  | "header1"
  | "header2"
  | "header3"
  | "subtitle1"
  | "subtitle2"
  | "body1"
  | "body2"
  | "caption"
  | "overline";

export type TypographyWeight = "normal" | "medium" | "semibold" | "bold";

export type TypographyColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "disabled"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

type TypographyOwnProps<T extends ElementType> = {
  as?: T;
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  color?: TypographyColor;
  __unsafeClassName?: string;
};

export type TypographyProps<T extends ElementType = "p"> =
  TypographyOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof TypographyOwnProps<T>>;
