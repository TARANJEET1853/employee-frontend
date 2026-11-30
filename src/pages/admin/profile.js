import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    phone: "",
    designation: "",
    status: "",
  });

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    marginTop: "5px",
    background: "#fafafa",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  // ---------------- GET STORED USER ----------------
  const getStoredUser = () => {
    try {
      const admin = localStorage.getItem("admin");
      const employee = localStorage.getItem("employee");

      if (admin && admin !== "undefined") {
        return JSON.parse(admin);
      }

      if (employee && employee !== "undefined") {
        return JSON.parse(employee);
      }

      return null;
    } catch {
      return null;
    }
  };

  // ---------------- FETCH PROFILE ----------------
  const fetchProfile = async () => {
    try {
      const user = getStoredUser();
      const token = localStorage.getItem("token");

      if (!user) {
        alert("Session expired. Please login again.");
        setLoading(false);
        return;
      }

      const isAdmin =
        localStorage.getItem("admin") &&
        localStorage.getItem("admin") !== "undefined";

      const apiUrl = isAdmin
        ? `http://localhost:8080/api/users/${user.id}`
        : `http://localhost:8080/api/employees/id/${user.id}`;

      console.log("API URL =", apiUrl);

      const response = await axios.get(apiUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response.data;

      console.log("API RESPONSE =", data);

      setProfile({
        id: data.id || "",
        name: data.name || "",
        email: data.email || "",
        department: data.department || "",
        phone: data.phone || "",
        designation: data.designation || "",
        status: data.status || "",
      });

      
    } catch (err) {
      console.error("Profile error:", err);
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // ---------------- SAVE ----------------
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const isAdmin =
        localStorage.getItem("admin") &&
        localStorage.getItem("admin") !== "undefined";

      const updateUrl = isAdmin
        ? `http://localhost:8080/api/users/${profile.id}`
        : `http://localhost:8080/api/employees/id/${profile.id}`;

      await axios.put(
        updateUrl,
        {
          name: profile.name,
          phone: profile.phone,
          designation: profile.designation,
          department: profile.department,
          status: profile.status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile updated successfully");
      setIsEditing(false);
      fetchProfile();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Loading Profile...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "auto",
          background: "#fff",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background:
              "linear-gradient(135deg, #1976d2, #42a5f5)",
            color: "#fff",
            padding: "40px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              background: "#fff",
              color: "#1976d2",
              margin: "auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "42px",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            {profile.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <h1 style={{ margin: 0 }}>{profile.name}</h1>

          <p
            style={{
              marginTop: "10px",
              opacity: 0.9,
              fontSize: "16px",
            }}
          >
            {profile.email}
          </p>
        </div>

        {/* Details */}
        <div style={{ padding: "30px" }}>
          <h2
            style={{
              marginBottom: "25px",
              color: "#333",
            }}
          >
            Profile Information
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
            }}
          >
            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                ID
              </label>
              <input value={profile.id} disabled style={inputStyle} />
            </div>

            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Department
              </label>
              <input
                value={profile.department}
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Status
              </label>
              <input
                value={profile.status}
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Designation
              </label>
              <input
                value={profile.designation}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    designation: e.target.value,
                  })
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Name
              </label>
              <input
                value={profile.name}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Phone
              </label>
              <input
                value={profile.phone}
                disabled={!isEditing}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    phone: e.target.value,
                  })
                }
                style={inputStyle}
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ fontWeight: "bold", color: "#666" }}>
                Email
              </label>
              <input
                value={profile.email}
                disabled
                style={inputStyle}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: "35px",
              display: "flex",
              justifyContent: "center",
              gap: "15px",
            }}
          >
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  background: "#1976d2",
                  color: "#fff",
                  border: "none",
                  padding: "12px 30px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  style={{
                    background: "#2e7d32",
                    color: "#fff",
                    border: "none",
                    padding: "12px 30px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Save
                </button>

                <button
                  onClick={() => {
                    setIsEditing(false);
                    fetchProfile();
                  }}
                  style={{
                    background: "#d32f2f",
                    color: "#fff",
                    border: "none",
                    padding: "12px 30px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;