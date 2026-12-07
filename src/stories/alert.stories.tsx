import { Alert } from "@components/alert";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        transform: (src: string) => src.replaceAll("StyledAlert", "Alert"),
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
    title: {
      control: "text",
    },
    description: {
      control: "text",
    },
    onClose: {
      control: false,
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "this is info",
    description: "this is info alert message",
    onClose: () => console.log("jello"),
  },
  render: (args) => (
    <div className="w-90">
      <Alert {...args} />
    </div>
  ),
};

export const Success: Story = {
  args: {
    title: "this is success",
    description: "this is success alert message",
    onClose: () => console.log("jello"),
    variant: "success",
  },
  render: (args) => (
    <div className="w-90">
      <Alert {...args} />
    </div>
  ),
};

export const Warning: Story = {
  args: {
    title: "this is warning",
    description: "this is warning alert message",
    onClose: () => console.log("jello"),
    variant: "warning",
  },
  render: (args) => (
    <div className="w-90">
      <Alert {...args} />
    </div>
  ),
};

export const Error: Story = {
  args: {
    title: "this is error",
    description: "this is error alert message",
    onClose: () => console.log("jello"),
    variant: "error",
  },
  render: (args) => (
    <div className="w-90">
      <Alert {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  args: {
    title: "Alert",
    description: "Alert description",
  },
  render: () => (
    <div className="grid grid-cols-2 gap-4 items-center">
      <div className="w-90">
        <Alert
          variant="success"
          title="success message"
          description="success message description..."
          onClose={() => {}}
        />
      </div>
      <div className="w-90">
        <Alert
          variant="info"
          title="info message"
          description="info message description..."
          onClose={() => {}}
        />
      </div>
      <div className="w-90">
        <Alert
          variant="warning"
          title="warning message"
          description="warning message description..."
          onClose={() => {}}
        />
      </div>
      <div className="w-90">
        <Alert
          variant="error"
          title="error message"
          description="error message description..."
          onClose={() => {}}
        />
      </div>
    </div>
  ),
};
