import useStyleTokens from '../../../hooks/use-style-tokens';
import createThemedStyle from '../../../style/create-themed-style';
import { useMemo } from 'react';

const useThemedCheckboxButtonStyles = () => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {

    const base = {
      paddingHorizontal: 16,
      paddingVertical: 12,
      // borderRadius: borders[tokens.button['button.shape-button-checkbox'] as keyof Radius],
      borderRadius: 8,
      marginRight: 8,
      marginBottom: 8,
    }

    return createThemedStyle({
      headerWrapper: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8
      },
      rest: {
        ...base,
        backgroundColor: tokens.button['button.color-button-checkbox-rest'],
      },
      selected: {
        ...base,
        backgroundColor: tokens.button['button.color-button-checkbox-pressed'],
      },
      ghost: {
        ...base,
        color: tokens.text['text.color-text-primary'],
        marginRight: 0,
        marginBottom: 0,
      },
      fontColorRest: {
        color: tokens.text['text.color-text-secondary']
      },
      fontColorSelected: {
        color: tokens.text['text.color-text-on-color']
      }
    });
  }, [tokens, theme]);

  return style;
};

export default useThemedCheckboxButtonStyles;
