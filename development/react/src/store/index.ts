import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useSelector, useDispatch } from "react-redux";
import { rootReducer } from "../slices";
import { administrationApi } from "@/api/administration";
import { usersApi } from "@/api/users";
import { managementApi } from "@/api/management";
import { institutionsApi } from "@/api/institution";
import { notificationsApi } from "@/api/notifications";
import { faqApi } from "@/api/faq";
import { healthApi } from "@/api/health";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(administrationApi.middleware)
      .concat(usersApi.middleware)
      .concat(managementApi.middleware)
      .concat(institutionsApi.middleware)
      .concat(notificationsApi.middleware)
      .concat(faqApi.middleware)
      .concat(healthApi.middleware),
  devTools: true,
});

export type StoreType = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<StoreType> = useSelector;
export const useAppDispatch = () => useDispatch<AppDispatch>();
