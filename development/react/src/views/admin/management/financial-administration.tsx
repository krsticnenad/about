import FinancialContracts from '@/components/features/finance'
import LegalDocuments from '@/components/features/legal-docs';
import PageHeader from '@/components/ui/page-header';
import ThemedTab from '@/components/ui/tab';
import AdminManagementLayout from '@/layout/admin-management'
import { useTranslation } from 'react-i18next';

const FinanicialAdministrationView = () => {

  const { t } = useTranslation();
  const items = [
    {
      label: t("TITLE:CONTRACTS"),
      ref: 'faq',
      content: <LegalDocuments />
    },
    {
      label: t("TITLE:CONTRACTING_STATUSES"),
      ref: 'statuses',
      isDisabled: false,
      content: <FinancialContracts />
    },
  ];

  return (
    <AdminManagementLayout>
      <PageHeader
        title={t("NAVIGATION:FINANCIAL_ADMINISTRATION")}
        breadcrumbs={[
          { title: t("NAVIGATION:MANAGEMENT"), link: '/administration/management/analytics' },
          { title: t("NAVIGATION:FINANCIAL_ADMINISTRATION") }
        ]}
      />
      <ThemedTab items={items} />
    </AdminManagementLayout>
  )
}

export default FinanicialAdministrationView