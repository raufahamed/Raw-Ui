import {
  ChevronDownIcon,
  CreditCardIcon,
  InfoIcon,
  ShieldIcon,
  UserIcon,
} from "@/common/icons/icon";
import { Accordion } from "@components/accordion";
import type { Meta, StoryObj } from "@storybook/react-vite";

type AccordionStoryArgs = {
  type: "single" | "multiple";
};

const meta = {
  title: "Components/Accordion",
  parameters: {
    docs: {
      source: {
        transform: (code: string) =>
          code
            .replace(/AccordionRoot/g, "Accordion")
            .replace(/AccordionItem/g, "Accordion.Item")
            .replace(/AccordionTrigger/g, "Accordion.Trigger")
            .replace(/AccordionContent/g, "Accordion.Content"),
      },
    },
  },
  tags: ["autodocs"],
  args: {
    type: "single",
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["single", "multiple"],
      description: "Controls how many accordion items can be open",
      table: {
        category: "Behavior",
        type: { summary: '"single" | "multiple"' },
        defaultValue: { summary: "single" },
      },
    },
  },
} satisfies Meta<AccordionStoryArgs>;

export default meta;

type Story = StoryObj<AccordionStoryArgs>;

export const Default: Story = {
  render: (args) => (
    <div
      style={{
        width: "520px",
      }}
    >
      <Accordion type={args.type}>
        <Accordion.Item value="general">
          <Accordion.Trigger
            leftIcon={<InfoIcon />}
            rightIcon={<ChevronDownIcon />}
          >
            General Information
          </Accordion.Trigger>

          <Accordion.Content>
            <p className="text-sm leading-6">
              Find general information about your account, application features,
              and available settings.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="account">
          <Accordion.Trigger
            leftIcon={<UserIcon />}
            rightIcon={<ChevronDownIcon />}
          >
            Account Settings
          </Accordion.Trigger>

          <Accordion.Content>
            <p className="text-sm leading-6">
              Manage your profile, update personal information, and customize
              your account preferences.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="security">
          <Accordion.Trigger
            leftIcon={<ShieldIcon />}
            rightIcon={<ChevronDownIcon />}
          >
            Security
          </Accordion.Trigger>

          <Accordion.Content>
            <p className="text-sm leading-6">
              Manage your password, authentication methods, and account security
              preferences.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="billing">
          <Accordion.Trigger
            leftIcon={<CreditCardIcon />}
            rightIcon={<ChevronDownIcon />}
          >
            Billing
          </Accordion.Trigger>

          <Accordion.Content>
            <p className="text-sm leading-6">
              View your billing details, payment methods, and subscription
              information.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};

export const WithoutIcons: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <Accordion type="single">
        <Accordion.Item value="general">
          <Accordion.Trigger>General Information</Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Find general information about your account, application features,
              and available settings.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="account">
          <Accordion.Trigger>Account Settings</Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Manage your profile, update personal information, and customize
              your account preferences.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="security">
          <Accordion.Trigger>Security</Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Manage your password, authentication methods, and account security
              preferences.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};

export const Single: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <Accordion type="single">
        <Accordion.Item value="shipping">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Shipping Information
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Orders are typically shipped within 2–3 business days. Delivery
              times depend on your location.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="returns">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Returns and Refunds
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Items can be returned within 30 days of delivery, provided they
              meet the return conditions.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="payment">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Payment Methods
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              We accept credit cards, debit cards, and other supported payment
              methods.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};

export const Multiple: Story = {
  render: () => (
    <div style={{ width: "520px" }}>
      <Accordion type="multiple">
        <Accordion.Item value="notifications">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Notifications
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Configure email notifications, push notifications, and other
              notification preferences.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="account">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Account Preferences
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Customize your account preferences and profile settings.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="security">
          <Accordion.Trigger rightIcon={<ChevronDownIcon />}>
            Security
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-sm leading-6">
              Review your security settings and authentication options.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};
