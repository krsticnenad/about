import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const AuthStack = () => {
  const StackNavigator = createStack({routes: routes.auth});
  return <StackNavigator />;
};

export default AuthStack;
