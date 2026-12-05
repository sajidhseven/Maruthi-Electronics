import { Link } from 'react-router-dom';
import { ArrowLeft, User, Phone, Mail } from 'lucide-react';

/* Injected responsive styles */
const styles = `
  .dev-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #e8d5f5 0%, #d4b8f0 20%, #c9aff5 40%, #b8d4f8 70%, #d5e8ff 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 100px 20px 60px;
    position: relative;
    overflow: hidden;
  }

  .dev-blob-1 {
    position: absolute; top: 8%; right: 10%;
    width: 280px; height: 280px;
    background: radial-gradient(circle, rgba(180,130,255,0.45) 0%, transparent 70%);
    border-radius: 50%; filter: blur(40px); pointer-events: none;
  }
  .dev-blob-2 {
    position: absolute; bottom: 10%; left: 5%;
    width: 220px; height: 220px;
    background: radial-gradient(circle, rgba(160,120,255,0.35) 0%, transparent 70%);
    border-radius: 50%; filter: blur(36px); pointer-events: none;
  }

  .dev-back-btn {
    position: absolute; top: 24px; left: 20px;
    display: inline-flex; align-items: center; gap: 6px;
    color: #6d28d9; font-weight: 600; font-size: 14px;
    text-decoration: none;
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 8px 16px; border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.7);
    box-shadow: 0 2px 8px rgba(109,40,217,0.1);
    transition: background 0.2s ease;
    z-index: 10;
  }
  .dev-back-btn:hover { background: rgba(255,255,255,0.8); }

  .dev-name-pill {
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.75);
    border-radius: 999px;
    padding: 10px 32px;
    font-size: 17px; font-weight: 700;
    color: #1e1b4b;
    margin-bottom: 48px;
    box-shadow: 0 4px 20px rgba(109,40,217,0.1);
    text-align: center;
  }

  .dev-layout {
    display: flex;
    flex-wrap: wrap;
    gap: 44px;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: 900px;
  }

  /* Left text block */
  .dev-text-block {
    flex: 1 1 280px;
    max-width: 400px;
  }
  .dev-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.7);
    border-radius: 999px; padding: 7px 18px;
    font-size: 13px; font-weight: 600; color: #4c1d95;
    margin-bottom: 20px;
    box-shadow: 0 2px 8px rgba(109,40,217,0.08);
  }
  .dev-badge-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #7c3aed; display: inline-block;
  }
  .dev-heading {
    font-size: clamp(2rem, 6vw, 3.2rem);
    font-weight: 900; color: #0f0a1e;
    line-height: 1.1; margin: 0 0 16px;
  }
  .dev-subtitle {
    font-size: 15px; color: #3b3270;
    line-height: 1.65; margin-bottom: 28px;
  }
  .dev-underline {
    width: 60px; height: 4px;
    background: linear-gradient(90deg, #7c3aed, #a78bfa);
    border-radius: 999px;
  }

  /* Right contact card */
  .dev-contact-card {
    flex: 1 1 280px;
    max-width: 440px;
    background: rgba(255,255,255,0.48);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1.5px solid rgba(255,255,255,0.75);
    border-radius: 24px;
    padding: 28px 24px;
    box-shadow: 0 16px 48px rgba(109,40,217,0.1);
    display: flex; flex-direction: column; gap: 14px;
  }

  /* Contact row */
  .dev-contact-row {
    display: flex; align-items: center; gap: 14px;
    background: rgba(255,255,255,0.6);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: 16px; padding: 13px 16px;
    text-decoration: none; color: inherit;
    transition: background 0.2s ease;
  }
  .dev-contact-row:hover { background: rgba(255,255,255,0.82); }

  .dev-icon-box {
    width: 46px; height: 46px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .dev-row-label {
    font-size: 11.5px; font-weight: 600; color: #64748b; margin-bottom: 3px;
  }
  .dev-row-value {
    font-size: 14px; font-weight: 700; color: #0f0a1e;
    line-height: 1.3; word-break: break-all;
  }

  /* ── Mobile ── */
  @media (max-width: 640px) {
    .dev-page { padding: 90px 16px 48px; }
    .dev-blob-1 { width: 180px; height: 180px; }
    .dev-blob-2 { width: 140px; height: 140px; }
    .dev-name-pill { font-size: 15px; padding: 9px 22px; margin-bottom: 36px; }
    .dev-layout { gap: 28px; }
    .dev-text-block { max-width: 100%; text-align: center; }
    .dev-badge { margin-left: auto; margin-right: auto; }
    .dev-underline { margin: 0 auto; }
    .dev-contact-card { max-width: 100%; width: 100%; padding: 22px 16px; }
    .dev-icon-box { width: 40px; height: 40px; border-radius: 12px; }
    .dev-row-value { font-size: 13px; }
  }
`;

export default function DeveloperPage() {
  return (
    <>
      <style>{styles}</style>

      <div className="dev-page">
        {/* Blobs */}
        <div className="dev-blob-1" />
        <div className="dev-blob-2" />

        {/* Back button */}
        <Link to="/" className="dev-back-btn">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        {/* Name pill */}
        <div className="dev-name-pill">Mohammad Sajidh Ali</div>

        {/* Two-column layout */}
        <div className="dev-layout">

          {/* Left: text */}
          <div className="dev-text-block">
            <div className="dev-badge">
              <span className="dev-badge-dot" />
              Get in Touch
            </div>
            <h1 className="dev-heading">Contact Me</h1>
            <p className="dev-subtitle">
              Feel free to reach out for collaborations, project opportunities, or any queries.
            </p>
            <div className="dev-underline" />
          </div>

          {/* Right: contact card */}
          <div className="dev-contact-card">

            {/* Full Name */}
            <div className="dev-contact-row">
              <div className="dev-icon-box" style={{ background: 'rgba(237,233,254,0.9)' }}>
                <User size={21} strokeWidth={1.7} color="#7c3aed" />
              </div>
              <div>
                <div className="dev-row-label">Full Name</div>
                <div className="dev-row-value">Mohammad Sajidh Ali</div>
              </div>
            </div>

            {/* Phone */}
            <a href="tel:+917993174619" className="dev-contact-row">
              <div className="dev-icon-box" style={{ background: 'rgba(209,250,229,0.9)' }}>
                <Phone size={21} strokeWidth={1.7} color="#059669" />
              </div>
              <div>
                <div className="dev-row-label">Phone Number</div>
                <div className="dev-row-value">+91 7993174619</div>
              </div>
            </a>

            {/* Email */}
            <a href="mailto:sajidhmohammad121@gmail.com" className="dev-contact-row">
              <div className="dev-icon-box" style={{ background: 'rgba(219,234,254,0.9)' }}>
                <Mail size={21} strokeWidth={1.7} color="#2563eb" />
              </div>
              <div>
                <div className="dev-row-label">Email Address</div>
                <div className="dev-row-value">sajidhmohammad121@gmail.com</div>
              </div>
            </a>

          </div>
        </div>
      </div>
    </>
  );
}
