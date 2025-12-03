import { FC } from "react";
import { EmptyState, VStack } from "@chakra-ui/react";
import { ThemedEmptyStateProps } from "./empty-state";

const ThemedEmptyState: FC<ThemedEmptyStateProps> = ({
  contentProps,
  indicatorProps,
  title,
  titleProps,
  description,
  descriptionProps,
  icon,
  action,
}) => {
  return (
    <EmptyState.Root>
      <EmptyState.Content {...contentProps}>
        {icon && (
          <EmptyState.Indicator {...indicatorProps}>
            {icon}
          </EmptyState.Indicator>
        )}
        <VStack textAlign="center">
          {title && (
            <EmptyState.Title {...titleProps}>{title}</EmptyState.Title>
          )}
          {description && (
            <EmptyState.Description {...descriptionProps}>
              {description}
            </EmptyState.Description>
          )}
          {action && action}
        </VStack>
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default ThemedEmptyState;
