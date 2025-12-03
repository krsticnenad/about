import { Dimensions, PixelRatio } from "react-native";
import breakpoints from "./primitives/breakpoints";
import { StyleSheet } from "react-native";

/**
 * Evaluates a condition based on screen dimensions and breakpoints.
 *
 * - Supports width and height ranges: `'width >= X && width <= Y'`, `'height >= X && height <= Y'`.
 * - Supports breakpoints: `'xs'`, `'sm'`, `'md'`, etc.
 *
 * @param condition - The condition to evaluate.
 * @returns `true` if the condition is met, `false` otherwise.
 */

let screenDimensions = Dimensions.get("window");
let pixelRatio = PixelRatio.get();
let actualWidth = screenDimensions.width * pixelRatio;
let actualHeight = screenDimensions.height * pixelRatio;

Dimensions.addEventListener("change", ({ window }) => {
  screenDimensions = window;
  actualWidth = window.width * pixelRatio;
  actualHeight = window.height * pixelRatio;
});

const evaluateCondition = (condition: string) => {
  const width = actualWidth,
    height = actualHeight;
  // const { width, height } = screenDimensions;

  if (condition.includes("width") && condition.includes("height")) {
    const widthMatch = condition.match(/width >= (\d+) && width <= (\d+)/);
    const heightMatch = condition.match(/height >= (\d+) && height <= (\d+)/);
    if (widthMatch && heightMatch) {
      const [widthMin, widthMax] = widthMatch.slice(1, 3).map(Number);
      const [heightMin, heightMax] = heightMatch.slice(1, 3).map(Number);

      return (
        width >= widthMin &&
        width <= widthMax &&
        height >= heightMin &&
        (!heightMax || height <= heightMax)
      );
    }
  }

  if (condition.includes("width")) {
    const [min, max] = condition
      .replace("width >= ", "")
      .split(" && width <= ")
      .map(Number);
    return actualWidth >= min && (!max || actualWidth <= max);
  }

  if (condition.includes("height")) {
    const [min, max] = condition
      .replace("height >= ", "")
      .split(" && height <= ")
      .map(Number);
    return actualHeight >= min && (!max || actualHeight <= max);
  }

  for (const [key, minWidth] of Object.entries(breakpoints)) {
    if (condition.includes(key)) return width >= minWidth;
  }
  return false;
};

interface StyleObject {
  [key: string]: any;
}

/**
 * Creates a themed style object based on the provided styles and current screen dimensions.
 *
 * - Processes styles with conditions (e.g., media queries) to determine the applicable styles.
 * - Directly applies styles without conditions as they are.
 *
 * @param styles - An object where each key is a style property and each value is either:
 *   - A fixed value (e.g., `color: 'red'`), or
 *   - An object with conditional styles where keys are conditions (e.g., media queries or breakpoints) and values are corresponding style values.
 *
 * @returns An object with processed styles where conditions have been evaluated and only applicable styles are included.
 */
const createThemedStyle = (styles: Record<string, StyleObject>) => {
  const processedStyles: StyleObject = {};

  Object.keys(styles).forEach((styleKey) => {
    const styleValue = styles[styleKey];
    const applicableStyles: StyleObject = {};

    Object.keys(styleValue).forEach((propertyKey) => {
      const propertyValue = styleValue[propertyKey];

      if (typeof propertyValue === "object") {
        const conditionKeys = Object.keys(propertyValue);
        const applicableCondition = conditionKeys.find((condition) =>
          evaluateCondition(condition)
        );

        if (applicableCondition) {
          applicableStyles[propertyKey] = propertyValue[applicableCondition];
        }
      } else {
        applicableStyles[propertyKey] = propertyValue;
      }
    });

    processedStyles[styleKey] = applicableStyles;
  });

  const styleSheet = StyleSheet.create(processedStyles);
  return styleSheet;
};

export default createThemedStyle;
