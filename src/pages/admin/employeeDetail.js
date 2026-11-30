import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";


function Dashboard() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);

    const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    reportingManager: "",
    phone: "",
    department: "",
    salary: "",
    status: "ACTIVE"
});

   

    const token = localStorage.getItem("token");

    // Fetch Employees
   const fetchEmployees = useCallback(() => {

    axios.get("http://localhost:8080/api/employees", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then((res) => {
        setEmployees(res.data);
        setLoading(false);
    })
    .catch((err) => {
        console.log(err);
        alert("Unauthorized Access");
        navigate("/login");
    });

}, [token, navigate]);
useEffect(() => {

    if (!token) {
        alert("Please Login First");
        navigate("/login");
        return;
    }

    fetchEmployees();

}, [token, navigate, fetchEmployees]);

    // Handle Input Change
    const handleChange = (e) => {
        console.log(e.target.value);
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add Employee
    const addEmployee = () => {

        axios.post(
            "http://localhost:8080/api/employees",
            form,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then(() => {

            alert("Employee Added");

            fetchEmployees();

            setForm({
    name: "",
    email: "",
    password: "",
    reportingManager: "",
    phone: "",
    department: "",
    salary: "",
    status: "ACTIVE"
});
        })
        .catch((err) => {

            console.log(err);

            alert("Failed to Add Employee");
        });
    };

    // Edit Employee
const editEmployee = (emp) => {

    console.log("Employee Selected:", emp);
    console.log("Employee ID:", emp.id);

    setEditingId(emp.id);

    setForm({
        name: emp.name,
        email: emp.email,
        password: "",
        reportingManager: emp.reportingManager || "",
        phone: emp.phone,
        department: emp.department,
        salary: emp.salary,
        status: emp.status
    });

    setShowModal(true);
};
    // Update Employee
    const updateEmployee = () => {

        axios.put(
            `http://localhost:8080/api/employees/id/${editingId}`,
            form,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then(() => {

            alert("Employee Updated");

            fetchEmployees();

            setEditingId(null);

            setForm({
    name: "",
    email: "",
    password: "",
    reportingManager: "",
    phone: "",
    department: "",
    salary: "",
    status: "ACTIVE"
});
        })
        .catch((err) => {

    console.log(err);

    const message =
        err?.response?.data?.message ||
        "Update Failed";

    alert(message);
});
    };
const deleteEmployee = (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    axios.delete(
        `http://localhost:8080/api/employees/id/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    .then(() => {

        alert("Employee Deleted");

        fetchEmployees();

        if (editingId === id) {

            setEditingId(null);

            setForm({
                name: "",
                email: "",
                password: "",
                reportingManager: "",
                phone: "",
                department: "",
                salary: "",
                status: "ACTIVE"
            });
        }

    })
    .catch((err) => {

        console.log(err);

        alert("Delete Failed");
    });
};


    return (

        <div
            style={{
                padding: "20px",
                backgroundColor: "#f5f5f5",
                minHeight: "100vh"
            }}
        >

  <div
    style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "20px"
    }}
>
    <div>
        <h1
            style={{
                margin: 0
            }}
        >
            Employees
        </h1>

        <p
            style={{
                color: "#666",
                marginTop: "5px",
                marginBottom: 0,
                fontSize: "16px"
            }}
        >
            {employees.length} employees
        </p>
    </div>

    <button
        onClick={() => {
            setEditingId(null);

            setForm({
                name: "",
                email: "",
                password: "",
                reportingManager: "",
                phone: "",
                department: "",
                salary: "",
                status: "ACTIVE"
            });

            setShowModal(true);
        }}
        style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer"
        }}
    >
        + Add Employee
    </button>
</div>

            
            <div
  style={{
    marginTop: "20px",
    marginBottom: "10px",
    display: "flex",
    gap: "10px",
  }}
>
  <input
    type="text"
    placeholder="Search Employee..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      padding: "10px",
      width: "300px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    }}
  />

  <button
    onClick={() => setSearchTerm("")}
    style={{
      padding: "10px 15px",
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    }}
  >
    Clear
  </button>
</div>

            {/* EMPLOYEE CARDS */}

{loading ? (
    <p>Loading Employees...</p>
) : (
    <>

        <div
    style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginTop: "20px"
    }}
>
            {employees
                .filter((emp) =>
                    emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    emp.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    emp.reportingManager
                        ?.toLowerCase()
                        .includes(searchTerm.toLowerCase())
                )
                .map((emp) => (
                    <div
                        key={emp.id}
                        style={{
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    minHeight: "320px"
}}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start"
                            }}
                        >
                            <div>
                                <h3
                                    style={{
                                        margin: 0,
                                        color: "#0f172a"
                                    }}
                                >
                                    {emp.name}
                                </h3>

                               
                            </div>

                            
                        </div>

                        <div style={{ marginTop: "20px" }}>
                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    EMAIL
                                </small>

                                <div>{emp.email}</div>
                            </div>

                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    PHONE
                                </small>

                                <div>{emp.phone}</div>
                            </div>

                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    DEPARTMENT
                                </small>

                                <div>{emp.department}</div>
                            </div>

                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    SALARY
                                </small>

                                <div>₹ {emp.salary}</div>
                            </div>

                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    STATUS
                                </small>

                                <div
                                    style={{
                                        color:
                                            emp.status === "ACTIVE"
                                                ? "green"
                                                : "red",
                                        fontWeight: "bold"
                                    }}
                                >
                                    {emp.status}
                                </div>
                            </div>

                            <div style={{ marginBottom: "15px" }}>
                                <small
                                    style={{
                                        color: "#64748b",
                                        fontWeight: "bold"
                                    }}
                                >
                                    REPORTING MANAGER
                                </small>

                                <div>
                                    {emp.reportingManager || "-"}
                                </div>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                marginTop: "15px"
                            }}
                        >
                            <button
                                onClick={() => editEmployee(emp)}
                                style={{
                                    flex: 1,
                                    padding: "10px",
                                    backgroundColor: "#2563eb",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => deleteEmployee(emp.id)}
                                style={{
                                    flex: 1,
                                    padding: "10px",
                                    backgroundColor: "#dc2626",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
        </div>
    </>
)}{showModal && (
    <div
        style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
        }}
    >
        <div
            style={{
                background: "white",
                width: "600px",
                padding: "25px",
                borderRadius: "12px",
                maxHeight: "90vh",
                overflowY: "auto"
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "20px"
                }}
            >
                <h2>
                    {editingId
                        ? "Edit Employee"
                        : "Add Employee"}
                </h2>

                <button
                    onClick={() => setShowModal(false)}
                    style={{
                        border: "none",
                        background: "none",
                        fontSize: "22px",
                        cursor: "pointer"
                    }}
                >
                    ×
                </button>
            </div>

            <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <input
                type="text"
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={form.salary}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            />

            <select
                name="reportingManager"
                value={form.reportingManager}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                }}
            >
                <option value="">
                    Select Reporting Manager
                </option>

                {employees
                    .filter(emp => emp.id !== editingId)
                    .map(emp => (
                        <option
                            key={emp.id}
                            value={emp.name}
                        >
                            {emp.name}
                        </option>
                    ))}
            </select>

            <select
                name="status"
                value={form.status}
                onChange={handleChange}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "20px"
                }}
            >
                <option value="ACTIVE">
                    ACTIVE
                </option>
                <option value="INACTIVE">
                    INACTIVE
                </option>
            </select>

            <button
                onClick={() => {
                    if (editingId) {
                        updateEmployee();
                    } else {
                        addEmployee();
                    }

                    setShowModal(false);
                }}
                style={{
                    width: "100%",
                    padding: "12px",
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer"
                }}
            >
                {editingId
                    ? "Update Employee"
                    : "Add Employee"}
            </button>
        </div>
    </div>
)}

    
        </div>
    );
}

export default Dashboard;