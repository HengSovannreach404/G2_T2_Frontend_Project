import React from "react";

export default function About() {
  const stats = [
    { label: "Happy Gamers", value: "250K+" },
    { label: "Games Supported", value: "50+" },
    { label: "Transactions", value: "1M+" },
    { label: "Uptime", value: "99.9%" },
  ];

  const values = [
    { icon: "⚡", title: "Lightning Fast", desc: "Our automated systems ensure your top-ups arrive in seconds, getting you back to the game without delay." },
    { icon: "🛡️", title: "Secure Data", desc: "Bank-grade encryption protects your payment and personal info. We never compromise on your security." },
    { icon: "💎", title: "Best Value", desc: "We offer the most competitive rates, exclusive deals, and regular promotions for our loyal users." },
    { icon: "🤝", title: "Customer First", desc: "Our 24/7 dedicated support team is always ready and eager to tackle your problems at any time." },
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
          --accent: #00b4d8;
          --accent-dark: #0077b6;
          --accent-light: #48cae4;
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

        .about-page {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          width: 100vw;
          margin-top: 90px;
          overflow-x: hidden;
        }

        /* HERO SECTION */
        .a-hero {
          position: relative;
          padding: 100px 5% 80px;
          text-align: center;
          width: 100%;
          overflow: hidden;
        }
        .a-hero::before {
          content: '';
          position: absolute;
          top: -100px; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 800px;
          background: radial-gradient(circle, rgba(0, 180, 216, 0.12) 0%, transparent 60%);
          pointer-events: none;
        }
        .a-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }
        .a-tag {
          display: inline-block;
          background: rgba(0, 180, 216, 0.15);
          color: var(--accent-light);
          border: 1px solid rgba(0, 180, 216, 0.3);
          padding: 8px 20px;
          border-radius: 100px;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }
        .a-hero h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(40px, 6vw, 72px);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          background: linear-gradient(135deg, #ffffff 30%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .a-hero p {
          color: var(--muted);
          font-size: 18px;
          line-height: 1.8;
          margin: 0 auto;
          max-width: 600px;
        }

        /* STATS SECTION */
        .a-stats-container {
          padding: 20px 5% 80px;
          width: 100%;
        }
        .a-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          background: linear-gradient(180deg, var(--surface) 0%, rgba(19,19,26,0.4) 100%);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          position: relative;
          backdrop-filter: blur(10px);
        }
        @media (max-width: 900px) {
          .a-stats { grid-template-columns: repeat(2, 1fr); padding: 30px; }
        }
        @media (max-width: 500px) {
          .a-stats { grid-template-columns: 1fr; }
        }
        .a-stat-item {
          text-align: center;
          padding: 10px;
        }
        .a-stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 42px;
          font-weight: 800;
          color: var(--accent-light);
          margin-bottom: 8px;
          text-shadow: 0 0 20px rgba(0, 180, 216, 0.4);
        }
        .a-stat-label {
          color: var(--text);
          font-weight: 500;
          font-size: 15px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        /* MISSION & VISION */
        .a-mission {
          padding: 60px 5%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        @media (max-width: 900px) {
          .a-mission { grid-template-columns: 1fr; gap: 40px; }
        }
        .a-mission-image {
          width: 100%;
          border-radius: 24px;
          object-fit: cover;
          height: 100%;
          min-height: 350px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          border: 1px solid var(--border);
          background: url('https://media.rawg.io/media/games/456/456dea5e1c7e3cd07060c14e96612001.jpg') center/cover;
        }
        .a-mission-content h2 {
          font-family: 'Syne', sans-serif;
          font-size: 40px;
          font-weight: 800;
          margin-bottom: 24px;
          color: #fff;
        }
        .a-mission-content p {
          color: var(--muted);
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 24px;
        }

        /* VALUES */
        .a-values {
          padding: 80px 5% 100px;
        }
        .a-values-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .a-values-header h2 {
          font-family: 'Syne', sans-serif;
          font-size: 38px;
          font-weight: 800;
          color: #fff;
        }
        .a-values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .a-values-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .a-values-grid { grid-template-columns: 1fr; }
        }
        .a-value-card {
          background: var(--surface2);
          border: 1px solid var(--border);
          padding: 32px 24px;
          border-radius: 20px;
          transition: all 0.3s ease;
        }
        .a-value-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 180, 216, 0.4);
          background: linear-gradient(180deg, var(--surface2), var(--surface));
          box-shadow: 0 10px 30px rgba(0, 180, 216, 0.1);
        }
        .a-value-icon {
          font-size: 36px;
          margin-bottom: 20px;
          background: rgba(255,255,255,0.05);
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
        }
        .a-value-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 12px;
        }
        .a-value-desc {
          color: var(--muted);
          font-size: 15px;
          line-height: 1.6;
        }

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

      <div className="about-page">
        {/* HERO */}
        <section className="a-hero">
          <div className="a-hero-inner">
            <span className="a-tag">Empowering Gamers Worldwide</span>
            <h1>Who We Are</h1>
            <p>
              Run Topup is the leading platform for seamless and instantaneous gaming recharges. We were built by gamers, for gamers—our mission is to bridge the gap between you and your next adventure.
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="a-stats-container">
          <div className="a-stats">
            {stats.map((stat, i) => (
              <div key={i} className="a-stat-item">
                <div className="a-stat-value">{stat.value}</div>
                <div className="a-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* MISSION */}
        <section className="a-mission">
          <div className="a-mission-content">
            <h2>Our Mission & Vision</h2>
            <p>
              At Run Topup, our goal is simple: eliminate the friction in digital game purchases. We believe that gaming should be accessible, immersive, and free of unnecessary interruptions.
            </p>
            <p>
              Since our inception, we have strived to integrate with top publishers to deliver in-game credits faster than anyone else in the market. Whether you're climbing the ranks in a MOBA, gearing up in an MMO, or grabbing that exclusive limited-time skin, we exist to make sure your journey is never delayed.
            </p>
          </div>
          <div className="a-mission-image"></div>
        </section>

        {/* CORE VALUES */}
        <section className="a-values">
          <div className="a-values-header">
            <h2>Why Choose Run Topup?</h2>
          </div>
          <div className="a-values-grid">
            {values.map((val, i) => (
              <div key={i} className="a-value-card">
                <div className="a-value-icon">{val.icon}</div>
                <h3 className="a-value-title">{val.title}</h3>
                <p className="a-value-desc">{val.desc}</p>
              </div>
            ))}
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