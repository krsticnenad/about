import AdminHeader from "@/components/layout/admin/header";
import ThemedContainer from "@/components/ui/layout/container";
import { FC } from "react";
import adminLayoutStyles from "./admin-layout.style";

export const AdminLayout: FC = ({ children }) => {
  return (
    <ThemedContainer minH="100vh" p={0} fluid bg={"primary.soft"}>
      <AdminHeader />
      <ThemedContainer
        {...adminLayoutStyles.wrapper}
        maxWidth="breakpoint-xl"
        zIndex={1}
      >
        {children}
      </ThemedContainer>
    </ThemedContainer>
  );
};
