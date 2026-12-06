import { Checkbox } from "@components/checkbox";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        transform: (src: string) =>
          src.replaceAll("StyledCheckbox", "Checkbox"),
      },
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    checked: {
      control: "boolean",
    },
    indeterminate: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Checkbox>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default: Story = {
  args: {
    size: "medium",
    disabled: false,
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    size: "medium",
    disabled: false,
  },
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
    size: "medium",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    size: "medium",
  },
};

export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
    size: "medium",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox size="small" defaultChecked />
      <Checkbox size="medium" defaultChecked />
      <Checkbox size="large" defaultChecked />
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox size="medium" />
      <Checkbox size="medium" defaultChecked />
      <Checkbox size="medium" indeterminate />
      <Checkbox size="medium" disabled />
      <Checkbox size="medium" disabled defaultChecked />
    </div>
  ),
};
