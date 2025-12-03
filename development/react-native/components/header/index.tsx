import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  interpolateColor,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import useThemedHeaderStyles from "./header.style";
import ThemedText from "../atoms/typography";
import { ThemedView } from "../layout/view";
import FlexContainer from "../layout/flex-container";
import { HeaderProps } from "./header";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProgress } from "../../context/progress-context";
import useStyleTokens from "../../hooks/use-style-tokens";

const ThemedHeader: React.FC<HeaderProps> = ({
  scrollY,
  title,
  description,
  leftSide,
  rightSide,
  showAnimatedHeader = true,
  headerSize = "md",
  useTopInset = true,
}) => {
  const { style, smallHeaderHeight, mediumHeaderHeight, largeHeaderHeight } =
    useThemedHeaderStyles();
  const { displayProgress, progress } = useProgress();
  const insets = useSafeAreaInsets();
  const { tokens } = useStyleTokens();
  const progressWidth = useSharedValue(0);
  const headerHeightValue = showAnimatedHeader
    ? headerSize === "lg"
      ? largeHeaderHeight
      : mediumHeaderHeight
    : smallHeaderHeight;

  const animateScrolledTitlePosition = useAnimatedStyle(() => {
    if (!showAnimatedHeader) {
      return {
        transform: [{ translateY: 0 }],
        opacity: 1,
      };
    }

    const translateY = interpolate(
      scrollY.value,
      [0, headerHeightValue],
      [-2, 0],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollY.value,
      [0, headerHeightValue],
      [0, 1],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ translateY }],
      opacity,
    };
  }, [showAnimatedHeader]);

  const animateTitlePositionOnScroll = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [0, headerHeightValue],
      [0, -64],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ translateY }],
    };
  });

  const titleOpacityOnScrolling = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, headerHeightValue / 1.2],
      [1, 0],
      Extrapolation.CLAMP
    );
    return {
      opacity,
    };
  });

  const scrolledTitleOpacity = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, headerHeightValue],
      [0, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
    };
  });

  const animatedHeaderHeight = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, headerHeightValue],
      [headerHeightValue, 49 + insets.top],
      Extrapolation.CLAMP
    );
    return {
      height,
    };
  });

  const animatedBorderColor = useAnimatedStyle(() => {
    const color = interpolateColor(
      scrollY.value,
      [0, headerHeightValue],
      ["transparent", tokens.border["border.color-border-subtle"]]
    );
    return {
      borderColor: color,
    };
  });

  useEffect(() => {
    progressWidth.value = withTiming(progress, { duration: 300 });
  }, [progress]);

  const animatedProgressStyle = useAnimatedStyle(() => {
    return {
      width: `${progressWidth.value}%`,
    };
  });

  return (
    <>
      <Animated.View
        style={[style.header, animatedHeaderHeight, animatedBorderColor]}
      >
        {displayProgress ? (
          <Animated.View style={[style.progress, animatedProgressStyle]} />
        ) : null}

        <ThemedView style={[style.navbar, !useTopInset && { marginTop: 0 }]}>
          <FlexContainer space={8}>
            {leftSide ? (
              leftSide.map((action, index) => (
                <React.Fragment key={index}>{action}</React.Fragment>
              ))
            ) : (
              <></>
            )}
          </FlexContainer>

          <Animated.View
            pointerEvents="none"
            style={[
              style.scrolledTitle,
              showAnimatedHeader && animateScrolledTitlePosition,
            ]}
          >
            {title && (
              <ThemedText variant="title" size="xs">
                {title}
              </ThemedText>
            )}
          </Animated.View>

          <FlexContainer space={8}>
            {rightSide ? (
              rightSide.map((action, index) => (
                <React.Fragment key={index}>{action}</React.Fragment>
              ))
            ) : (
              <></>
            )}
          </FlexContainer>
        </ThemedView>

        {showAnimatedHeader && (
          <Animated.View
            style={[
              style.title,
              animateTitlePositionOnScroll,
              titleOpacityOnScrolling,
            ]}
          >
            <ThemedText variant="title">{title}</ThemedText>
            <ThemedText variant="body">{description}</ThemedText>
          </Animated.View>
        )}
      </Animated.View>
    </>
  );
};

export default ThemedHeader;
