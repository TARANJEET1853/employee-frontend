import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      console.log("LOGIN RESPONSE =", res.data);
      const role = res.data.role;
      const data = res.data.data;   // ✅ FIXED (NOT user)
      const token = res.data.token;


      // clear old session
      localStorage.clear();

      // store token
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // store user based on role
      if (role === "ADMIN") {
        localStorage.setItem("admin", JSON.stringify(data));

        alert("Admin Login Successful");
        navigate("/dashboard");

      } else if (role === "EMPLOYEE") {
        localStorage.setItem("employee", JSON.stringify(data));

        alert("Employee Login Successful");
        navigate("/employee-dashboard");

      } else {
        alert("Unknown User Role");
      }

    } catch (err) {
      console.error("LOGIN ERROR =", err);
      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px"
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px"
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;