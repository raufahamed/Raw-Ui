import { createElement } from "react";
import type { ElementType } from "react";
import clsx from "clsx";
import "./typography.css";

import { typographyStyles } from "./typography.styles";
import type { TypographyProps } from "./typography.types";

export function Typography<T extends ElementType = "p">(
  props: TypographyProps<T>,
) {
  const { as, variant, weight, color, __unsafeClassName, ...rest } = props;

  const Component = as || "p";

  const className = clsx(
    typographyStyles({ variant, weight, color }),
    __unsafeClassName,
  );

  return createElement(Component, {
    ...rest,
    className,
  } as React.ComponentPropsWithoutRef<T>);
}
