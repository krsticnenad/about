import {ScrollView, ScrollViewProps} from 'react-native';
import React, {FC} from 'react';

const ThemedScrollView: FC<ScrollViewProps> = ({
  children,
  showsVerticalScrollIndicator = false,
  ...props
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      {...props}>
      {children}
    </ScrollView>
  );
};

export default ThemedScrollView;
