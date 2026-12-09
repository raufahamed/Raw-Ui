import { Skeleton } from "@components/skeleton";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      description:
        "the skeleton has three variants we can choose one which we want",
      options: ["text", "circular", "rectangular"],
    },
    animation: {
      control: "select",
      description: "we have to animation options for the skeletons",
      options: ["pulse", "wave", "false"],
    },
    width: {
      control: "number",
      description: "add your desired width to the skeleton",
    },
    height: {
      control: "number",
      description: "add your desired width to the skeleton",
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "text",
    width: 300,
    height: 34,
    animation: "pulse",
  },
};

export const CircularSkeleton: Story = {
  args: {
    variant: "circular",
    width: 250,
    height: 250,
  },
};

export const CircularSkeletonWithWave: Story = {
  args: {
    variant: "circular",
    width: 250,
    height: 250,
    animation: "wave",
  },
};

export const RectangularSkeleton: Story = {
  args: {
    variant: "rectangular",
    width: 500,
    height: 250,
  },
};

export const RectangularSkeletonWithWave: Story = {
  args: {
    variant: "rectangular",
    width: 500,
    height: 250,
    animation: "wave",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        padding: "20px",
      }}
      className="flex items-start gap-3"
    >
      <Skeleton variant="circular" width={100} height={100} />
      <div className="flex flex-col gap-2">
        <Skeleton variant="text" width={150} height={34} />
        <Skeleton variant="rectangular" width={250} height={100} />
      </div>
    </div>
  ),
};

export const AllVariantsWithWave: Story = {
  render: () => (
    <div
      style={{
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        padding: "20px",
      }}
      className="flex items-start gap-3"
    >
      <Skeleton animation="wave" variant="circular" width={100} height={100} />
      <div className="flex flex-col gap-2">
        <Skeleton animation="wave" variant="text" width={150} height={34} />
        <Skeleton
          animation="wave"
          variant="rectangular"
          width={250}
          height={100}
        />
      </div>
    </div>
  ),
};
