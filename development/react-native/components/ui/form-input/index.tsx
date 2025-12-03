import React from 'react';
import {useFormContext, Controller, RegisterOptions} from 'react-hook-form';
import {Keyboard} from 'react-native';
import ThemedInput from '../input';
import ThemedText from '../../../components/atoms/typography';
import {FormInputProps} from './form-input.d';
import {ThemedView} from '../../layout/view';

const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  placeholder,
  defaultValue,
  lastChild,
  type = 'text',
  keyboardType,
  required = false,
  nextFieldName,
  submitBehavior = 'submit',
  compareWith,
  length,
  min,
  max,
  autoCapitalize,
  customValidation,
}) => {
  const {
    control,
    setFocus,
    formState: {errors},
    getValues,
  } = useFormContext();

  const baseValidation: RegisterOptions = {
    required: required ? `${label} is required.` : false,
    ...(type === 'email' && {
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Invalid email format.',
      },
    }),
    ...(name === 'username' && {
      validate: (value: string) => {
        if (value.startsWith('.')) {
          return 'Username cannot start with a dot.';
        }
        if (!/^[a-z0-9._]+$/.test(value)) {
          return 'Only lowercase letters, numbers, dots, and underscores are allowed.';
        }
        if (!/[a-z]{4,}/.test(value)) {
          return 'Username must contain at least 4 consecutive letters.';
        }
        if (/_{6,}/.test(value)) {
          return 'Username cannot contain more than 6 consecutive underscores.';
        }
        if (/\.{2,}/.test(value)) {
          return 'Username cannot contain more than one consecutive dot.';
        }
        return true;
      },
    }),
    ...(compareWith && {
      validate: {
        match: (value: string) => {
          let otherFieldValue;
          let message: string;

          if (typeof compareWith === 'object') {
            otherFieldValue = getValues(compareWith.field);
            message = compareWith.message || `${label}'s does not match`;
          } else {
            otherFieldValue = getValues(compareWith);
            message = `${label} does not match ${compareWith}`;
          }
          if (value !== otherFieldValue) {
            return message;
          }
          return true;
        },
      },
    }),
    ...(length && {
      minLength: length.min && {
        value: length.min,
        message: `${label} must be at least ${length.min} characters long`,
      },
      maxLength: length.max && {
        value: length.max,
        message: `${label} cannot be longer than ${length.max} characters`,
      },
    }),
    ...(keyboardType === 'numeric' &&
      min && {
        min: {
          value: min,
          message: `Minimum ${label} value is ${min}`,
        },
      }),
    ...(keyboardType === 'numeric' &&
      max && {
        max: {
          value: max,
          message: `Maximum ${label} value is ${max}`,
        },
      }),
  };

  const validation = {
    ...baseValidation,
    ...customValidation,
  };

  const handleNext = () => {
    if (nextFieldName) setFocus(nextFieldName);
    else Keyboard.dismiss();
  };

  return (
    <ThemedView
      style={{
        marginBottom: 12,
        width: '100%',
        flex: 1,
      }}>
      <Controller
        control={control}
        name={name}
        rules={validation}
        defaultValue={defaultValue}
        render={({
          field: {onChange, onBlur, value, ref},
          fieldState: {error},
        }) => (
          <ThemedInput
            name={name}
            ref={ref}
            label={label}
            lastChild={lastChild}
            placeholder={placeholder}
            onChangeText={onChange}
            onBlur={onBlur}
            value={value}
            keyboardType={
              type === 'email'
                ? 'email-address'
                : keyboardType
                ? keyboardType
                : 'default'
            }
            secureTextEntry={type === 'password'}
            returnKeyType={nextFieldName ? 'next' : 'done'}
            onSubmitEditing={handleNext}
            submitBehavior={submitBehavior}
            autoCapitalize={autoCapitalize}
            hasError={!!error}
          />
        )}
      />
      {errors[name]?.message && (
        <ThemedText variant="input-error">
          {String(errors[name]?.message)}
        </ThemedText>
      )}
    </ThemedView>
  );
};

export default FormInput;
