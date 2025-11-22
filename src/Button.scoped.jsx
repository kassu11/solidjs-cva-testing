import { cva } from "class-variance-authority"
import "./Button.scoped.css";

export const buttonStyleObject = {
  variants: {
    intent: {
      primary: "primary",
      secondary: "secondary",
      ghost: "ghost",
    },
    size: {
      small: "sm",
      medium: "md",
      large: "lg",
      extraLarge: "xl",
    },
    disabled: {
      false: "enabled",
      true: "disabled",
    },
    type: {
      button: "button",
      icon: "icon",
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "medium",
    type: "button",
    disabled: false,
  },
};

const buttonStyles = cva("base", buttonStyleObject);

export function Button(props) {
  return (
    <button class={buttonStyles(props)}>
      {props.children}
      <div class="icon-slot">{props.icon}</div>
    </button>
  )
}
