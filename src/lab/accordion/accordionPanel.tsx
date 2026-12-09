import { Accordion } from "@components/accordion";
import { ChevronDownIcon } from "@/common/icons/icon";

import type { AccordionPanelProps } from "./accordionPanel.type";

export const AccordionPanel = (props: AccordionPanelProps) => {
  const {
    type = "single",
    items,
    value,
    defaultValue,
    onValueChange,
    disabled = false,
  } = props;

  return (
    <Accordion
      type={type}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      {items.map((item) => {
        const {
          value: itemValue,
          title,
          content,
          leftIcon,
          rightIcon,
          disabled: itemDisabled = false,
        } = item;

        const itemRightIcon =
          rightIcon === undefined ? (
            <ChevronDownIcon className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
          ) : (
            rightIcon
          );

        return (
          <Accordion.Item
            key={itemValue}
            value={itemValue}
            disabled={itemDisabled}
          >
            <Accordion.Trigger leftIcon={leftIcon} rightIcon={itemRightIcon}>
              {title}
            </Accordion.Trigger>

            <Accordion.Content>{content}</Accordion.Content>
          </Accordion.Item>
        );
      })}
    </Accordion>
  );
};
