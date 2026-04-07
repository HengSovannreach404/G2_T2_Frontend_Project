import React from "react";

export default function Admin() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Protect admin page
  if (!user || user.role !== "admin") {
    return (
      <div style={{ marginTop: 90, color: "white", textAlign: "center" }}>
        <h2>❌ Access Denied</h2>
      </div>
    );
  }

  const deleteUser = (email) => {
    const updatedUsers = users.filter((u) => u.email !== email);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    window.location.reload(); // refresh UI
  };

  return (
    <div style={{ marginTop: 90, padding: 20, color: "white" }}>
      <h1>👑 Admin Dashboard</h1>
      <p>Welcome, {user.username}</p>

      <h2 style={{ marginTop: 30 }}>📋 Registered Users</h2>

      <table
        style={{
          width: "100%",
          marginTop: 20,
          borderCollapse: "collapse",
          background: "#0f2132",
        }}
      >
        <thead>
          <tr style={{ background: "#00b4d8", color: "#fff" }}>
            <th style={{ padding: 10 }}>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Registered At</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #1a3a50" }}>
              <td style={{ padding: 10 }}>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.registeredAt}</td>
              <td>
                <button
                  onClick={() => deleteUser(u.email)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}