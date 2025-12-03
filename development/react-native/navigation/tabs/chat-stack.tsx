import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const ChatTavStack = () => {
  const StackNavigator = createStack({routes: routes.chat});
  return <StackNavigator />;
};

export default ChatTavStack;
