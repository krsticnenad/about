import { TokenTypes } from "../types/token.d";

const tokenDefinitions: Record<TokenTypes, string[]> = {
  [TokenTypes.CORE]: [
    "white",
    "black",
    "subtle-grey",
    "light-grey",
    "grey",
    "mid-grey",
    "dark-grey",
    "shape",
  ],
  [TokenTypes.BACKGROUND]: [
    "color-background-primary",
    "color-background-secondary",
    "color-background-tertiary",
    "color-background-ternary",
    "color-background-brand",
  ],
  [TokenTypes.SURFACE]: [
    "color-surface-primary",
    "color-surface-secondary",
    "color-surface-tertiary",
    "color-surface-highlighted",
    "color-surface-brand",
    "color-surface-on-color",
  ],
  [TokenTypes.TEXT]: [
    "color-text-primary",
    "color-text-secondary",
    "color-text-tertiary",
    "color-text-black",
    "color-text-disabled",
    "color-text-on-color",
    "color-text-brand",
    "color-text-danger",
    "color-text-success",
  ],
  [TokenTypes.BUTTON]: [
    "color-button-primary-rest",
    "color-button-primary-pressed",
    "color-button-primary-disabled",
    "color-button-background-primary-rest",
    "color-button-secondary-rest",
    "color-button-secondary-pressed",
    "color-button-secondary-disabled",
    "color-button-tertiary-rest",
    "color-button-tertiary-pressed",
    "color-button-ghost-rest",
    "color-button-ghost-pressed",
    "shape-button-checkbox",
    "color-button-checkbox-rest",
    "color-button-checkbox-pressed",
    "color-button-checkbox-disabled",
    "shape-button-radius",
  ],
  [TokenTypes.LINK]: [
    "color-link-primary-rest",
    "color-link-primary-pressed",
    "color-link-primary-disabled",
    "color-link-secondary-rest",
    "color-link-secondary-pressed",
    "color-link-secondary-disabled",
  ],
  [TokenTypes.BORDER]: [
    "color-border-subtle",
    "color-border-default",
    "color-border-selected",
    "color-border-strong",
    "color-border-on-color",
    "color-border-brand",
  ],
  [TokenTypes.ICON]: [
    "color-icon-primary",
    "color-icon-secondary",
    "color-icon-tertiary",
    "color-icon-disabled",
    "color-icon-on-color",
    "color-icon-brand",
  ],
  [TokenTypes.SUPPORT]: ["color-support-danger", "color-support-success"],
  [TokenTypes.INPUT]: [
    "color-input-backgroun-rest",
    "color-input-border-rest",
    "color-input-border-focus",
    "color-input-border-disabled",
    "color-input-placeholder",
    "color-input-border-rest",
    "shape-input-radius",
  ],
  [TokenTypes.GRADIENT]: [
    "color-dark-gradient-dark",
    "color-dark-gradient-light",
  ],
};

/**
 * Dynamically builds a full tokens object by combining the token type with its keys to create
 * namespaced token strings (@example 'text.color-text-primary'). This avoids manual repetition
 * and ensures consistency across token references.
 */
export const tokens = Object.entries(tokenDefinitions).reduce(
  (acc, [type, keys]) => {
    acc[type as TokenTypes] = keys.reduce((map, key) => {
      map[key] = `${type}.${key}`;
      return map;
    }, {} as Record<string, string>);
    return acc;
  },
  {} as Record<TokenTypes, Record<string, string>>
);

/**
 * Maps all token keys from the tokens object to actual values from the given theme's schema.
 * Returns a structured object grouped by token type and uses the namespaced keys
 * @example 'text.color-text-primary' as final keys.
 */
export function mapTokens(theme: any) {
  const mappedTokens: Record<string, Record<string, any>> = {};

  for (const [type, entries] of Object.entries(tokens)) {
    mappedTokens[type] = {};
    for (const [key, fullToken] of Object.entries(entries)) {
      mappedTokens[type][fullToken] = theme.schema?.[keyToSchemaKey(key)];
    }
  }

  return mappedTokens;
}

/**
 * Converts token keys from kebab-case (e.g. 'color-text-primary')
 * to camelCase (colorTextPrimary) to match property names inside theme.schema.
 */
function keyToSchemaKey(key: string): string {
  return key
    .split("-")
    .map((word, index) =>
      index === 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join("");
}
