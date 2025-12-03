import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";

const useThemedInputStyles = (focused = false) => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    const base = {
      backgroundColor: tokens.button["button.color-button-secondary-rest"],
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 100,
    };

    return createThemedStyle({
      focused: {
        ...base,
        backgroundColor: tokens.button["button.color-button-secondary-rest"],
      },
      rest: {
        ...base,
        backgroundColor: tokens.surface["surface.color-surface-primary"],
      },
    });
  }, [tokens, theme]);

  return style;
};

export default useThemedInputStyles;
