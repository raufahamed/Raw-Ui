import { Spinner } from "@components/spinner";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  argTypes: {
    variant: {
      control: "select",
      description: "select the needed variant",
      options: ["indeterminate", "determinate"],
    },
    value: {
      control: "number",
      description: "this value is for the determinate",
    },
    color: {
      control: "select",
      description: "we can choose different colors",
      options: ["primary", "secondary", "inherit"],
    },
    size: {
      control: "select",
      description: "we can change size as well",
      options: ["small", "medium", "large"],
    },
    label: {
      control: "text",
      description: "add the label text you want near the spinner",
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Indeterminate: Story = {
  args: {
    variant: "indeterminate",
    size: "medium",
    label: <div className="text-red-900">indeterminate spinner ...</div>,
  },
};

export const Determinate: Story = {
  args: {
    variant: "determinate",
    size: "medium",
    value: 60,
    label: <div className="text-red-900">determinate spinner ...</div>,
  },
};

export const SpinnerColors: Story = {
  render: () => (
    <div className="flex flex-col items-start  gap-2 text-red-400">
      <Spinner size="medium" color="primary" label="primary color" />
      <Spinner size="medium" color="secondary" label="secondary color" />
      <Spinner size="medium" color="inherit" label="inherit color" />
    </div>
  ),
};

export const SpinnerSize: Story = {
  render: () => (
    <div className="flex flex-col items-start  gap-2 text-red-400">
      <Spinner size="small" color="primary" label="small" />
      <Spinner size="medium" color="secondary" label="medium" />
      <Spinner size="large" color="inherit" label="large" />
    </div>
  ),
};
