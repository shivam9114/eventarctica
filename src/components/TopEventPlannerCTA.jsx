export default function TopEventPlannerCTA() {
  return (
    <section className="top-event-cta">
      <div className="cta-inner">

        {/* LEFT CONTENT */}
        <div className="cta-left">
          <p className="cta-eyebrow">We are here to help you</p>

          <button className="cta-btn">
            LET’S TALK NOW
          </button>
        </div>

        {/* RIGHT BIG TEXT */}
        <div className="cta-right">
          <h1>
            <span className="light">TOP EVENT</span><br />
            <span className="accent">PLANNER</span>
          </h1>
        </div>

      </div>

      {/* CSS */}
      <style>{`
        .top-event-cta {
          background: #115cfa;
          padding: 100px 6%;
          overflow: hidden;
        }

        .cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
        }

        /* LEFT */
        .cta-left {
          flex: 1;
        }

        .cta-eyebrow {
          color: #ffffff;
          font-size: 16px;
          margin-bottom: 24px;
        }

        .cta-btn {
          background: #000;
          color: #fff;
          border: none;
          padding: 16px 34px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0,0,0,0.25);
        }

        /* RIGHT */
        .cta-right {
          flex: 1.4;
          text-align: right;
        }

        .cta-right h1 {
          margin: 0;
          line-height: 0.95;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .cta-right .light {
          color: #000;
          font-size: clamp(64px, 10vw, 150px);
        }

        .cta-right .accent {
          color: #ffffff;
          font-size: clamp(72px, 11vw, 170px);
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .cta-inner {
            flex-direction: column;
            text-align: left;
          }

          .cta-right {
            text-align: left;
          }

          .cta-right h1 {
            line-height: 1;
          }
        }
      `}</style>
    </section>
  );
}
