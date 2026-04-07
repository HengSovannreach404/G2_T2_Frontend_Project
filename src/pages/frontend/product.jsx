// import React from "react";
import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
import qrImage from "../../assets/qr_code.jpg";
import { getTransactions, setTransactions } from "../../data/storage";

const GAMES = [
  { name: "PUBG Mobile", icon: "🪖", category: "Battle Royale", color: "#e8a045", packages: [{ label: "60 UC", price: "$0.99" }, { label: "325 UC", price: "$4.99" }, { label: "660 UC", price: "$9.99" }, { label: "1800 UC", price: "$24.99" }] },
  { name: "Valorant", icon: "🎯", category: "Tactical Shooter", color: "#ff4655", packages: [{ label: "475 VP", price: "$4.99" }, { label: "1000 VP", price: "$9.99" }, { label: "2050 VP", price: "$19.99" }, { label: "4375 VP", price: "$39.99" }] },
  { name: "Free Fire", icon: "🔥", category: "Battle Royale", color: "#ff6b1a", packages: [{ label: "100 Diamonds", price: "$0.99" }, { label: "310 Diamonds", price: "$2.99" }, { label: "520 Diamonds", price: "$4.99" }, { label: "1060 Diamonds", price: "$9.99" }] },
  { name: "Mobile Legends", icon: "👾", category: "MOBA", color: "#7b5ea7", packages: [{ label: "50 Diamonds", price: "$0.99" }, { label: "150 Diamonds", price: "$2.99" }, { label: "250 Diamonds", price: "$4.99" }, { label: "500 Diamonds", price: "$9.99" }] },
  { name: "Genshin Impact", icon: "⚔️", category: "RPG", color: "#4a90d9", packages: [{ label: "60 Genesis Crystals", price: "$0.99" }, { label: "300 Genesis Crystals", price: "$4.99" }, { label: "980 Genesis Crystals", price: "$14.99" }, { label: "1980 Genesis Crystals", price: "$29.99" }] },
  { name: "Call of Duty", icon: "🎖️", category: "FPS", color: "#c5a028", packages: [{ label: "200 CP", price: "$1.99" }, { label: "500 CP", price: "$4.99" }, { label: "1100 CP", price: "$9.99" }, { label: "2400 CP", price: "$19.99" }] },
  { name: "League of Legends", icon: "🛡️", category: "MOBA", color: "#c89b3c", packages: [{ label: "650 RP", price: "$5.00" }, { label: "1380 RP", price: "$10.00" }, { label: "2800 RP", price: "$20.00" }, { label: "5000 RP", price: "$35.00" }] },
  { name: "Minecraft", icon: "⛏️", category: "Sandbox", color: "#5d9e3f", packages: [{ label: "320 Minecoins", price: "$1.99" }, { label: "840 Minecoins", price: "$4.99" }, { label: "1720 Minecoins", price: "$9.99" }, { label: "3500 Minecoins", price: "$19.99" }] },
  { name: "Apex Legends", icon: "🚀", category: "Battle Royale", color: "#e25822", packages: [{ label: "500 Apex Coins", price: "$4.99" }, { label: "1000 Apex Coins", price: "$9.99" }, { label: "2150 Apex Coins", price: "$19.99" }, { label: "4350 Apex Coins", price: "$39.99" }] },
  { name: "Fortnite", icon: "🏗️", category: "Battle Royale", color: "#0088ff", packages: [{ label: "1000 V-Bucks", price: "$7.99" }, { label: "2800 V-Bucks", price: "$19.99" }, { label: "5000 V-Bucks", price: "$31.99" }, { label: "13500 V-Bucks", price: "$79.99" }] },
];

const CATEGORIES = ["All", "Battle Royale", "MOBA", "FPS", "RPG", "Tactical Shooter", "Sandbox"];

// ─── Shared Components ───────────────────────────────────────────────────────
function Overlay({ onClose, children }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(10px)",
        zIndex: 10000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
      }}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}

function ModalCard({ color = "#00b4d8", children, maxWidth = 480 }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1b3e63 0%, #0d2235 100%)",
      border: `1px solid ${color}44`,
      borderRadius: 24,
      padding: 32,
      maxWidth,
      width: "100%",
      boxShadow: `0 30px 90px ${color}22`,
    }}>
      {children}
    </div>
  );
}

