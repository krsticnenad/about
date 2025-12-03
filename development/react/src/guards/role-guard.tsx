import { StoreType, useAppSelector } from "@/store";
import React, { FC } from "react";
import { RoleGuardProps } from "./role-guard.d";

/**
 * RoleGuard component that checks if the user has one of the allowed roles.
 * If the user has at least one of the allowed roles, the children are rendered.
 * If not, it renders nothing (null).
 *
 * @param {RoleGuardProps} props - The component's props containing allowedRoles and children
 * @returns {React.ReactNode | null} - The children content if the user has an allowed role, or null if not.
 */
const RoleGuard: FC<RoleGuardProps> = ({ allowedRoles, children }) => {
  // Fetching user roles from the Redux store
  const roles = useAppSelector((state: StoreType) => state.user.roles);

  // If the user has at least one of the allowed roles, render the children
  if (roles?.some((role) => allowedRoles.includes(role.id)))
    return <>{children}</>;

  // If the user doesn't have the required role, return null (nothing is rendered)
  return null;
};

export default RoleGuard;
