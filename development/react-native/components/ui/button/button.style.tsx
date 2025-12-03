import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";
import useMargins from "../../../hooks/use-margins";
import { MarginProp } from "../../../types/margin";

const useThemedButtonStyles = (margin: MarginProp, size: any) => {
  const { tokens, theme } = useStyleTokens();
  const marginStyle = useMargins(margin);

  const style = useMemo(() => {
    const base = {
      fontSize: size === "xs" ? 12 : 17,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: size !== "sm" ? (size === "xs" ? 8 : 24) : 16,
      paddingVertical: size !== "sm" ? (size === "xs" ? 4 : 24) : 12,
      // borderRadius: borders[tokens.button['button.shape-button-radius'] as keyof Radius],
      borderRadius: 8,
      ...marginStyle,
    };

    return createThemedStyle({
      primary: {
        ...base,
        backgroundColor: tokens.button["button.color-button-primary-rest"],
      },
      "primary-pressed": {
        ...base,
        backgroundColor: tokens.button["button.color-button-primary-pressed"],
      },
      secondary: {
        ...base,
        backgroundColor: tokens.button["button.color-button-secondary-rest"],
      },
      "secondary-pressed": {
        ...base,
        backgroundColor: tokens.button["button.color-button-secondary-pressed"],
      },
      ghost: {
        ...base,
        backgroundColor: tokens.button["button.color-button-ghost-rest"],
      },
      "ghost-pressed": {
        ...base,
        backgroundColor: tokens.button["button.color-button-ghost-pressed"],
      },
      "primary-color": {
        color: tokens.core["core.black"],
      },
      "secondary-color": {
        color: tokens.text["text.color-text-secondary"],
      },
      "ghost-color": {
        color: tokens.text["text.color-text-primary"],
      },
      icon: {
        color: tokens.icon["icon.color-icon-primary"],
      },
      iconOnColor: {
        color: tokens.core["core.black"],
      },
    });
  }, [tokens, theme, margin, size]);

  return style;
};

export default useThemedButtonStyles;
