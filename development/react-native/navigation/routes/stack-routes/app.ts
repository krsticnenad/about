import OnboardingStack from '../../../navigation/stacks/onboarding-stack';
import {StackRoutes} from '../../types/stack-routes';
import AuthStack from '../../stacks/auth-stack';
import MainStack from '../../stacks/main-stack';
import {STACK} from '../names';

const appRoutes: StackRoutes = {
  routes: [
    {
      name: STACK.ONBOARDING,
      component: OnboardingStack,
      options: {
        headerShown: false,
      },
    },
    {
      name: STACK.AUTH,
      component: AuthStack,
      options: {
        headerShown: false,
      },
    },
    {
      name: STACK.MAIN,
      component: MainStack,
      options: {
        headerShown: false,
      },
    },
  ],
};

export default appRoutes;
