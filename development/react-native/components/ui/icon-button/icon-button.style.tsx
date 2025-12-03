import useStyleTokens from '../../../hooks/use-style-tokens';
import createThemedStyle from '../../../style/create-themed-style';
import { useMemo } from 'react';
import { IconButtonSize, IconButtonVariants } from './icon-button';
import useMargins from '../../../hooks/use-margins';
import { MarginProp } from '../../../types/margin';

const useThemedIconButtonStyles = (
  size: IconButtonSize,
  variant: IconButtonVariants,
  margin: MarginProp,
) => {
  const { tokens, theme } = useStyleTokens();
  const marginStyle = useMargins(margin);

  const style = useMemo(() => {

    const sizes = {
      xxl: { width: 128, height: 128 },
      xl: { width: 96, height: 96 },
      lg: { width: 80, height: 80 },
      md: { width: 64, height: 64 },
      sm: { width: 32, height: 32 },
      xs: { width: 24, height: 24 },
    };

    const base = {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: sizes[size].width,
      height: sizes[size].height,
      // borderRadius: size !== 'xxl' ? borders[tokens.core['core.shape'] as keyof Radius] : 24,
      borderRadius: 8,
      ...marginStyle,
    }

    return createThemedStyle({
      primary: {
        ...base,
        backgroundColor: tokens.button['button.color-button-primary-rest'],
      },
      'primary-pressed': {
        ...base,
        backgroundColor: tokens.button['button.color-button-primary-pressed'],
      },
      secondary: {
        ...base,
        backgroundColor: tokens.button['button.color-button-secondary-rest'],
      },
      'secondary-pressed': {
        ...base,
        backgroundColor: tokens.button['button.color-button-secondary-pressed'],
      },
      tertiary: {
        ...base,
        backgroundColor: tokens.button['button.color-button-tertiary-rest'],
      },
      'tertiary-pressed': {
        ...base,
        backgroundColor: tokens.button['button.color-button-tertiary-pressed'],
      },
      ghost: {
        ...base,
        backgroundColor: 'transparent',
      },
      'ghost-pressed': {
        ...base,
        backgroundColor: 'transparent',
      },
      icon: {
        color: tokens.icon['icon.color-icon-primary']
      },
      iconOnColor: {
        color: tokens.text['text.color-text-on-color']
      },
    })
  }, [tokens, theme, size, margin]);

  return style;
};

export default useThemedIconButtonStyles;
