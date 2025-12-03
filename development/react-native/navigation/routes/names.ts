import { NavigatorScreenParams } from "@react-navigation/native";

/**
 * Object containing all route names used throughout the application.
 *
 * This constant provides a centralized and type-safe way to reference navigation route names,
 * helping to avoid hardcoded strings and reducing the risk of typos in navigation logic.
 *
 * Each top-level key represents a feature or section of the app (e.g. ACTIVITY, AUTH, CHAT),
 * and its nested keys represent specific screens or tabs within that section.
 *
 * Use this object when navigating between screens, for example:
 * `navigation.navigate(NAVIGATE.AUTH.LOGIN)`
 *
 * Used in route definitions, e.g.,
 * `name: NAVIGATE.AUTH.LOGIN` to assign screen names.
 */
export const STACK = {
  APP: "AppStack",
  MAIN: "MainStack",
  TAB: "TabStack",
  AUTH: "AuthStack",
} as const;

export const SCREEN = {
  AUTH: {
    LOGIN: "Login",
    REGISTRATION: "Register",
  },
  FEED: {
    HOME: "FeedHome",
    PROFILE: "UserProfile",
    UPCOMING_ACTIVITIES: "UpcomingActivities",
  },
  MAIN: {
    BOTTOM_SHEET_TEST: "BottomSheetTest",
  },
} as const;
