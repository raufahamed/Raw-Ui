import { Input } from "@components/input";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        transform: (src: string) => src.replaceAll("StyledInput", "Input"),
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outline"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    error: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: {
    variant: "filled",
    size: "medium",
    placeholder: "type something here",
    disabled: false,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    size: "medium",
    placeholder: "type something here",
    disabled: false,
  },
};

export const Error: Story = {
  args: {
    variant: "filled",
    size: "medium",
    placeholder: "type something here",
    error: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-start">
      <div className="w-60">
        <Input size="small" placeholder="type something here..." />
      </div>
      <div className="w-70">
        <Input size="medium" placeholder="type something here..." />
      </div>
      <div className="w-80">
        <Input size="large" placeholder="type something here..." />
      </div>
      <div className="w-80">
        <Input
          size="large"
          variant="filled"
          placeholder="type something here..."
        />
      </div>
      <div className="w-80">
        <Input
          size="large"
          variant="outline"
          placeholder="type something here..."
          error={true}
        />
      </div>
    </div>
  ),
};
