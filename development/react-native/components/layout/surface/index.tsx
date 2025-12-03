import {Dimensions} from 'react-native';
import React, {FC} from 'react';
import ThemedSafeAreaView from '../safe-screen-area';
import useThemedScreenSurfaceStyles from './screen-surface.styled';
import Header from '../../header';
import {ScreenSurfaceProps} from './screen-surface';
import useThemedHeaderStyles from '../../header/header.style';
import useThemedTabBarStyles from '../../tab-bar/tab-bar.style';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ThemedView} from '../view';
import Animated, {
  Extrapolation,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import {interpolate, useAnimatedStyle} from 'react-native-reanimated';

const ScreenSurface: FC<ScreenSurfaceProps> = ({
  children,
  scrollView = true,
  height,
  useSafeArea = false,
  headerShown = true,
  headerProps,
  showsVerticalScrollIndicator = false,
  showAnimatedHeader = true,
  showTabNavigation = true,
  onboarding = false,
  spreadContent,
  paddingTop = 'default',
  useBottomInset = true,
  edgeSpacers = 12,
}) => {
  const style = useThemedScreenSurfaceStyles();
  const {totalTabHeight} = useThemedTabBarStyles();
  const insets = useSafeAreaInsets();
  const {smallHeaderHeight, mediumHeaderHeight, largeHeaderHeight} =
    useThemedHeaderStyles();
  const {height: deviceHeight} = Dimensions.get('window');
  const Wrapper = useSafeArea ? ThemedSafeAreaView : ThemedView;

  const scrollY = headerProps?.scrollY ?? useSharedValue(0);
  const headerSizePadding = showAnimatedHeader
    ? onboarding
      ? largeHeaderHeight
      : mediumHeaderHeight
    : smallHeaderHeight;

  const animatedPaddingStyle = useAnimatedStyle(() => ({
    paddingTop: headerShown
      ? interpolate(
          scrollY.value,
          [0, 100],
          [headerSizePadding, smallHeaderHeight],
          Extrapolation.CLAMP,
        )
      : 0,
  }));

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <Wrapper
      style={[
        {flex: 1},
        style.surface,
        {minHeight: height === 'device' ? '100%' : height},
        {paddingTop: paddingTop === 'xl' ? 40 : paddingTop === 'none' ? 0 : 12},
      ]}>
      {headerShown && (
        <Header
          showAnimatedHeader={showAnimatedHeader}
          scrollY={scrollY}
          title={headerProps?.title || ''}
          description={headerProps?.description || ''}
          leftSide={headerProps?.leftSide}
          rightSide={headerProps?.rightSide}
          useTopInset={headerProps?.useTopInset}
        />
      )}

      {scrollView ? (
        <Animated.ScrollView
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          scrollEventThrottle={16}
          onScroll={scrollHandler}
          contentContainerStyle={{
            paddingTop: headerShown ? headerSizePadding : 0,
          }}>
          <ThemedView
            style={{
              paddingHorizontal: edgeSpacers ?? 12,
              // paddingBottom: showTabNavigation ? totalTabHeight : insets.bottom,
              paddingBottom: !useBottomInset
                ? insets.bottom
                : showTabNavigation
                ? totalTabHeight
                : insets.bottom,
              justifyContent: spreadContent ? 'space-between' : 'flex-start',
              minHeight:
                height === 'device' ? deviceHeight - headerSizePadding : 'auto',
              backgroundColor: 'transparent',
            }}>
            {children}
          </ThemedView>
        </Animated.ScrollView>
      ) : (
        <Animated.View
          style={[
            {
              flex: 1,
              paddingHorizontal: edgeSpacers ?? 12,
              // paddingBottom: showTabNavigation ? totalTabHeight : insets.bottom,
              paddingBottom: !useBottomInset
                ? insets.bottom
                : showTabNavigation
                ? totalTabHeight
                : insets.bottom,
              justifyContent: spreadContent ? 'space-between' : 'flex-start',
              minHeight: height === 'device' ? deviceHeight : 'auto',
              backgroundColor: 'transparent',
            },
            animatedPaddingStyle,
          ]}>
          {children}
        </Animated.View>
      )}
    </Wrapper>
  );
};

export default ScreenSurface;
