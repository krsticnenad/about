import {ReactNode} from 'react';
import {SharedValue} from 'react-native-reanimated';

export interface BaseHeaderProps {
  title: string;
  description?: string;
  showAnimatedHeader?: boolean;
  leftSide?: ReactNode[];
  rightSide?: ReactNode[];
  headerSize?: 'sm' | 'md' | 'lg';
  useTopInset?: boolean;
}

export interface HeaderProps extends BaseHeaderProps {
  scrollY: SharedValue<number>;
}
