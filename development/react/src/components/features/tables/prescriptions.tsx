import { Box } from "@chakra-ui/react";
import ThemedSelect from "@/components/ui/select/index";
import { useBranchesList } from "@/hooks/useBranchesList";
import { useAppSelector } from "@/store";
import ThemedContainer from "@/components/ui/layout/container";
import { useGetPrescriptionsListQuery } from "@/api/institution";
import ThemedTable, { TableData } from "@/components/ui/table";
import { formatDateTime } from "@/utils/helpers/formatDateTime";
import { useEffect, useState } from "react";
import { PaginationPageChangeDetails } from "node_modules/@chakra-ui/react/dist/types/components/pagination/pagination";
import ThemedEmptyState from "@/components/ui/empty-state";
import { DocumentText1 } from "iconsax-react";
import { useDebounce } from "@/hooks/useDebounce";
import ThemedText from "@/components/ui/common/typography/text";
import FlexContainer from "@/components/ui/layout/flex-container";
import { formatNumber } from "@/utils/helpers/formatNumbers";
import { useTranslation } from "react-i18next";

const PrescriptionsTable = () => {

  const [page, setPage] = useState<number>(1);
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);

  const { institutionId } = useAppSelector(state => state.user);
  const branches = useBranchesList(institutionId);
  const debouncedFilterTerm = useDebounce(selectedBranch);
  const { t } = useTranslation();

  const queryParams: Record<string, any> = {
    institutionId,
    pageNumber: page,
    ...(selectedBranch ? { branches: selectedBranch } : {}),
  };

  const { data: prescriptionsTableData, isLoading, refetch } = useGetPrescriptionsListQuery(queryParams);

  const handlePageChange = (details: PaginationPageChangeDetails) => {
    setPage(details.page);
  };

  const handleSelectChange = (branch: any) => {
    setSelectedBranch(branch?.id || null);
  };

  useEffect(() => {
    refetch();
  }, [debouncedFilterTerm, page, refetch]);

  const tableData: TableData = {
    header: [t("TABLE_HEADER:BRANCH_NAME"), t("TABLE_HEADER:NUMBER_OF_PRESCRIPTIONS_PRESCRIBED"), t("TABLE_HEADER:REGISTRATION_DATE"),],
    footer: { totalCountTitle: `${t("TABLE_HEADER:NUMBER_OF_ERX")}:` },
    total: prescriptionsTableData?.totalRecordsCount || 0,
    data: prescriptionsTableData?.data?.map((prescription: any) => ({
      branchName: prescription.branchName,
      numberOfPrescriptions: formatNumber(prescription?.numberOfPrescriptions) ?? '--',
      lastIssuedAt: prescription.lastIssuedAt ? formatDateTime({ date: prescription.lastIssuedAt }) : '--'
    })) || [],
  };

  return (
    <ThemedContainer mt='16px' p={0}>

      <Box mb={'16px'} minWidth='280px'>
        <ThemedSelect
          maxW={280}
          data={branches}
          placeholder={t("INPUT:CHOOSE_BRANCH:PLACEHOLDER")}
          itemToString={(item: any) => item.name}
          itemToValue={(item: any) => item.id}
          onValueChange={handleSelectChange}
        />
      </Box>

      <Box>

        <FlexContainer minHeight='36px' direction='row' justify='flex-start' align='center' marginBottom='12px'>
          <ThemedText fontWeight='bold' color='highlighted'>{t("TITLE:PRESCRIPTIONS_ISSUED")}</ThemedText>
        </FlexContainer>

        {prescriptionsTableData?.data.length > 0 ?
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
              title='Nema podataka'
              description='Nema kreiranih korisničkih računa.'
            />
          )
        }
      </Box>
    </ThemedContainer>
  )
}

export default PrescriptionsTable;