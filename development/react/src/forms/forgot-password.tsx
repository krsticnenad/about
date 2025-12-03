import InputField from "@/components/ui/common/input";
import PrimaryButton from "@/components/ui/common/primary-button";
import FlexContainer from "@/components/ui/layout/flex-container";
import { Form, Formik } from "formik";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

const ForgotPasswordForm: FC = ({
  initialFormValues,
  handleSubmit,
  isWaiting,
}) => {
  const { t } = useTranslation();

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required(t("INPUT:COMMON:VALIDATION:REQUIRED"))
      .min(4, t("INPUT:COMMON:VALIDATION:MIN_4_CHARS")),
  });

  return (
    <Formik
      initialValues={initialFormValues}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ values, handleChange, handleBlur, errors, isValid }) => {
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
                  typeof errors.username === "string"
                    ? errors.username
                    : undefined
                }
              />
            </FlexContainer>
            <PrimaryButton
              disabled={!values.username || !isValid}
              isWaiting={isWaiting}
              waitingText={t("ACTION:SENDING")}
              icon="send2"
              type="submit"
              label={t("ACTION:SEND")}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export default ForgotPasswordForm;
