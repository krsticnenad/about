import { FC } from 'react'
import { Field } from "@/components/ui/field"
import { Input } from '@chakra-ui/react'
import { InputFieldProps } from './input'

const InputField: FC<InputFieldProps> = ({
  label,
  invalid,
  errorText,
  helperText,
  orientation,
  disabled,
  variant = 'outline',
  placeholder,
  required,
  name,
  size,
  value,
  onChange,
  onBlur,
  ...rest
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
      <Input
        variant={variant}
        placeholder={placeholder}
        name={name}
        onChange={onChange}
        value={value || ''}
        onBlur={onBlur}
        size={size}
        {...rest}
      />
    </Field>
  )
}

export default InputField