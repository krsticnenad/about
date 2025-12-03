import {RequestMethod} from '../types/request-method.d';

type Routes = {
  [key: string]: string;
};

export const ROUTES: Routes = {
  AUTH: 'auth',
  USERS: 'users',
};

export const API_URI = {
  AUTH: {
    PATH: 'auth-api',
    ENDPOINT: {
      INIT_REGISTRATION_EMAIL: {
        METHOD: RequestMethod.POST,
        URI: `${ROUTES.AUTH}/init-register`,
      },
      INIT_REGISTRATION_USERNAME: {
        METHOD: RequestMethod.POST,
        URI: `${ROUTES.AUTH}/init-register`,
      },
      REGISTRATION: {
        METHOD: RequestMethod.POST,
        URI: `${ROUTES.AUTH}/register`,
      },
      LOGIN: {
        METHOD: RequestMethod.POST,
        URI: `${ROUTES.AUTH}/login`,
      },
    },
  },
};

export default {
  API_URI,
};
