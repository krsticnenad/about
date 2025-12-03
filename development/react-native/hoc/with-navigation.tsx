import React from "react";
import { NavigationProp } from "@react-navigation/native";
import {
  useCustomNavigation,
  Navigate as NavigateProps,
} from "../hooks/use-navigate";

type InjectedProps = {
  navigation: NavigationProp<any>;
  navigate: (arg: NavigateProps) => void;
};

export function withNavigation<P>(
  WrappedComponent: React.ComponentType<P & InjectedProps>
): React.FC<Omit<P, keyof InjectedProps>> {
  return function ComponentWithNavigation(props: Omit<P, keyof InjectedProps>) {
    const { navigation, navigate } = useCustomNavigation();
    return (
      <WrappedComponent
        {...(props as P)}
        navigation={navigation}
        navigate={navigate}
      />
    );
  };
}
