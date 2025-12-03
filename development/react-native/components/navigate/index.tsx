import React from "react";
import { TouchableOpacity } from "react-native";
import { Navigate as NavigateProps } from "../../hooks/use-navigate";
import { withNavigation } from "../../hoc/with-navigation";

type Props = {
  children: React.ReactNode;
  navigateTo: NavigateProps;
  animate?: boolean;
  replace?: boolean;
  navigate: (arg: NavigateProps) => void;
};

const Navigate = ({
  children,
  navigateTo,
  animate = false,
  replace,
  navigate,
}: Props) => {
  const handleOnPress = () => {
    navigate(
      typeof navigateTo === "string"
        ? navigateTo
        : { ...navigateTo, replace: replace ?? false }
    );
  };

  return (
    <TouchableOpacity onPress={handleOnPress} activeOpacity={animate ? 0.8 : 1}>
      {children}
    </TouchableOpacity>
  );
};

export default withNavigation(Navigate);
