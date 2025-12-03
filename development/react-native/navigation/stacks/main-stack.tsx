import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const MainStack = () => {
  const StackNavigator = createStack({routes: routes.main});
  return (
    <>
      <StackNavigator />
    </>
  );
};

export default MainStack;
