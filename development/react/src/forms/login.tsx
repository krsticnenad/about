import InputField from "@/components/ui/common/input";
import PasswordInputField from "@/components/ui/common/password-input";
import PrimaryButton from "@/components/ui/common/primary-button";
import FlexContainer from "@/components/ui/layout/flex-container";
import { Form, Formik } from "formik";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

const LoginForm: FC = ({ initialFormValues, handleSubmit, isWaiting }) => {
  const validationSchema = Yup.object().shape({
    username: Yup.string().nullable(),
    password: Yup.string().nullable(),
  });

  const { t } = useTranslation();

  return (
    <Formik
      initialValues={initialFormValues}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ values, handleChange, handleBlur, errors, touched }) => {
        return (
          <Form
            style={{
              width: "100%",
              gap: "48px",
              display: "flex",
              flexDirection: "column",
            }}
            autoComplete="off"
          >
            <FlexContainer gap={"24px"}>
              <InputField
                name={"username"}
                label={t("INPUT:USERNAME:LABEL")}
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={
                  touched.username && typeof errors.username === "string"
                    ? errors.username
                    : undefined
                }
              />
              <PasswordInputField
                name={"password"}
                label={t("INPUT:PASSWORD:LABEL")}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={
                  touched.password && typeof errors.password === "string"
                    ? errors.password
                    : undefined
                }
              />
            </FlexContainer>
            <PrimaryButton
              disabled={!(values.username && values.password)}
              isWaiting={isWaiting}
              waitingText={t("ACTION:LOGGING_IN")}
              icon="login"
              type="submit"
              label={t("ACTION:LOGIN")}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export default LoginForm;
