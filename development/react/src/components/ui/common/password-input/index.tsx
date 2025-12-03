import { FC } from "react";
import { PasswordInput } from "../../password-input";
import { Field } from "@/components/ui/field";
import { InputFieldProps } from "../input/input";

const PasswordInputField: FC<InputFieldProps> = ({
  label = "Label",
  invalid,
  errorText,
  helperText,
  orientation,
  disabled,
  variant = "outline",
  placeholder,
  required,
  name,
  onChange,
  onBlur,
}) => {
  return (
    <Field
      label={label}
      invalid={invalid}
      errorText={errorText}
      helperText={helperText}
      orientation={orientation}
      disabled={disabled}
      required={required}
    >
      <PasswordInput
        variant={variant}
        placeholder={placeholder}
        name={name}
        onChange={onChange}
        onBlur={onBlur}
      />
    </Field>
  );
};

export default PasswordInputField;
