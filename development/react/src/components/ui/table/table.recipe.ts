import { defineSlotRecipe, SlotRecipeDefinition } from "@chakra-ui/react"
import { createAnatomy } from "@ark-ui/react/anatomy"


export const tableAnatomy = createAnatomy("table").parts(
  "root",
  "header",
  "body",
  "row",
  "columnHeader",
  "cell",
  "footer",
  "caption",
)

export const tableRecipe: SlotRecipeDefinition = defineSlotRecipe({
  className: "chakra-table",
  slots: tableAnatomy.keys(),
  base: {
    root: {
      border: 'none'
    },
    header: {
      border: 'none',
      bg: 'transparent',
      '& tr': {
        bg: 'transparent',
      },
    },
    body: {
      '& tr:not(:last-child)': {
        borderBottom: '1px solid',
        borderColor: 'primary.contrast'
      },
      '& tr:first-of-type': {
        '& td:first-of-type': {
          borderTopLeftRadius: '8px'
        },
        '& td:last-child': {
          borderTopRightRadius: '8px'
        }
      },
      '& tr:last-child': {
        '& td:first-of-type': {
          borderBottomLeftRadius: '8px'
        },
        '& td:last-child': {
          borderBottomRightRadius: '8px'
        }
      },
    },
    cell: {
      verticalAlign: "top",
      textAlign: "start",
      alignItems: "center",
      border: 'none',
      color: 'text.secondary'
    },
    row: {
      border: 'none',
    },
    columnHeader: {
      border: 'none',
      bg: 'transparent',
    },
  },
  variants: {
    interactive: {
      true: {
        body: {
          "& tr": {
            _hover: {
              bg: "primary.soft",
            },
          },
        },
      },
    },
  }
});