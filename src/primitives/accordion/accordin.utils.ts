import type { AccordionType } from "./accordion.type";

export const normalizeOpenItems = (
  items: string[],
  type: AccordionType,
): string[] => {
  if (type === "single") {
    return items.slice(0, 1);
  }

  return items;
};
