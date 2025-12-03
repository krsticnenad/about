import ThemedCollapsible from "@/components/ui/collapsible";
import ThemedText from "@/components/ui/common/typography/text";
import FlexContainer from "@/components/ui/layout/flex-container";
import { Badge, Separator } from "@chakra-ui/react";
import { FC } from "react";
import { useTranslation } from "react-i18next";

const InstitutionGeneralInfo: FC = ({ data }) => {
  const { t } = useTranslation();

  return (
    <ThemedCollapsible
      labelSize="sm"
      bg={"white"}
      label={t("TITLE:GENERAL_INFO")}
      content={
        <FlexContainer gap="12px">
          {data?.address && (
            <>
              <FlexContainer
                mt="4px"
                direction="row"
                justify="space-between"
                align="center"
                minWidth="100%"
              >
                <ThemedText color="secondary">
                  {t("TABLE_HEADER:ADDRESS")}:
                </ThemedText>
                <ThemedText color="primary" fontWeight="medium">
                  {data?.address ?? "--"}
                </ThemedText>
              </FlexContainer>
              <Separator w="100%" />
            </>
          )}

          {data?.legalRepresentative && (
            <>
              <FlexContainer
                direction="row"
                justify="space-between"
                align="center"
                minWidth="100%"
              >
                <ThemedText color="secondary">
                  {t("TABLE_HEADER:LEGAL_REPRESENTATIVE")}:
                </ThemedText>
                <ThemedText color="primary" fontWeight="medium">
                  {data?.legalRepresentative ?? "--"}
                </ThemedText>
              </FlexContainer>
              <Separator w="100%" />
            </>
          )}

          {data?.contract && (
            <>
              <FlexContainer
                direction="row"
                justify="space-between"
                align="center"
                minWidth="100%"
              >
                <ThemedText color="secondary">
                  {t("TABLE_HEADER:CONTRACT")}:
                </ThemedText>
                <ThemedText color="primary" fontWeight="medium">
                  {data?.contract ?? "--"}
                </ThemedText>
              </FlexContainer>
              <Separator w="100%" />
            </>
          )}

          {data?.contractActive && (
            <>
              <FlexContainer
                direction="row"
                justify="space-between"
                align="center"
                minWidth="100%"
              >
                <ThemedText color="secondary">
                  {t("TABLE_HEADER:CONTRACT_STATUS")}:
                </ThemedText>
                <ThemedText color="primary" fontWeight="medium">
                  {data?.contractActive ? (
                    <Badge colorPalette="green">{t("COMMON:ACTIVE")}</Badge>
                  ) : (
                    <Badge colorPalette="grey">{t("COMMON:INACTIVE")}</Badge>
                  )}
                </ThemedText>
              </FlexContainer>
              <Separator w="100%" />
            </>
          )}

          {data?.phoneNumber && (
            <>
              <FlexContainer
                direction="row"
                justify="space-between"
                align="center"
                minWidth="100%"
              >
                <ThemedText color="secondary">
                  {t("TABLE_HEADER:PHONE")}:
                </ThemedText>
                <ThemedText color="primary" fontWeight="medium">
                  {data?.phoneNumber ?? "--"}
                </ThemedText>
              </FlexContainer>
              <Separator w="100%" />
            </>
          )}

          {data?.email && (
            <FlexContainer
              direction="row"
              justify="space-between"
              align="center"
              minWidth="100%"
            >
              <ThemedText color="secondary">
                {t("TABLE_HEADER:EMAIL")}:
              </ThemedText>
              <ThemedText color="primary" fontWeight="medium">
                {data?.email ?? "--"}
              </ThemedText>
            </FlexContainer>
          )}
        </FlexContainer>
      }
    />
  );
};

export default InstitutionGeneralInfo;
