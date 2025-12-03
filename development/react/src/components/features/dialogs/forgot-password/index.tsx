import { useAppSelector, StoreType, useAppDispatch } from "@/store";
import { FC, useState } from "react";
import LogoNavy from "@/assets/logo-navy.svg";
import { Box, Image } from "@chakra-ui/react";
import FlexContainer from "@/components/ui/layout/flex-container";
import ThemedDialog from "@/components/ui/dialog/index";
import { useTranslation } from "react-i18next";
import ForgotPasswordForm from "@/forms/forgot-password";
import { useForgotPasswordMutation } from "@/api/users";
import { ForgotPassword } from "@/interface/forgot-password";
import { toaster } from "@/components/ui/toaster";
import { translateLatin } from "@/utils/helpers/translateLatin";
import { toggleForgotPasswordDialog } from "@/slices/auth";

const ForgotPasswordDialog: FC = () => {
  const { displayForgotPasswordDialog } = useAppSelector(
    (state: StoreType) => state.auth
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const [forgotPassword] = useForgotPasswordMutation();

  const handleSubmit = async (data: ForgotPassword) => {
    setIsSubmitted(true);
    data.returnUrl = `${import.meta.env.VITE_SITE_URL}reset-password`;

    try {
      const response = await forgotPassword(data).unwrap();
      if (response === null) {
        toaster.create({
          description: `${
            translateLatin(response?.data?.detail) ??
            t("NOTIFICATION:FORGOT_PASSWORD:SUCCESS:MESSAGE")
          }`,
          type: "success",
        });
        dispatch(toggleForgotPasswordDialog(false));
      }
    } catch (e: any) {
      toaster.create({
        description: `${
          translateLatin(e?.data?.detail) ??
          t("NOTIFICATION:FORGOT_PASSWORD:ERROR:MESSAGE")
        }`,
        type: "error",
      });
    } finally {
      setTimeout(() => {
        setIsSubmitted(false);
      }, 500);
    }
  };

  const footer = (
    <FlexContainer align="center" justify="center" minWidth="100%">
      <Box paddingTop={4}>
        <Image src={LogoNavy} />
      </Box>
    </FlexContainer>
  );

  return (
    <ThemedDialog
      isDialogOpen={displayForgotPasswordDialog}
      title={t("COMPONENT:DIALOG:FORGOT_PASSWORD:TITLE")}
      description={t("COMPONENT:DIALOG:FORGOT_PASSWORD:DESCRIPTION")}
      footer={footer}
    >
      <ForgotPasswordForm
        initialFormValues={{ username: "" }}
        handleSubmit={handleSubmit}
        isWaiting={isSubmitted}
      />
    </ThemedDialog>
  );
};

export default ForgotPasswordDialog;