function StepIndicator({ step }) {
  const steps = ["Login", "Game ID", "Payment"];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32, gap: 8 }}>
      {steps.map((label, i) => {
        const idx = i + 1;
        const active = idx === step;
        const done = idx < step;
        return (
          <React.Fragment key={label}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: done ? "#00d4aa" : active ? "#00b4d8" : "rgba(255,255,255,0.08)",
                border: active ? "3px solid #00b4d8" : done ? "none" : "1px solid rgba(255,255,255,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 700, color: done || active ? "#fff" : "rgba(255,255,255,0.5)",
              }}>
                {done ? "✓" : idx}
              </div>
              <span style={{ fontSize: 12, color: active ? "#00b4d8" : done ? "#00d4aa" : "rgba(255,255,255,0.4)", fontWeight: active ? 700 : 500 }}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                width: 50, height: 2, marginBottom: 20,
                background: done ? "#00d4aa" : "rgba(255,255,255,0.12)",
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─── Auth Modal ──────────────────────────────────────────────────────────────
function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = React.useState("login");
  const [form, setForm] = React.useState({ username: "", email: "", password: "", confirm: "" });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const inputStyle = {
    width: "100%", boxSizing: "border-box",
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: 12, padding: "14px 16px",
    color: "#fff", fontSize: 15,
    outline: "none",
  };

  const handleSubmit = () => {
    setError("");
    if (!form.username || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (mode === "register") {
      if (!form.email) { setError("Email is required."); return; }
      if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
      if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    }

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", form.username);
      setLoading(false);
      onSuccess(form.username);
    }, 800);
  };

  return (
    <Overlay onClose={onClose}>
      <ModalCard color="#00b4d8" maxWidth={400}>
        <StepIndicator step={1} />

        <div style={{ display: "flex", background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: 4, marginBottom: 24 }}>
          {["login", "register"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(""); }}
              style={{
                flex: 1, padding: "12px", border: "none", borderRadius: 10, cursor: "pointer",
                background: mode === m ? "#00b4d8" : "transparent",
                color: mode === m ? "#fff" : "rgba(255,255,255,0.6)",
                fontWeight: 700, fontSize: 15,
              }}>
              {m === "login" ? "🔑 Login" : "📝 Register"}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input style={inputStyle} placeholder="Username" value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })} />
          {mode === "register" && (
            <input style={inputStyle} placeholder="Email address" type="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          )}
          <input style={inputStyle} placeholder="Password" type="password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {mode === "register" && (
            <input style={inputStyle} placeholder="Confirm Password" type="password" value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
          )}
        </div>

        {error && <div style={{ marginTop: 14, padding: "12px 16px", background: "rgba(255,80,80,0.15)", borderRadius: 10, color: "#ff8080", fontSize: 14 }}>{error}</div>}

        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "15px", background: "rgba(255,255,255,0.08)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={loading}
            style={{ flex: 2, padding: "15px", background: "linear-gradient(135deg, #00b4d8, #0077a8)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 16 }}>
            {loading ? "Processing..." : mode === "login" ? "Login & Continue" : "Create Account"}
          </button>
        </div>
      </ModalCard>
    </Overlay>
  );
}

// ─── Game ID Modal ───────────────────────────────────────────────────────────
function GameIdModal({ game, pkg, onClose, onConfirm }) {
  const [gameId, setGameId] = React.useState("");
  const [gameName, setGameName] = React.useState("");
  const [error, setError] = React.useState("");

  const handleNext = () => {
    if (!gameId.trim()) { setError("Please enter your in-game ID."); return; }
    if (!gameName.trim()) { setError("Please enter your in-game name."); return; }
    onConfirm({ gameId: gameId.trim(), gameName: gameName.trim() });
  };

  return (
    <Overlay onClose={onClose}>
      <ModalCard color={game.color}>
        <StepIndicator step={2} />

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 42 }}>{game.icon}</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>{game.name}</div>
            <div style={{ color: game.color, fontSize: 16, fontWeight: 600 }}>{pkg.label} — {pkg.price}</div>
          </div>
        </div>

        <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: 16, marginBottom: 20 }}>
          <div style={{ color: "#ffcc66", fontSize: 13 }}>⚠️ Make sure your Game ID and Name are correct.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 8 }}>In-Game ID *</label>
            <input
              style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 12, color: "#fff", fontSize: 15 }}
              placeholder={`Your ${game.name} ID`}
              value={gameId}
              onChange={(e) => { setGameId(e.target.value); setError(""); }}
            />
          </div>
          <div>
            <label style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 8 }}>In-Game Name *</label>
            <input
              style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 12, color: "#fff", fontSize: 15 }}
              placeholder={`Your ${game.name} username`}
              value={gameName}
              onChange={(e) => { setGameName(e.target.value); setError(""); }}
            />
          </div>
        </div>

        {error && <div style={{ marginTop: 12, color: "#ff6666", fontSize: 14 }}>{error}</div>}

        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "15px", background: "rgba(255,255,255,0.08)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)" }}>Cancel</button>
          <button onClick={handleNext} style={{ flex: 2, padding: "15px", background: `linear-gradient(135deg, #00b4d8, ${game.color})`, border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 16 }}>Confirm & Continue →</button>
        </div>
      </ModalCard>
    </Overlay>
  );
}

