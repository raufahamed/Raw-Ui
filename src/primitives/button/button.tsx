import { forwardRef } from "react";
import type { UnstyledButtonProps } from "./button.type";

export const UnstyledButton = forwardRef<
  HTMLButtonElement,
  UnstyledButtonProps
>((props, ref) => {
  const buttonType = props.type;
  return <button {...props} ref={ref} type={buttonType ?? "button"} />;
});

UnstyledButton.displayName = "UnstyledButton";
