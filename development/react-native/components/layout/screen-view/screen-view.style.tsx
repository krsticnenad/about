import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";

const useSreenViewStyles = () => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    return createThemedStyle({
      surface: {
        backgroundColor:
          tokens.background["background.color-background-primary"],
        paddingHorizontal: 12,
      },
    });
  }, [tokens, theme]);

  return style;
};

export default useSreenViewStyles;
