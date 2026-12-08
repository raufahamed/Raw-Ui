import { forwardRef } from "react";
import type {
  DialogCloseProps,
  DialogContentProps,
  DialogOverlayProps,
  DialogProps,
  DialogTriggerProps,
} from "./dialog.type";
import { UnstyledDialog, UnstyledDialogTrigger } from "@primitives/index";
import {
  UnstyledDialogClose,
  UnstyledDialogContent,
  UnstyledDialogOverlay,
} from "@primitives/dialog/dialog";
import { dialogStyles } from "./dialog.styles";
import { clsx } from "clsx";
import "./dialog.css";
import { buttonStyles } from "@components/button/button.style";

export const DialogRoot = forwardRef<HTMLDivElement, DialogProps>(
  (props, ref) => {
    return <UnstyledDialog {...props} ref={ref} />;
  },
);

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "small",
      __unsafeClassName,
      ...restProps
    } = props;
    const className = clsx(
      buttonStyles({ variant: variant, size: size }),
      __unsafeClassName,
    );
    return (
      <UnstyledDialogTrigger {...restProps} ref={ref} className={className} />
    );
  },
);

export const DialogOverlay = forwardRef<HTMLDivElement, DialogOverlayProps>(
  (props, ref) => {
    const styles = dialogStyles();

    return (
      <UnstyledDialogOverlay
        {...props}
        ref={ref}
        className={clsx(styles.overlay(), props.__unsafeClassName)}
      />
    );
  },
);

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  (props, ref) => {
    const styles = dialogStyles();

    return (
      <UnstyledDialogContent
        {...props}
        ref={ref}
        className={clsx(styles.content(), props.__unsafeClassName)}
      />
    );
  },
);

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  (props, ref) => {
    const styles = dialogStyles();

    return (
      <UnstyledDialogClose
        {...props}
        ref={ref}
        className={clsx(styles.close(), props.__unsafeClassName)}
      />
    );
  },
);