// ─── FIXED Payment Modal (Scrollable + Button always reachable) ───────────────
function PaymentModal({ game, pkg, gameInfo, onClose, onSuccess }) {
  const [paid, setPaid] = React.useState(false);

  const handleConfirmPayment = () => {
    // Write live transaction to Admin Dashboard Database
    const newTxId = `TXN-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentUserJSON = localStorage.getItem("currentUser");
    let accName = "Guest";
    if (currentUserJSON) {
      try {
        const u = JSON.parse(currentUserJSON);
        accName = u.name || u.username || u.email || "Guest";
      } catch (e) { }
    }

    const newTx = {
      id: newTxId,
      user: accName,
      game: game.name,
      amount: pkg.price,
      status: 'Success',
      date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
    };

    const existingTx = getTransactions();
    existingTx.unshift(newTx);
    setTransactions(existingTx);

    setPaid(true);
    setTimeout(() => onSuccess(), 1600);
  };

  if (paid) {
    return (
      <Overlay onClose={() => { }}>
        <ModalCard color="#00d4aa" maxWidth={420}>
          <div style={{ textAlign: "center", padding: "50px 20px" }}>
            <div style={{ fontSize: 80 }}>🎉</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: "#00d4aa", margin: "20px 0 12px" }}>
              Payment Confirmed!
            </div>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 15.5 }}>
              Your top-up for <strong>{game.name}</strong> is being processed.
            </div>
          </div>
        </ModalCard>
      </Overlay>
    );
  }

  return (
    <Overlay onClose={onClose}>
      <ModalCard color={game.color} maxWidth={480}>
        <StepIndicator step={3} />

        {/* Scrollable Content - Main Fix */}
        <div style={{
          maxHeight: "68vh",        // ← Change this if needed (try 65vh or 70vh)
          overflowY: "auto",
          paddingRight: "12px",
          marginBottom: "20px"
        }}>

          {/* Order Summary */}
          <div style={{
            background: "#13294d",
            borderRadius: 16,
            padding: 20,
            marginBottom: 24,
            border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <div style={{ color: "#8ab4f8", fontSize: 12, fontWeight: 600, marginBottom: 14, textTransform: "uppercase" }}>
              ORDER SUMMARY
            </div>
            {[
              ["Game", `${game.icon} ${game.name}`],
              ["Package", pkg.label],
              ["In-Game ID", gameInfo.gameId || "—"],
              ["In-Game Name", gameInfo.gameName || "—"],
            ].map(([label, value]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 9, fontSize: 14.5 }}>
                <span style={{ color: "#b0c4e0" }}>{label}</span>
                <span style={{ color: "#fff", fontWeight: 600 }}>{value}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", marginTop: 16, paddingTop: 14, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 700 }}>Total</span>
              <span style={{ color: "#ff4d4f", fontSize: 24, fontWeight: 800 }}>{pkg.price}</span>
            </div>
          </div>

          {/* QR Code Section */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ color: "#fff", fontSize: 15.5, marginBottom: 16 }}>
              📱 Scan QR code to pay via <strong>ACLEDA Bank</strong>
            </div>

            <div style={{
              background: "#ffffff",
              borderRadius: 20,
              padding: 24,
              boxShadow: "0 25px 70px rgba(0,0,0,0.45)",
              margin: "0 auto",
              maxWidth: "min(340px, 92vw)",
            }}>
              <img
                src={qrImage}
                alt="ACLEDA QR Code"
                style={{ width: "100%", height: "auto", borderRadius: 12, display: "block" }}
              />
              <div style={{ color: "#222", fontWeight: 600, marginTop: 16, textAlign: "center" }}>
                Scan • Pay • Done
              </div>
            </div>

            <div style={{ marginTop: 14, color: "rgba(255,255,255,0.5)", fontSize: 13.5 }}>
              Scan with ACLEDA app or any KhQR-supported app
            </div>
          </div>

          {/* Instruction */}
          <div style={{
            background: "rgba(255,193,7,0.12)",
            border: "1px solid rgba(255,193,7,0.3)",
            borderRadius: 12,
            padding: "14px 18px",
            color: "#ffcc66",
            fontSize: 14,
            textAlign: "center",
            marginBottom: 30
          }}>
            💡 After completing payment, click the button below to confirm
          </div>

        </div>

        {/* Buttons - Always at bottom and accessible */}
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "17px",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: 12,
              color: "rgba(255,255,255,0.85)",
              fontSize: 15.5,
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleConfirmPayment}
            style={{
              flex: 2,
              padding: "17px",
              background: "linear-gradient(135deg, #00d4aa, #00b4d8)",
              border: "none",
              borderRadius: 12,
              color: "#fff",
              fontSize: 16.5,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(0, 212, 170, 0.35)"
            }}
          >
            ✅ I've Paid — Confirm Order
          </button>
        </div>
      </ModalCard>
    </Overlay>
  );
}

// ─── Main Product Page ───────────────────────────────────────────────────────
export default function Product() {
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [hoveredCard, setHoveredCard] = React.useState(null);

  const [flowGame, setFlowGame] = React.useState(null);
  const [flowPkg, setFlowPkg] = React.useState(null);
  const [step, setStep] = React.useState(null);
  const [gameInfo, setGameInfo] = React.useState(null);

  const filtered = selectedCategory === "All" ? GAMES : GAMES.filter((g) => g.category === selectedCategory);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleBuy = (game, pkg) => {
    setFlowGame(game);
    setFlowPkg(pkg);
    setStep(isLoggedIn ? "gameId" : "auth");
  };

  const closeAll = () => {
    setStep(null);
    setFlowGame(null);
    setFlowPkg(null);
    setGameInfo(null);
  };

  return (
    <div style={{
      width: "100%", marginTop: 90,
      minHeight: "calc(100vh - 90px)",
      background: "linear-gradient(160deg, #0d1b2a 0%, #1b3e63 50%, #0d2235 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      padding: "40px 20px 80px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ display: "inline-block", background: "rgba(0,180,216,0.15)", border: "1px solid rgba(0,180,216,0.4)", borderRadius: 50, padding: "8px 24px", color: "#00d4ff", fontSize: 14, fontWeight: 700, letterSpacing: 2, marginBottom: 16 }}>
          ⚡ INSTANT GAME TOP-UP
        </div>
        <h1 style={{ color: "#fff", fontSize: "clamp(36px, 6vw, 58px)", fontWeight: 800, margin: "0 0 16px" }}>
          Top Up Your <span style={{ color: "#00b4d8" }}>Favorite Games</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 18 }}>Fast • Secure • Reliable</p>
      </div>

      {/* Category Filters */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 48 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              background: selectedCategory === cat ? "#00b4d8" : "rgba(255,255,255,0.07)",
              color: selectedCategory === cat ? "#fff" : "rgba(255,255,255,0.75)",
              border: selectedCategory === cat ? "none" : "1px solid rgba(255,255,255,0.15)",
              borderRadius: 50,
              padding: "10px 22px",
              fontSize: 14.5,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Game Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 26, maxWidth: 1280, margin: "0 auto" }}>
        {filtered.map((game) => (
          <div
            key={game.name}
            onMouseEnter={() => setHoveredCard(game.name)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: hoveredCard === game.name ? `2px solid ${game.color}66` : "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: 28,
              transition: "all 0.3s ease",
              transform: hoveredCard === game.name ? "translateY(-8px)" : "none",
              boxShadow: hoveredCard === game.name ? `0 20px 50px ${game.color}22` : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div style={{ fontSize: 48 }}>{game.icon}</div>
              <div>
                <div style={{ fontSize: 19, fontWeight: 700, color: "#fff" }}>{game.name}</div>
                <div style={{ color: game.color, fontSize: 13, fontWeight: 600 }}>{game.category}</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {game.packages.map((pkg, idx) => (
                <button
                  key={idx}
                  onClick={() => handleBuy(game, pkg)}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: `1px solid rgba(255,255,255,0.12)`,
                    borderRadius: 14,
                    padding: "14px 10px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${game.color}22`;
                    e.currentTarget.style.borderColor = `${game.color}88`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  }}
                >
                  <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.75)" }}>{pkg.label}</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: game.color, marginTop: 4 }}>{pkg.price}</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {step === "auth" && <AuthModal onClose={closeAll} onSuccess={() => setStep("gameId")} />}
      {step === "gameId" && flowGame && flowPkg && (
        <GameIdModal game={flowGame} pkg={flowPkg} onClose={closeAll} onConfirm={(info) => { setGameInfo(info); setStep("payment"); }} />
      )}
      {step === "payment" && flowGame && flowPkg && gameInfo && (
        <PaymentModal game={flowGame} pkg={flowPkg} gameInfo={gameInfo} onClose={closeAll} onSuccess={closeAll} />
      )}
    </div>
  );
}
