import React, { FC } from 'react';
import Animated, { useSharedValue, useAnimatedScrollHandler } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ThemedSafeAreaView from '../safe-screen-area';
import useSreenViewStyles from './screen-view.style';
import { ScreenViewProps } from './screen-view';
import useThemedTabBarStyles from '../../../components/tab-bar/tab-bar.style';
import useThemedHeaderStyles from '../../../components/header/header.style';
import { ThemedView } from '../view';
import Header from '../../../components/header';

const ScreenView: FC<ScreenViewProps> = ({
  children,
  height,
  headerShown = true,
  scrollView = false,
  showsVerticalScrollIndicator = false,
  useSafeArea = true,
  justifyContent = 'flex-start',
  showAnimatedHeader = true,
  headerSize = 'md',
  tabNavigationShown = false,
  removeTabNavigationOffset = false,
  headerProps,
}) => {
  const style = useSreenViewStyles();
  const scrollY = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const { totalTabHeight } = useThemedTabBarStyles();
  const { smallHeaderHeight, mediumHeaderHeight, largeHeaderHeight } = useThemedHeaderStyles();
  const Wrapper = useSafeArea ? ThemedSafeAreaView : ThemedView;

  const headerSizePadding = showAnimatedHeader
    ? (headerSize === 'lg'
      ? largeHeaderHeight
      : mediumHeaderHeight)
    : smallHeaderHeight;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <Wrapper style={[
      style.surface,
      { justifyContent: justifyContent },
      {
        ...(height === 'screen'
          ? useSafeArea
            ? { flex: 1 }
            : { minHeight: '100%' }
          : { minHeight: height }),
      }]
    }>
      {
        headerShown ? (
          <Header
            showAnimatedHeader={showAnimatedHeader}
            scrollY={scrollY}
            title={headerProps?.title || ''}
            description={headerProps?.description || ''}
            leftSide={headerProps?.leftSide}
            rightSide={headerProps?.rightSide}
            headerSize={headerSize}
          />
        ) : null
      }

      {scrollView ? (
        <Animated.ScrollView
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          scrollEventThrottle={16}
          onScroll={scrollHandler}
          contentContainerStyle={{
            justifyContent: justifyContent,
            paddingTop: headerShown ? (useSafeArea ? headerSizePadding - insets.top : headerSizePadding) : 0,
            paddingBottom: !removeTabNavigationOffset ? tabNavigationShown ? totalTabHeight : 0 : 0,
            ...(height === 'screen'
              ? useSafeArea
                ? { flexGrow: 1 }
                : { minHeight: '100%' }
              : { minHeight: height }),
          }}
        >
          {children}
        </Animated.ScrollView>
      ) : (
        <ThemedView style={{
          display: 'flex',
          justifyContent: justifyContent,
          paddingTop: headerShown ? (useSafeArea ? headerSizePadding - insets.top : headerSizePadding) : 0,
          paddingBottom: !removeTabNavigationOffset ? tabNavigationShown ? totalTabHeight : 0 : 0,
          backgroundColor: 'transparent',
          ...(height === 'screen'
            ? useSafeArea
              ? { flexGrow: 1 }
              : { minHeight: '100%' }
            : { minHeight: height }),
        }}>
          {children}
        </ThemedView>
      )}
    </Wrapper>
  );
};

export default ScreenView;
