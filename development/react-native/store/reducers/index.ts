import { combineReducers } from '@reduxjs/toolkit';
import { authApi } from '../../api/auth';
import { authSlice } from '../slices/auth';

export const rootReducer = combineReducers({
  auth: authSlice.reducer,
  [authApi.reducerPath]: authApi.reducer,
});