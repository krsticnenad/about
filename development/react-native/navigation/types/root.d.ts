import {STACK} from '../routes/names';
import {NavigatorScreenParams} from '@react-navigation/native';
import {OnboardingStackParamList} from './onboarding-stack.d';
import {MainStackParamList} from './main-stack.d';
import {AuthStackParamList} from './auth-stack.d';

export type RootStackParamList = {
  [STACK.AUTH]: NavigatorScreenParams<AuthStackParamList>;
  [STACK.ONBOARDING]: NavigatorScreenParams<OnboardingStackParamList>;
  [STACK.MAIN]: NavigatorScreenParams<MainStackParamList>;
};
