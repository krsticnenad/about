import Reports from "@/components/features/reports";
import { AdminLayout } from "@/layout/admin";
import { FC } from "react";

const AdminReports: FC = ({}) => {
  return (
    <AdminLayout>
      <Reports />
    </AdminLayout>
  );
};

export default AdminReports;
