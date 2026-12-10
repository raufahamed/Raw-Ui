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
