import { forwardRef, useId } from "react";
import type { TextFieldProps } from "./text-field.type";
import { Label } from "@components/label";
import { Input } from "@components/input";
import { textFieldStyles } from "./text-field.style";
import "./text-field.css";

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (props, ref) => {
    const genereateId = useId();
    const {
      label,
      error,
      helperText,
      variant = "outline",
      id,
      ...inputProps
    } = props;

    const inputId = id ?? genereateId;
    const message = typeof error === "string" ? error : helperText;
    const hasError = Boolean(error);

    // styles

    const styles = textFieldStyles({ error: hasError });

    return (
      <div className={styles.root()}>
        <Label htmlFor={inputId}>{label}</Label>

        <Input
          {...inputProps}
          ref={ref}
          id={inputId}
          variant={variant}
          error={hasError}
          aria-describedby={message ? `${inputId}-message` : undefined}
        />

        {message && (
          <p className={styles.message()} id={`${inputId}-message`}>
            {message}
          </p>
        )}
      </div>
    );
  },
);
