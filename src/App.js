import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Layout from "./pages/Layout";

import Profile from "./pages/admin/profile";
import Dashboard from "./pages/admin/Dashboard";
import EmployeeDetail from "./pages/admin/employeeDetail";
import Attendance from "./pages/admin/attendance";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";


// 🔐 PROTECTED ROUTE
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// 👮 OPTIONAL ROLE ROUTE (future use)
function RoleRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("employee"));

  if (!user || user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
      }}
    >
      <Routes>

        {/* DEFAULT */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* ADMIN ROUTES (PROTECTED) */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee-detail" element={<EmployeeDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/attendance" element={<Attendance />} />
        </Route>

        {/* EMPLOYEE DASHBOARD (PROTECTED) */}
        <Route
          path="/employee-dashboard"
          element={
            <ProtectedRoute>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;