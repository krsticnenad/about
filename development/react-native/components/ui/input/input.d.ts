import {TextInputProps} from 'react-native';

export interface ThemedInputProps extends TextInputProps {
  name: string;
  label?: string;
  ref?: any;
  flex?: number;
  lastChild?: boolean;
  errorMessage?: string;
  hasError?: boolean;
  onChangeText?: (text: string) => void;
}
