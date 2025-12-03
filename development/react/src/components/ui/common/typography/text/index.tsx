import { Text } from "@chakra-ui/react";
import { FC } from "react";
import { ThemedTextProps } from "./text";

const ThemedText: FC<ThemedTextProps> = ({
  children,
  color,
  truncate,
  lineClamp,
  textStyle = "sm",
  ...rest
}) => {
  return (
    <Text
      textStyle={textStyle}
      lineClamp={lineClamp}
      truncate={truncate}
      color={color}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default ThemedText;
