import { RadioBox } from "@components/radio";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Radiobox",
  component: RadioBox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        transform: (src: string) =>
          src.replaceAll("StyledRadiobox", "Radiobox"),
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
} satisfies Meta<typeof RadioBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "medium",
    disabled: false,
  },
};

export const CheckedRadio: Story = {
  args: {
    size: "medium",
    disabled: false,
    checked: true,
  },
};

export const DisabledRadio: Story = {
  args: {
    size: "medium",
    disabled: true,
    checked: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <RadioBox size="small" />
      <RadioBox size="medium" />
      <RadioBox size="large" />
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <RadioBox size="small" />
      <RadioBox size="medium" checked={true} />
      <RadioBox size="large" disabled={true} />
      <RadioBox size="large" disabled={true} checked={true} />
    </div>
  ),
};
