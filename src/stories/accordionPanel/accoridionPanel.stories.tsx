import {
  CreditCardIcon,
  InfoIcon,
  ShieldIcon,
  UserIcon,
} from "@/common/icons/icon";
import { AccordionPanel } from "@lab/accordion/accordionPanel";
import type { AccordionPanelProps } from "@lab/accordion/accordionPanel.type";
import type { Meta, StoryObj } from "@storybook/react-vite";

type AccordionPanelStoryArgs = {
  type: "single" | "multiple";
};

const items = [
  {
    value: "general",
    title: "General Information",
    leftIcon: <InfoIcon />,
    content: (
      <p className="text-sm leading-6">
        Find general information about your account, application features, and
        available settings.
      </p>
    ),
  },
  {
    value: "account",
    title: "Account Settings",
    leftIcon: <UserIcon />,
    content: (
      <p className="text-sm leading-6">
        Manage your profile, update personal information, and customize your
        account preferences.
      </p>
    ),
  },
  {
    value: "security",
    title: "Security",
    leftIcon: <ShieldIcon />,
    content: (
      <p className="text-sm leading-6">
        Manage your password, authentication methods, and account security
        preferences.
      </p>
    ),
  },
  {
    value: "billing",
    title: "Billing",
    leftIcon: <CreditCardIcon />,
    content: (
      <p className="text-sm leading-6">
        View your billing details, payment methods, and subscription
        information.
      </p>
    ),
  },
];

const meta = {
  title: "Lab/AccordionPanel",
  component: AccordionPanel,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description: "The list of items displayed in the accordion panel.",
      table: {
        category: "Content",
        type: { summary: "AccordionPanelItem[]" },
      },
    },
    type: {
      control: "inline-radio",
      options: ["single", "multiple"],
      description: "Controls how many accordion items can be open at once.",
      table: {
        category: "Behavior",
        type: { summary: '"single" | "multiple"' },
        defaultValue: { summary: "single" },
      },
    },
    value: {
      control: "object",
      description: "Controls the currently open accordion items.",
      table: {
        category: "Behavior",
        type: { summary: "string[]" },
      },
    },
    defaultValue: {
      control: "object",
      description: "Sets the initially open accordion items.",
      table: {
        category: "Behavior",
        type: { summary: "string[]" },
      },
    },
    onValueChange: {
      action: "value changed",
      description: "Callback fired when the open accordion items change.",
      table: {
        category: "Events",
        type: { summary: "(value: string[]) => void" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Disables interaction with the entire accordion.",
      table: {
        category: "Behavior",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
  },
} satisfies Meta<AccordionPanelProps>;

export default meta;

type Story = StoryObj<AccordionPanelStoryArgs>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: "520px" }}>
      <AccordionPanel type={args.type} items={items} />
    </div>
  ),
};

export const Single: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <AccordionPanel type="single" items={items.map(({ ...item }) => item)} />
    </div>
  ),
};

export const Multiple: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <AccordionPanel type="multiple" items={items} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <AccordionPanel
        type="multiple"
        items={[
          ...items.slice(0, 2),
          {
            ...items[2],
            disabled: true,
          },
          items[3],
        ]}
      />
    </div>
  ),
};
