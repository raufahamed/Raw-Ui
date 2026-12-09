import { forwardRef } from "react";
import clsx from "clsx";

import { popoverStyles } from "./popover.styles";
import type {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from "./popover.type";
import {
  UnstyledPopover,
  UnstyledPopoverTrigger,
} from "@primitives/popover/popover";
import { buttonStyles } from "@components/button/button.style";
import { UnstyledPopoverContent } from "@primitives/popover/popoverContent";
import "./popover.css";
import "@components/button/button.css";

export const PopoverRoot = forwardRef<HTMLDivElement, PopoverProps>(
  (props, ref) => {
    const { __unsafeClassName, ...rest } = props;
    const styles = popoverStyles();
    const className = clsx(styles.root(), __unsafeClassName);

    return <UnstyledPopover {...rest} ref={ref} className={className} />;
  },
);

export const PopoverTrigger = forwardRef<
  HTMLButtonElement,
  PopoverTriggerProps
>((props, ref) => {
  const {
    variant = "outline",
    size = "medium",
    __unsafeClassName,
    ...rest
  } = props;

  const styles = popoverStyles();
  const className = clsx(
    buttonStyles({ variant, size }),
    styles.trigger(),
    __unsafeClassName,
  );

  return <UnstyledPopoverTrigger {...rest} ref={ref} className={className} />;
});

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  (props, ref) => {
    const { __unsafeClassName, background = "default", ...rest } = props;
    const styles = popoverStyles();
    const className = clsx(styles.content({ background }), __unsafeClassName);
    return <UnstyledPopoverContent {...rest} ref={ref} className={className} />;
  },
);
