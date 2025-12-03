import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Role {
  id: number;
  name: string;
}

export interface UserState {
  id: number | null;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  email: string | null;
  phoneNumber: string | null;
  nationalIdentificationNumber: string | null;
  institutionId: number | null;
  institutionName: string | null;
  roles: Role[] | null;
}

const initialState: UserState = {
  id: null,
  firstName: null,
  lastName: null,
  username: null,
  email: null,
  phoneNumber: null,
  nationalIdentificationNumber: null,
  institutionId: null,
  institutionName: null,
  roles: null,
};

const reducers = {
  setUserDetails: (state: UserState, action: PayloadAction<UserState>) =>
    Object.assign(state, action.payload),
  removeUserDetails: (state: UserState) => {
    state.id = null;
    state.firstName = null;
    state.lastName = null;
    state.username = null;
    state.email = null;
    state.phoneNumber = null;
    state.nationalIdentificationNumber = null;
    state.institutionId = null;
    state.institutionName = null;
    state.roles = null;
  },
};

const slice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: reducers,
});

export const { reducer } = slice;
export const { setUserDetails, removeUserDetails } = slice.actions;
