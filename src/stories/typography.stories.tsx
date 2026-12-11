import { Typography } from "@components/typography";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "header1",
        "header2",
        "header3",
        "subtitle1",
        "subtitle2",
        "body1",
        "body2",
        "caption",
        "overline",
      ],
      description:
        "Controls the typography style, including font size and line height.",
    },
    color: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "teritary",
        "disabled",
        "success",
        "warning",
        "error",
        "info",
        "inherit",
      ],
      description: "Controls the text color using semantic color variants.",
    },
    weight: {
      control: "select",
      options: ["normal", "medium", "semibold", "bold"],
      description: "Controls the font weight.",
    },
    as: {
      control: "select",
      options: [
        "p",
        "span",
        "div",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "a",
        "button",
        "label",
        "strong",
        "em",
      ],
      description: "Controls which HTML element Typography renders.",
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "body1",
    weight: "normal",
    color: "primary",
  },
  render: (args) => (
    <Typography as="p" {...args}>
      this is the default typography
    </Typography>
  ),
};

export const TextWithVariant: Story = {
  render: () => (
    <div className="flex flex-col gap-2 ">
      <Typography variant="header1"> this is the header1</Typography>
      <Typography variant="header2"> this is the header2</Typography>
      <Typography variant="header3"> this is the header3</Typography>
      <Typography variant="subtitle1"> this is the subtitle1</Typography>
      <Typography variant="subtitle2"> this is the subtitle2</Typography>
      <Typography variant="body1"> this is the body1</Typography>
      <Typography variant="body2"> this is the body2</Typography>
      <Typography variant="caption"> this is the caption</Typography>
      <Typography variant="overline">this is the overline</Typography>
    </div>
  ),
};

export const TextWithColors: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Typography variant="header1" color="primary">
        this is the primary color
      </Typography>
      <Typography variant="header2" color="secondary">
        this is the secondary color
      </Typography>
      <Typography variant="header3" color="tertiary">
        this is the tertiary color
      </Typography>
      <Typography variant="subtitle1" color="disabled">
        this is the disabled color
      </Typography>
      <Typography variant="subtitle2" color="success">
        this is the success color
      </Typography>
      <Typography variant="body1" color="warning">
        this is the warning color
      </Typography>
      <Typography variant="body2" color="error">
        this is the error color
      </Typography>
      <Typography variant="caption" color="info">
        this is the info color
      </Typography>
      <div className="text-blue-900">
        <Typography variant="overline" color="inherit">
          this is the inherit color
        </Typography>
      </div>
    </div>
  ),
};
