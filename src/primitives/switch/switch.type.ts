import type { InputHTMLAttributes } from "react";

export type UnstyledSwitchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;
