import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from "axios";

function Attendance() {
 const [employee] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("employee"));
  } catch {
    return null;
  }
});
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [attendance, setAttendance] = useState({});
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [leaveError, setLeaveError] = useState("");
  const [loading, setLoading] = useState(false);
  const [leaveBalance, setLeaveBalance] = useState({
  casualRemaining: 5,
  sickRemaining: 5,
  earnedRemaining: 5,
});

  
  const API_BASE = "http://localhost:8080/api/attendance";
  const LEAVE_API = "http://localhost:8080/api/leave";

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const isToday = (date) => {
  return formatDate(date) === formatDate(new Date());
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("employee");
    window.location.href = "/login";
  };

  useEffect(() => {
  const fetchLeaveHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
  `${LEAVE_API}/employee/${employee.id}`,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      setLeaveHistory(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (employee?.id) {
    fetchLeaveHistory();
  }
}, [employee?.id]);
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(`${API_BASE}/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

  

        const mapped = {};
        res.data.forEach((item) => {
          mapped[item.date] = {
            approvalStatus: item.status,
            requestedStatus: item.requestedStatus,
            createdAt: item.createdAt,
            approvedAt: item.approvedAt,
          };
        });

        setAttendance(mapped);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAttendance();
  }, [employee?.id]);

  const requestAttendance = async (type) => {
    const dateKey = formatDate(selectedDate);

    const existing = attendance[dateKey];

if (existing?.approvalStatus === "PENDING") {
  alert("Already requested and pending");
  return;
}

    try {
      const token = localStorage.getItem("token");

      await axios.post(
  `${API_BASE}/request`,
  {
    employeeId: employee.id,
    employeeName: employee.name,
    date: dateKey,
    requestedStatus: type
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      setAttendance((prev) => ({
  ...prev,
  [dateKey]: {
    ...prev[dateKey],
    approvalStatus: "PENDING",
    requestedStatus: type,
    createdAt: prev[dateKey]?.createdAt || new Date().toISOString(),
  },
}));

      alert("Request sent");
    } catch (err) {
      alert("Failed");
    }
  };

  const current = attendance[formatDate(selectedDate)] || {};
  const currentStatus = current.approvalStatus;
  const requestedStatus = current.requestedStatus;
  

  const submitLeave = async () => {
  setLeaveError("");

  if (!fromDate || !toDate || !leaveReason) {
    setLeaveError("All fields are required");
    return;
  }

  if (new Date(fromDate) > new Date(toDate)) {
    setLeaveError("From date cannot be greater than To date");
    return;
  }

try {
  setLoading(true);

  const token = localStorage.getItem("token");

  const res = await axios.post(
    `${LEAVE_API}/apply`,
    {
      employeeId: employee.id,
      employeeName: employee.name,
      fromDate: fromDate,
      toDate: toDate,
      reason: leaveReason,
      requested_status: "LEAVE",
      status: "PENDING"
    },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  // Success message from backend
  alert(res.data.message || "Leave submitted successfully");

  setShowLeaveForm(false);
  setFromDate("");
  setToDate("");
  setLeaveReason("");
  setLeaveError("");

} catch (err) {

  const errorMessage =
    err.response?.data?.message ||
    err.response?.data ||
    "Failed to submit leave";

  setLeaveError(errorMessage);

} finally {
  setLoading(false);
}
};


useEffect(() => {

  const fetchLeaveBalance = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:8080/api/leave-balance/${employee.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
console.log(res.data);
      setLeaveBalance(res.data);

    } catch (err) {
      console.log(err);
      
    }
  };

  if (employee?.id) {
    fetchLeaveBalance();
  }

}, [employee?.id]);
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        background: "#f4f6f8",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          width: "280px",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Employee Profile</h2>

        <p><b>ID:</b> {employee?.id}</p>
        <p><b>Name:</b> {employee?.name}</p>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "10px",
            background: "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          flex: 1,
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
          <div
  style={{
    display: "flex",
    gap: "250px",
    alignItems: "flex-start",
  }}
>
<Calendar
  value={selectedDate}
  onChange={setSelectedDate}
  tileDisabled={({ date, view }) => {
    if (view !== "month") return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const currentDate = new Date(date);
    currentDate.setHours(0, 0, 0, 0);

    return currentDate < today;
  }}
  tileContent={({ date, view }) => {
    if (view !== "month") return null;

    const dateKey = formatDate(date);

    // ==========================
    // CHECK APPROVED LEAVES
    // ==========================
    const approvedLeave = leaveHistory?.find((leave) => {
      if (leave.status !== "APPROVED") return false;

      const current = new Date(dateKey);
      const from = new Date(leave.fromDate);
      const to = new Date(leave.toDate);

      from.setHours(0, 0, 0, 0);
      to.setHours(0, 0, 0, 0);
      current.setHours(0, 0, 0, 0);

      return current >= from && current <= to;
    });

    if (approvedLeave) {
      return (
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "red",
            margin: "2px auto 0",
          }}
        />
      );
    }

    // ==========================
    // ATTENDANCE DOTS
    // ==========================
    const record = attendance[dateKey];

    if (!record) return null;

    let color = "orange";

    if (
      record.approvalStatus === "APPROVED" &&
      record.requestedStatus === "PRESENT"
    ) {
      color = "green";
    } else if (
      record.approvalStatus === "APPROVED" &&
      record.requestedStatus === "ABSENT"
    ) {
      color = "red";
    } else if (record.approvalStatus === "PENDING") {
      color = "orange";
    }

    return (
      <div
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: color,
          margin: "2px auto 0",
        }}
      />
    );
  }}
/>
<div
  style={{
    minWidth: "320px",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    border: "1px solid #e5e7eb",
  }}
>
  <h3
    style={{
      margin: "0 0 15px 0",
      textAlign: "center",
      color: "#1f2937",
    }}
  >
    Leave Balance
  </h3>

  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      textAlign: "center",
    }}
  >
    <thead>
      <tr
        style={{
          background: "#2563eb",
          color: "#fff",
        }}
      >
        <th style={{ padding: "10px" }}>Leave Type</th>
        <th style={{ padding: "10px" }}>Remaining</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td
          style={{
            padding: "12px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Casual Leave
        </td>
        <td
          style={{
            padding: "12px",
            fontWeight: "bold",
            color: "#16a34a",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          {leaveBalance.casualRemaining}
        </td>
      </tr>

      <tr>
        <td
          style={{
            padding: "12px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Sick Leave
        </td>
        <td
          style={{
            padding: "12px",
            fontWeight: "bold",
            color: "#f59e0b",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          {leaveBalance.sickRemaining}
        </td>
      </tr>

      <tr>
        <td
          style={{
            padding: "12px",
          }}
        >
          Emergency Leave
        </td>
        <td
          style={{
            padding: "12px",
            fontWeight: "bold",
            color: "#2563eb",
          }}
        >
          {leaveBalance.earnedRemaining}
        </td>
      </tr>
    </tbody>
  </table>

  <div
    style={{
      marginTop: "15px",
      textAlign: "center",
      background: "#f3f4f6",
      padding: "10px",
      borderRadius: "8px",
      fontWeight: "bold",
    }}
  >
    Total Remaining:{" "}
    {leaveBalance.casualRemaining +
      leaveBalance.sickRemaining +
      leaveBalance.earnedRemaining}
  </div>
</div>

</div>
 

        {/* INFO */}
        <h3 style={{ marginTop: "20px" }}>{formatDate(selectedDate)}</h3>

        <p>
          Approval Status:{" "}
          <b style={{ color: currentStatus === "APPROVED" ? "green" : currentStatus === "REJECTED" ? "red" : "orange" }}>
            {currentStatus || "NOT REQUESTED"}
          </b>
        </p>

        <p>
          Requested Status: <b>{requestedStatus || "NOT REQUESTED"}</b>
        </p>

        {/* BUTTONS */}
        {!currentStatus && (
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button
  onClick={() => requestAttendance("PRESENT")}
  disabled={!isToday(selectedDate)}
  style={{
    background: isToday(selectedDate) ? "#16a34a" : "#9ca3af",
    cursor: isToday(selectedDate) ? "pointer" : "not-allowed",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
  }}
>
  Present
</button>

            <button
  onClick={() => requestAttendance("ABSENT")}
  disabled={!isToday(selectedDate)}
  style={{
    background: isToday(selectedDate) ? "#dc2626" : "#9ca3af",
    cursor: isToday(selectedDate) ? "pointer" : "not-allowed",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
  }}
>
  Absent
</button>

            <button
              onClick={() => {
                setFromDate(formatDate(selectedDate));
                setShowLeaveForm(true);
              }}
              style={{
                padding: "10px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Leave
            </button>
          </div>
        )}

        {/* HISTORY TABLE */}
        <h3 style={{ marginTop: "30px" }}>Attendance History</h3>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "10px",
          }}
        >
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ border: "1px solid #ddd", padding: "10px" }}>Date</th>
              <th style={{ border: "1px solid #ddd", padding: "10px" }}>Requested</th>
              <th style={{ border: "1px solid #ddd", padding: "10px" }}>Status</th>
              <th style={{ border: "1px solid #ddd", padding: "10px" }}>Created Time</th>
              <th style={{ border: "1px solid #ddd", padding: "10px" }}>Approved Time</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(attendance).map(([date, record]) => (
              <tr key={date}>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>{date}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>{record.requestedStatus}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>{record.approvalStatus}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                  {record.createdAt ? new Date(record.createdAt).toLocaleString() : "-"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                  {record.approvedAt ? new Date(record.approvedAt).toLocaleString() : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
           
{showLeaveForm && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        width: "350px",
      }}
    >
      <h3>Apply Leave</h3>

      {/* ERROR MESSAGE */}
      {leaveError && (
        <p style={{ color: "red", fontSize: "13px" }}>
          {leaveError}
        </p>
      )}

      {/* FROM DATE */}
      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          border: "1px solid #ddd",
          borderRadius: "6px",
        }}
      />

      {/* TO DATE */}
      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
          border: "1px solid #ddd",
          borderRadius: "6px",
        }}
      />

      {/* REASON */}
      <select
        value={leaveReason}
        onChange={(e) => setLeaveReason(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          border: "1px solid #ddd",
          borderRadius: "6px",
        }}
      >
        <option value="">Select Reason</option>
        <option value="SICK_LEAVE">Sick</option>
        <option value="CASUAL_LEAVE">Casual</option>
        <option value="EMERGENCY">Emergency</option>
      </select>

      {/* BUTTONS */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        
        <button
          onClick={submitLeave}
          disabled={loading}
          style={{
            flex: 1,
            background: loading ? "#9ca3af" : "green",
            color: "#fff",
            padding: "10px",
            border: "none",
            borderRadius: "6px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        <button
          onClick={() => setShowLeaveForm(false)}
          disabled={loading}
          style={{
            flex: 1,
            background: "gray",
            color: "#fff",
            padding: "10px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
      {/* LEAVE HISTORY TABLE */}
<h3 style={{ marginTop: "30px" }}>Leave History</h3>

<table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  }}
>
  <thead>
    <tr style={{ background: "#f3f4f6" }}>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>From Date</th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>To Date</th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>Leave Type</th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>Status</th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>Applied At</th>
    </tr>
  </thead>

  <tbody>
    {leaveHistory.length === 0 ? (
      <tr>
        <td colSpan="5" style={{ textAlign: "center", padding: "10px" }}>
          No leave records found
        </td>
      </tr>
    ) : (
      leaveHistory.map((leave, index) => (
        <tr key={index}>
          <td style={{ border: "1px solid #ddd", padding: "10px" }}>
            {leave.fromDate}
          </td>

          <td style={{ border: "1px solid #ddd", padding: "10px" }}>
            {leave.toDate}
          </td>

          <td style={{ border: "1px solid #ddd", padding: "10px" }}>
            {leave.reason}
          </td>

          <td style={{ border: "1px solid #ddd", padding: "10px" }}>
            <b
              style={{
                color:
                  leave.status === "APPROVED"
                    ? "green"
                    : leave.status === "REJECTED"
                    ? "red"
                    : "orange",
              }}
            >
              {leave.status || "PENDING"}
            </b>
          </td>

          <td style={{ border: "1px solid #ddd", padding: "10px" }}>
            {leave.createdAt
              ? new Date(leave.createdAt).toLocaleString()
              : "-"}
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>
      </div>
    </div>
    
  );
}


export default Attendance;