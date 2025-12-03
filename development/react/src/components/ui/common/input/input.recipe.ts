import { defineRecipe, RecipeDefinition } from "@chakra-ui/react"

export const inputRecipe: RecipeDefinition = defineRecipe({
  base: {
    borderRadius: "lg",
    borderColor: "red",
    _focus: {
      focusRingColor: "primary.focusRing",
    },
    _invalid: {
      focusRingColor: "var(--chakra-colors-fg-error)",
      borderColor: "var(--chakra-colors-fg-error)",
    },
  },
  variants: {
    variant: {
      outline: {
        borderColor: "border",
        focusVisibleRing: "inside",
      },
    },
  },
});