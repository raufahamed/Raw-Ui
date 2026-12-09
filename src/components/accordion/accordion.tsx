import { forwardRef } from "react";
import clsx from "clsx";
import { accordionStyles } from "./accordion.style";
import {
  UnstyledAccordion,
  UnstyledAccordionContent,
  UnstyledAccordionItem,
  UnstyledAccordionTrigger,
} from "@primitives/accordion/accordion";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.type";
import "./accordion.css";

const {
  root,
  item,
  trigger,
  content,
  contentInner,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  triggerContent,
} = accordionStyles();

// Accordion root
export const AccordionRoot = forwardRef<HTMLDivElement, AccordionProps>(
  (props, ref) => {
    const { __unsafeClassName, ...accordionProps } = props;

    const rootClassName = clsx(root(), __unsafeClassName);

    return (
      <UnstyledAccordion
        ref={ref}
        {...accordionProps}
        className={rootClassName}
      />
    );
  },
);

// Accordion item
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  (props, ref) => {
    const { __unsafeClassName, ...itemProps } = props;

    const itemClassName = clsx(item(), __unsafeClassName);

    return (
      <UnstyledAccordionItem
        ref={ref}
        {...itemProps}
        className={itemClassName}
      />
    );
  },
);

// Accordion trigger
export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>((props, ref) => {
  const { __unsafeClassName, leftIcon, rightIcon, children, ...triggerProps } =
    props;

  const triggerClassName = clsx(trigger(), __unsafeClassName);

  return (
    <UnstyledAccordionTrigger
      ref={ref}
      {...triggerProps}
      className={triggerClassName}
    >
      <span className={triggerContent()}>
        {leftIcon && <span className={LeftIcon()}>{leftIcon}</span>}

        {children}
      </span>

      {rightIcon && <span className={RightIcon()}>{rightIcon}</span>}
    </UnstyledAccordionTrigger>
  );
});

// Accordion content
export const AccordionContent = forwardRef<
  HTMLDivElement,
  AccordionContentProps
>((props, ref) => {
  const { __unsafeClassName, children, ...contentProps } = props;

  const contentClassName = clsx(content(), __unsafeClassName);

  return (
    <UnstyledAccordionContent
      ref={ref}
      {...contentProps}
      className={contentClassName}
    >
      <div className={contentInner()}>{children}</div>
    </UnstyledAccordionContent>
  );
});
