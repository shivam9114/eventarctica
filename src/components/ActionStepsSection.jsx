export default function WebinarActions() {
  return (
    <section className="webinar-bg">
      <div className="webinar-container">
        <div className="webinar-grid">

          <div className="webinar-item">
            <span>Host Your Webinar with us</span>
            <i className="fa-solid fa-play"></i>
          </div>

          <div className="webinar-item">
            <span>Become a Webinar Speaker</span>
            <i className="fa-solid fa-play"></i>
          </div>

          <div className="webinar-item">
            <span>Select the right platform & partners</span>
            <i className="fa-solid fa-play"></i>
          </div>

          <div className="webinar-item">
            <span>Partner with us</span>
            <i className="fa-solid fa-play"></i>
          </div>

        </div>
      </div>

      <style>{`
        /* FULL WIDTH GREY BACKGROUND */
        .webinar-bg {
          background: #ececec;
          padding: 8px 0;
        }

        /* CONTENT WIDTH (NOT FULL WIDTH) */
        .webinar-container {
          max-width: 90%;
          margin: 0 auto;
        }

        /* GRID */
        .webinar-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-radius: 8px;
          overflow: hidden;
        }

        /* EACH ITEM */
        .webinar-item {
          background: #ececec;
          padding: 22px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 15px;
          font-weight: 500;
          color: #111;
          border-right: 1px solid #ffffff;
        }

        .webinar-item:last-child {
          border-right: none;
        }

        .webinar-item i {
          font-size: 18px;
          border: 2px solid #111;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .webinar-grid {
            grid-template-columns: 1fr;
          }

          .webinar-item {
            border-right: none;
            border-bottom: 1px solid #fff;
          }

          .webinar-item:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
}
