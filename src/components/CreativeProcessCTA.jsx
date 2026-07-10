export default function CreativeProcessCTA() {
  return (
    <section className="cta-wrap">
      <div className="cta-container">
        
        {/* LEFT CONTENT */}
        <div className="cta-left">
          {/* <div className="cta-icon">
            <span></span>
          </div> */}

          <h2>Creative Event Experiences</h2>

          <p>
            Every event tells a story. Through strategy, design,
            production, and flawless execution, we create immersive
            experiences that leave a lasting impact on your audience.
          </p>

          <button className="cta-btn">Get a Quote</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="cta-right">
          <img
            src="https://cdn.prod.website-files.com/68922bb037c172082614e0db/68937540a395284a2df17439_image19.jpg"
                        // src="/src/assets/1234.jpeg"
                                                // src="/src/assets/123.png"


            alt="Creative Event"
          />
        </div>

      </div>

      <style>{`
        .cta-wrap {
          padding: 90px 6%;
          background: #ffffff;
        }

        .cta-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          background: #000;
          border-radius: 22px;
          overflow: hidden;
        }

        /* LEFT */
        .cta-left {
          padding: 30px 70px;
          color: #fff;
        }

        .cta-icon {
          width: 36px;
          height: 36px;
          margin-bottom: 24px;
        }

        .cta-icon span {
          display: block;
          width: 100%;
          height: 100%;
          border: 2px dotted rgba(255,255,255,0.6);
          border-radius: 50%;
        }

        .cta-left h2 {
          font-size: 40px;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .cta-left p {
          max-width: 520px;
          font-size: 16px;
          line-height: 1.7;
          opacity: 0.9;
          margin-bottom: 34px;
        }

        .cta-btn {
          background: #ff7800;
          color: #ffffffff;
          margin-top: 2px !important;
          border: none;
          padding: 14px 34px;
          font-size: 15px;
          font-weight: 600;
          border-radius: 40px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.35);
        }

        /* RIGHT */
        .cta-right {
          position: relative;
        }

        .cta-right img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .cta-container {
            grid-template-columns: 1fr;
          }

          .cta-left {
            padding: 60px 32px;
          }

          .cta-left h2 {
            font-size: 30px;
          }

          .cta-right {
            min-height: 300px;
          }
        }
      `}</style>
    </section>
  );
}
