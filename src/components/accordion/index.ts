import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "./accordion";

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});

export type {
  AccordionProps,
  AccordionItemProps,
  AccordionContentProps,
  AccordionTriggerProps,
} from "./accordion.type";
