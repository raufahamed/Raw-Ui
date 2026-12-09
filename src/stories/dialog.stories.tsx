import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Dialog } from "@components/dialog";
import { Button } from "@components/button";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: (code: string) =>
          code
            .replace(/DialogRoot/g, "Dialog")
            .replace(/DialogTrigger/g, "Dialog.Trigger")
            .replace(/DialogOverlay/g, "Dialog.Overlay")
            .replace(/DialogContent/g, "Dialog.Content")
            .replace(/DialogClose/g, "Dialog.Close"),
      },
    },
  },
  argTypes: {
    open: {
      control: "boolean",
      description: "Controls whether the dialog is open.",
    },
    defaultOpen: {
      control: "boolean",
      description: "Initial open state for an uncontrolled dialog.",
    },
    onOpenChange: {
      action: "open state changed",
      description: "Callback fired when the dialog open state changes.",
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultOpen: false,
  },
  render: (args) => (
    <Dialog {...args}>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Overlay />
      <Dialog.Content aria-labelledby="dialog-title">
        <Dialog.Close aria-label="Close dialog">×</Dialog.Close>

        <h2 id="dialog-title">Delete expense?</h2>
        <p>
          Are you sure you want to delete this expense? This action cannot be
          undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline">Cancel</Button>
          <Button variant="primary">Delete</Button>
        </div>
      </Dialog.Content>
    </Dialog>
  ),
};

export const Controlled: Story = {
  render: () => {
    const ControlledExample = () => {
      const [open, setOpen] = useState(false);

      return (
        <Dialog open={open} onOpenChange={setOpen}>
          <Dialog.Trigger>Open controlled dialog</Dialog.Trigger>
          <Dialog.Overlay />
          <Dialog.Content aria-labelledby="controlled-title">
            <Dialog.Close aria-label="Close dialog">×</Dialog.Close>
            <h2 id="controlled-title">Controlled dialog</h2>
            <p>Visibility is managed by the parent component.</p>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </Dialog.Content>
        </Dialog>
      );
    };

    return <ControlledExample />;
  },
};
