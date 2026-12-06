import type { InputHTMLAttributes } from "react";

export type UnstyledCheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;
