import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav_bar from "./page/Nav_bar";
import About from "./page/About";
import Contact from "./page/Contact";
import Register from "./page/register";
import Login from "./page/login";

function Product() { return <div style={{ padding: 40, marginTop: 140 }}>Product Page</div>; }

function HomePage() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ marginTop: 140, width: "100vw", height: "calc(100vh - 140px)", backgroundImage: "url('/homepage_bg.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
      <div style={{ height: "5px" }}></div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 80, marginBottom: 10, marginLeft: 50, paddingLeft: "10%", width: "80%", height: 50, backgroundColor: "rgba(61, 227, 227, 0.5)", color: "rgba(27, 215, 33, 0.9)", fontSize: 24, borderRadius: 50 }}>@FATEST DELIVEERTY ONLINE</div>
      <h1 style={{ marginLeft: 50, paddingLeft: "10%", width: "80%", fontSize: isMobile ? 38 : 88, color: "#fff", textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}>
        Instant Gaming <span style={{ color: "rgb(59, 155, 194)" }}>Top-Up</span> & Recharges
      </h1>
      <p style={{ marginLeft: 30, paddingLeft: "10%", width: "80%", fontSize: isMobile ? 16 : 25, color: "rgba(255,255,255,0.8)", textShadow: "1px 1px 4px rgba(0,0,0,0.5)" }}>
        Get your game top-ups and recharges done instantly with our fast and reliable service.
      </p>
      <div style={{ display: "flex", flexDirection: "row", marginTop: 100 }}>
        <button onClick={() => alert("Call to Action button clicked")} style={{ marginLeft: 30, paddingLeft: "10%", width: "20%", backgroundColor: "#00b4d8", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}>
          Top up Now
        </button>
        <button onClick={() => alert("Learn More button clicked")} style={{ marginLeft: 30, paddingLeft: "10%", width: "20%", backgroundColor: "#00b4d8", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}>
          View Offers
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "row", marginTop: 100, padding: 20, color: "#fff", justifyContent: "space-between", gap: 20 }}>
        <div style={{ backgroundColor: "rgb(31, 78, 88)", padding: 20, borderRadius: 12, flex: 1 }}>
          <span style={{ fontSize: "32px" }}>⚡</span>
          <div style={{ fontSize: "30px", fontWeight: 700, margin: "12px 0 8px" }}>Instant Delivery</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "18px", lineHeight: "1.6" }}>Your game credits are delivered to your account within seconds after payment.</div>
        </div>
        <div style={{ backgroundColor: "rgb(31, 78, 88)", padding: 20, borderRadius: 12, flex: 1 }}>
          <span style={{ fontSize: "32px" }}>🔒</span>
          <div style={{ fontSize: "30px", fontWeight: 700, margin: "12px 0 8px" }}>Secure Payment</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "18px", lineHeight: "1.6" }}>We use bank-grade encryption to ensure your transactions are 100% safe.</div>
        </div>
        <div style={{ backgroundColor: "rgb(31, 78, 88)", padding: 20, borderRadius: 12, flex: 1 }}>
          <span style={{ fontSize: "32px" }}>🕐</span>
          <div style={{ fontSize: "30px", fontWeight: 700, margin: "12px 0 8px" }}>24/7 Support</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "18px", lineHeight: "1.6" }}>Our dedicated support team is always here to help you with any issues.</div>
          <button onClick={() => window.open("https://t.me/Singmeavthebest", "_blank")} style={{ background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "14px 30px", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}
            onMouseEnter={(e) => { e.target.style.background = "#2698c9"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.target.style.background = "#451d8b"; e.target.style.transform = "translateY(0)"; }}>
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav_bar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}



