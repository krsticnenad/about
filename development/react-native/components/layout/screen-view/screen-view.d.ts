export interface BaseScreenViewProps {
  children: ReactNode;
  height?: number | 'screen';
  headerShown?: boolean;
  scrollView?: boolean;
  showsVerticalScrollIndicator?: boolean;
  useSafeArea?: boolean;
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-around' | 'space-between' | 'space-evenly';
  showAnimatedHeader?: boolean;
  headerSize?: 'sm' | 'md' | 'lg';
  tabNavigationShown?: boolean;
  removeTabNavigationOffset?: boolean;
}

export type ScreenViewProps =
  BaseScreenViewProps & (
    { headerShown?: true; headerProps: HeaderProps } |
    { headerShown: false; headerProps?: never }
  );