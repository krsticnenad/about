import InfoTable from "@/components/features/info";
import { AdminLayout } from "@/layout/admin";
import { FC } from "react";

const AdminInfoDashboard: FC = ({}) => {
  return (
    <AdminLayout>
      <InfoTable />
    </AdminLayout>
  );
};

export default AdminInfoDashboard;
