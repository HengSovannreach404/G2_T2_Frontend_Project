import React from "react";
import { useNavigate } from "react-router-dom";

export default function Nav_bar() {
  const [active, setActive] = React.useState("Home");
  const [search, setSearch] = React.useState("");
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const GAMES = [
    { name: "PUBG mobile", icon: "🪖" },
    { name: "Valorant", icon: "🎯" },
    { name: "Free Fire", icon: "🔥" },
    { name: "Call of Duty", icon: "🎖️" },
    { name: "Genshin Impact", icon: "⚔️" },
    { name: "League of Legends", icon: "🛡️" },
    { name: "Minecraft", icon: "⛏️" },
    { name: "Fortnite", icon: "🏗️" },
    { name: "Apex Legends", icon: "🚀" },
    { name: "Mobile Legends", icon: "👾" }
  ];

  const filteredGames = GAMES.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleNavClick = (link) => {
    setActive(link);
    setMenuOpen(false);
    navigate(link === "Home" ? "/" : "/" + link.toLowerCase());
  };

  return (
    <div style={{ margin: 0, padding: 0, width: "100%", overflowX: "hidden", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 36px", background: "#1b3e63",
        borderBottom: "1px solid rgba(0,180,216,0.15)", gap: "20px",
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
        boxSizing: "border-box", width: "100%", height: 140, flexWrap: "wrap",
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <svg width="40" height="40" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="12" />
            <path d="M10 9l9 5-9 5V9z" fill="#00b4d8" />
          </svg>
          <span style={{ color: "white", fontWeight: 1000, fontSize: 28 }}>
            Run <span style={{ color: "#00b4d8" }}>Topup</span>
          </span>
        </div>

        {/* Mobile: Search + Hamburger */}
        {isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", backgroundColor: "#1e1e1e", borderRadius: "8px", padding: "8px 12px", width: "180px" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="#aaa" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "6px", flexShrink: 0 }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  onFocus={() => setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  placeholder="Search games..."
                  style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: "13px" }} />
              </div>
              {showSuggestions && search && filteredGames.length > 0 && (
                <div style={{ position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: "#1e1e1e", borderRadius: "0 0 8px 8px", border: "1px solid #333", zIndex: 10000, overflow: "hidden" }}>
                  {filteredGames.map((game, index) => (
                    <div key={index} onMouseDown={() => { setSearch(game.name); setShowSuggestions(false); }}
                      style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", cursor: "pointer" }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#2a2a2a"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                      <span style={{ fontSize: "16px" }}>{game.icon}</span>
                      <div style={{ color: "#fff", fontSize: "12px", fontWeight: 500 }}>{game.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div onClick={() => setMenuOpen(!menuOpen)} style={{ cursor: "pointer" }}>
              <div style={{ width: 25, height: 3, background: "#fff", margin: "5px 0" }} />
              <div style={{ width: 25, height: 3, background: "#fff", margin: "5px 0" }} />
              <div style={{ width: 25, height: 3, background: "#fff", margin: "5px 0" }} />
            </div>
          </div>
        )}

        {/* Desktop */}
        {!isMobile && (
          <>
            <div style={{ display: "flex", gap: "20px", alignItems: "center", height: "20px" }}>
              {["Home", "Product", "About", "Contact"].map((link) => (
                <span key={link} onClick={() => handleNavClick(link)}
                  style={{ cursor: "pointer", fontSize: 20, fontWeight: active === link ? 700 : 500, color: active === link ? "#ffffff" : "rgba(255,255,255,0.6)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.target.style.color = "#ffffff")}
                  onMouseLeave={(e) => (e.target.style.color = active === link ? "#2698c9" : "rgba(255,255,255,0.6)")}>
                  {link}
                </span>
              ))}
            </div>

            <div style={{ position: "relative", width: "400px" }}>
              <div style={{ display: "flex", alignItems: "center", backgroundColor: "#1e1e1e", borderRadius: "8px", padding: "12px 16px", width: "100%" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="#aaa" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "8px", flexShrink: 0 }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  onFocus={() => setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  placeholder="Search games..."
                  style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: "17px" }} />
              </div>
              {showSuggestions && search && filteredGames.length > 0 && (
                <div style={{ position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: "#1e1e1e", borderRadius: "0 0 8px 8px", border: "1px solid #333", zIndex: 1000, overflow: "hidden" }}>
                  {filteredGames.map((game, index) => (
                    <div key={index} onMouseDown={() => { setSearch(game.name); setShowSuggestions(false); }}
                      style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", cursor: "pointer" }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#2a2a2a"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                      <span style={{ fontSize: "18px" }}>{game.icon}</span>
                      <div>
                        <div style={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>{game.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", gap: 30 }}>
              <button onClick={() => navigate("/register")} style={{ backgroundColor: "#00b4d8", color: "#fff", border: "none", borderRadius: "8px", padding: "14px 30px", fontSize: "17px", cursor: "pointer", transition: "background 0.2s, transform 0.15s" }}
                onMouseEnter={(e) => { e.target.style.background = "#2698c9"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.target.style.background = "#00b4d8"; e.target.style.transform = "translateY(0)"; }}>
                Register
              </button>
              <button onClick={() => navigate("/login")} style={{ backgroundColor: "#00b4d8", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer", transition: "border-color 0.2s, transform 0.15s" }}
                onMouseEnter={(e) => { e.target.style.background = "#2698c9"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.target.style.background = "#00b4d8"; e.target.style.transform = "translateY(0)"; }}>
                Login
              </button>
            </div>
          </>
        )}
      </nav>

      {/* Mobile Drawer */}
      {isMobile && menuOpen && (
        <>
          <div onClick={() => setMenuOpen(false)} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9998 }} />
          <div style={{ position: "fixed", top: 0, right: 0, width: "220px", height: "100vh", backgroundColor: "#1b3e63", zIndex: 9999, display: "flex", flexDirection: "column", padding: "30px 20px", gap: "24px", boxSizing: "border-box", boxShadow: "-4px 0 20px rgba(0,0,0,0.4)" }}>
            <div onClick={() => setMenuOpen(false)} style={{ cursor: "pointer", alignSelf: "flex-end", color: "#fff", fontSize: 22 }}>✕</div>
            {["Home", "Product", "About", "Contact"].map((link) => (
              <span key={link} onClick={() => handleNavClick(link)}
                style={{ cursor: "pointer", fontSize: 18, fontWeight: active === link ? 700 : 500, color: active === link ? "#ffffff" : "rgba(255,255,255,0.6)", transition: "color 0.2s", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" }}>
                {link}
              </span>
            ))}
            {/* ✅ Fixed: use navigate instead of alert */}
            <button onClick={() => { setMenuOpen(false); navigate("/register"); }} style={{ background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}>Register</button>
            <button onClick={() => { setMenuOpen(false); navigate("/login"); }} style={{ background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}>Login</button>
          </div>
        </>
      )}
    </div>
  );
}