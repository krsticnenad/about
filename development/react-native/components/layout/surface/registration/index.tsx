import { Dimensions } from 'react-native';
import React, { FC } from 'react';
import ThemedSafeAreaView from '../../safe-screen-area';
import useThemedScreenSurfaceStyles from '../screen-surface.styled';
import Header from '../../../header';
import { ScreenSurfaceProps } from '../screen-surface';
import useThemedHeaderStyles from '../../../header/header.style';
import useThemedTabBarStyles from '../../../tab-bar/tab-bar.style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedView } from '../../view';
import Animated, { SharedValue, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

const RegistrationSurface: FC<ScreenSurfaceProps> = ({
  children,
  scrollView = true,
  height,
  useSafeArea = true,
  headerShown = true,
  headerProps,
  showsVerticalScrollIndicator = false,
  showAnimatedHeader = true,
  showTabNavigation = true,
  onboarding,
  spreadContent,
  useSafePaddingBottom = true,
  paddingTop = 'default',
}) => {

  const style = useThemedScreenSurfaceStyles();
  const { tabHeight } = useThemedTabBarStyles();
  const insets = useSafeAreaInsets();
  const { smallHeaderHeight, mediumHeaderHeight, largeHeaderHeight } = useThemedHeaderStyles();
  const { height: deviceHeight } = Dimensions.get('window');
  const Wrapper = useSafeArea ? ThemedSafeAreaView : ThemedView;
  const scrollY: SharedValue<number> = useSharedValue(0);
  const headerSizePadding = showAnimatedHeader ? (onboarding ? largeHeaderHeight : mediumHeaderHeight) : smallHeaderHeight;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <Wrapper
      style={[
        style.surface,
        { minHeight: height === 'device' ? deviceHeight : height },
      ]}
    >
      {headerShown && (
        <Header
          showAnimatedHeader={showAnimatedHeader}
          scrollY={scrollY}
          title={headerProps?.title || ''}
          description={headerProps?.description || ''}
          leftSide={headerProps?.leftSide}
          rightSide={headerProps?.rightSide}
        />
      )}

      {scrollView ? (
        <Animated.ScrollView
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          scrollEventThrottle={16}
          onScroll={scrollHandler}
          contentContainerStyle={{
            paddingTop: headerShown ? headerSizePadding : 0,
          }}
        >
          <ThemedView
            style={{
              paddingHorizontal: 12,
              paddingBottom: showTabNavigation ? tabHeight : useSafePaddingBottom ? insets.bottom : 0,
              justifyContent: spreadContent ? 'space-between' : 'flex-start',
              minHeight: height === 'device' ? deviceHeight - headerSizePadding : 'auto',
              backgroundColor: 'transparent',
            }}
          >
            {children}
          </ThemedView>
        </Animated.ScrollView>
      ) : (
        <ThemedView
          style={{
            paddingHorizontal: 12,
            paddingTop: headerShown ? headerSizePadding : 0,
            paddingBottom: showTabNavigation ? tabHeight : useSafePaddingBottom ? insets.bottom : 0,
            justifyContent: spreadContent ? 'space-between' : 'flex-start',
            minHeight: height === 'device' ? deviceHeight : 'auto',
            backgroundColor: 'transparent',
          }}
        >
          {children}
        </ThemedView>
      )}
    </Wrapper>
  );
};

export default RegistrationSurface;
