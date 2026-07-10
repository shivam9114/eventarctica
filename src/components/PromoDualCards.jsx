import { useState, useEffect } from "react";

export default function PromoDualCards() {
  const [open, setOpen] = useState(false);

  // Close on ESC
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <section className="promo-wrap">
        <div className="promo-grid">

          {/* LEFT CARD */}
          <div className="promo-card primary">
            <div className="promo-content">
              <h3>End-to-End Event Execution with Eventarctica</h3>
              <p>
                From concept to curtain call — we design, manage,
                and deliver corporate and large-scale events with
                absolute precision.
              </p>

              <button className="promo-btn" onClick={() => setOpen(true)}>
                Book a Consultation
              </button>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="promo-card secondary">
            <div className="promo-content">
              <h3>Plan Your Next Event With Experts</h3>
              <p>
                Work with a seasoned event management team trusted
                by leading brands to deliver impactful experiences.
              </p>

              <button className="promo-btn">
                Request a Strategy Call
              </button>
            </div>
          </div>

        </div>

        {/* STYLES */}
        <style>{`
          .promo-wrap {
            padding: 80px 6%;
            background: #f4f6fb;
          }

          .promo-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }

          .promo-card {
            border-radius: 22px;
            padding: 28px;
            min-height: 280px;
            display: flex;
            align-items: center;
            color: #fff;
          }

          .promo-card.primary {
            background: linear-gradient(135deg, #115cfa, #000);
          }

          .promo-card.secondary {
            background: linear-gradient(255deg, #000, #115cfa);
          }

          .promo-content {
            max-width: 480px;
          }

          .promo-content h3 {
            font-size: 34px;
            margin-bottom: 14px;
          }

          .promo-content p {
            font-size: 16px;
            margin-bottom: 20px;
          }

          .promo-btn {
            background: #fff;
            color: #115cfa;
            border: none;
            padding: 14px 28px;
            border-radius: 40px;
            font-weight: 600;
            cursor: pointer;
          }

          .promo-btn:hover {
            background: #ff7800;
            color: #fff;
          }

          @media (max-width: 900px) {
            .promo-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
      </section>

      {/* ================= MODAL ================= */}
      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpen(false)}>
              ✕
            </button>

            <h3>Book a Consultation</h3>
            <p>Tell us about your event and we’ll get back shortly.</p>

            <form>
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Phone" required />
              <textarea placeholder="Message"></textarea>

              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL STYLES */}
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.25s ease;
        }

        .modal-box {
          background: #fff;
          width: 100%;
          max-width: 420px;
          border-radius: 18px;
          padding: 32px;
          position: relative;
          animation: scaleIn 0.25s ease;
        }

        .modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
        }

        .modal-box h3 {
          font-size: 26px;
          margin-bottom: 6px;
          color: #111;
        }

        .modal-box p {
          font-size: 14px;
          color: #555;
          margin-bottom: 20px;
        }

        .modal-box form {
          display: grid;
          gap: 14px;
        }

        .modal-box input,
        .modal-box textarea {
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .modal-box textarea {
          min-height: 100px;
        }

        .modal-box button[type="submit"] {
          background: #115cfa;
          color: #fff;
          border: none;
          padding: 14px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
        }

        .modal-box button[type="submit"]:hover {
          background: #ff7800;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
}
