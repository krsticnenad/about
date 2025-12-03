import { useAccountsQuery } from '@/api/management';
import PageHeader from '@/components/ui/page-header'
import ThemedTable, { TableData } from '@/components/ui/table';
import { formatNumber } from '@/utils/helpers/formatNumbers';
import { PaginationPageChangeDetails } from 'node_modules/@chakra-ui/react/dist/types/components/pagination/pagination';
import { FC, useState } from 'react'
import ThemedSelect from '../../ui/select/index';
import { Box } from '@chakra-ui/react';
import { useInstitutionsList } from '@/hooks/useInstitutionList';
import ThemedEmptyState from '@/components/ui/empty-state';
import { DocumentText1 } from 'iconsax-react';
import { useTranslation } from 'react-i18next';

const UserAccounts: FC = () => {

  const { t } = useTranslation();
  const [page, setPage] = useState<number>(1);
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);
  const queryParams: Record<string, any> = { pageNumber: page };
  if (selectedInstitution) queryParams.institutions = selectedInstitution;

  const institutionsList = useInstitutionsList();
  const { data: accountsData, isLoading, refetch } = useAccountsQuery(queryParams);

  const handlePageChange = (details: PaginationPageChangeDetails) => {
    setPage(details.page);
    refetch();
  };


  const handleSelectChange = (institutionId: any) => {
    setSelectedInstitution(institutionId?.id || null);
    setPage(1);
    refetch();
  };

  const tableData: TableData = {
    header: [
        t("TABLE_HEADER:COMPANY_NAME"),
        t("TABLE_HEADER:TAX_ID"),
        t("TABLE_HEADER:NUMBER_OF_USERS"),
        t("TABLE_HEADER:REMAINING_CREDIT"),
        t("TABLE_HEADER:NUMBER_OF_PRESCRIBED_ERX"),
        t("TABLE_HEADER:NUMBER_OF_OL_ACCESSES")
    ],
    total: accountsData?.totalRecordsCount || 0,
    footer: {
      totalCountTitle: `${t("TITLE:NUMBER_OF_COMPANES")}:`
    },
    data: accountsData?.data?.map((account: any) => ({
      name: account.name,
      registrationNumber: account.registrationNumber,
      numberOfUsers: account.numberOfUsers,
      creditBalance: formatNumber(account.creditBalance),
      numberOfPrescriptions: formatNumber(account.numberOfPrescriptions),
      numberOfAccessesToPl: formatNumber(account.numberOfAccessesToPl),
    })) || [],
  };

  return (
    <>
      <PageHeader
        title={t("NAVIGATION:USER_ACCOUNTS")}
        breadcrumbs={[
          { title: t("NAVIGATION:MANAGEMENT"), link: '/administration/management/analytics' },
          { title: t("NAVIGATION:USER_ACCOUNTS") }
        ]}
      />

      <Box mb={'24px'}>
        <ThemedSelect
          data={institutionsList}
          placeholder={t("TABLE_HEADER:COMPANY_NAME")}
          itemToString={(item) => item.name}
          itemToValue={(item) => item.id}
          onValueChange={handleSelectChange}
        />
      </Box>

      {accountsData?.data.length > 0 ?
        (
          <ThemedTable
            isLoading={isLoading}
            page={page}
            data={tableData}
            onPageChange={handlePageChange}
            usePagination
          />
        ) : (
          <ThemedEmptyState
            size='sm'
            icon={<DocumentText1 />}
            title={t("NOTIFICATION:EMPTY_STATE:TITLE")}
            description={t("NOTIFICATION:EMPTY_STATE:USER_ACCOUNTS")}
          />
        )
      }
    </>
  )
}

export default UserAccounts