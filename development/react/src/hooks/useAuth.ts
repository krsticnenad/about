import { useLoginMutation, useLazyUserDetailsQuery } from "@/api/users";
import { LoginCredentials } from "@/interface/login-credentials";
import {
  logout,
  setCredentials,
  toggleAuthDialog,
  toggleForgotPasswordDialog,
  toggleRegisterDialog,
} from "@/slices/auth";
import { removeUserDetails, setUserDetails } from "@/slices/user";
import { useAppDispatch, useAppSelector } from "@/store";
import { NavigateFunction } from "react-router-dom";

/**
 * Custom hook for handling user authentication, login, logout, and navigation logic.
 * It provides functions for logging in a user, checking if a user is logged in,
 * navigating based on user roles, and managing dialogs for registration and password recovery.
 *
 * @returns {Object} - An object containing authentication status and functions for login, logout, and navigation.
 */
export const useAuth = () => {
  // Access the authentication status from the Redux store
  const { isAuth } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  // Initialize API hooks for login and user details fetching
  const [login] = useLoginMutation();
  const [fetchUserDetails] = useLazyUserDetailsQuery();

  /**
   * Checks if the user is authenticated by verifying the existence of
   * an access token and username in the localStorage.
   *
   * @returns {boolean} - True if user is authenticated, false otherwise.
   */
  const checkAuth = (): boolean => {
    return (
      !!localStorage.getItem("accessToken") &&
      !!localStorage.getItem("username")
    );
  };

  /**
   * Logs in the user by dispatching authentication and user details actions.
   * If the login is successful, it redirects the user based on their roles.
   *
   * @param {NavigateFunction} navigate - The navigation function to redirect the user.
   * @param {LoginCredentials} credentials - The credentials object containing the username and password.
   * @returns {Promise<void>} - A promise indicating the completion of the login process.
   * @throws {Error} - Throws an error if the login request fails.
   */
  const loginUser = async (
    navigate: NavigateFunction,
    credentials: LoginCredentials
  ): Promise<void> => {
    try {
      // Attempt to log in the user and retrieve authentication tokens
      const tokens = await login(credentials).unwrap();

      // Store the access and refresh tokens in Redux state
      dispatch(
        setCredentials({
          accessToken: tokens.access_token,
          refreshToken: tokens.refresh_token,
          username: credentials.username,
        })
      );

      // Fetch user details after login
      const userDetails = await fetchUserDetails(credentials.username).unwrap();
      dispatch(setUserDetails(userDetails));
      dispatch(toggleAuthDialog(false));

      // Navigate user based on roles
      const roles = userDetails.roles.map(
        (role: { id: number; role: string }) => role.id
      );
      if (roles.includes(1)) {
        navigate("/administration/info");
      } else if (roles.includes(3)) {
        navigate("/master/info");
      } else if (roles.includes(5)) {
        navigate("/vendor/info");
      }
    } catch (e) {
      console.error("Login ERROR", e);
      throw e;
    }
  };

  /**
   * Checks if the user is logged in by verifying their authentication status.
   * If not logged in, it triggers the authentication dialog. If already logged in,
   * fetches user details and navigates based on their roles.
   *
   * @param {NavigateFunction} navigate - The navigation function to redirect the user.
   * @returns {Promise<void>} - A promise indicating the completion of the login check process.
   */
  const checkIfLoggedIn = async (navigate: NavigateFunction): Promise<void> => {
    // If not authenticated, show the authentication dialog
    if (!checkAuth()) {
      dispatch(toggleAuthDialog(true));
      return;
    }

    // If authenticated, fetch the user details and navigate based on roles
    const username = localStorage.getItem("username");
    if (!username) return;

    const userDetails = await fetchUserDetails(username).unwrap();
    dispatch(setUserDetails(userDetails));
    dispatch(toggleAuthDialog(false));

    const roles = userDetails.roles.map(
      (role: { id: number; role: string }) => role.id
    );
    if (roles.includes(1)) {
      navigate("/administration/info");
    } else if (roles.includes(3)) {
      navigate("/master/info");
    } else if (roles.includes(5)) {
      navigate("/vendor/info");
    }
  };

  /**
   * Opens the registration dialog.
   * It is typically used when the user opts to register a new account.
   */
  const register = () => {
    dispatch(toggleAuthDialog(false));
    dispatch(toggleRegisterDialog(true));
  };

  /**
   * Opens the forgot password dialog.
   * It is typically used when the user needs to reset their password.
   */
  const forgotPassword = () => {
    dispatch(toggleForgotPasswordDialog(true));
    dispatch(toggleAuthDialog(false));
  };

  /**
   * Logs the user out by removing user details and resetting authentication status.
   */
  const logoutUser = () => {
    dispatch(removeUserDetails());
    dispatch(logout());
  };

  return {
    isAuth,
    checkIfLoggedIn,
    loginUser,
    register,
    logoutUser,
    forgotPassword,
  };
};
