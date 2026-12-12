import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button } from "@components/button";
import { DialogPanel } from "@/lab/dialog/dialogPanel";

const meta = {
  title: "Lab/DialogPanel",
  component: DialogPanel,
  tags: ["autodocs"],

  parameters: {
    layout: "centered",
  },

  argTypes: {
    open: {
      control: false,
      description:
        "Controlled open state. Demonstrated in the Controlled story.",
    },

    defaultOpen: {
      control: "boolean",
      description: "Initial visibility for an uncontrolled DialogPanel.",
    },

    onOpenChange: {
      action: "open state changed",
      description: "Called whenever the dialog visibility changes.",
    },

    triggerLabel: {
      control: "text",
      description: "Content displayed inside the trigger button.",
    },

    triggerVariant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
      description: "Visual variant of the trigger button.",
    },

    triggerSize: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Size of the trigger button.",
    },

    title: {
      control: "text",
      description: "Dialog heading.",
    },

    description: {
      control: "text",
      description: "Additional information displayed below the title.",
    },

    children: {
      control: false,
      description: "Optional custom dialog body content.",
    },

    footer: {
      control: false,
      description: "Optional footer content, usually action buttons.",
    },
  },
} satisfies Meta<typeof DialogPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultFooter = (
  <>
    <Button variant="outline">Cancel</Button>
    <Button variant="primary">Confirm</Button>
  </>
);

export const Default: Story = {
  args: {
    defaultOpen: false,
    triggerLabel: "Open dialog",
    triggerVariant: "primary",
    triggerSize: "medium",
    title: "Delete expense?",
    description:
      "Are you sure you want to delete this expense? This action cannot be undone.",
    footer: defaultFooter,
  },
};

export const InitiallyOpen: Story = {
  args: {
    defaultOpen: true,
    triggerLabel: "Open dialog",
    triggerVariant: "outline",
    triggerSize: "medium",
    title: "Welcome!",
    description: "Your dialog is initially open.",
    footer: <Button variant="primary">Got it</Button>,
  },
};

export const Controlled: Story = {
  args: {
    triggerLabel: "Open controlled dialog",
    triggerVariant: "secondary",
    triggerSize: "medium",
    title: "Controlled dialog",
    description: "This dialog's visibility is managed by React state.",
    footer: <Button variant="primary">Close</Button>,
  },

  render: (args) => {
    const ControlledExample = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <DialogPanel
          {...args}
          open={isOpen}
          onOpenChange={setIsOpen}
          footer={
            <Button onClick={() => setIsOpen(false)}>Close dialog</Button>
          }
        />
      );
    };

    return <ControlledExample />;
  },
};
