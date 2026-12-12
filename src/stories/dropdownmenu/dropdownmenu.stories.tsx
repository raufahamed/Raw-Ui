import { useState } from "react";

// Replace this with the actual path to your common icon module.
import {
  UserIcon,
  ShieldIcon,
  CreditCardIcon,
  CheckIcon,
} from "@/common/icons/icon";
import { DropdownMenu } from "@components/dropdownmenu";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],

  argTypes: {
    open: {
      control: "boolean",
      description: "Controls the open state of the dropdown.",
    },
    defaultOpen: {
      control: "boolean",
      description: "Initial open state when uncontrolled.",
    },
    disabled: {
      control: "boolean",
      description: "Disables the dropdown trigger.",
    },
    closeOnSelect: {
      control: "boolean",
      description: "Closes the menu after normal or radio item selection.",
    },
    onOpenChange: {
      action: "open state changed",
      description: "Called whenever the open state changes.",
    },
  },

  parameters: {
    docs: {
      source: {
        transform: (source: string) =>
          source
            .replaceAll("StyledDropdownMenuRoot", "DropdownMenu")
            .replaceAll("StyledDrodpownMenuTrigger", "DropdownMenu.Trigger")
            .replaceAll("StyledDropdownMenuContent", "DropdownMenu.Content")
            .replaceAll("StyledDropdownMenuItem", "DropdownMenu.Item")
            .replaceAll(
              "StyledDropdownMenuCheckboxItem",
              "DropdownMenu.CheckboxItem",
            )
            .replaceAll(
              "StyledDropdownMenuRadioItem",
              "DropdownMenu.RadioboxItem",
            )
            .replaceAll("StyledDropdownMenuIconItem", "DropdownMenu.IconItem")
            .replaceAll(
              "StyledDropdownMenuSeparator",
              "DropdownMenu.Seperator",
            ),
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// 1. Default - Normal Items

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState<string>("");

    const options = [
      { label: "Edit", value: "edit" },
      { label: "Duplicate", value: "duplicate" },
      { label: "Delete", value: "delete" },
    ];

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          {options.map((option, index) => (
            <>
              {index === 2 && <DropdownMenu.Seperator />}

              <DropdownMenu.Item
                key={option.value}
                selected={selected === option.value}
                onSelect={() => {
                  setSelected(option.value);
                  console.log(`${option.label} selected`);
                }}
              >
                {option.label}
              </DropdownMenu.Item>
            </>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

// 2. Checkbox Items

const checkboxOptions = [
  { label: "Email notifications", value: "email", disabled: false },
  { label: "Push notifications", value: "push", disabled: false },
  { label: "SMS notifications", value: "sms", disabled: true },
];

export const CheckboxItem: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>(["email"]);

    const handleCheckedChange = (value: string, checked: boolean) => {
      setSelected((previous) =>
        checked
          ? [...previous, value]
          : previous.filter((item) => item !== value),
      );
    };

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger>Notification Preferences</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          {checkboxOptions.map((option) => (
            <DropdownMenu.CheckboxItem
              key={option.value}
              checked={selected.includes(option.value)}
              disabled={option.disabled}
              onCheckedChange={(checked) =>
                handleCheckedChange(option.value, checked)
              }
            >
              {option.label}
            </DropdownMenu.CheckboxItem>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

// 3. Icon Items - Leading Icons

const leadingIconOptions = [
  { label: "Profile", value: "profile", icon: <UserIcon />, disabled: false },
  {
    label: "Security",
    value: "security",
    icon: <ShieldIcon />,
    disabled: false,
  },
  {
    label: "Billing",
    value: "billing",
    icon: <CreditCardIcon />,
    disabled: true,
  },
];

export const IconItemLeading: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);

    const handleSelectedChange = (value: string, isSelected: boolean) => {
      setSelected((previous) =>
        isSelected
          ? [...previous, value]
          : previous.filter((item) => item !== value),
      );
    };

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger>Account Options</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          {leadingIconOptions.map((option) => (
            <DropdownMenu.IconItem
              key={option.value}
              leadingIcon={option.icon}
              selected={selected.includes(option.value)}
              disabled={option.disabled}
              onSelectedChange={(isSelected) =>
                handleSelectedChange(option.value, isSelected)
              }
            >
              {option.label}
            </DropdownMenu.IconItem>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

// 4. Icon Items - Trailing Check Icons

const trailingIconOptions = [
  { label: "Small", value: "small", disabled: false },
  { label: "Medium", value: "medium", disabled: false },
  { label: "Large", value: "large", disabled: true },
];

export const IconItemTrailing: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>(["medium"]);

    const handleSelectedChange = (value: string, isSelected: boolean) => {
      setSelected((previous) =>
        isSelected
          ? [...previous, value]
          : previous.filter((item) => item !== value),
      );
    };

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger>Choose Sizes</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          {trailingIconOptions.map((option) => {
            const isSelected = selected.includes(option.value);

            return (
              <DropdownMenu.IconItem
                key={option.value}
                trailingIcon={isSelected ? <CheckIcon /> : undefined}
                selected={isSelected}
                disabled={option.disabled}
                onSelectedChange={(nextSelected) =>
                  handleSelectedChange(option.value, nextSelected)
                }
              >
                {option.label}
              </DropdownMenu.IconItem>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

// 5. Radio Items

const radioOptions = [
  { label: "List View", value: "list", disabled: false },
  { label: "Grid View", value: "grid", disabled: false },
  { label: "Compact View", value: "compact", disabled: true },
];

export const RadioboxItem: Story = {
  render: () => {
    const [selected, setSelected] = useState("list");

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger>Choose View</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          {radioOptions.map((option) => (
            <DropdownMenu.RadioboxItem
              key={option.value}
              name="view"
              value={option.value}
              checked={selected === option.value}
              disabled={option.disabled}
              onSelect={setSelected}
            >
              {option.label}
            </DropdownMenu.RadioboxItem>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

// 6. Keep Menu Open After Selection

export const KeepOpenOnSelect: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => {
    const [selected, setSelected] = useState("list");

    return (
      <DropdownMenu closeOnSelect={false}>
        <DropdownMenu.Trigger>Choose an Action</DropdownMenu.Trigger>

        <DropdownMenu.Content>
          <DropdownMenu.Item onSelect={() => console.log("Edit selected")}>
            Edit
          </DropdownMenu.Item>

          <DropdownMenu.Item onSelect={() => console.log("Duplicate selected")}>
            Duplicate
          </DropdownMenu.Item>

          <DropdownMenu.Seperator />

          {radioOptions.map((option) => (
            <DropdownMenu.RadioboxItem
              key={option.value}
              name="keep-open-view"
              value={option.value}
              checked={selected === option.value}
              disabled={option.disabled}
              onSelect={setSelected}
            >
              {option.label}
            </DropdownMenu.RadioboxItem>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};
