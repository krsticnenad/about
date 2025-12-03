import ThemedContainer from "@/components/ui/layout/container";
import { FC } from "react";

export const DefaultLayout: FC = ({ children }) => {
  return (
    <ThemedContainer minH="100vh" p={0} fluid bg={"primary.soft"}>
      <ThemedContainer maxWidth="breakpoint-xl" zIndex={1}>
        {children}
      </ThemedContainer>
    </ThemedContainer>
  );
};
