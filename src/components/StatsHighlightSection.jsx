export default function StatsHighlightSection() {
  return (
    <section className="stats-highlight">
      <div className="stats-grid">

        {/* LEFT CARD */}
        <div className="stats-card intro">
          <div className="intro-top">
            <span className="arrow">➜</span>
            <h3>
              Some numbers <br /> that matter
            </h3>
          </div>

          <div className="intro-bottom">
            Contact
          </div>
        </div>

        {/* MIDDLE CARD */}
        <div className="stats-card lime">
          <h2>32+</h2>
          <div className="line"></div>
          <p>Country</p>
        </div>


         {/* MIDDLE CARD */}
        <div className="stats-card black">
          <h2>32+</h2>
          <div style={{ border: "0.5px solid white" }} className="line"></div>
          <p>Country</p>
        </div>

        {/* RIGHT CARD */}
        <div className="stats-card lavender">
          <h2>23+</h2>
          <div className="line"></div>
          <p>Clients Handle</p>
        </div>

      </div>

      <style>{`
        .stats-highlight {
          padding: 80px 6%;
          background: #fff;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 0.8fr 0fr 0fr 0fr;
          gap: 26px;
        }

        .stats-card {
          border-radius: 18px;
          padding: 40px;
          position: relative;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* LEFT CARD */
        .stats-card.intro {
          background: #115cfa;
          color: #fff;
          padding: 0;
        }

        .intro-top {
          padding: 40px;
          display: flex;
          gap: 20px;
        }

        .arrow {
          font-size: 48px;
          line-height: 1;
        }

        .intro-top h3 {
          font-size: 34px;
          font-weight: 500;
          line-height: 1.2;
        }

        .intro-bottom {
          background: #000;
          color: #fff;
          padding: 18px 40px;
          font-size: 14px;
        }

        /* MIDDLE */
        .stats-card.lime {
          background: #d9ff6a;
          color: #000;
        }

        .stats-card.black {
          background: #000;
          color: #fff;
        }

        /* RIGHT */
        .stats-card.lavender {
          background: #ff7800;
          color: #000;
        }

        .stats-card h2 {
          font-size: 88px;
          font-weight: 500;
          margin: 0;
        }

        .line {
          height: 1px;
          background: rgba(0,0,0,0.4);
          margin: 16px 0;
          width: 100%;
        }

        .stats-card p {
          font-size: 16px;
          margin: 0;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stats-card {
            min-height: auto;
          }

          @media (min-width: 700px) and (max-width: 1200px) {
  .stats-grid {
    display: grid;
    grid-template-columns: 2fr 2fr !important;
    gap: 26px;
  }
}



          .stats-card h2 {
            font-size: 64px;
          }
        }


        
      `}</style>
    </section>
  );
}
