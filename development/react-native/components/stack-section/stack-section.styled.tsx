import useStyleTokens from "../../hooks/use-style-tokens";
import createThemedStyle from "../../style/create-themed-style";
import { useMemo } from "react";

const useStackSectionStyles = (gap = 6) => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    return createThemedStyle({
      container: {
        width: "100%",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: 4,
      },
      header: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
      },
      content: {
        width: "100%",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        flex: 1,
        gap: gap ?? 6,
      },
    });
  }, [tokens, theme]);

  return style;
};

export default useStackSectionStyles;
