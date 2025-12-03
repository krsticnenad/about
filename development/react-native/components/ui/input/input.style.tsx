import useStyleTokens from "../../../hooks/use-style-tokens";
import createThemedStyle from "../../../style/create-themed-style";
import { useMemo } from "react";

const useThemedInputStyles = (lastChild = false, hasError = false) => {
  const { tokens, theme } = useStyleTokens();

  const style = useMemo(() => {
    const base = {
      fontSize: 14,
      // backgroundColor: tokens.input['input.color-input-background-rest'],
      color: tokens.text["text.color-text-primary"],
      fontFamily: "ClashGrotesk",
      paddingHorizontal: 16,
      paddingVertical: 16,
      // borderRadius: borders[tokens.input['input.shape-input-radius'] as keyof Radius],
      borderRadius: 8,
      marginBottom: 4,
      marginRight: lastChild ? 0 : 12,
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: tokens.border["border.color-border-default"],
    };

    return createThemedStyle({
      rest: {
        ...base,
        borderColor: hasError
          ? tokens.support["support.color-support-danger"]
          : tokens.input["input.color-input-border-rest"],
      },
      focused: {
        ...base,
        borderColor: hasError
          ? tokens.support["support.color-support-danger"]
          : tokens.input["input.color-input-border-focus"],
      },
    });
  }, [tokens, theme, hasError]);

  return style;
};

export default useThemedInputStyles;
