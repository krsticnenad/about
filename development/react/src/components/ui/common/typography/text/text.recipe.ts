import {
  defineRecipe,
  RecipeDefinition,
  RecipeVariantRecord,
} from "@chakra-ui/react";

export const textRecipe: RecipeDefinition<RecipeVariantRecord> = defineRecipe({
  base: {
    color: "text.primary",
    fontFamily: "Montserrat",
  },
  variants: {
    size: {
      xs: { fontSize: "12px" },
      sm: { fontSize: "14px" },
      md: { fontSize: "16px" },
      lg: { fontSize: "18px" },
      xl: { fontSize: "20px" },
    },
    weight: {
      normal: { fontWeight: "normal" },
      bold: { fontWeight: "bold" },
    },
    color: {
      primary: { color: "text.primary" },
      secondary: { color: "text.secondary" },
      highlighted: { color: "text.highlighted" },
      muted: { color: "text.muted" },
      onColor: { color: "text.onColor" },
    },
  },
});
