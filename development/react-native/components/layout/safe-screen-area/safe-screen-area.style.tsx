import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";

const useThemedSafeAreaStyles = () => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    return createThemedStyle({
      title: {
        fontSize: 32,
        fontFamily: "Clash Grotesk Medium",
        color: tokens.text["text.color-text-primary"],
      },
      body: {
        fontSize: 14,
        fontFamily: "Clash Grotesk",
        color: tokens.text["text.color-text-primary"],
      },
      "input-label": {
        marginBottom: 4,
        fontSize: 12,
        textTransform: "uppercase",
        color: "#5F5F5F",
        fontFamily: "Clash Grotesk Medium",
      },
      "input-error": {
        marginTop: 4,
        fontSize: 14,
        color: tokens.text["text.color-text-danger"],
        fontFamily: "Clash Grotesk Medium",
      },
      button: {
        fontSize: 17,
        textTransform: "capitalize",
        fontFamily: "Clash Grotesk Medium",
      },
      checkbox: {
        fontSize: 14,
        textTransform: "capitalize",
        fontFamily: "Clash Grotesk Medium",
      },
      "checkbox-label": {
        fontSize: 16,
        textTransform: "capitalize",
        fontFamily: "Clash Grotesk Medium",
        color: tokens.text["text.color-text-primary"],
      },
      "nav-item": {
        fontSize: 11,
        fontFamily: "Clash Grotesk Medium",
      },
    });
  }, [tokens, theme]);

  return style;
};

export default useThemedSafeAreaStyles;
