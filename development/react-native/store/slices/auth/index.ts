import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface AuthState {
  isAuth: boolean;
  accessToken: string | null;
}

const initialState: AuthState = {accessToken: null, isAuth: false};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.isAuth = true;
      state.accessToken = action.payload;
    },
    clearToken(state) {
      state.isAuth = false;
      state.accessToken = null;
    },
  },
});

export const {setToken, clearToken} = authSlice.actions;
export default authSlice.reducer;
