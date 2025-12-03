
import useStyleTokens from '../../../hooks/use-style-tokens';
import createThemedStyle from '../../../style/create-themed-style';
import { useMemo } from 'react';

const useThemedKeyboardScrollViewStyles = () => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    return createThemedStyle({

    })
  }, [tokens, theme]);

  return style;
};

export default useThemedKeyboardScrollViewStyles;
