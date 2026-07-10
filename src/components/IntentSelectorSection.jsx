export default function IntentSelectorSection() {
  const options = [
    {
      icon: "fa-briefcase",
      label: "Start my career",
    },
    {
      icon: "fa-arrows-rotate",
      label: "Change my career",
    },
    {
      icon: "fa-chart-line",
      label: "Grow in my current role",
    },
    {
      icon: "fa-compass",
      label: "Explore topics outside of work",
    },
  ];

  return (
    <section className="intent-section">
      <div className="intent-box">
        {/* LEFT */}
        <div className="intent-text">
          <h3>What brings you to<br></br> Eventactica today?</h3>
        
        </div>

        {/* RIGHT */}
        <div className="intent-options">
          {options.map((item, i) => (
            <button className="intent-card" key={i}>
              <span className="icon-wrap">
                <i className={`fa-solid ${item.icon}`}></i>
              </span>
              <span className="label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .intent-section {
          padding: 80px;
          background: #fff;
        }

        .intent-box {
          display: grid;
          grid-template-columns: 1fr 4fr;
          align-items: center;
          gap: 20px;
          padding: 20px 25px;
          border-radius: 28px;
          border: 1px solid #e3ebff;
          box-shadow: 0 10px 40px rgba(17,92,250,0.08);
        }

        /* LEFT TEXT */
        .intent-text h3 {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #333;
        }

        .intent-text h2 {
          font-size: 28px;
          font-weight: 700;
          color: #000;
        }

        /* OPTIONS */
        .intent-options {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .intent-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 18px;
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e0e8ff;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .intent-card:hover {
          border-color: #ff7800;
          box-shadow: 0 8px 24px rgba(17,92,250,0.18);
          transform: translateY(-2px);
        }

        .icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #115cfa;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 18px;
          flex-shrink: 0;
        }

        
    


        .label {
          font-size: 14px;
          font-weight: 500;
          color: #111;
          line-height: 1.3;
        }

        /* RESPONSIVE */
        @media (max-width: 1100px) {
          .intent-box {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .intent-options {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .intent-options {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
