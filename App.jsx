import { useState, useEffect } from 'react'

const features = [
  {
    icon: '⬆',
    title: 'Asset Lifecycle Tracking',
    desc: 'Monitor every lift asset from installation to decommission with full audit trails, inspection logs, and compliance documentation in one place.',
  },
  {
    icon: '🔗',
    title: 'Marketplace Connector',
    desc: 'Instantly connect facility owners with certified lift maintenance providers. Compare quotes, verify credentials, and book services seamlessly.',
  },
  {
    icon: '📋',
    title: 'Compliance & Certification',
    desc: 'Stay ahead of regulatory requirements with automated reminders, digital certificate management, and jurisdiction-specific compliance checklists.',
  },
  {
    icon: '📊',
    title: 'Predictive Maintenance',
    desc: 'Leverage usage data and service history to predict failures before they happen, reducing downtime and costly emergency call-outs.',
  },
  {
    icon: '🏢',
    title: 'Multi-Site Portfolio',
    desc: 'Manage hundreds of lifts across multiple buildings and locations from a single dashboard. Ideal for large facility operators and REITs.',
  },
  {
    icon: '🛠',
    title: 'Contractor Management',
    desc: 'Vet, onboard, and manage your preferred maintenance partners. Track job history, performance ratings, and invoice all from one portal.',
  },
]

const stats = [
  { value: '12,000+', label: 'Lifts Managed' },
  { value: '850+', label: 'Certified Contractors' },
  { value: '99.4%', label: 'Uptime Achieved' },
  { value: '40%', label: 'Cost Reduction' },
]

