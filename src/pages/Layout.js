import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          padding: "30px",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;