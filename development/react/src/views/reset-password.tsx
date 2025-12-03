import ResetPasswordDialog from "@/components/features/dialogs/reset-password";
import { DefaultLayout } from "@/layout/default-layout";
import { FC } from "react";

const ResetPassword: FC = () => {
  return (
    <DefaultLayout>
      <ResetPasswordDialog />
    </DefaultLayout>
  );
};

export default ResetPassword;
