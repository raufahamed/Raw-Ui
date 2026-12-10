import { forwardRef } from "react";
import type {
  DropdownMenuCheckboxItemProps,
  DropdownMenuIconItemProps,
  DropdownMenuItemProps,
  DropdownMenuRadioItemProps,
} from "./dropdownmenu.types";
import { useDropdownMenuContext } from "./dropdownmenu.context";

export const UnStyledDropdownMenuItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuItemProps
>((props, ref) => {
  const { children, onSelect, disabled, selected } = props;
  const { onOpenChange, closeOnSelect } = useDropdownMenuContext();

  const handleOnclick = () => {
    if (disabled) return;
    onSelect();

    if (closeOnSelect) {
      onOpenChange(false);
    }
  };

  return (
    <button
      {...props}
      ref={ref}
      onClick={handleOnclick}
      disabled={disabled}
      data-selected={selected}
      role="menuitem"
    >
      {children}
    </button>
  );
});

export const UnstyledDropdownMenuCheckboxItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuCheckboxItemProps
>((props, ref) => {
  const {
    children,
    checked,
    onCheckedChange,
    disabled = false,
    ...rest
  } = props;

  const handleClick = () => {
    if (disabled) return;

    onCheckedChange?.(!checked);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={handleClick}
    >
      {children}
    </button>
  );
});

export const UnstyledDropdownMenuRadioItem = forwardRef<
  HTMLDivElement,
  DropdownMenuRadioItemProps
>((props, ref) => {
  const {
    children,
    value,
    checked,
    disabled = false,
    onSelect,
    ...rest
  } = props;

  const { onOpenChange, closeOnSelect } = useDropdownMenuContext();

  const handleSelect = () => {
    if (disabled || checked) return;

    onSelect?.(value);

    if (closeOnSelect) {
      onOpenChange(false);
    }
  };

  return (
    <div
      {...rest}
      ref={ref}
      role="menuitemradio"
      aria-checked={checked}
      aria-disabled={disabled}
      data-state={checked ? "checked" : "unchecked"}
      data-disabled={disabled ? "" : undefined}
      tabIndex={disabled ? -1 : 0}
      onClick={handleSelect}
    >
      {children}
    </div>
  );
});

export const UnstyledDropdownMenuIconItem = forwardRef<
  HTMLDivElement,
  DropdownMenuIconItemProps
>((props, ref) => {
  const {
    children,
    selected = false,
    onSelectedChange,
    disabled = false,
  } = props;

  const handleSelect = () => {
    if (disabled) return;

    onSelectedChange?.(!selected);
  };

  return (
    <div
      {...props}
      ref={ref}
      role="menuitemcheckbox"
      aria-checked={selected}
      aria-disabled={disabled}
      data-selected={selected}
      data-state={selected ? "checked" : "unchecked"}
      data-disabled={disabled ? "" : undefined}
      tabIndex={disabled ? -1 : 0}
      onClick={handleSelect}
    >
      {children}
    </div>
  );
});
