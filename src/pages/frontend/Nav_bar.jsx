import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Nav_bar() {
  const [active, setActive] = React.useState("Home");
  const [search, setSearch] = React.useState("");
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = React.useState(false);

  // ✅ USER STATE
  const [user, setUser] = React.useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Highlight active link based on current route
  React.useEffect(() => {
    const currentPath = location.pathname;
    if (currentPath === "/") setActive("Home");
    else if (currentPath.includes("product")) setActive("Product");
    else if (currentPath.includes("about")) setActive("About");
    else if (currentPath.includes("contact")) setActive("Contact");
  }, [location.pathname]);

  // Handle window resize for mobile view
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Listen for user login changes
  React.useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("currentUser");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };
    loadUser();
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    // trigger update
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  const navLinks = ["Home", "Product", "About", "Contact"];

  const handleNavClick = (link) => {
    setActive(link);
    setMenuOpen(false);
    navigate(link === "Home" ? "/" : "/" + link.toLowerCase());
  };

  // Reusable button styles
  const buttonStyle = {
    background: "#00b4d8",
    color: "#fff",
    border: "none",
    padding: "10px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const outlineButtonStyle = {
    ...buttonStyle,
    background: "transparent",
    border: "2px solid #00b4d8",
    color: "#00b4d8",
  };

  return (
    <div style={{ margin: 0, padding: 0, width: "100%", overflowX: "hidden" }}>
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 5%", background: "rgba(27, 62, 99, 0.95)", backdropFilter: "blur(10px)",
        position: "fixed", top: 0, left: 0, right: 0, height: 90, zIndex: 1000,
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
      }}>
        {/* Logo */}
        <span style={{ color: "white", fontWeight: 800, fontSize: 26, cursor: "pointer" }} onClick={() => navigate("/")}>
          Run <span style={{ color: "#00b4d8" }}>Topup</span>
        </span>

        {/* DESKTOP */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            {/* NAV LINKS */}
            {navLinks.map((link) => (
              <span key={link} onClick={() => handleNavClick(link)}
                style={{ 
                  color: active === link ? "#00b4d8" : "#fff", 
                  cursor: "pointer", 
                  fontSize: "16px",
                  fontWeight: active === link ? "700" : "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => { if (active !== link) e.target.style.color = "#00b4d8"; }}
                onMouseLeave={(e) => { if (active !== link) e.target.style.color = "#fff"; }}
              >
                {link}
              </span>
            ))}

            {/* LOGIN / USER SWITCH */}
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                <span style={{ color: "#fff", fontWeight: "bold", background: "rgba(255,255,255,0.1)", padding: "10px 18px", borderRadius: "20px" }}>
                  👤 {user.fullname || user.username || user.email}
                </span>

                {user.role === 'admin' && (
                  <button onClick={() => navigate('/admin')}
                    style={{ ...buttonStyle, background: "#10b981", padding: "10px 20px" }}
                    onMouseEnter={(e) => e.target.style.background = "#059669"}
                    onMouseLeave={(e) => e.target.style.background = "#10b981"}
                  >
                    Dashboard
                  </button>
                )}

                <button onClick={handleLogout}
                  style={{ ...buttonStyle, background: "#ef476f", padding: "10px 20px" }}
                  onMouseEnter={(e) => e.target.style.background = "#d90429"}
                  onMouseLeave={(e) => e.target.style.background = "#ef476f"}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => navigate("/login")}
                  style={outlineButtonStyle}
                  onMouseEnter={(e) => { e.target.style.background = "#00b4d8"; e.target.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#00b4d8"; }}
                >
                  Login
                </button>
                <button onClick={() => navigate("/register")}
                  style={buttonStyle}
                  onMouseEnter={(e) => { e.target.style.background = "#0096c7"; e.target.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.target.style.background = "#00b4d8"; e.target.style.transform = "translateY(0)"; }}
                >
                  Register
                </button>
              </div>
            )}
          </div>
        )}

        {/* MOBILE MENU BUTTON */}
        {isMobile && (
          <div onClick={() => setMenuOpen(true)} style={{ cursor: "pointer", fontSize: "28px", color: "white" }}>
            ☰
          </div>
        )}
      </nav>

      {/* MOBILE DRAWER */}
      {isMobile && (
        <>
          {/* Backdrop overlay */}
          {menuOpen && (
            <div 
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1001, backdropFilter: "blur(2px)" }}
              onClick={() => setMenuOpen(false)}
            />
          )}
          
          {/* Drawer Menu */}
          <div style={{ 
            position: "fixed", right: 0, top: 0, width: 280, height: "100vh", 
            background: "#1b3e63", padding: "30px 24px", zIndex: 1002,
            transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "-8px 0 20px rgba(0,0,0,0.4)",
            display: "flex", flexDirection: "column"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: 24 }}>
                Menu
              </span>
              <span onClick={() => setMenuOpen(false)} style={{ color: "white", fontSize: 24, cursor: "pointer", padding: 5 }}>
                ✕
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
              {navLinks.map((link) => (
                <div key={link} onClick={() => handleNavClick(link)} 
                  style={{ 
                    color: active === link ? "#00b4d8" : "#fff", 
                    fontSize: "18px",
                    fontWeight: active === link ? "800" : "500",
                    padding: "12px 10px",
                    borderRadius: "8px",
                    background: active === link ? "rgba(0, 180, 216, 0.1)" : "transparent",
                    transition: "all 0.2s"
                  }}
                >
                  {link}
                </div>
              ))}
            </div>

            <div style={{ marginTop: "auto", marginBottom: 30, display: "flex", flexDirection: "column", gap: 15 }}>
              <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginBottom: 10 }}></div>
              {user ? (
                <>
                  <div style={{ color: "#fff", padding: "14px", background: "rgba(255,255,255,0.1)", borderRadius: 8, textAlign: "center", fontWeight: "bold" }}>
                    👤 {user.fullname || user.username || user.email}
                  </div>

                  {user.role === 'admin' && (
                     <button onClick={() => { setMenuOpen(false); navigate("/admin"); }} style={{ ...buttonStyle, background: "#10b981", width: "100%" }}>
                       Dashboard
                     </button>
                  )}

                  <button onClick={handleLogout} style={{ ...buttonStyle, background: "#ef476f", width: "100%" }}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => { setMenuOpen(false); navigate("/login"); }} style={{ ...outlineButtonStyle, width: "100%" }}>
                    Login
                  </button>
                  <button onClick={() => { setMenuOpen(false); navigate("/register"); }} style={{ ...buttonStyle, width: "100%" }}>
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}