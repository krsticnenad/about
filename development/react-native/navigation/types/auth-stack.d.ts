import {STACK, SCREEN} from '../routes/names';
import {NavigatorScreenParams} from '@react-navigation/native';
import {RegistrationStackParamList} from './registration-stack';

/**
 * Navigation parameters for the Auth stack (login and registration).
 */
export type AuthStackParamList = {
  [SCREEN.AUTH.LOGIN]: undefined;
  [STACK.REGISTRATION]: NavigatorScreenParams<RegistrationStackParamList>;
};
