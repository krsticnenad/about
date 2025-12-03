import { Navigate } from "../../../hooks/use-navigate";
import { PressableProps } from "react-native";

export interface ThemedButtonProps extends PressableProps {
  title: string;
  variant?: ThemedButtonVariants;
  navigateTo?: Navigate;
  icon?: string;
  margin?: MarginProp;
  size?: "xs" | "sm" | "md" | "lg";
  isWaiting?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
}

export type ThemedButtonVariants = "primary" | "secondary" | "ghost";
