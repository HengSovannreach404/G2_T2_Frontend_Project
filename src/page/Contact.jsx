import React, { useState } from "react";

export default function Contact() {
  const [clickedBtn, setClickedBtn] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handleButtonClick = (btn) => {
    setClickedBtn(btn);
    setTimeout(() => setClickedBtn(""), 300);
  };

  const faqs = [
    { icon: "❓", q: "How fast is delivery?" },
    { icon: "🔐", q: "Do I need a password?" },
    { icon: "💳", q: "What payment methods?" },
    { icon: "💸", q: "What is the refund policy?" },
    { icon: "🛡", q: "Is my payment secure?" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --surface: #13131a;
          --surface2: #1c1c26;
          --accent: #ff4d6d;
          --text: #f0f0f5;
          --muted: #8888a0;
          --border: rgba(255,255,255,0.07);
        }

        html, body {
          width: 100%;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        .contact-page {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          width: 100vw;
          margin-top: 140px;
          overflow-x: hidden;
        }

        /* HERO */
        .c-hero {
          position: relative;
          padding: 80px 5% 60px;
          text-align: center;
          width: 100%;
          overflow: hidden;
        }
        .c-hero::before {
          content: '';
          position: absolute;
          top: -100px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(255,77,109,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .c-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }
        .c-tag {
          display: inline-block;
          background: rgba(255,77,109,0.15);
          color: var(--accent);
          border: 1px solid rgba(255,77,109,0.3);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.5px;
          margin-bottom: 24px;
        }
        .c-hero h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(40px, 6vw, 80px);
          font-weight: 800;
          line-height: 1.05;
          margin-bottom: 20px;
          background: linear-gradient(135deg, #fff 40%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .c-hero p {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
          margin: 0 auto 32px;
        }
        .c-features {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .c-features span {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 8px 18px;
          border-radius: 100px;
          font-size: 14px;
          color: var(--text);
        }

        /* CONTACT CARDS */
        .c-options {
          padding: 50px 5%;
          width: 100%;
        }
        .c-options h2 {
          font-family: 'Syne', sans-serif;
          font-size: 30px;
          font-weight: 700;
          margin-bottom: 28px;
          text-align: center;
        }
        .c-cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          width: 100%;
        }
        @media (max-width: 900px) {
          .c-cards { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 500px) {
          .c-cards { grid-template-columns: 1fr; }
        }
        .c-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 28px 20px;
          text-align: center;
          transition: border-color 0.2s, transform 0.2s;
        }
        .c-card:hover {
          border-color: rgba(255,77,109,0.4);
          transform: translateY(-4px);
        }
        .c-card .c-icon { font-size: 28px; margin-bottom: 12px; }
        .c-card h3 {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 6px;
        }
        .c-card p { font-size: 13px; color: var(--muted); }

        /* MAIN CONTENT */
        .c-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          width: 100%;
          padding: 20px 5% 80px;
        }
        @media (max-width: 720px) {
          .c-main { grid-template-columns: 1fr; }
        }

        /* FORM */
        .c-form-box {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 36px;
        }
        .c-form-box h3 {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 24px;
        }
        .c-form-box input,
        .c-form-box select,
        .c-form-box textarea {
          width: 100%;
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          padding: 12px 16px;
          margin-bottom: 14px;
          outline: none;
          transition: border-color 0.2s;
        }
        .c-form-box input:focus,
        .c-form-box select:focus,
        .c-form-box textarea:focus {
          border-color: rgba(255,77,109,0.5);
        }
        .c-form-box select option { background: var(--surface2); }
        .c-form-box textarea { resize: vertical; min-height: 120px; }
        .c-send-btn {
          width: 100%;
          background: linear-gradient(135deg, var(--accent), #c9304d);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 14px;
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: opacity 0.2s, transform 0.15s;
        }
        .c-send-btn:hover { opacity: 0.9; }
        .c-send-btn.clicked { transform: scale(0.97); opacity: 0.8; }

        /* FAQ */
        .c-faq-box {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .c-faq-box h3 {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .c-faq-item {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px 20px;
          font-size: 14px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          user-select: none;
        }
        .c-faq-item:hover { border-color: rgba(255,77,109,0.35); }
        .c-faq-item.open {
          background: var(--surface2);
          border-color: rgba(255,77,109,0.4);
        }
        .c-status-card {
          background: var(--surface);
          border: 1px solid rgba(0,200,100,0.25);
          border-radius: 12px;
          padding: 18px 20px;
          margin-top: 8px;
        }
        .c-status-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 4px;
        }
        .c-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #00c864;
          box-shadow: 0 0 6px #00c864;
          animation: cpulse 1.5s infinite;
        }
        @keyframes cpulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .c-status-card p { font-size: 13px; color: var(--muted); margin-top: 2px; }

        /* FOOTER */
        .c-footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 60px 5% 40px;
          text-align: center;
          width: 100%;
        }
        .c-footer h2 {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff, var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 40px;
        }
        .c-footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 32px;
          width: 100%;
          text-align: left;
        }
        .c-footer-grid h4 {
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 10px;
        }
        .c-footer-grid p { font-size: 14px; color: var(--text); line-height: 1.8; }
      `}</style>

      <div className="contact-page">

        {/* HERO */}
        <section className="c-hero">
          <div className="c-hero-inner">
            <span className="c-tag">🛠 WE'RE HERE TO HELP</span>
            <h1>Contact Us</h1>
            <p>
              Have questions about top-ups, payments, or our services?
              Our support team is ready to assist you 24/7.
            </p>
            <div className="c-features">
              <span>⚡️ Fast Response</span>
              <span>✔️ Trusted Support</span>
              <span>⏰ 24/7 Available</span>
            </div>
          </div>
        </section>

        {/* CONTACT CARDS */}
        <section className="c-options">
          <h2>Get in Touch</h2>
          <div className="c-cards">
            <div className="c-card">
              <div className="c-icon">📧</div>
              <h3>Email Support</h3>
              <p>support@runtopup.com</p>
            </div>
            <div className="c-card">
              <div className="c-icon">💬</div>
              <h3>Live Chat</h3>
              <p>Online 24/7</p>
            </div>
            <div className="c-card">
              <div className="c-icon">🎮</div>
              <h3>Discord</h3>
              <p>discord.gg/runtopup</p>
            </div>
            <div className="c-card">
              <div className="c-icon">📞</div>
              <h3>Phone</h3>
              <p>+1 (800) 123-TOPUP</p>
            </div>
          </div>
        </section>

        {/* FORM + FAQ */}
        <section className="c-main">
          <div className="c-form-box">
            <h3>Send Us a Message</h3>
            <input placeholder="👤 Your Name" />
            <input placeholder="✉️ Your Email" />
            <select>
              <option>Select Subject</option>
              <option>Payment Issue</option>
              <option>Account Problem</option>
              <option>General Inquiry</option>
            </select>
            <textarea placeholder="💬 Your Message"></textarea>
            <button
              className={`c-send-btn ${clickedBtn === "send" ? "clicked" : ""}`}
              onClick={() => handleButtonClick("send")}
            >
              🚀 Send Message
            </button>
          </div>

          <div className="c-faq-box">
            <h3>FAQs</h3>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`c-faq-item ${openFaq === i ? "open" : ""}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                {faq.icon} {faq.q}
              </div>
            ))}
            <div className="c-status-card">
              <div className="c-status-row">
                <span className="c-dot"></span>
                Support Status: Online
              </div>
              <p>Average response time: 2 minutes</p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="c-footer">
          <h2>RunTopup</h2>
          <div className="c-footer-grid">
            <div>
              <h4>Run Topup</h4>
              <p>Fast, secure game top-ups</p>
            </div>
            <div>
              <h4>Featured Games</h4>
              <p>Battle Royale</p>
            </div>
            <div>
              <h4>Support</h4>
              <p>❓ FAQ</p>
            </div>
            <div>
              <h4>Legal</h4>
              <p>Privacy Policy</p>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}