export default function App() {
  const [visible, setVisible] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormSent(true)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --steel: #0d1117;
          --steel-mid: #161c26;
          --steel-light: #1e2738;
          --gold: #c9922a;
          --gold-light: #e8b84b;
          --gold-glow: rgba(201,146,42,0.18);
          --cream: #f2ede6;
          --muted: #8a94a8;
          --border: rgba(201,146,42,0.22);
        }

        body {
          background: var(--steel);
          color: var(--cream);
          font-family: 'DM Sans', sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* ── NAV ── */
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.2rem 4rem;
          background: rgba(13,17,23,0.85);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.7rem;
        }
        .nav-logo-icon {
          width: 34px; height: 34px;
          background: var(--gold);
          border-radius: 6px;
          display: grid;
          place-items: center;
          font-size: 1rem;
        }
        .nav-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          color: var(--cream);
        }
        .nav-logo-text span { color: var(--gold); }
        .nav-links {
          display: flex;
          gap: 2.5rem;
          list-style: none;
        }
        .nav-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 400;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--cream); }
        .nav-cta {
          background: var(--gold);
          color: var(--steel);
          border: none;
          padding: 0.6rem 1.4rem;
          border-radius: 6px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .nav-cta:hover { background: var(--gold-light); transform: translateY(-1px); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 8rem 4rem 4rem;
          gap: 4rem;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 60% at 70% 40%, rgba(201,146,42,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 40% 80% at 90% 60%, rgba(201,146,42,0.04) 0%, transparent 60%);
          pointer-events: none;
        }

        /* vertical shaft lines */
        .shaft-lines {
          position: absolute;
          right: 0; top: 0; bottom: 0;
          width: 50%;
          pointer-events: none;
          overflow: hidden;
        }
        .shaft-line {
          position: absolute;
          top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, transparent 0%, var(--border) 30%, var(--border) 70%, transparent 100%);
          animation: shaftPulse 4s ease-in-out infinite;
        }
        .shaft-line:nth-child(1) { left: 15%; animation-delay: 0s; }
        .shaft-line:nth-child(2) { left: 35%; animation-delay: 1.2s; opacity: 0.5; }
        .shaft-line:nth-child(3) { left: 60%; animation-delay: 0.6s; opacity: 0.3; }
        .shaft-line:nth-child(4) { left: 80%; animation-delay: 1.8s; opacity: 0.6; }

        .cabin {
          position: absolute;
          width: 6px;
          height: 40px;
          border-radius: 3px;
          background: linear-gradient(to bottom, var(--gold-light), var(--gold));
          box-shadow: 0 0 16px var(--gold-glow);
          animation: cabinRise 6s ease-in-out infinite;
        }
        .cabin:nth-child(5) { left: calc(15% - 3px); animation-delay: 0s; }
        .cabin:nth-child(6) { left: calc(80% - 3px); animation-delay: 3s; }

        @keyframes shaftPulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.6; }
        }
        @keyframes cabinRise {
          0% { bottom: -50px; opacity: 0; }
          10% { opacity: 1; }
          85% { opacity: 1; }
          100% { bottom: 110%; opacity: 0; }
        }

        /* ── HERO CONTENT ── */
        .hero-content {
          position: relative;
          z-index: 2;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .hero-content.in { opacity: 1; transform: translateY(0); }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 500;
          margin-bottom: 1.5rem;
        }
        .eyebrow::before {
          content: '';
          display: block;
          width: 28px; height: 1px;
          background: var(--gold);
        }

        h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.6rem, 5vw, 4.2rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.01em;
          margin-bottom: 1.5rem;
          color: var(--cream);
        }
        h1 em {
          font-style: italic;
          color: var(--gold);
        }

        .hero-desc {
          font-size: 1.05rem;
          color: var(--muted);
          max-width: 480px;
          margin-bottom: 2.5rem;
          font-weight: 300;
          line-height: 1.75;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .btn-primary {
          background: var(--gold);
          color: var(--steel);
          border: none;
          padding: 0.9rem 2rem;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.04em;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 24px rgba(201,146,42,0.3);
        }
        .btn-primary:hover {
          background: var(--gold-light);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(201,146,42,0.45);
        }
        .btn-secondary {
          background: transparent;
          color: var(--cream);
          border: 1px solid var(--border);
          padding: 0.9rem 2rem;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 400;
          cursor: pointer;
          letter-spacing: 0.04em;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-secondary:hover {
          border-color: var(--gold);
          color: var(--gold-light);
        }

        /* ── HERO VISUAL ── */
        .hero-visual {
          position: relative;
          z-index: 2;
          opacity: 0;
          transform: translateX(28px);
          transition: opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s;
        }
        .hero-visual.in { opacity: 1; transform: translateX(0); }

        .dashboard-card {
          background: var(--steel-mid);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }
        .dashboard-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--gold), var(--gold-light), transparent);
        }
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }
        .card-title {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--muted);
        }
        .status-badge {
          background: rgba(40,200,100,0.12);
          color: #4ade80;
          border: 1px solid rgba(74,222,128,0.2);
          padding: 0.2rem 0.7rem;
          border-radius: 100px;
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .lift-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .lift-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.8rem 1rem;
          background: var(--steel-light);
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.04);
        }
        .lift-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .lift-dot.green { background: #4ade80; box-shadow: 0 0 8px rgba(74,222,128,0.5); }
        .lift-dot.amber { background: var(--gold); box-shadow: 0 0 8px var(--gold-glow); animation: pulse 2s infinite; }
        .lift-dot.red   { background: #f87171; box-shadow: 0 0 8px rgba(248,113,113,0.5); }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

        .lift-info { flex: 1; }
        .lift-name { font-size: 0.85rem; font-weight: 500; color: var(--cream); }
        .lift-sub  { font-size: 0.72rem; color: var(--muted); margin-top: 1px; }
        .lift-status { font-size: 0.72rem; color: var(--muted); text-align: right; }

        .card-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        .mini-stat {
          background: var(--steel-light);
          border-radius: 8px;
          padding: 0.8rem 1rem;
          border: 1px solid rgba(255,255,255,0.04);
        }
        .mini-stat-val {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--gold-light);
        }
        .mini-stat-lbl {
          font-size: 0.7rem;
          color: var(--muted);
          margin-top: 2px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* ── STATS BAR ── */
        .stats-bar {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 2.5rem 4rem;
          background: var(--steel-mid);
        }
        .stat-item {
          text-align: center;
          padding: 0 1rem;
          border-right: 1px solid var(--border);
        }
        .stat-item:last-child { border-right: none; }
        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 900;
          color: var(--gold-light);
          letter-spacing: -0.02em;
        }
        .stat-label {
          font-size: 0.78rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 0.3rem;
        }

        /* ── FEATURES ── */
        .features {
          padding: 6rem 4rem;
          max-width: 1280px;
          margin: 0 auto;
        }
        .section-eyebrow {
          text-align: center;
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 500;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
        }
        .section-eyebrow::before,
        .section-eyebrow::after {
          content: '';
          display: block;
          width: 40px; height: 1px;
          background: var(--gold);
          opacity: 0.5;
        }
        .section-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 900;
          text-align: center;
          margin-bottom: 1rem;
          color: var(--cream);
        }
        .section-sub {
          text-align: center;
          color: var(--muted);
          max-width: 560px;
          margin: 0 auto 4rem;
          font-weight: 300;
          line-height: 1.75;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .feature-card {
          background: var(--steel-mid);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px;
          padding: 2rem;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
          position: relative;
          overflow: hidden;
        }
        .feature-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 60% 60% at 50% 0%, var(--gold-glow), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s;
        }
        .feature-card:hover {
          border-color: var(--border);
          transform: translateY(-4px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        }
        .feature-card:hover::after { opacity: 1; }

        .feature-icon {
          width: 48px; height: 48px;
          background: var(--steel-light);
          border: 1px solid var(--border);
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 1.3rem;
          margin-bottom: 1.2rem;
          position: relative;
          z-index: 1;
        }
        .feature-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 0.6rem;
          position: relative;
          z-index: 1;
        }
        .feature-desc {
          font-size: 0.875rem;
          color: var(--muted);
          line-height: 1.7;
          font-weight: 300;
          position: relative;
          z-index: 1;
        }

        /* ── CTA SECTION ── */
        .cta-section {
          margin: 0 4rem 6rem;
          background: var(--steel-mid);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 5rem 4rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 70% at 50% 50%, rgba(201,146,42,0.08), transparent 70%);
          pointer-events: none;
        }
        .cta-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 900;
          margin-bottom: 1rem;
          position: relative;
        }
        .cta-section p {
          color: var(--muted);
          max-width: 520px;
          margin: 0 auto 2.5rem;
          font-weight: 300;
          line-height: 1.75;
          position: relative;
        }

        /* ── FOOTER ── */
        footer {
          border-top: 1px solid var(--border);
          padding: 2rem 4rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--muted);
          font-size: 0.8rem;
        }

        /* ── MODAL ── */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: grid;
          place-items: center;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        .modal {
          background: var(--steel-mid);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2.5rem;
          width: 100%;
          max-width: 480px;
          position: relative;
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .modal-close {
          position: absolute;
          top: 1rem; right: 1rem;
          background: none;
          border: none;
          color: var(--muted);
          font-size: 1.4rem;
          cursor: pointer;
          line-height: 1;
          transition: color 0.2s;
        }
        .modal-close:hover { color: var(--cream); }
        .modal h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 0.4rem;
        }
        .modal p { color: var(--muted); font-size: 0.875rem; margin-bottom: 1.8rem; }
        .form-group { margin-bottom: 1.2rem; }
        .form-group label {
          display: block;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--muted);
          margin-bottom: 0.4rem;
        }
        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          background: var(--steel-light);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          color: var(--cream);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          padding: 0.7rem 1rem;
          outline: none;
          transition: border-color 0.2s;
          -webkit-appearance: none;
        }
        .form-group select { cursor: pointer; }
        .form-group textarea { resize: vertical; min-height: 90px; }
        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus { border-color: var(--gold); }
        .form-group input::placeholder,
        .form-group textarea::placeholder { color: rgba(138,148,168,0.5); }
        .form-submit {
          width: 100%;
          background: var(--gold);
          color: var(--steel);
          border: none;
          padding: 0.9rem;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.04em;
          margin-top: 0.5rem;
          transition: background 0.2s;
        }
        .form-submit:hover { background: var(--gold-light); }
        .success-msg {
          text-align: center;
          padding: 2rem 0;
        }
        .success-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .success-msg h4 {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }
        .success-msg p { font-size: 0.875rem; }

        @media (max-width: 900px) {
          nav { padding: 1rem 1.5rem; }
          .nav-links { display: none; }
          .hero { grid-template-columns: 1fr; padding: 7rem 1.5rem 3rem; }
          .hero-visual { display: none; }
          .stats-bar { grid-template-columns: repeat(2,1fr); padding: 2rem 1.5rem; gap: 1.5rem; }
          .stat-item { border-right: none; }
          .features { padding: 4rem 1.5rem; }
          .features-grid { grid-template-columns: 1fr; }
          .cta-section { margin: 0 1.5rem 4rem; padding: 3rem 1.5rem; }
          footer { flex-direction: column; gap: 0.5rem; text-align: center; padding: 2rem 1.5rem; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-logo">
          <div className="nav-logo-icon">⬆</div>
          <span className="nav-logo-text">Lift<span>Cycle</span></span>
        </div>
        <ul className="nav-links">
          <li><a href="#">Platform</a></li>
          <li><a href="#">Marketplace</a></li>
          <li><a href="#">Compliance</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>
        <button className="nav-cta" onClick={() => setModalOpen(true)}>Contact Us</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="shaft-lines">
          <div className="shaft-line"></div>
          <div className="shaft-line"></div>
          <div className="shaft-line"></div>
          <div className="shaft-line"></div>
          <div className="cabin"></div>
          <div className="cabin"></div>
        </div>

        <div className={`hero-content ${visible ? 'in' : ''}`}>
          <div className="eyebrow">Vertical Transport Management</div>
          <h1>
            Your Lifts.<br />
            <em>Fully Under Control.</em>
          </h1>
          <p className="hero-desc">
            Lift Cycle Management is the all-in-one portal for tracking lift asset lifecycles, 
            maintaining compliance, and connecting facility owners with certified maintenance partners — all in one place.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setModalOpen(true)}>Contact Us</button>
            <button className="btn-secondary">Explore the Platform →</button>
          </div>
        </div>

        <div className={`hero-visual ${visible ? 'in' : ''}`}>
          <div className="dashboard-card">
            <div className="card-header">
              <span className="card-title">Live Asset Overview</span>
              <span className="status-badge">● Live</span>
            </div>
            <div className="lift-list">
              {[
                { name: 'Tower A — Passenger #1', sub: 'Last service: 12 Jan 2025', status: 'Operational', dot: 'green' },
                { name: 'Tower A — Goods Lift', sub: 'Inspection due: 5 Mar 2025', status: 'Due Soon', dot: 'amber' },
                { name: 'Tower B — Passenger #3', sub: 'Last service: 3 Feb 2025', status: 'Operational', dot: 'green' },
                { name: 'Car Park — Scissor Lift', sub: 'Fault logged: 17 Feb 2025', status: 'Attention', dot: 'red' },
              ].map((l, i) => (
                <div className="lift-item" key={i}>
                  <div className={`lift-dot ${l.dot}`}></div>
                  <div className="lift-info">
                    <div className="lift-name">{l.name}</div>
                    <div className="lift-sub">{l.sub}</div>
                  </div>
                  <div className="lift-status">{l.status}</div>
                </div>
              ))}
            </div>
            <div className="card-stats">
              <div className="mini-stat">
                <div className="mini-stat-val">24</div>
                <div className="mini-stat-lbl">Assets Tracked</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-val">98%</div>
                <div className="mini-stat-lbl">Compliance Rate</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-val">3</div>
                <div className="mini-stat-lbl">Open Work Orders</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-val">7</div>
                <div className="mini-stat-lbl">Certs Expiring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="stats-bar">
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section className="features">
        <div className="section-eyebrow">Everything You Need</div>
        <h2 className="section-heading">Built for Every Stakeholder in the Lift Ecosystem</h2>
        <p className="section-sub">
          Whether you manage a single building or a national portfolio, Lift Cycle Management gives 
          owners, operators, and contractors the tools to work smarter together.
        </p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to take control of your vertical assets?</h2>
        <p>Join thousands of facility owners and contractors already using Lift Cycle Management to reduce risk, cut costs, and stay compliant.</p>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>Get in Touch Today</button>
      </section>

      {/* FOOTER */}
      <footer>
        <span>© 2025 Lift Cycle Management Pty Ltd. All rights reserved.</span>
        <span>Privacy · Terms · Support</span>
      </footer>

      {/* CONTACT MODAL */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => { setModalOpen(false); setFormSent(false); }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => { setModalOpen(false); setFormSent(false); }}>×</button>
            {formSent ? (
              <div className="success-msg">
                <div className="success-icon">✓</div>
                <h4>Message Received</h4>
                <p style={{color:'var(--muted)'}}>Thank you for reaching out. Our team will be in touch within one business day.</p>
              </div>
            ) : (
              <>
                <h3>Contact Us</h3>
                <p>Tell us about your portfolio and we'll find the right solution for you.</p>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Jane Smith" required />
                  </div>
                  <div className="form-group">
                    <label>Work Email</label>
                    <input type="email" placeholder="jane@company.com" required />
                  </div>
                  <div className="form-group">
                    <label>I am a…</label>
                    <select>
                      <option>Facility / Asset Owner</option>
                      <option>Property Manager</option>
                      <option>Lift Maintenance Contractor</option>
                      <option>Consultant / Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea placeholder="Tell us about your lift portfolio or any questions you have…" />
                  </div>
                  <button className="form-submit" type="submit">Send Message</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
