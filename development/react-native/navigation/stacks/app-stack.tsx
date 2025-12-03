import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const AppStack = () => {
  const StackNavigator = createStack({routes: routes.app});
  return <StackNavigator />;
};

export default AppStack;
