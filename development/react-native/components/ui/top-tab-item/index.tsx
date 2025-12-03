import { ThemedView } from "../../../components/layout/view";
import { TopTabItemProps } from "../../../types/top-tab-item";
import React, { FC } from "react";
import ThemedText from "../../../components/atoms/typography";
import useThemedInputStyles from "./top-tab-item.style";

const TopTabItem: FC<TopTabItemProps> = ({ label, variant, focused }) => {
  const style = useThemedInputStyles(focused);

  return (
    <ThemedView style={focused ? style.focused : style.rest}>
      <ThemedText variant={focused ? "top-tab-item" : "top-tab-item-disabled"}>
        {label}
      </ThemedText>
    </ThemedView>
  );
};

export default TopTabItem;
