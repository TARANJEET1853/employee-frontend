import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Dashboard() {
const [employees, setEmployees] = useState([]);
const navigate = useNavigate();


useEffect(() => {
  const token = localStorage.getItem("token");

  axios.get("http://localhost:8080/api/employees", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then((res) => {
    setEmployees(res.data);
  })
  .catch((err) => {
    console.log(err);
  });

}, []);
  const styles = {
    container: {
      padding: "30px",
      backgroundColor: "#f8fafc",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },

    heading: {
      fontSize: "56px",
      fontWeight: "700",
      color: "#0f172a",
      marginBottom: "10px",
    },

    welcome: {
      color: "#64748b",
      marginBottom: "30px",
    },

    statsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      marginBottom: "30px",
    },

    statCard: {
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      padding: "24px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },

    statTitle: {
      fontSize: "14px",
      color: "#64748b",
      marginBottom: "15px",
    },

    statValue: {
      fontSize: "38px",
      fontWeight: "700",
      color: "#0f172a",
    },

    contentGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
    },

    card: {
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      padding: "24px",
      minHeight: "250px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },

    cardTitle: {
      fontSize: "32px",
      fontWeight: "600",
      marginBottom: "20px",
      color: "#0f172a",
    },

    button: {
      width: "100%",
      padding: "14px",
      marginBottom: "12px",
      border: "none",
      borderRadius: "6px",
      background: "#f1f5f9",
      textAlign: "left",
      cursor: "pointer",
      fontSize: "15px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Dashboard</h1>

      <p style={styles.welcome}>
        Welcome Back, taranjeet
      </p>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
  <div style={styles.statTitle}>
    TOTAL EMPLOYEES
  </div>
  <div style={styles.statValue}>
    {employees.length}
  </div>
</div>

        <div style={styles.statCard}>
  <div style={styles.statTitle}>
    ACTIVE EMPLOYEES
  </div>

 <div style={{ ...styles.statValue, color: "#059669" }}>
  {employees.filter(emp => emp.status === "ACTIVE").length}
</div>
</div>

        <div style={styles.statCard}>
          <div style={styles.statTitle}>
            PRESENT TODAY
          </div>
          <div style={styles.statValue}>0</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statTitle}>
            PENDING LEAVES
          </div>
          <div style={styles.statValue}>0</div>
        </div>
      </div>

      <div style={styles.contentGrid}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Quick Actions
          </h2>
          <button
  style={styles.button}
  onClick={() => navigate("/employee-detail")}
>
  Add New Employee
</button>
          

          <button style={styles.button}>
            View Leave Requests
          </button>

          <button style={styles.button}>
            Generate Payroll
          </button>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Recent Activity
          </h2>

          <p>No recent activity</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;