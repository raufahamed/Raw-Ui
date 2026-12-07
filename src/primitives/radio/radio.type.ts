import type { InputHTMLAttributes } from "react";

export type UnstyledRadioProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;
