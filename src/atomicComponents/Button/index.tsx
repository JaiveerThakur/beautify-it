import React from "react";
import "./button.css";

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  size = "medium",
  backgroundColor,
  title,
  ...props
}: ButtonProps) => {
  const mode = primary
    ? "storybook-button--primary"
    : "storybook-button--secondary";
  return (
    <button
      type="button"
      className={["storybook-button", `storybook-button--${size}`, mode].join(
        " "
      )}
      style={{ backgroundColor }}
      {...props}
    >
      {title}
    </button>
  );
};

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: "small" | "medium" | "large";
  /** Button contents */
  title: string;
  /** Aria label for accessibility */
  ariaLabel?: string;
  /** URL to navigate to on click */
  href?: string;
  /** Button template style */
  template?: "primary" | "secondary" | "tertiary";
  /** Optional click handler */
  onClick?: () => void;
}
