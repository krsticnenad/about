import React, { FC, useState } from "react";
import {
  GestureResponderEvent,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { ThemedView } from "../../layout/view";
import ThemedText from "../../atoms/typography";
import useThemedButtonStyles from "./button.style";
import { ThemedButtonProps } from "./button";
import { useNavigation } from "@react-navigation/native";
import ThemedIcon from "../../atoms/icon";
import { useFormContext } from "react-hook-form";
import { useCustomNavigation } from "../../../hooks/use-navigate";

const ThemedButton: FC<ThemedButtonProps> = ({
  title,
  variant = "primary",
  onPress,
  navigateTo,
  icon,
  size,
  margin = "none",
  isWaiting = false,
  type = "button",
  disabled,
  ...rest
}) => {
  const style = useThemedButtonStyles(margin, size);
  const { navigate } = useCustomNavigation();
  const [isPressed, setIsPressed] = useState<boolean>(false);
  const navigation = useNavigation();
  const formContext = useFormContext();
  const handleSubmit = formContext?.handleSubmit;

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  const handlePress = (event: GestureResponderEvent) => {
    if (navigateTo === "back") {
      navigation.goBack();
      return;
    }

    if (navigateTo) {
      navigate(navigateTo);
      return;
    }

    if (type === "submit" && handleSubmit && onPress) {
      handleSubmit(onPress as any)(event);
    } else if (onPress) {
      onPress(event);
    }
  };

  return (
    <Pressable
      style={!isPressed ? style[variant] : style[`${variant}-pressed`]}
      disabled={isWaiting || disabled}
      onPress={handlePress}
      onPressOut={handlePressOut}
      onPressIn={handlePressIn}
      {...rest}
    >
      {!isWaiting ? (
        <>
          {icon && (
            <ThemedView style={{ position: "absolute", left: 24 }}>
              <ThemedIcon
                family="fa"
                name={icon}
                size={24}
                color={
                  variant === "primary"
                    ? style.iconOnColor.color
                    : style.icon.color
                }
              />
            </ThemedView>
          )}
          <ThemedText
            size={size}
            color={style[`${variant}-color`].color}
            variant="button"
          >
            {title}
          </ThemedText>
        </>
      ) : (
        <ActivityIndicator color={style[`${variant}-color`].color} />
      )}
    </Pressable>
  );
};

export default ThemedButton;
