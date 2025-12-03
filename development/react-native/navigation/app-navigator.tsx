import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AuthStack from './stacks/auth-stack';
import MainStack from './stacks/main-stack';
import {RootState, useAppSelector} from '../store';

const AppNavigator = () => {
  const isAuth = useAppSelector((state: RootState) => state.auth.isAuth);
  return (
    <NavigationContainer>
      {isAuth ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
