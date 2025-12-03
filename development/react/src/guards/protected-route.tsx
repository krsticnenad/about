import { FC, useEffect, useCallback } from "react";
import { StoreType, useAppDispatch, useAppSelector } from "../store";
import { Navigate, Outlet } from "react-router-dom";
import { useLazyUserDetailsQuery } from "@/api/users";
import { setUserDetails, UserState } from "@/slices/user";

interface ProtectedRouteProps {
  allowedRoles: number[];
}

/**
 * ProtectedRoute component that serves as a wrapper for protected routes.
 * It checks if the user is authenticated and if they have the required roles to access the route.
 * If the user is not authenticated or doesn't have the required role, they are redirected to the home page ("/").
 * If the user's details are missing, the component fetches the user details from the server.
 *
 * @param {ProtectedRouteProps} props - The component's props containing allowedRoles (array of role IDs).
 * @returns {React.ReactNode} - Returns the child components if the user is authenticated and has the required roles.
 * If not, the user is redirected to the homepage or the component renders `null` while loading.
 */
const ProtectedRoute: FC<ProtectedRouteProps> = ({ allowedRoles = [] }) => {
  const isAuth = useAppSelector((state: StoreType) => state.auth.isAuth);
  const user = useAppSelector((state: StoreType) => state.user);
  const [fetchUserDetails] = useLazyUserDetailsQuery();
  const dispatch = useAppDispatch();

  // Function to load user details only when username is available in localStorage
  const getUserDetails = useCallback(
    async (username: string) => {
      if (!username) return;
      try {
        const userDetails: UserState = await fetchUserDetails(
          username
        ).unwrap();
        dispatch(setUserDetails(userDetails));
      } catch (error) {}
    },
    [fetchUserDetails, dispatch]
  );

  useEffect(() => {
    if (isAuth && user.id === null) {
      const username = localStorage.getItem("username");
      getUserDetails(username);
    }
  }, [isAuth, user.id, getUserDetails]);

  // Early return for unauthenticated users
  if (!isAuth) return <Navigate to="/" />;

  // If user is authenticated but details are still loading, render nothing
  if (user.id === null) return null;

  // Check if the user has required access
  const userHasAccess =
    allowedRoles.length === 0 ||
    user.roles?.some((role) => allowedRoles.includes(role.id));

  if (!userHasAccess) return <Navigate to="/" />;

  return <Outlet />;
};

export default ProtectedRoute;
