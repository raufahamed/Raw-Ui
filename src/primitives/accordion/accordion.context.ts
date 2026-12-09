import { createContext, useContext } from "react";
import type { AccordionType } from "./accordion.type";

interface AccordionContextValue {
  type: AccordionType;
  openItems: string[];
  disabled: boolean;
  toggleItem: (value: string) => void;
}

interface AccordionItemContextValue {
  value: string;
  disabled: boolean;
  isOpen: boolean;
  triggerId: string;
  contentId: string;
}

export const AccordionContext = createContext<AccordionContextValue | null>(
  null,
);

export const AccordionItemContext =
  createContext<AccordionItemContextValue | null>(null);

export const useAccordionContext = () => {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("Accordion components must be used within Accordion.");
  }

  return context;
};

export const useAccordionItemContext = () => {
  const context = useContext(AccordionItemContext);

  if (!context) {
    throw new Error(
      "Accordion.Trigger and Accordion.Content must be used within Accordion.Item.",
    );
  }

  return context;
};
