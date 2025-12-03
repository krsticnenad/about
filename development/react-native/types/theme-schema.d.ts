import { ColorValue } from "react-native";
import { RadiusKeys } from "./radius";

export type ThemeSchema = {
  /**
   * Color representing pure white.
   */
  white?: ColorValue;

  /**
   * Subtle grey color, often used for backgrounds or inactive elements.
   */
  subtleGrey?: ColorValue;

  /**
   * Light grey color for less prominent UI elements.
   */
  lightGrey?: ColorValue;

  /**
   * Standard grey color used for general UI elements.
   */
  grey?: ColorValue;

  /**
   * Mid grey color, typically used for medium emphasis elements.
   */
  midGrey?: ColorValue;

  /**
   * Dark grey color for higher emphasis elements or text.
   */
  darkGrey?: ColorValue;

  /**
   * Color representing pure black.
   */
  black?: ColorValue;

  /**
   * Primary background color for the UI, used for main sections.
   */
  colorBackgroundPrimary?: ColorValue;

  /**
   * Secondary background color for alternative sections or components.
   */
  colorBackgroundSecondary?: ColorValue;

  /**
   * Tertiary background color for additional layers or components.
   */
  colorBackgroundTertiary?: ColorValue;

  /**
   * Ternary background color for less prominent sections or elements.
   */
  colorBackgroundTernary?: ColorValue;

  /**
   * Primary brand background color, often used for branding elements.
   */
  colorBackgroundBrand?: ColorValue;

  /**
   * Secondary brand background color for alternative branding elements.
   */
  colorBackgroundBrandSecondary?: ColorValue;

  /**
   * Primary surface color. Used as the main color for elements that require emphasis.
   * @type {ColorValue}
   */

  colorSurfacePrimary?: ColorValue;

  /**
   * Secondary surface color. Used as an additional color for elements that require support or contrast
   * in relation to the primary color.
   * @type {ColorValue}
   */
  colorSurfaceSecondary?: ColorValue;

  /**
   * Tertiary surface color. Used as a third color for elements that require additional contrast
   * or visual emphasis.
   * @type {ColorValue}
   */
  colorSurfaceTertiary?: ColorValue;

  /**
   * Tertiary surface color. Used as a third color for elements that require additional contrast
   * or visual emphasis.
   * @type {ColorValue}
   */
  colorSurfaceHighlighted?: ColorValue;

  /**
   * Tertiary surface color. Used as a third color for elements that require additional contrast
   * or visual emphasis.
   * @type {ColorValue}
   */
  colorSurfaceBrand?: ColorValue;

  /**
   * Tertiary surface color. Used as a third color for elements that require additional contrast
   * or visual emphasis.
   * @type {ColorValue}
   */
  colorSurfaceOnColor?: ColorValue;

  /**
   * Subtle border color, typically used for low-emphasis borders.
   */
  colorBorderSubtle?: ColorValue;

  /**
   * Normal border color for standard UI elements.
   */
  colorBorderDefault?: ColorValue;

  /**
   * Normal border color for standard UI elements.
   */
  colorBorderSelected?: ColorValue;

  /**
   * Normal border color for standard UI elements.
   */
  colorBorderStrong?: ColorValue;

  /**
   * Normal border color for standard UI elements.
   */
  colorBorderContrast?: ColorValue;

  /**
   * Border color used on top of colored backgrounds.
   */
  colorBorderOnColor?: ColorValue;

  /**
   * Secondary color for alternative prominent UI elements.
   */
  colorBorderBrand?: ColorValue;

  /**
   * Primary color used for prominent UI elements and branding.
   */
  primaryColor?: ColorValue;

  /**
   * Secondary color for alternative prominent UI elements.
   */
  secondaryColor?: ColorValue;

  /**
   * Color for the primary button in its resting state.
   */
  colorButtonPrimaryRest?: ColorValue;

  /**
   * Color for the primary button when pressed or active.
   */
  colorButtonPrimaryPressed?: ColorValue;

  /**
   * Color for the primary button when disabled.
   */
  colorButtonPrimaryDisabled?: ColorValue;

  /**
   * Background color for the primary button in its resting state.
   */
  colorButtonBackgroundPrimaryRest?: ColorValue;

  /**
   * Background color for the primary button when pressed or active.
   */
  colorButtonBackgroundPrimaryPressed?: ColorValue;

  /**
   * Background color for the primary button when disabled.
   */
  colorButtonBackgroundPrimaryDisabled?: ColorValue;

  /**
   * Color for the secondary button in its resting state.
   */
  colorButtonSecondaryRest?: ColorValue;

  /**
   * Color for the secondary button when pressed or active.
   */
  colorButtonSecondaryPressed?: ColorValue;

  /**
   * Color for the secondary button when disabled.
   */
  colorButtonSecondaryDisabled?: ColorValue;

  /**
   * Color for the tertiary button in its resting state.
   */
  colorButtonTertiaryRest?: ColorValue;

  /**
   * Color for the tertiary button when pressed or active.
   */
  colorButtonTertiaryPressed?: ColorValue;

  /**
   * Color for the tertiary button when disabled.
   */
  colorButtonTertiaryDisabled?: ColorValue;

  /**
   * Background color for the secondary button in its resting state.
   */
  colorButtonBackgroundSecondaryRest?: ColorValue;

  /**
   * Background color for the secondary button when pressed or active.
   */
  colorButtonBackgroundSecondaryPressed?: ColorValue;

  /**
   * Background color for the secondary button when disabled.
   */
  colorButtonBackgroundSecondaryDisabled?: ColorValue;

  /**
   * Color for the ghost button in its resting state.
   */
  colorButtonGhostRest?: ColorValue;

  /**
   * Color for the ghost button when pressed or active.
   */
  colorButtonGhostPressed?: ColorValue;

  /**
   * Color for the ghost button when disabled.
   */
  colorButtonGhostDisabled?: ColorValue;

  /**
   * Color for the checkbox button in its resting state.
   */
  colorButtonCheckboxRest?: ColorValue;

  /**
   * Color for the checkbox button when pressed or active.
   */
  colorButtonCheckboxPressed?: ColorValue;

  /**
   * Color for the checkbox button when disabled.
   */
  colorButtonCheckboxDisabled?: ColorValue;

  /**
   * Background color for the ghost button in its resting state.
   */
  colorButtonBackgroundGhostRest?: ColorValue;

  /**
   * Background color for the ghost button when pressed or active.
   */
  colorButtonBackgroundGhostPressed?: ColorValue;

  /**
   * Background color for the ghost button when disabled.
   */
  colorButtonBackgroundGhostDisabled?: ColorValue;

  /**
   * Primary color used for prominent icons within the UI.
   */
  colorIconPrimary?: ColorValue;

  /**
   * Secondary color used for alternative icons within the UI.
   */
  colorIconSecondary?: ColorValue;

  /**
   * Secondary color used for alternative icons within the UI.
   */
  colorIconTertiary?: ColorValue;

  /**
   * Color used for icons when they are in a disabled state.
   */
  colorIconDisabled?: ColorValue;

  /**
   * Color for icons displayed on top of colored backgrounds.
   */
  colorIconOnColor?: ColorValue;

  /**
   * Color for icons displayed on top of colored backgrounds.
   */
  colorIconBrand?: ColorValue;

  /**
   * Low-emphasis color for icons displayed on top of colored backgrounds
   */
  colorIconOnColorSubtle?: ColorValue;

  /**
   * Color used for primary links in their default state.
   */
  colorLinkPrimaryRest?: ColorValue;

  /**
   * Color used for primary links when they are pressed.
   */
  colorLinkPrimaryPressed?: ColorValue;

  /**
   * Color used for primary links when they are disabled.
   */
  colorLinkPrimaryDisabled?: ColorValue;

  /**
   * Color used for secondary links in their default state.
   */
  colorLinkSecondaryRest?: ColorValue;

  /**
   * Color used for secondary links when they are pressed.
   */
  colorLinkSecondaryPressed?: ColorValue;

  /**
   * Color used for secondary links when they are disabled.
   */
  colorLinkSecondaryDisabled?: ColorValue;

  /**
   * Color used to indicate a dangerous or error state.
   */
  colorSupportDanger?: ColorValue;

  /**
   * Color used to indicate a warning state that requires attention.
   */
  colorSupportWarning?: ColorValue;

  /**
   * Color used to indicate a successful operation or state.
   */
  colorSupportSuccess?: ColorValue;

  /**
   * Color used to provide informational messages within the UI.
   */
  colorSupportInfo?: ColorValue;

  /**
   * Color used for primary text within the UI.
   */
  colorTextPrimary?: ColorValue;

  /**
   * Color used for secondary text, typically for less prominent content.
   */
  colorTextSecondary?: ColorValue;

  /**
   * Color used for tertiary text, often for even less emphasized content.
   */
  colorTextTertiary?: ColorValue;

  /**
   * Color used for tertiary text, often for even less emphasized content.
   */
  colorTextBlack?: ColorValue;

  /**
   * Color used for text when it is in a disabled state.
   */
  colorTextDisabled?: ColorValue;

  /**
   * Color used for text displayed on top of colored backgrounds.
   */
  colorTextOnColor?: ColorValue;

  /**
   * Color used for text displayed on top of colored backgrounds.
   */
  colorTextBrand?: ColorValue;

  /**
   * Low-emphasis color used for text displayed on top of colored backgrounds
   */
  colorTextOnColorSubtle?: ColorValue;

  /**
   * Color used for the background of input fields in their default state.
   */
  colorInputBackgroundRest?: ColorValue;

  /**
   * Color used for the input placeholder.
   */
  colorInputPlaceholder?: ColorValue;

  /**
   * Color used for the background of input fields when they are disabled.
   */
  colorInputBackgroundDisabled?: ColorValue;

  /**
   * Color used for the border of input fields in their default state.
   */
  colorInputBorderRest?: ColorValue;

  /**
   * Color used for the border of input fields when they are focused.
   */
  colorInputBorderFocus?: ColorValue;

  /**
   * Color used for the border of input fields when they are disabled.
   */
  colorInputBorderDisabled?: ColorValue;

  /**
   * Dark gradient color used for the darker end of a gradient.
   */
  colorDarkGradientDark?: ColorValue;

  /**
   * Light gradient color used for the lighter end of a gradient.
   */
  colorDarkGradientLight?: ColorValue;

  /**
   * Defines the general shape or border radius used in UI elements.
   */
  shape?: RadiusKeys;

  /**
   * Defines the shape or border radius specifically for input elements.
   */
  shapeInput?: RadiusKeys;

  /**
   * Defines the shape or border radius specifically for button elements.
   */
  shapeButton?: RadiusKeys;
};
