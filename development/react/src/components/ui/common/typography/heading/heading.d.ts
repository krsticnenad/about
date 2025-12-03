import { HeadingProps } from "@chakra-ui/react";
import { ReactNode } from "react";

export interface ThemedHeadingProps extends HeadingProps {
  children: ReactNode;
  variant?: "landing" | "main";
}
