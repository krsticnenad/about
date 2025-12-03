import React, { FC } from "react";
import { ThemedView } from "../layout/view";
import ThemedText from "../atoms/typography";
import useStackSectionStyles from "./stack-section.styled";
import { StackSectionProps } from "./stack-section";

const StackSection: FC<StackSectionProps> = ({ children, heading, gap }) => {
  const style = useStackSectionStyles(gap);
  return (
    <ThemedView style={style.container}>
      {heading && (
        <ThemedView style={style.header}>
          {heading && <ThemedText variant="body">{heading}</ThemedText>}
        </ThemedView>
      )}

      <ThemedView style={style.content}>{children}</ThemedView>
    </ThemedView>
  );
};

export default StackSection;
