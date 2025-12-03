import type {TypedUseSelectorHook} from 'react-redux';
import {
  useDispatch as useReduxDispatch,
  useSelector as useReduxSelector,
} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {rootReducer} from './reducers';
import {setupListeners} from '@reduxjs/toolkit/query';
import {authApi} from '../api/auth';

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
});

setupListeners(store.dispatch);

export type StoreType = ReturnType<typeof store.getState>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useReduxSelector;
export const useAppDispatch = () => useReduxDispatch<AppDispatch>();
