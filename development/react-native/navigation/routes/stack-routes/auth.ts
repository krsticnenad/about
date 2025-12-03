import LoginScreen from '../../../screens/auth/login';
import {StackRoutes} from '../../types/stack-routes';
import RegistrationStack from '../../stacks/registration-stack';
import {SCREEN, STACK} from '../names';

const authRoutes: StackRoutes = {
  routes: [
    {
      name: SCREEN.AUTH.LOGIN,
      component: LoginScreen,
      options: {
        headerShown: false,
      },
    },
    {
      name: STACK.REGISTRATION,
      component: RegistrationStack,
      options: {
        headerShown: false,
      },
    },
  ],
};

export default authRoutes;
