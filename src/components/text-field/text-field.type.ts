import type { InputProps } from "@components/input";

type TextFieldVariant = "outline" | "filled";

export interface TextFieldProps extends Omit<InputProps, "error"> {
  label: string;
  variant?: TextFieldVariant;
  helperText?: string;
  error?: boolean | string;
}
