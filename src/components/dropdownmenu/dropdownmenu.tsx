import "@components/button/button.css";
import { buttonStyles } from "@components/button/button.style";
import { Checkbox } from "@components/checkbox";
import { RadioBox } from "@components/radio";
import {
  UnstyledDropdownMenuIconItem,
  UnstyledDropdownMenuRadioItem,
} from "@primitives/dropdownmenu/dropdownmenuItems";
import {
  UnstyledDropdownMenuCheckboxItem,
  UnstyledDropdownMenuContent,
  UnStyledDropdownMenuItem,
  UnstyledDropdownMenuRoot,
  UnstyledDropdownMenuTrigger,
} from "@primitives/index";
import { clsx } from "clsx";
import "./dropdownmenu.css";
import { dropdownMenuStyles } from "./dropdownmenu.styles";
import type {
  StyledDropdownMenuCheckboxItemProps,
  StyledDropdownMenuContentProps,
  StyledDropdownMenuIconItemProps,
  StyledDropdownMenuItemProps,
  StyledDropdownMenuRadioItemProps,
  StyledDropdownMenuRootProps,
  StyledDropdownMenuSeparatorProps,
  StyledDropdownMenuTriggerProps,
} from "./dropdownmenu.types";

const styles = dropdownMenuStyles();

export const StyledDropdownMenuRoot = (props: StyledDropdownMenuRootProps) => {
  const { children, open, defaultOpen, onOpenChange, disabled, closeOnSelect } =
    props;

  return (
    <UnstyledDropdownMenuRoot
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      disabled={disabled}
      closeOnSelect={closeOnSelect}
    >
      {children}
    </UnstyledDropdownMenuRoot>
  );
};

export const StyledDrodpownMenuTrigger = (
  props: StyledDropdownMenuTriggerProps,
) => {
  const {
    children,
    disabled = false,
    __unsafeClassName,
    size = "medium",
    variant = "outline",
  } = props;

  const styles = buttonStyles({
    variant: variant,
    size: size,
  });

  return (
    <UnstyledDropdownMenuTrigger
      disabled={disabled}
      className={clsx(styles, __unsafeClassName)}
    >
      {children}
    </UnstyledDropdownMenuTrigger>
  );
};

export const StyledDropdownMenuContent = (
  props: StyledDropdownMenuContentProps,
) => {
  const {
    children,
    side,
    align,
    sideoffset: sideOffset,
    __unsafeClassName,
    ...rest
  } = props;

  const className = clsx(styles.content(), __unsafeClassName);

  return (
    <UnstyledDropdownMenuContent
      {...rest}
      side={side}
      align={align}
      sideoffset={sideOffset}
      className={className}
    >
      {children}
    </UnstyledDropdownMenuContent>
  );
};

export const StyledDropdownMenuItem = (props: StyledDropdownMenuItemProps) => {
  const {
    children,
    onSelect,
    disabled = false,
    __unsafeClassName,
    ...rest
  } = props;
  const className = clsx(styles.item(), __unsafeClassName);
  return (
    <UnStyledDropdownMenuItem
      {...rest}
      onSelect={onSelect}
      disabled={disabled}
      className={className}
    >
      {children}
    </UnStyledDropdownMenuItem>
  );
};

export const StyledDropdownMenuCheckboxItem = (
  props: StyledDropdownMenuCheckboxItemProps,
) => {
  const {
    children,
    checked,
    onCheckedChange,
    disabled = false,
    __unsafeClassName,
    ...rest
  } = props;

  const className = clsx("gap-3", styles.item(), __unsafeClassName);

  return (
    <UnstyledDropdownMenuCheckboxItem
      {...rest}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={className}
    >
      <Checkbox checked={checked} disabled={disabled} tabIndex={-1} />
      {children}
    </UnstyledDropdownMenuCheckboxItem>
  );
};

export const StyledDropdownMenuRadioItem = (
  props: StyledDropdownMenuRadioItemProps,
) => {
  const {
    children,
    name,
    value,
    checked,
    onSelect,
    disabled = false,
    __unsafeClassName,
    ...rest
  } = props;

  const className = clsx(styles.item(), __unsafeClassName);

  return (
    <UnstyledDropdownMenuRadioItem
      {...rest}
      name={name}
      value={value}
      checked={checked}
      onSelect={onSelect}
      disabled={disabled}
      className={className}
    >
      <RadioBox
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        tabIndex={-1}
      />
      {children}
    </UnstyledDropdownMenuRadioItem>
  );
};

export const StyledDropdownMenuIconItem = (
  props: StyledDropdownMenuIconItemProps,
) => {
  const {
    children,
    selected = false,
    onSelectedChange,
    disabled = false,
    leadingIcon,
    trailingIcon,
    __unsafeClassName,
    ...rest
  } = props;

  const rootClassName = clsx(
    styles.item(),
    __unsafeClassName,
    "justify-between",
  );
  return (
    <UnstyledDropdownMenuIconItem
      {...rest}
      selected={selected}
      onSelectedChange={onSelectedChange}
      disabled={disabled}
      className={rootClassName}
    >
      <div className={styles.itemSpace()}>
        {leadingIcon}
        {children}
      </div>
      {trailingIcon}
    </UnstyledDropdownMenuIconItem>
  );
};

export const StyledDropdownMenuSeparator = (
  props: StyledDropdownMenuSeparatorProps,
) => {
  const { __unsafeClassName, ...rest } = props;

  return (
    <div
      {...rest}
      role="separator"
      aria-orientation="horizontal"
      className={clsx(styles.separator(), __unsafeClassName)}
    />
  );
};
