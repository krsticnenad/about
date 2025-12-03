import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";

const useAvatarStyles = (size = "md") => {
  const { tokens, theme } = useStyleTokens();
  const pxSize = size === "md" ? 40 : size === "lg" ? 48 : 32;
  const style = useMemo(() => {
    return createThemedStyle({
      container: {
        width: pxSize,
        height: pxSize,
        borderRadius: pxSize / 2,
        backgroundColor:
          tokens.background["background.color-background-primary"],
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: tokens.border["border.color-border-subtle"],
        overflow: "hidden",
      },
      image: {
        width: pxSize,
        height: pxSize,
        borderRadius: pxSize / 2,
        resizeMode: "cover",
      },
      initials: {
        color: tokens.text["text.color-text-primary"],
        fontSize: pxSize / 2.5,
        fontWeight: "600",
      },
    });
  }, [tokens, theme]);

  return style;
};

export default useAvatarStyles;
