import { combineReducers } from "@reduxjs/toolkit";
import { reducer as authReducer } from "./auth";
import { reducer as userReducer } from "./user";
import { administrationApi } from "@/api/administration";
import { usersApi } from "@/api/users";
import { managementApi } from "@/api/management";
import { healthApi } from "@/api/health";

export const rootReducer = combineReducers({
  [administrationApi.reducerPath]: administrationApi.reducer,
  [managementApi.reducerPath]: managementApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [healthApi.reducerPath]: healthApi.reducer,
  auth: authReducer,
  user: userReducer,
});
