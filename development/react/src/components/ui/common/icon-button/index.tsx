import { FC } from "react";
import { IconButton, Spinner } from "@chakra-ui/react";

const ThemedIconButton: FC = ({
  areaLabel = "button",
  variant,
  children,
  isWaiting = false,
  spinnerSize = "sm",
  ...rest
}) => {
  return (
    <IconButton aria-label={areaLabel} variant={variant} {...rest}>
      {isWaiting ? <Spinner size={spinnerSize} /> : children}
    </IconButton>
  );
};

export default ThemedIconButton;
