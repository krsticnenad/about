import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const CommunityTabStack = () => {
  const StackNavigator = createStack({routes: routes.community});
  return <StackNavigator />;
};

export default CommunityTabStack;
