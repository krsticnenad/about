import { ThemedInputProps } from "../input/input";
import { RegisterOptions } from 'react-hook-form';

export interface FormInputProps extends ThemedInputProps {
  name: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password';
  required?: boolean;
  nextFieldName?: string;
  submitBehavior?: SubmitBehavior;
  compareWith?: { field: string, message: string } | string;
  length?: { min?: number, max?: number };
  min?: number;
  max?: number;
  customValidation?: any;
  plainLatin?: boolean;
  debounce?: boolean;
}