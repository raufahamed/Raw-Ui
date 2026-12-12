import {
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
} from "@components/popover/popover";

export const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
});

export type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverContentProps,
} from "./popover.type";
