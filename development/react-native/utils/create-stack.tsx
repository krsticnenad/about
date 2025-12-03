import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Route } from "../navigation/types/route";

const Stack = createNativeStackNavigator();

type CreateStackProps = {
  routes: Route[];
};

/**
 * @module createStack
 *
 * Factory function that generates a React component rendering a Native Stack Navigator.
 * It receives an array of route configurations and returns a functional component that renders
 * the corresponding screens.
 *
 * This abstraction allows for dynamic creation of stack navigators based on route definitions,
 * helping to modularize and reuse navigator setups.
 */
export function createStack({ routes }: CreateStackProps) {
  return () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {routes.map((route, index) => (
        <Stack.Screen
          key={index}
          name={route.name}
          component={route.component}
          options={route.options}
        />
      ))}
    </Stack.Navigator>
  );
}
