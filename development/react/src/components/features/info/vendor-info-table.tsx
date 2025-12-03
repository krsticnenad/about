import { FC } from "react";
import { useTopTensQuery, useVendorInfoTableQuery } from "@/api/administration";
import TableContentWrapper from "@/components/layout/table-content";
import ChartsCard from "@/components/ui/card/charts";
import StatsCard from "@/components/ui/card/stats";
import ThemedText from "@/components/ui/common/typography/text";
import ThemedContainer from "@/components/ui/layout/container";
import FlexContainer from "@/components/ui/layout/flex-container";
import PageHeader from "@/components/ui/page-header";
import ThemedTable, { TableData } from "@/components/ui/table";
import { Box, Separator } from "@chakra-ui/react";
import { getCurrentDate } from "@/utils/helpers/getCurrentDate";
import { useAppSelector } from "@/store";
import { useTranslation } from "react-i18next";

const VendorInfoTable: FC = ({}) => {
  const { t } = useTranslation();
  const { id: userId } = useAppSelector((state) => state.user);
  const { data } = useVendorInfoTableQuery({ userId }, { skip: !userId });
  const { data: topTensData } = useTopTensQuery({});

  const topTenDoctorsData: TableData = {
    header: [t("TABLE_HEADER:DOCTOR"), t("TABLE_HEADER:QUANTITY")],
    total: 55,
    data:
      topTensData?.topTenDoctors?.map((top: any) => ({
        name: top.name,
        amount: top.amount,
      })) || [],
  };

  const topTenInstitutionsData: TableData = {
    header: [t("TABLE_HEADER:INSTITUTION"), t("TABLE_HEADER:QUANTITY")],
    total: 55,
    data:
      topTensData?.topTenInstitutions?.map((top: any) => ({
        name: top.name,
        amount: top.amount,
      })) || [],
  };

  return (
    <>
      <PageHeader title={t("TITLE:INFO_TABLE")} />
      <TableContentWrapper
        title={t("TITLE:OVERALL_STATISTICS")}
        desc={`${getCurrentDate().year}.`}
      >
        <FlexContainer direction="row" gap="16px">
          <StatsCard
            title={t("TITLE:NUMBER_OF_INSTITUTIONS")}
            variant="institution"
            data={data?.numberOfInstitutions ?? "--"}
          />
          <StatsCard
            title={t("TITLE:NUMBER_OF_DOCTORS")}
            variant="doctors"
            data={data?.numberOfDoctors ?? "--"}
          />
          <StatsCard
            title={t("TITLE:NUMBER_OF_TRANSACTIONS")}
            variant="transations"
            data={data?.numberOfTransactions ?? "--"}
          />
          <StatsCard
            title={t("TITLE:PAYMENTS")}
            variant="payments"
            data={data?.creditTransactionsCount ?? "--"}
          />
        </FlexContainer>
        <Box margin="24px 0">
          <Separator w="100%" />
        </Box>
        <FlexContainer direction="row" gap="16px">
          <ChartsCard
            title={t("TITLE:NUMBER_OF_INSTITUTIONS")}
            variant="institution"
            data={data?.numberOfInstitutionsByMonth ?? []}
          />
          <ChartsCard
            title={t("TITLE:NUMBER_OF_DOCTORS")}
            variant="doctors"
            data={data?.numberOfDoctorsByMonth ?? []}
          />
          <ChartsCard
            title={t("TITLE:NUMBER_OF_TRANSACTIONS")}
            variant="transations"
            data={data?.numberOfTransactionsByMonth ?? []}
          />
          <ChartsCard
            title={t("TITLE:PAYMENTS")}
            variant="payments"
            data={data?.creditTransactionsCountByMonth ?? []}
          />
        </FlexContainer>
      </TableContentWrapper>
      <FlexContainer marginTop="24px" direction="row" gap="16px">
        <ThemedContainer p={0} maxWidth="breakpoint-lg">
          <ThemedText mb="16px" fontWeight="bold" color="highlighted">
            {t("TITLE:TOP10_INSTITUTIONS_BY_NO_OF_PRESCRIPTIONS")}
          </ThemedText>
          <ThemedTable
            data={topTenInstitutionsData}
            page={1}
            textAlignEndOnLast
          />
        </ThemedContainer>

        <ThemedContainer p={0} maxWidth="breakpoint-md">
          <ThemedText mb="16px" fontWeight="bold" color="highlighted">
            {t("TITLE:TOP10_DOCTORS_BY_NO_OF_PRESCRIPTIONS")}
          </ThemedText>
          <ThemedTable data={topTenDoctorsData} page={1} textAlignEndOnLast />
        </ThemedContainer>
      </FlexContainer>
    </>
  );
};

export default VendorInfoTable;
