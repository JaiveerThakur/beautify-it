import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

import { Button } from "./index.js";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Atomic Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    backgroundColor: { control: "color" },
    title: { control: "text" },
    ariaLabel: { control: "text" },
    href: { control: "text" },
    template: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    primary: true,
    title: "Button",
  },
};

export const Secondary: Story = {
  args: {
    title: "Button",
  },
};

export const Large: Story = {
  args: {
    size: "large",
    title: "Button",
  },
};

export const Small: Story = {
  args: {
    size: "small",
    title: "Button",
  },
};

export const Test: Story = {
  args: {
    primary: false,
    title: "Button",
  },
};
