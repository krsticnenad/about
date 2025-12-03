import { TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

export interface ThemedTextProps extends TextProps {
  children: ReactNode;
}
