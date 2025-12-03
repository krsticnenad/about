import * as React from "react";
import "./i18n";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AppNavigator from "./navigation/app-navigator";
import { ThemeProvider } from "./context/theme-context";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";

export default function App() {
  return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ReduxProvider store={store}>
          <ThemeProvider>
                <AppNavigator />
          </ThemeProvider>
        </ReduxProvider>
      </GestureHandlerRootView>
  );
}
