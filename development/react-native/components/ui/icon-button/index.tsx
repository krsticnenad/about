import React, { useState } from "react";
import { Pressable, GestureResponderEvent } from "react-native";
import ThemedIcon from "../../../components/atoms/icon";
import { Navigate, useCustomNavigation } from "../../../hooks/use-navigate";

type IconButtonProps = {
  name: string;
  variant?: "solid" | "ghost";
  size?: "sm" | "md" | "lg";
  onPress?: (event: GestureResponderEvent) => void;
  navigateTo?: Navigate;
  disabled?: boolean;
};

const sizeMap = {
  sm: 24,
  md: 32,
  lg: 40,
};

const paddingMap = {
  sm: 8,
  md: 12,
  lg: 16,
};

const IconButton: React.FC<IconButtonProps> = ({
  name,
  variant = "solid",
  size = "md",
  onPress,
  navigateTo,
  disabled,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const { navigate, navigation } = useCustomNavigation();

  const handlePress = (event: GestureResponderEvent) => {
    if (navigateTo === "back") {
      navigation.goBack();
      return;
    }

    if (navigateTo) {
      navigate(navigateTo);
      return;
    }

    if (onPress) {
      setIsPressed(true);
      onPress(event);
    }
  };

  const dimension = sizeMap[size];
  const padding = paddingMap[size];

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={{
        backgroundColor: variant === "solid" ? "#ccc" : "transparent",
        borderRadius: 999,
        padding: padding,
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <ThemedIcon name={name} size={dimension} />
    </Pressable>
  );
};

export default IconButton;
