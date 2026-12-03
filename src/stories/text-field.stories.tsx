import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "@components/text-field";

const meta = {
  title: "Components/TextField",
  component: TextField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: {
      control: "text",
    },
    variant: {
      control: "select",
      options: ["outline", "filled"],
    },
    error: {
      control: "text",
    },
    helperText: {
      control: "text",
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    label: "Email address",
    placeholder: "Enter your email",
    type: "email",
    variant: "outline",
  },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

// Default outlined TextField
export const Default: Story = {};

// Filled variant
export const Filled: Story = {
  args: {
    variant: "filled",
  },
};

// TextField with helper text
export const WithHelperText: Story = {
  args: {
    helperText: "We'll never share your email.",
  },
};

// TextField with error message
export const WithError: Story = {
  args: {
    error: "Please enter a valid email address.",
  },
};

// Disabled TextField
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// TextField with both helper text and error
export const ErrorOverridesHelper: Story = {
  args: {
    helperText: "We'll never share your email.",
    error: "Please enter a valid email address.",
  },
};
