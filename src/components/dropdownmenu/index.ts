import {
  StyledDropdownMenuRoot,
  StyledDrodpownMenuTrigger,
  StyledDropdownMenuContent,
  StyledDropdownMenuItem,
  StyledDropdownMenuCheckboxItem,
  StyledDropdownMenuRadioItem,
  StyledDropdownMenuIconItem,
  StyledDropdownMenuSeparator,
} from "./dropdownmenu";

export const DropdownMenu = Object.assign(StyledDropdownMenuRoot, {
  Trigger: StyledDrodpownMenuTrigger,
  Content: StyledDropdownMenuContent,
  Item: StyledDropdownMenuItem,
  CheckboxItem: StyledDropdownMenuCheckboxItem,
  RadioboxItem: StyledDropdownMenuRadioItem,
  IconItem: StyledDropdownMenuIconItem,
  Seperator: StyledDropdownMenuSeparator,
});

export type {
  StyledDropdownMenuRootProps as DropdownMenuRootProps,
  StyledDropdownMenuTriggerProps as DropdownMenuTriggerProps,
  StyledDropdownMenuContentProps as DropdownMenuContentProps,
  StyledDropdownMenuItemProps as DropdownMenuItemProps,
  StyledDropdownMenuCheckboxItemProps as DropdownMenuCheckboxItemProps,
  StyledDropdownMenuRadioItemProps as DropdownMenuRadioItemProps,
  StyledDropdownMenuIconItemProps as DropdownMenuIconItemProps,
  StyledDropdownMenuSeparatorProps as DropdownMenuSeparatorProps,
} from "./dropdownmenu.types";
