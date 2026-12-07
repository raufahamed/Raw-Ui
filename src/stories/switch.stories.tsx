import { Switch } from "@components/switch";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        transform: (src: string) => src.replaceAll("StyledSwitch", "Switch"),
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
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "medium",
    disabled: false,
  },
};

export const CheckedSwtich: Story = {
  args: {
    size: "medium",
    checked: true,
  },
};

export const DisabledSwitch: Story = {
  args: {
    size: "medium",
    checked: true,
    disabled: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch size="small" />
      <Switch size="medium" />
      <Switch size="large" />
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch size="small" checked={false} />
      <Switch size="medium" checked />
      <Switch size="large" disabled />
      <Switch size="large" disabled checked />
    </div>
  ),
};
