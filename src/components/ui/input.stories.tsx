import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { placeholder: "Type here…" },
  argTypes: {
    disabled: { control: "boolean" },
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "number"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Email: Story = {
  args: { type: "email", placeholder: "you@company.com" },
};
export const Password: Story = {
  args: { type: "password", placeholder: "••••••••" },
};
export const Disabled: Story = { args: { disabled: true, value: "locked" } };
export const Invalid: Story = { args: { "aria-invalid": true, value: "oops" } };

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2 text-sm">
      <label htmlFor="workspace-name" className="font-medium">
        Workspace name
      </label>
      <Input id="workspace-name" {...args} placeholder="cosmo-ux" />
      <span className="text-xs text-muted-foreground">
        This is visible to everyone on your team.
      </span>
    </div>
  ),
};
