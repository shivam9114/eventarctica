export default function ContactSplitSection() {
  return (
    <section className="contact-split">
      {/* LEFT */}
      <div className="contact-left">
        {/* WHITE CROSS BORDERS */}
        <span className="border vertical"></span>
        <span className="border horizontal"></span>

        <div className="left-grid">
          <div className="left-item">
            <i className="fa-solid fa-building"></i>
            <span>GLOBAL OFFICES</span>
          </div>

          <div className="left-item">
            <i className="fa-solid fa-users"></i>
            <span>TEAM COLLABORATION</span>
          </div>

          <div className="left-item">
            <i className="fa-solid fa-briefcase"></i>
            <span>CONSULTATION SERVICES</span>
          </div>

          <div className="left-item">
            <i className="fa-solid fa-location-dot"></i>
            <span>BASED IN DELHI NCR</span>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="contact-right">
        <h2>
          Request a <em>Call</em>
        </h2>
        <p>
          Get in touch with us for personalized event solutions and expert
          guidance.
        </p>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Phone" />
          <textarea placeholder="Message"></textarea>

          <button type="submit">REGISTER NOW</button>
        </form>
      </div>

      {/* STYLES */}
      <style>{`
        .contact-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
        }

        /* LEFT */
        .contact-left {
          position: relative;
          background: linear-gradient(
              rgba(255,120,0,0.92),
              rgba(255,120,0,0.92)
            ),
            url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* BORDER LINES */
        .border {
          position: absolute;
          background: rgba(255, 255, 255, 0.7);
          z-index: 2;
        }

        .border.vertical {
          width: 1px;
          height: 70%;
          top: 15%;
          left: 50%;
          transform: translateX(-50%);
        }

        .border.horizontal {
          height: 1px;
          width: 70%;
          left: 15%;
          top: 50%;
          transform: translateY(-50%);
        }

        .left-grid {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 80px;
          width: 80%;
        }

        .left-item {
          text-align: center;
          color: #fff;
        }

        .left-item i {
          font-size: 42px;
          margin-bottom: 14px;
        }

        .left-item span {
          display: block;
          font-size: 14px;
          letter-spacing: 1.5px;
        }

        /* RIGHT */
        .contact-right {
          background: linear-gradient(135deg, #0b0f2e, #1a1f4d);
          padding: 100px 80px;
          color: #fff;
        }

        .contact-right h2 {
          font-size: 44px;
          margin-bottom: 14px;
        }

        .contact-right h2 em {
          color: #ff3b3b;
          font-style: italic;
        }

        .contact-right p {
          max-width: 420px;
          opacity: 0.85;
          margin-bottom: 40px;
        }

        .contact-right form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .contact-right input,
        .contact-right textarea {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.4);
          padding: 14px;
          color: #fff;
          font-size: 14px;
        }

        .contact-right textarea {
          grid-column: span 2;
          min-height: 120px;
        }

        .contact-right button {
          grid-column: span 2;
          background: #fff;
          color: #000;
          padding: 16px;
          font-size: 15px;
          cursor: pointer;
          border: none;
          margin-top: 10px;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .contact-split {
            grid-template-columns: 1fr;
          }

          .border {
            display: none;
          }

          .contact-right {
            padding: 60px 24px;
          }

          .left-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
