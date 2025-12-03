import { defineRecipe, RecipeDefinition } from "@chakra-ui/react";

export const headingRecipe: RecipeDefinition = defineRecipe({
  base: {
    color: "text.primary",
    fontFamily: "Montserrat",
  },
  variants: {
    size: {
      "2xl": {
        fontSize: "1.85rem",
        fontWeight: "normal",
      },
      "6xl": {
        fontSize: "3.5rem",
      },
    },
  },
});
