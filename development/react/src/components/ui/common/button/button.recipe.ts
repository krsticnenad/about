import { defineRecipe, RecipeDefinition } from "@chakra-ui/react";

export const buttonRecipe: RecipeDefinition = defineRecipe({
  base: {
    display: "flex",
    boxShadow: "none",
    borderRadius: "lg",
  },
  variants: {
    variant: {
      solid: {
        borderWidth: "1px",
        borderStyle: "solid",
      },
    },
  },
});
