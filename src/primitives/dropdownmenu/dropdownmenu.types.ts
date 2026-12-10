import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

// Root
export interface DropdownMenuRootProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
}

// Trigger
export interface DropdownMenuTriggerProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick" | "type" | "aria-haspopup" | "aria-expanded"
> {
  children: ReactNode;
}

// Content
export type DropdownMenuSide = "top" | "bottom" | "left" | "right";
export type DropdownMenuAlign = "start" | "center" | "end";

export interface DropdownMenuContentProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onKeyDown" | "role" | "tabIndex" | "style"
> {
  children: ReactNode;
  side?: DropdownMenuSide;
  align?: DropdownMenuAlign;
  sideoffset?: number;
}

// Normal Item
export interface DropdownMenuItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "onClick" | "onSelect" | "type" | "role"
> {
  children: ReactNode;
  onSelect: () => void;
  selected?: boolean;
}

// Checkbox Item
export interface DropdownMenuCheckboxItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "onClick" | "type" | "role"
> {
  children: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

// Radio Item
export interface DropdownMenuRadioItemProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onClick" | "role" | "tabIndex" | "onSelect"
> {
  children: ReactNode;
  name: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
  onSelect: (value: string) => void;
}

// Icon Item
export interface DropdownMenuIconItemProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onClick" | "role" | "tabIndex"
> {
  children: ReactNode;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  disabled?: boolean;
}
