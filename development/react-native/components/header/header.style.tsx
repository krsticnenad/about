import useStyleTokens from "../../hooks/use-style-tokens";
import createThemedStyle from "../../style/create-themed-style";
import { useMemo } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const useThemedHeaderStyles = () => {
  const { tokens, theme } = useStyleTokens();
  const insets = useSafeAreaInsets();

  const smallHeaderHeight: number = 49 + insets.top;
  const mediumHeaderHeight: number = 118 + insets.top;
  const largeHeaderHeight: number = 139 + insets.top;

  const style = useMemo(() => {
    return createThemedStyle({
      header: {
        backgroundColor:
          tokens.background["background.color-background-primary"],
        borderBottomWidth: 1,
        borderStyle: "solid",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        alignSelf: "flex-start",
      },
      navbar: {
        width: "100%",
        height: 48,
        justifyContent: "space-between",
        alignItems: "center",
        alignSelf: "center",
        flexDirection: "row",
        paddingHorizontal: 12,
        zIndex: 2,
        marginTop: insets.top,
        backgroundColor:
          tokens.background["background.color-background-primary"],
      },
      title: {
        paddingHorizontal: 12,
        zIndex: 1,
      },
      scrolledTitle: {
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        left: 0,
        right: 0,
      },
      progress: {
        height: 3,
        backgroundColor: tokens.border["border.color-border-on-color"],
        position: "absolute",
        top: insets.top,
        left: 0,
        zIndex: 9999,
      },
    });
  }, [tokens, theme]);

  return { style, smallHeaderHeight, mediumHeaderHeight, largeHeaderHeight };
};

export default useThemedHeaderStyles;
