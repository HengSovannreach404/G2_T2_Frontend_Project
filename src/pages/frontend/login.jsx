import React from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../../data/storage";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    const users = getUsers();
    const user = users.find(
      (u) =>
        (u.email === form.email || u.username === form.email || u.name === form.email) &&
        u.password === form.password
    );

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    // ✅ Save login state
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    // ✅ Trigger navbar update
    window.dispatchEvent(new Event("storage"));

    setSuccess(true);

    setTimeout(() => {
      // Check both mapping formats (lowercase auth tag vs TitleCase Admin Layout role)
      if (user.role === "admin" || user.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    }, 1500);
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
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const labelStyle = {
    color: "#aaa",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.2,
    marginBottom: 6,
    display: "block",
    textTransform: "uppercase",
  };

  return (
    <div
      style={{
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
      }}
    >
      <div
        style={{
          backgroundColor: "#0f2132",
          borderRadius: 16,
          padding: "48px 40px",
          width: 420,
          boxSizing: "border-box",
          border: "1px solid #1a3a50",
          margin: "20px 0",
        }}
      >
        <h2 style={{ color: "#ffffff", fontSize: 30, fontWeight: 800, marginBottom: 6 }}>
          Welcome Back
        </h2>
        <p style={{ color: "#00b4d8", fontSize: 14, marginBottom: 32 }}>
          Sign in to your Run Topup account
        </p>

        {success && (
          <div
            style={{
              backgroundColor: "rgba(0,180,100,0.15)",
              border: "1px solid #00b464",
              borderRadius: 8,
              padding: 12,
              marginBottom: 16,
              color: "#00ff88",
              fontSize: 14,
            }}
          >
            ✅ Login successful! Redirecting...
          </div>
        )}

        {error && (
          <div
            style={{
              backgroundColor: "rgba(255,50,50,0.15)",
              border: "1px solid red",
              borderRadius: 8,
              padding: 12,
              marginBottom: 16,
              color: "#ff6b6b",
              fontSize: 14,
            }}
          >
            ⚠️ {error}
          </div>
        )}

        {/* Email / Username */}
        <label style={labelStyle}>Email or Username</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>✉️</span>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@gmail.com"
            style={inputStyle}
          />
        </div>

        {/* Password */}
        <label style={labelStyle}>Password</label>
        <div style={inputWrap}>
          <span style={{ marginRight: 10, fontSize: 16 }}>🔒</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={inputStyle}
          />
        </div>

        {/* Forgot password */}
        <div style={{ textAlign: "right", marginTop: -8, marginBottom: 16 }}>
          <span
            style={{ color: "#00b4d8", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
          >
            Forgot password?
          </span>
        </div>

        <button
          onClick={handleSubmit}
          style={{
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
          onMouseEnter={(e) => (e.target.style.background = "#0090b0")}
          onMouseLeave={(e) => (e.target.style.background = "#00b4d8")}
        >
          SIGN IN
        </button>

        <div style={{ borderTop: "1px solid #1a3a50", marginBottom: 20 }} />

        <p style={{ color: "#aaa", fontSize: 13, textAlign: "center" }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{ color: "#00b4d8", cursor: "pointer", fontWeight: 700 }}
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}
