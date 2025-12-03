import { defineSlotRecipe, SlotRecipeDefinition } from "@chakra-ui/react";
import { emptyStateAnatomy } from "@chakra-ui/react/anatomy";

export const emptyStateSlotRecipe: SlotRecipeDefinition = defineSlotRecipe({
  className: "chakra-table",
  slots: emptyStateAnatomy.keys(),
  base: {
    root: {
      borderWidth: "1px",
      borderRadius: "lg",
    },
  },
});
