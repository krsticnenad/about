import LoginForm from "@/forms/login";
import { useAppSelector, StoreType } from "@/store";
import { FC, useState } from "react";
import LogoNavy from "@/assets/logo-navy.svg";
import { Box, Image, Separator } from "@chakra-ui/react";
import FlexContainer from "@/components/ui/layout/flex-container";
import ThemedText from "@/components/ui/common/typography/text";
import ThemedButton from "@/components/ui/common/button";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { LoginCredentials } from "@/interface/login-credentials";
import ThemedDialog from "@/components/ui/dialog/index";
import { useTranslation } from "react-i18next";

const LoginDialog: FC = () => {
  const { displayDialog } = useAppSelector((state: StoreType) => state.auth);
  const { register, loginUser, forgotPassword } = useAuth();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const { t } = useTranslation();

  const handleSubmit = async (data: LoginCredentials) => {
    setIsSubmitted(true);

    try {
      await loginUser(navigate, data);
    } catch (e) {
      console.error("Login failed", e);
    } finally {
      setTimeout(() => {
        setIsSubmitted(false);
      }, 500);
    }
  };

  const footer = (
    <FlexContainer align="center" justify="center" minWidth="100%">
      <FlexContainer direction="row" align="center">
        <ThemedText marginRight={1}>
          {t("COMMON:DONT_HAVE_AN_ACCOUNT")}
        </ThemedText>
        <ThemedButton
          variant={"plain"}
          label={t("ACTION:REGISTER")}
          onClick={() => register()}
        />
      </FlexContainer>

      <FlexContainer direction="row" align="center" paddingBottom={2}>
        <ThemedText fontSize="xs">{t("COMMON:FORGOT_PASSWORD")}</ThemedText>
        <ThemedButton
          size="xs"
          variant={"plain"}
          label={t("ACTION:SET_NEW_PASSWORD")}
          onClick={() => forgotPassword()}
        />
      </FlexContainer>

      <Separator w="100%" />
      <Box paddingTop={4}>
        <Image src={LogoNavy} />
      </Box>
    </FlexContainer>
  );

  return (
    <ThemedDialog
      isDialogOpen={displayDialog}
      title={t("COMPONENT:DIALOG:LOGIN:TITLE")}
      description={t("COMPONENT:DIALOG:LOGIN:DESCRIPTION")}
      footer={footer}
    >
      <LoginForm
        initialFormValues={{ username: "", password: "" }}
        handleSubmit={handleSubmit}
        isWaiting={isSubmitted}
      />
    </ThemedDialog>
  );
};

export default LoginDialog;
