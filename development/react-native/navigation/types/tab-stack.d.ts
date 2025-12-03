import {STACK} from '../routes/names';
import {NavigatorScreenParams} from '@react-navigation/native';
import {FeedTabStackParamList} from './feed-stack.d';
import {ActivitiesStackParamList} from './activities-stack.d';

/**
 * Navigation parameters for the Main stack (tabs).
 */
export type TabStackParamList = {
  [STACK.FEED_TAB]: NavigatorScreenParams<FeedTabStackParamList>;
  [STACK.ACTIVITIES_TAB]: NavigatorScreenParams<ActivitiesStackParamList>;
  [STACK.COMMUNITY_TAB]: NavigatorScreenParams<ChatTabStackParamList>;
  [STACK.CHAT_TAB]: NavigatorScreenParams<ChatTabStackParamList>;
};
