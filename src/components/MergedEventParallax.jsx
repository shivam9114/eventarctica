export default function MergedEventParallax() {
  return (
    <>
      {/* ===== SECTION 1 ===== */}
      <section className="apple-section section-one">
        {/* BACKGROUND IMAGE */}
        <div className="bg-layer"></div>

        {/* FOREGROUND IMAGE (THIS WAS MISSING BEFORE) */}
        <div className="foreground-image">
          {/* <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9"
            alt="Foreground subject"
          /> */}
        </div>

        {/* TEXT */}
        <div className="content">
          <span className="eyebrow">Health</span>
          <h1>Know your body by heart.</h1>
          <p>
            The more insights you have, the more empowered you are to take action.
            From ECG to Vitals — everything in one place.
          </p>
        </div>
      </section>

      {/* ===== SECTION 2 ===== */}
      <section className="apple-section section-two">
        <div className="bg-layer blurred"></div>

        <div className="content wide">
          <h2>Get notified of chronic high blood pressure.</h2>
          <p>
            Hypertension impacts over 1.3 billion adults worldwide and is a
            leading cause of heart attack, stroke and kidney disease.
          </p>

          <div className="features">
            <div className="feature">
              <img src="/icons/bell.png" alt="Alerts" />
              <p>Hypertension notifications</p>
            </div>
            <div className="feature">
              <img src="/icons/atom.png" alt="Science" />
              <p>Grounded in science</p>
            </div>
            <div className="feature">
              <img src="/icons/report.png" alt="Reports" />
              <p>Blood pressure logs</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CSS ===== */}
      <style>{`
        body {
          margin: 0;
        }

        .apple-section {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          color: #fff;
        }

        /* BACKGROUND IMAGE */
        .bg-layer {
          position: absolute;
          inset: 0;
          background-image: url("https://www.apple.com/v/apple-watch-series-11/b/images/overview/health/health_hero__bs99gittogoi_xlarge.jpg");
          background-size: cover;
          background-position: center;
          z-index: 1;
        }

        .bg-layer::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.45);
        }

        .bg-layer.blurred {
          filter: blur(18px);
          transform: scale(1.1);
        }

        /* FOREGROUND IMAGE */
        .foreground-image {
          position: relative;
          z-index: 2;
          margin-left: 6%;
        }

        .foreground-image img {
          max-height: 75vh;
          border-radius: 12px;
          box-shadow: 0 40px 80px rgba(0,0,0,0.4);
        }

        /* TEXT */
        .content {
          position: relative;
          z-index: 3;
       
          margin-left: 35%;
          margin-right: 36%;

        }

        .content.wide {
          max-width: 900px;
          margin-left: 12%;
        }

        .eyebrow {
          color: #4fd1ff;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        h1 {
          font-size: 52px;
          margin: 12px 0 16px;
        }

        h2 {
          font-size: 40px;
          margin-bottom: 16px;
        }

        p {
          font-size: 18px;
          line-height: 1.6;
          opacity: 0.95;
        }

        /* FEATURES */
        .features {
          display: flex;
          gap: 48px;
          margin-top: 48px;
        }

        .feature {
          max-width: 200px;
        }

        .feature img {
          width: 32px;
          margin-bottom: 12px;
        }

        .feature p {
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .apple-section {
            flex-direction: column;
            padding: 40px 24px;
          }

          .foreground-image {
            margin: 0 0 32px;
          }

          .content,
          .content.wide {
            margin: 0;
          }

          .features {
            flex-direction: column;
            gap: 24px;
          }
        }
      `}</style>
    </>
  );
}
