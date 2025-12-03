// src/config/config.ts
export const BASE_API_URL = import.meta.env.VITE_API_BASE_URL;

type Routes = {
  [key: string]: string;
};

export const ROUTES: Routes = {
  USERS: "users",
  ADMINISTRATION: "administration",
  AUTH: "auth",
  HEALTH: "health",
};

export const API_URI = {
  USERS: {
    LOGIN: `${ROUTES.USERS}/login`,
    CREATE: `${ROUTES.USERS}/create`,
    UPDATE_USER: `${ROUTES.USERS}/{id}`,
    FORGOT_PASSWORD: `${ROUTES.USERS}/forgotPassword`,
    RESET_PASSWORD: `${ROUTES.USERS}/resetPassword`,
  },
  ADMINISTRATION: {
    INFO: `${ROUTES.ADMINISTRATION}/infoTable`,
  },
};

export default {
  API_URI,
};
