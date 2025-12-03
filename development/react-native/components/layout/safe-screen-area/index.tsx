import React, { FC } from 'react';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';

const ThemedSafeAreaView: FC<SafeAreaViewProps> = ({ children, style, ...rest }) => {
  return (
    <SafeAreaView style={style} {...rest}>
      {children}
    </SafeAreaView>
  )
}

export default ThemedSafeAreaView;