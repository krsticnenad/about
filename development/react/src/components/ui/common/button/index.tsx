import { FC } from "react";
import { Button } from "@chakra-ui/react";
import { ThemedButtonProps } from "./button";
import { Icon } from "@iconify/react";
import IconSet from "@/components/ui/icons";

const ThemedButton: FC<ThemedButtonProps> = ({
  size = "sm",
  variant = "solid",
  icon,
  iconColor,
  label,
  onClick,
  onSubmit,
  isWaiting,
  waitingText,
  type = "button",
  fullWidth,
  ...rest
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      onSubmit={onSubmit}
      type={type}
      role={type}
      w={fullWidth ? "100%" : "auto"}
      {...rest}
    >
      {!isWaiting && icon && <IconSet icon={icon} variant="Outline" />}
      {isWaiting && <Icon icon="mdi:loading" className="loader-icon" />}
      {isWaiting && waitingText ? (
        <span>{waitingText}</span>
      ) : (
        <span>{label}</span>
      )}
    </Button>
  );
};

export default ThemedButton;
