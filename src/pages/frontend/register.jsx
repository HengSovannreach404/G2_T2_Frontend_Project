import React from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, setUsers } from "../../data/storage";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = React.useState({ username: "", email: "", password: "", confirm: "" });
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = () => {
    if (!form.username || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    const existing = getUsers();
    const duplicate = existing.find(
      (u) => u.username === form.username || u.email === form.email || u.name === form.username
    );
    if (duplicate) {
      setError("Username or email already registered.");
      return;
    }

    const role = form.email.endsWith("@admin.com") ? "admin" : "user";

    const newUser = {
      id: String(Date.now()),
      name: form.username,
      username: form.username,
      email: form.email,
      password: form.password,
      role: role === "admin" ? "Admin" : "User",
      joinDate: new Date().toISOString().split('T')[0],
      status: "Active"
    };

    existing.push(newUser);
    setUsers(existing);

    setSuccess(true);

    setTimeout(() => navigate("/login"), 1500);
  };

  const inputWrap = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#0d1f2d",
    border: "1px solid #1e3a4a",
    borderRadius: 8,
    padding: "10px 14px",
    marginBottom: 16,
    width: "100%",
    boxSizing: "border-box",
  };

  const inputStyle = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: 15,
  };

  const labelStyle = {
    color: "#aaa",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.2,
    marginBottom: 6,
    display: "block",
  };

  return (
    <div style={{
      paddingTop: 140,
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "#0a1628",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflowY: "auto",
    }}>
      <div style={{
        backgroundColor: "#0f2132",
        borderRadius: 16,
        padding: "48px 40px",
        width: 420,
        boxSizing: "border-box",
        border: "1px solid #1a3a50",
        margin: "20px 0",
      }}>

        <h2 style={{ color: "#ffffff", fontSize: 30, fontWeight: 800, marginBottom: 6 }}>Join the Elite</h2>
        <p style={{ color: "#00b4d8", fontSize: 14, marginBottom: 32 }}>Create your Run Topup account</p>

        {success && (
          <div style={{ backgroundColor: "rgba(0,180,100,0.15)", border: "1px solid #00b464", borderRadius: 8, padding: 12, marginBottom: 16, color: "#00ff88", fontSize: 14 }}>
            ✅ Registered successfully! Redirecting to login...
          </div>
        )}

        {error && (
          <div style={{ backgroundColor: "rgba(255,50,50,0.15)", border: "1px solid red", borderRadius: 8, padding: 12, marginBottom: 16, color: "#ff6b6b", fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Full Name */}
        <label style={labelStyle}>FULL NAME</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>👤</span>
          <input name="username" value={form.username} onChange={handleChange} placeholder="Username" style={inputStyle} />
        </div>

        {/* Email */}
        <label style={labelStyle}>EMAIL ADDRESS</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>✉️</span>
          <input name="email" value={form.email} onChange={handleChange} placeholder="@gmail.com" style={inputStyle} />
        </div>

        {/* Password - stacked on top */}
        <label style={labelStyle}>PASSWORD</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>🔒</span>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 6 characters" style={inputStyle} />
        </div>

        {/* Confirm - below password */}
        <label style={labelStyle}>CONFIRM PASSWORD</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>🔒</span>
          <input name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="Repeat your password" style={inputStyle} />
        </div>

        <div style={{ height: 8 }} />

        <button onClick={handleSubmit} style={{
          width: "100%",
          backgroundColor: "#00b4d8",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "16px",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 1.5,
          cursor: "pointer",
          marginBottom: 20,
        }}
          onMouseEnter={(e) => e.target.style.background = "#0090b0"}
          onMouseLeave={(e) => e.target.style.background = "#00b4d8"}>
          SIGN UP NOW
        </button>

        <div style={{ borderTop: "1px solid #1a3a50", marginBottom: 20 }} />

        <p style={{ color: "#aaa", fontSize: 13, textAlign: "center" }}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} style={{ color: "#00b4d8", cursor: "pointer", fontWeight: 700 }}>
            Log in here
          </span>
        </p>

      </div>
    </div>
  );
}