export interface AuthState {
  isAuth: boolean;
  status?: string;
  error?: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  displayDialog?: boolean;
  displayRegisterDialog?: boolean;
  displayForgotPasswordDialog?: boolean;
  username?: string | null;
}
