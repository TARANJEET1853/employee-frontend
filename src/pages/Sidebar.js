import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const employee = JSON.parse(
    localStorage.getItem("employee")
  );

  const logout = () => {
    localStorage.removeItem("employee");
    navigate("/login");
  };

  const menuStyle = (path) => ({
    display: "block",
    padding: "14px 20px",
    textDecoration: "none",
    color: "#111827",
    background:
      location.pathname === path
        ? "#e5e7eb"
        : "transparent",
    margin: "4px 10px",
    borderRadius: "8px",
    fontWeight:
      location.pathname === path ? "600" : "400",
  });

  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#fff",
        borderRight: "1px solid #ddd",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Top Section */}
      <div>
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <h3 style={{ margin: 0 }}>
            DemoPay
          </h3>

          <p
            style={{
              marginTop: "5px",
              color: "#6b7280",
            }}
          >
            Admin
          </p>
        </div>

        <div style={{ marginTop: "15px" }}>
          <Link
            to="/dashboard"
            style={menuStyle("/dashboard")}
          >
            Dashboard
          </Link>

          <Link
            to="/employee-detail"
            style={menuStyle("/employee-detail")}
          >
            Employees
          </Link>

          <Link
            to="/profile"
            style={menuStyle("/profile")}
          >
            Profile
          </Link>
          <Link
            to="/attendance"
            style={menuStyle("/attendance")}
          >
            Attendance
          </Link>


        </div>

      </div>

      {/* Bottom Section */}
      <div
        style={{
          padding: "20px",
          borderTop: "1px solid #ddd",
        }}
      >
        <h4 style={{ margin: 0 }}>
          {employee?.name || "Admin"}
        </h4>

        <p
          style={{
            marginTop: "5px",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          {employee?.email || ""}
        </p>

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            border: "none",
            borderRadius: "6px",
            background: "#ef4444",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;