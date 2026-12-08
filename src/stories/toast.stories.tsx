import { ToastContainer } from "@components/toast";
import { toast } from "@components/toast/toast";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Toast",
  component: ToastContainer,
  tags: ["autodocs"],

  argTypes: {
    message: { control: "text" },
    type: {
      control: "select",
      options: ["success", "error", "warning", "info"],
    },
    duration: { control: "number" },
    position: {
      control: "select",
      options: [
        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right",
        "bottom-center",
      ],
    },
  },
} satisfies Meta<typeof ToastContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "bottom-center",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const TopLeft: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "top-left",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const TopRight: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "top-right",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const BottomLeft: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "bottom-left",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const BottomRight: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "bottom-right",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const BottomCenter: Story = {
  render: () => (
    <>
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Expense created successfully!",
            type: "success",
            position: "bottom-center",
          })
        }
      >
        Show Toast
      </button>

      <ToastContainer />
    </>
  ),
};

export const AllTypes: Story = {
  render: () => (
    <div className="flex gap-3">
      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Success!",
            type: "success",
            position: "bottom-center",
          })
        }
      >
        Success
      </button>

      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Something went wrong!",
            type: "error",
            position: "bottom-left",
          })
        }
      >
        Error
      </button>

      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Please be careful!",
            type: "warning",
            position: "bottom-right",
          })
        }
      >
        Warning
      </button>

      <button
        className="p-2 border-blue-400 bg-indigo-50 rounded-md"
        onClick={() =>
          toast({
            message: "Here's some information!",
            type: "info",
            position: "top-left",
          })
        }
      >
        Info
      </button>

      <ToastContainer />
    </div>
  ),
};
