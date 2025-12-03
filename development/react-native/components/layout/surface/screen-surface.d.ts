import {ReactNode} from 'react';
import {HeaderProps} from '../../header/header';

interface BaseScreenSurfaceProps {
  children: ReactNode;
  scrollView?: boolean;
  height?: string | 'device';
  useSafeArea?: boolean;
  headerShown?: boolean;
  showsVerticalScrollIndicator?: boolean;
  showAnimatedHeader?: boolean;
  showTabNavigation?: boolean;
  onboarding?: boolean;
  spreadContent?: boolean;
  useSafePaddingTop?: boolean;
  useSafePaddingBottom?: boolean;
  paddingTop?: 'default' | 'xl' | 'none';
  useBottomInset?: boolean;
  edgeSpacers?: number;
}

type ScreenSurfaceProps = BaseScreenSurfaceProps &
  (
    | {headerShown?: true; headerProps: HeaderProps}
    | {headerShown: false; headerProps?: never}
  );
