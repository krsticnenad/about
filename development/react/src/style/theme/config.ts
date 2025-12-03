import { collapsibleSlotRecipe } from "@/components/ui/collapsible/collapsible.recipe";
import { buttonRecipe } from "@/components/ui/common/button/button.recipe";
import { inputRecipe } from "@/components/ui/common/input/input.recipe";
import { linkRecipe } from "@/components/ui/common/link/chakra/link.recipe";
import { headingRecipe } from "@/components/ui/common/typography/heading/heading.recipe";
import { textRecipe } from "@/components/ui/common/typography/text/text.recipe";
import { emptyStateSlotRecipe } from "@/components/ui/empty-state/empty-state.recipe";
import { fieldSlotRecipe } from "@/components/ui/field/field.recipe";
import { fileUploadSlotRecipe } from "@/components/ui/file-upload/file-upload.recipe";
import { selectSlotRecipe } from "@/components/ui/select/select.recipe";
import { tabSlotRecipe } from "@/components/ui/tab/tab.recipe";
import { tableRecipe } from "@/components/ui/table/table.recipe";
import { textareaRecipe } from "@/components/ui/textarea/textarea.recipe";
import { createSystem, defaultConfig, defineConfig, SystemConfig } from "@chakra-ui/react";

const config: SystemConfig = defineConfig({
  theme: {
    tokens: {
      gradients: {
        primary: {
          main: { value: "linear-gradient(to top, #263746, #4F718F)" },
          hover: { value: "linear-gradient(to top, #111B22, #466B86)" },
        },
        light: {
          main: { value: "linear-gradient(to top, #F4F9FC, #E8EDF0)" },
          hover: { value: "linear-gradient(to top, #E8E8E8, #F7F7F8)" },
        },
        grey: {
          main: { value: "linear-gradient(to top, #DDE7EE, #EEF3F6)" },
          hover: { value: "linear-gradient(to top, #EEF3F6, #DDE7EE)" },
        },
        pink: {
          main: { value: "linear-gradient(to top, #C91D4D, #EE5681)" },
          hover: { value: "linear-gradient(to top, #E8E8E8, #F7F7F8)" },
        },
        cyan: {
          main: { value: "linear-gradient(to top, #00A5AB, #00DBE2)" },
          hover: { value: "linear-gradient(to top, #00DBE2, #00A5AB)" },
        },
      },
      colors: {
        table: {
          hover: { value: "{colors.primary.700}" },
        },
        neutral: {
          light: { value: "#FFFFFF" },
          dark: { value: "#0C0C0E" },
        },
        primary: {
          50: { value: "#EEF3F6" },
          100: { value: "#DDE7EE" },
          200: { value: "#BCCFDC" },
          300: { value: "#9AB7CB" },
          400: { value: "#799EB9" },
          500: { value: "#466B86" },
          600: { value: "#466B86" },
          700: { value: "#345165" },
          800: { value: "#233643" },
          900: { value: "#111B22" },
          950: { value: "#090D11" },
        },
        gray: {
          50: { value: "#EEF3F6" },
          100: { value: "#DDE7EE" },
          200: { value: "#BCCFDC" },
          300: { value: "#ADADB8" },
          400: { value: "#9192A1" },
          500: { value: "#5E5F6E" },
          600: { value: "#5E5F6E" },
          700: { value: "#474752" },
          800: { value: "#2F3037" },
          900: { value: "#18181B" },
          950: { value: "#0C0C0E" },
        },
        accent: {
          500: { value: "#FBB900" }
        },
      },
    },
    semanticTokens: {
      colors: {
        status: {
          danger: { value: "{colors.red.500}" },
        },
        border: { value: "{colors.primary.200}" },
        primary: {
          solid: { value: "{colors.primary.700}" },
          contrast: { value: "{colors.primary.100}" },
          fg: { value: "{colors.primary.700}" },
          muted: { value: "{colors.primary.100}" },
          subtle: { value: "{colors.primary.200}" },
          emphasized: { value: "{colors.primary.300}" },
          focusRing: { value: "{colors.primary.300}" },
          soft: { value: "{colors.primary.50}" },
          main: { value: "colors.primary.800" },
          gradient: { value: "gradients.primary.main" }
        },
        bg: {
          light: { value: "#FFFFFF" },
          muted: { value: "{colors.primary.100}" },
        },
        neutral: {
          light: { value: "{colors.neutral.light}" }
        },
        text: {
          primary: { value: "{colors.primary.800}" },
          secondary: { value: "{colors.gray.500}" },
          emphasized: { value: "{colors.gray.400}" },
          highlighted: { value: "{colors.primary.400}" },
          tertiary: { value: "{colors.yellow.500}" },
          muted: { value: "{colors.accent.400}" },
          onColor: { value: "{colors.primary.50}" },
          accent: { value: "{colors.accent.500}" },
          danger: { value: "#EF4444" },
        },
        icon: {
          primary: { value: "{colors.primary.800}" },
        },
        gradients: {
          primary: {
            main: { value: "{gradients.primary.main}" },
            hover: { value: "{gradients.primary.hover}" },
          },
          light: {
            main: { value: "{gradients.light.main}" },
            hover: { value: "{gradients.light.hover}" },
          },
          grey: {
            main: { value: "{gradients.grey.main}" },
            hover: { value: "{gradients.grey.hover}" },
          },
          pink: {
            main: { value: "{gradients.pink.main}" },
            hover: { value: "{gradients.pink.hover}" },
          },
          cyan: {
            main: { value: "{gradients.cyan.main}" },
            hover: { value: "{gradients.cyan.hover}" },
          }
        },
      },
    },
    recipes: {
      button: buttonRecipe,
      text: textRecipe,
      heading: headingRecipe,
      link: linkRecipe,
      input: inputRecipe,
      tab: tabSlotRecipe,
      textarea: textareaRecipe,
    },
    slotRecipes: {
      table: tableRecipe,
      select: selectSlotRecipe,
      emptyState: emptyStateSlotRecipe,
      tab: tabSlotRecipe,
      field: fieldSlotRecipe,
      fileUpload: fileUploadSlotRecipe,
      collapsible: collapsibleSlotRecipe,
    },
  },
})

export const system = createSystem(defaultConfig, config);