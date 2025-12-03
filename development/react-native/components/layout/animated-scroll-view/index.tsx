import React, {FC, PropsWithChildren} from 'react';
import Animated from 'react-native-reanimated';
import {ComponentProps} from 'react';

type AnimatedScrollViewProps = ComponentProps<typeof Animated.ScrollView>;

const AnimatedScrollView: FC<PropsWithChildren<AnimatedScrollViewProps>> = ({
  children,
  showsVerticalScrollIndicator = false,
  scrollEventThrottle = 16,
  ...props
}) => {
  return (
    <Animated.ScrollView
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      scrollEventThrottle={scrollEventThrottle}
      {...props}>
      {children}
    </Animated.ScrollView>
  );
};

export default AnimatedScrollView;
