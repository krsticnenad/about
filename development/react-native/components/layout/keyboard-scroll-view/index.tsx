import {Animated, Keyboard, Platform} from 'react-native';
import React, {FC, useEffect, useRef, useState} from 'react';
import ThemedScrollView from '../scroll-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ThemedKeyboardScrollViewProps} from './keyboard-view';
import useThemedTabBarStyles from '../../../components/tab-bar/tab-bar.style';

/**
 * A customizable scroll view component that adjusts its behavior and layout when the keyboard is displayed.
 * It provides a flexible way to manage content positioning and scrolling behavior in response to keyboard events
 * while respecting safe area insets and optional tab navigation offsets.
 *
 * @param {ReactNode} children - The content to display within the scroll view.
 * @param {number} [keyboardOffset] - An optional offset to control the bottom padding when the keyboard is visible.
 * @param {'sm' | 'md' | 'lg'} [headerSize] - An optional prop to set the size of the header (not used in this implementation but may be for future enhancement).
 * @param {boolean} [useTabNavigationOffset] - If true, adjusts the bottom padding to account for the tab navigation height.
 * @param {'center' | 'flex-start' | 'flex-end' | 'space-around' | 'space-between' | 'space-evenly'} [justifyContent] - Specifies how the content is aligned within the scroll view.
 * @param {boolean} [scrollEnabled] - A flag to determine if the scroll view should be scrollable.
 * @param {{ top?: number, bottom?: number }} [offsetY] - Custom top and bottom offset values for additional padding.
 *
 * @returns {JSX.Element} A fully styled scroll view component that adjusts its layout dynamically based on keyboard visibility.
 */
const ThemedKeyboardScrollView: FC<ThemedKeyboardScrollViewProps> = ({
  children,
  keyboardOffset = 20,
  useTabNavigationOffset = false,
  justifyContent = 'flex-start',
  scrollEnabled = true,
  offsetY = {top: 0, bottom: 0},
}) => {
  const [keyboardHeight, setKeyboardHeight] = useState<number>(0);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const [paddingBottom, setPaddingBottom] = useState<number>(0);
  const insets = useSafeAreaInsets();
  const {totalTabHeight} = useThemedTabBarStyles();
  const [isScrollEnabled, setIsScrollEnabled] =
    useState<boolean>(scrollEnabled);
  const animatedPadding = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const padding =
      Platform.OS === 'android'
        ? keyboardOffset
        : keyboardHeight - insets.bottom + keyboardOffset;
    setPaddingBottom(padding);
  }, [isKeyboardVisible, keyboardHeight, insets, keyboardOffset]);

  useEffect(() => {
    setIsKeyboardVisible(keyboardHeight > 0);
    setIsScrollEnabled(keyboardHeight > 0 || scrollEnabled);
  }, [keyboardHeight, scrollEnabled]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      event => {
        setKeyboardHeight(event.endCoordinates.height);
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [animatedPadding, keyboardOffset]);

  return (
    <Animated.View
      style={{
        paddingBottom: isKeyboardVisible
          ? paddingBottom
          : useTabNavigationOffset
          ? totalTabHeight - insets.bottom
          : 0,
        display: 'flex',
        justifyContent: justifyContent,
        flexGrow: 1,
      }}>
      <ThemedScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={isScrollEnabled}
        contentContainerStyle={{
          display: 'flex',
          justifyContent: justifyContent,
          flexGrow: 1,
          paddingTop: offsetY.top || 0,
          paddingBottom: !isKeyboardVisible ? offsetY.bottom || 0 : 0,
        }}>
        {children}
      </ThemedScrollView>
    </Animated.View>
  );
};

export default ThemedKeyboardScrollView;
