import {
  EmptyStateRootProps,
  EmptyStateContentProps,
  EmptyStateIndicatorProps,
  EmptyStateTitleProps,
  EmptyStateDescriptionProps,
} from "@chakra-ui/react";
import { ReactNode } from "react";

interface ThemedEmptyStateProps extends EmptyStateRootProps {
  contentProps?: EmptyStateContentProps;
  indicatorProps?: EmptyStateIndicatorProps;
  title: string;
  titleProps?: EmptyStateTitleProps;
  description: string;
  descriptionProps?: EmptyStateDescriptionProps;
  icon?: ReactNode;
  action?: ReactNode;
}
