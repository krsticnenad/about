import {
  createTopTabStack,
  TopTabRoute,
} from "../../utils/create-top-tab-stack";
import React from "react";

type TopTabStackProps = {
  routes: TopTabRoute[];
  screenProps?: Record<string, any>;
  variant?: "pill" | "border";
};

const TopTabStack = ({ routes, screenProps, variant }: TopTabStackProps) => {
  const Navigator = createTopTabStack({ routes, screenProps, variant });
  return <Navigator />;
};

export default TopTabStack;
