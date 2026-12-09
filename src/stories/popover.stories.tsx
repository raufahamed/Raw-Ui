import type { PopoverBackground } from "@components/popover/popover.type";
import { Popover } from "@components/popover";
import type { Meta, StoryObj } from "@storybook/react-vite";

type PopoverStoryArgs = {
  background: PopoverBackground;
  size: "small" | "medium" | "large";
  variant: "primary" | "secondary" | "outline" | "ghost";
  side: "top" | "bottom" | "left" | "right";
  align: "start" | "center" | "end";
  sideOffset: number;
};

const backgrounds: PopoverBackground[] = [
  "default",
  "slate",
  "gray",
  "blue",
  "green",
  "yellow",
  "red",
  "purple",
  "dark",
  "transparent",
];

const meta = {
  title: "Components/Popover",
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: (code: string) =>
          code
            .replace(/PopoverRoot/g, "Popover")
            .replace(/PopoverTrigger/g, "Popover.Trigger")
            .replace(/PopoverContent/g, "Popover.Content"),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    background: {
      control: "select",
      options: backgrounds,
      description: "Popover background color",
      table: {
        category: "Content",
        type: { summary: "PopoverBackground" },
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
      description: "Trigger button size",
      table: {
        category: "Trigger",
        type: { summary: '"small" | "medium" | "large"' },
        defaultValue: { summary: "medium" },
      },
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
      description: "Trigger button variant",
      table: {
        category: "Trigger",
        type: {
          summary: '"primary" | "secondary" | "outline" | "ghost"',
        },
        defaultValue: { summary: "outline" },
      },
    },
    side: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "Preferred popover position",
      table: {
        category: "Position",
        type: { summary: '"top" | "bottom" | "left" | "right"' },
        defaultValue: { summary: "bottom" },
      },
    },
    align: {
      control: "inline-radio",
      options: ["start", "center", "end"],
      description: "Popover alignment",
      table: {
        category: "Position",
        type: { summary: '"start" | "center" | "end"' },
        defaultValue: { summary: "center" },
      },
    },
    sideOffset: {
      control: { type: "number", min: 0, max: 32, step: 1 },
      description: "Distance from trigger",
      table: {
        category: "Position",
        type: { summary: "number" },
        defaultValue: { summary: "8" },
      },
    },
  },
} satisfies Meta<PopoverStoryArgs>;

export default meta;

type Story = StoryObj<PopoverStoryArgs>;

export const Default: Story = {
  args: {
    background: "default",
    size: "medium",
    variant: "outline",
    side: "bottom",
    align: "center",
    sideOffset: 8,
  },
  render: (args) => (
    <Popover>
      <Popover.Trigger size={args.size} variant={args.variant}>
        Open Popover
      </Popover.Trigger>

      <Popover.Content
        background={args.background}
        side={args.side}
        align={args.align}
        sideOffset={args.sideOffset}
      >
        <h3 className="mb-2 font-semibold">Popover heading</h3>
        <p className="text-sm">
          This is a sample popover with configurable background and positioning.
        </p>
      </Popover.Content>
    </Popover>
  ),
};

export const Backgrounds: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {backgrounds.map((background) => (
        <Popover key={background}>
          <Popover.Trigger>{background}</Popover.Trigger>
          <Popover.Content background={background}>
            <h3 className="mb-2 font-semibold capitalize">
              {background} background
            </h3>
            <p className="text-sm">This is the {background} background.</p>
          </Popover.Content>
        </Popover>
      ))}
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Popover>
        <Popover.Trigger>
          <span className="flex items-center gap-2">
            <span aria-hidden="true">ⓘ</span>
            Information
          </span>
        </Popover.Trigger>
        <Popover.Content background="blue">
          <div className="flex items-start gap-3">
            <span aria-hidden="true">ⓘ</span>
            <div>
              <h3 className="font-semibold">More information</h3>
              <p className="mt-1 text-sm">
                Additional information about this feature.
              </p>
            </div>
          </div>
        </Popover.Content>
      </Popover>
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Popover>
      <Popover.Trigger size="large">Read more</Popover.Trigger>
      <Popover.Content background="slate">
        <div className="max-w-70">
          <h3 className="mb-2 font-semibold">About this feature</h3>
          <p className="text-sm leading-6">
            Popovers are contextual floating elements that display additional
            information or interactive content when a user interacts with a
            trigger. They are useful for presenting supplementary details
            without navigating away from the current page.
          </p>
          <p className="mt-3 text-sm leading-6">
            You can include multiple paragraphs, links, icons, buttons, and
            other React components inside the popover content. The content area
            can accommodate different layouts depending on your application
            requirements.
          </p>
        </div>
      </Popover.Content>
    </Popover>
  ),
};

export const Positioning: Story = {
  render: () => (
    <div className="flex  items-center justify-center gap-4">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Popover key={side}>
          <Popover.Trigger>{side}</Popover.Trigger>
          <Popover.Content background="blue" side={side}>
            <p className="text-sm">Preferred side: {side}</p>
          </Popover.Content>
        </Popover>
      ))}
    </div>
  ),
};

export const Alignment: Story = {
  render: () => (
    <div className="flex  gap-4">
      {(["start", "center", "end"] as const).map((align) => (
        <Popover key={align}>
          <Popover.Trigger>{align}</Popover.Trigger>
          <Popover.Content background="yellow" align={align}>
            <p className="text-sm">Alignment: {align}</p>
          </Popover.Content>
        </Popover>
      ))}
    </div>
  ),
};
