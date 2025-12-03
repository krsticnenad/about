import {STACK} from '../routes/names';
import {NavigatorScreenParams} from '@react-navigation/native';
import {TabStackParamList} from './tab-stack';

/**
 * Navigation parameters for the Main stack (tabs).
 */
export type MainStackParamList = {
  [STACK.TAB]: NavigatorScreenParams<TabStackParamList>;
};
