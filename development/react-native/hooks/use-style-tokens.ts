import { useMemo } from "react";
import { useTheme } from "../context/theme-context";
import { mapTokens } from "../style/tokens";

/**
 * Custom React hook to provide theme tokens and current theme.
 *
 * Returns the mapped design tokens for the active theme along with
 * the theme object itself. Tokens are memoized to avoid unnecessary recalculations.
 *
 * @returns {{
 *   tokens: ReturnType<typeof mapTokens>, // Mapped design tokens
 *   theme: any                             // Current theme object
 * }}
 */
const useStyleTokens = () => {
  const { theme } = useTheme();
  const tokens = useMemo(() => mapTokens(theme), [theme]);
  return { tokens, theme };
};

export default useStyleTokens;
