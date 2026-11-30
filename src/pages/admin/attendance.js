import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceAdmin() {
  const [requests, setRequests] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);

  const API_BASE = "http://localhost:8080/api/attendance";
  const LEAVE_API = "http://localhost:8080/api/leave";

  // -------------------------
  // LOAD ATTENDANCE REQUESTS
  // -------------------------
  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${API_BASE}/pending`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // -------------------------
  // LOAD LEAVE REQUESTS
  // -------------------------
  const fetchLeaveRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${LEAVE_API}/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeaveRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRequests();
    fetchLeaveRequests();
  }, []);
// -------------------------
// APPROVE LEAVE
// -------------------------
const approveLeave = async (id) => {
  try {
    const token = localStorage.getItem("token");

await axios.post(
  `http://localhost:8080/api/leave/approve/${id}`,
  {},
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    alert("Leave Approved");
    fetchLeaveRequests();
  } catch (err) {
    console.log(err);
    alert("Leave approval failed");
  }
};

// -------------------------
// REJECT LEAVE
// -------------------------
const rejectLeave = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      `${LEAVE_API}/reject/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Leave Rejected");
    fetchLeaveRequests();
  } catch (err) {
    console.log(err);
    alert("Leave rejection failed");
  }
};
  // -------------------------
  // APPROVE ATTENDANCE
  // -------------------------
  const approve = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${API_BASE}/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Attendance Approved");
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  // -------------------------
  // REJECT ATTENDANCE
  // -------------------------
  const reject = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${API_BASE}/reject/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Attendance Rejected");
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "30px",
      }}
    >
      {/* ATTENDANCE REQUESTS */}
      <h1
        style={{
          marginBottom: "20px",
          color: "#1e293b",
        }}
      >
        Attendance Requests
      </h1>

      {requests.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          No attendance requests found
        </div>
      ) : (
        requests.map((req) => (
          <div
            key={req.id}
            style={{
              background: "#fff",
              marginBottom: "15px",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <p>
                <b>Employee Name:</b> {req.employeeName}
              </p>

              <p>
                <b>Employee ID:</b> {req.employeeId}
              </p>

              <p>
                <b>Date:</b> {req.date}
              </p>

              <p>
                <b>Requested Status:</b> {req.requestedStatus}
              </p>

              <p>
                <b>Status:</b>{" "}
                <span
                  style={{
                    color:
                      req.status === "APPROVED"
                        ? "green"
                        : req.status === "REJECTED"
                        ? "red"
                        : "orange",
                    fontWeight: "bold",
                  }}
                >
                  {req.status}
                </span>
              </p>
            </div>

            {req.status === "PENDING" && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => approve(req.id)}
                  style={{
                    background: "green",
                    color: "#fff",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Approve
                </button>

                <button
                  onClick={() => reject(req.id)}
                  style={{
                    background: "red",
                    color: "#fff",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}

      {/* LEAVE REQUESTS */}
      <h1
        style={{
          marginTop: "40px",
          marginBottom: "20px",
          color: "#1e293b",
        }}
      >
        Leave Requests
      </h1>

      {leaveRequests.length === 0 ? (
  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
    }}
  >
    No leave requests found
  </div>
) : (
  leaveRequests.map((leave) => (
    <div
      key={leave.id}
      style={{
        background: "#fff",
        marginBottom: "15px",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <p><b>Employee Name:</b> {leave.employeeName}</p>
        <p><b>Employee ID:</b> {leave.employeeId}</p>
        <p><b>From Date:</b> {leave.fromDate}</p>
        <p><b>To Date:</b> {leave.toDate}</p>
        <p><b>Reason:</b> {leave.reason}</p>

        <p>
          <b>Status:</b>{" "}
          <span
            style={{
              color:
                leave.status === "APPROVED"
                  ? "green"
                  : leave.status === "REJECTED"
                  ? "red"
                  : "orange",
              fontWeight: "bold",
            }}
          >
            {leave.status}
          </span>
        </p>
      </div>

      {leave.status === "PENDING" && (
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => approveLeave(leave.id)}
            style={{
              background: "green",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Approve
          </button>

          <button
            onClick={() => rejectLeave(leave.id)}
            style={{
              background: "red",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Reject
          </button>
        </div>
      )}
    </div>
  ))
)}
          
    </div>
  );
}

export default AttendanceAdmin;