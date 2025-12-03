export interface ThemedKeyboardScrollViewProps {
  children: ReactNode;
  keyboardOffset?: number;
  headerSize?: 'sm' | 'md' | 'lg';
  useTabNavigationOffset?: boolean;
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-around' | 'space-between' | 'space-evenly';
  scrollEnabled?: boolean;
  offsetY?: {
    top?: number,
    bottom?: number,
  };
}