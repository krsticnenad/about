import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./guards/protected-route";
import LandingPage from "./landing/views/home";
import AdminInfoDashboard from "./views/admin/home";
import AdminReports from "./views/admin/reports";
import MasterInfoDashboard from "./views/master/home";
import MasterManagement from "./views/master/management";
import SystemManagement from "./views/admin/overview/system-management";
import ResetPassword from "./views/reset-password";
import VendorInfoDashboard from "./views/vendor/home";

function App() {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/" Component={LandingPage} />
        <Route path="/reset-password" Component={ResetPassword} />

        {/* Admin routes */}
        <Route element={<ProtectedRoute allowedRoles={[1]} />}>
          <Route path="/administration/info" Component={AdminInfoDashboard} />
          <Route
            path="/administration/management/"
            element={<Navigate to="/administration/management/analytics" />}
          />
          <Route
            path="/administration/overview/system-management"
            Component={SystemManagement}
          />
          <Route path="/administration/reports" Component={AdminReports} />
        </Route>

        {/* Master routes */}
        <Route element={<ProtectedRoute allowedRoles={[3]} />}>
          <Route path="/master/info" Component={MasterInfoDashboard} />
          <Route path="/master/management" Component={MasterManagement} />
        </Route>

        {/* Vendor routes */}
        <Route element={<ProtectedRoute allowedRoles={[5]} />}>
          <Route path="/vendor/info" Component={VendorInfoDashboard} />
          <Route path="/vendor/reports" Component={AdminReports} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
