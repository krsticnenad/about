import { Heading } from "@chakra-ui/react";
import { FC } from "react";
import { ThemedHeadingProps } from "./heading";

const ThemedHeading: FC<ThemedHeadingProps> = ({
  children,
  color,
  fontWeight,
  variant = "main",
  ...rest
}) => {
  return (
    <Heading
      fontWeight={fontWeight}
      size={variant === "main" ? "2xl" : "6xl"}
      color={color}
      {...rest}
    >
      {children}
    </Heading>
  );
};

export default ThemedHeading;
