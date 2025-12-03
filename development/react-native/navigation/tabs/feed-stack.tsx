import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const FeedTabStack = () => {
  const StackNavigator = createStack({routes: routes.feed});
  return <StackNavigator />;
};

export default FeedTabStack;
