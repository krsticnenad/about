import React from 'react';
import routes from '../routes';
import {createStack} from '../../utils/create-stack';

const ActivitiesTabStack = () => {
  const StackNavigator = createStack({routes: routes.activitiesTab});
  return <StackNavigator />;
};

export default ActivitiesTabStack;
