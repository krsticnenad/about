import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "./auth-slice.d";
import { ROUTES } from "@/config/api";

const initialState: AuthState = {
  isAuth:
    !!localStorage.getItem("accessToken") && !!localStorage.getItem("username"),
  status: "idle",
  accessToken: localStorage.getItem("accessToken") || null,
  refreshToken: localStorage.getItem("refreshToken") || null,
  displayDialog: false,
  displayRegisterDialog: false,
  displayForgotPasswordDialog: false,
  username: localStorage.getItem("username") || null,
};

const reducers = {
  logout: (state: AuthState) => {
    state.isAuth = false;
    state.accessToken = null;
    state.refreshToken = null;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("username");
  },
  setCredentials: (
    state: AuthState,
    action: PayloadAction<{
      accessToken: string;
      refreshToken: string;
      username: string;
    }>
  ) => {
    state.isAuth = true;
    state.accessToken = action.payload.accessToken;
    state.refreshToken = action.payload.refreshToken;
    localStorage.setItem("accessToken", action.payload.accessToken);
    localStorage.setItem("refreshToken", action.payload.refreshToken);
    localStorage.setItem("username", action.payload.username);
  },
  toggleAuthDialog: (state: AuthState, action: PayloadAction<boolean>) => {
    state.displayDialog = action.payload;
  },
  toggleRegisterDialog: (state: AuthState, action: PayloadAction<boolean>) => {
    state.displayRegisterDialog = action.payload;
  },
  toggleForgotPasswordDialog: (
    state: AuthState,
    action: PayloadAction<boolean>
  ) => {
    state.displayForgotPasswordDialog = action.payload;
  },
};

const slice = createSlice({
  name: ROUTES.USERS,
  initialState: initialState,
  reducers: reducers,
});

export const {
  setCredentials,
  logout,
  toggleAuthDialog,
  toggleRegisterDialog,
  toggleForgotPasswordDialog,
} = slice.actions;
export const { reducer } = slice;
