import { useReportsQuery, useTransactionsQuery } from "@/api/management";
import ThemedText from "@/components/ui/common/typography/text";
import ThemedEmptyState from "@/components/ui/empty-state";
import ThemedContainer from "@/components/ui/layout/container";
import FlexContainer from "@/components/ui/layout/flex-container";
import PageHeader from "@/components/ui/page-header";
import ThemedTable, { TableData } from "@/components/ui/table";
import { formatDateTime } from "@/utils/helpers/formatDateTime";
import { formatNumber } from "@/utils/helpers/formatNumbers";
import { Box } from "@chakra-ui/react";
import { DocumentText1 } from "iconsax-react";
import { PaginationPageChangeDetails } from "node_modules/@chakra-ui/react/dist/types/components/pagination/pagination";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

const Analytics: FC = () => {
  const { t } = useTranslation();
  const [page, setPage] = useState<number>(1);
  const {
    data: transactionsData,
    isLoading,
    refetch,
  } = useTransactionsQuery({
    pageNumber: page,
  });

  const { data: reportsData } = useReportsQuery({});

  const handlePageChange = (details: PaginationPageChangeDetails) => {
    setPage(details.page);
    refetch();
  };

  const tableData: TableData = {
    header: [
      t("TABLE_HEADER:TRANSACTION_ID"),
      t("TABLE_HEADER:USER_PAYMENT"),
      t("TABLE_HEADER:PAYMENT_FROM_ACCOUNT"),
      t("TABLE_HEADER:PAYMENT_AMOUNT"),
      t("TABLE_HEADER:PAYMENT_DATE"),
    ],
    total: transactionsData?.totalRecordsCount || 0,
    data:
      transactionsData?.data?.map((transaction: any) => ({
        id: transaction.transactionId,
        name: transaction.paidByUser,
        account: transaction.creditAccountId,
        amount: formatNumber(transaction.amountOfMoney),
        date: formatDateTime({ date: transaction.paidAt, displayTime: true }),
      })) || [],
  };

  const currentMonthDebtsData: TableData = {
    header: ["Privredno društvo", "Visina zaduženja (RSD)"],
    total: reportsData?.totalRecordsCount || 0,
    data:
      reportsData?.currentMonthDebts?.map((report: any) => ({
        name: report?.companyName,
        amount: formatNumber(report?.debtAmount),
      })) || [],
  };

  const currentMonthDebtsToManufacturer: TableData = {
    header: ["Privredno društvo", "Visina zaduženja (RSD)"],
    total: reportsData?.totalRecordsCount || 0,
    data:
      reportsData?.currentMonthDebtsToManufacturer?.map((report: any) => ({
        name: report?.companyName,
        amount: formatNumber(report?.debtAmount),
      })) || [],
  };

  return (
    <>
      <PageHeader
        title={t("TITLE:ANALYTICS")}
        breadcrumbs={[
          {
            title: t("TITLE:MANAGEMENT"),
            link: "/administration/management/analytics",
          },
          { title: t("TITLE:ANALYTICS") },
        ]}
      />
      <Box margin="24px 0">
        {reportsData?.moneyBalance && (
          <ThemedText fontWeight="medium" color="highlighted">
            {t("TITLE:TOTAL_ACCOUNT_FUNDS")}:{" "}
            {formatNumber(reportsData?.moneyBalance)} {t("COMMON:CURRENCY")}
          </ThemedText>
        )}
        {reportsData?.currentMonthMoneyBalance && (
          <ThemedText fontWeight="medium" color="highlighted">
            {t("TITLE:CURRENT_MONTH_ACTIVITIES")}:{" "}
            {formatNumber(reportsData?.currentMonthMoneyBalance)}{" "}
            {t("COMMON:CURRENCY")}
          </ThemedText>
        )}
      </Box>

      {transactionsData?.data.length > 0 ? (
        <ThemedTable
          isLoading={isLoading}
          page={page}
          data={tableData}
          onPageChange={handlePageChange}
          usePagination
        />
      ) : (
        <ThemedEmptyState
          icon={<DocumentText1 />}
          title={t("NOTIFICATION:EMPTY_STATE:TITLE")}
          description="Nema transakcija za prikaz."
        />
      )}

      <FlexContainer marginTop="24px" direction="row" gap="16px">
        <ThemedContainer p={0} maxWidth="breakpoint-lg">
          <ThemedText mb="16px" fontWeight="bold" color="highlighted">
            {t("TITLE:CURRENT_MONTH_LIABILITIES")}
          </ThemedText>
          {reportsData?.currentMonthDebts.length > 0 ? (
            <ThemedTable
              data={currentMonthDebtsData}
              page={1}
              textAlignEndOnLast
            />
          ) : (
            <ThemedEmptyState
              size="sm"
              titleProps={{ fontSize: "md" }}
              title={t("NOTIFICATION:EMPTY_STATE:TITLE")}
              description={t("NOTIFICATION:EMPTY_STATE:LIABILITIES")}
            />
          )}
        </ThemedContainer>

        <ThemedContainer p={0} maxWidth="breakpoint-lg">
          <ThemedText mb="16px" fontWeight="bold" color="highlighted">
            {t("TITLE:CURRENT_MONTH_LIABILITIES_TO_MANUFACTURERS")}
          </ThemedText>
          {reportsData?.currentMonthDebtsToManufacturer.length > 0 ? (
            <ThemedTable
              data={currentMonthDebtsToManufacturer}
              page={1}
              textAlignEndOnLast
            />
          ) : (
            <ThemedEmptyState
              size="sm"
              titleProps={{ fontSize: "md" }}
              title={t("NOTIFICATION:EMPTY_STATE:TITLE")}
              description={t(
                "NOTIFICATION:EMPTY_STATE:LIABILITIES_TO_MANUFACTURERS"
              )}
            />
          )}
        </ThemedContainer>
      </FlexContainer>
    </>
  );
};

export default Analytics;
