export default function ContactCTASection() {
  return (
    // <section className="rbcta-section">
    <section className="rbcta-section" id="contact">
      <div className="rbcta-grid">

        {/* LEFT CONTENT */}
        <div className="rbcta-left">
          <h2>
            Ready to get <br /> started?
          </h2>
          <span className="rbcta-underline"></span>
        </div>

        {/* RIGHT FORM */}
        <form className="rbcta-form">
          <div className="rbcta-field">
            <label>Name *</label>
            <input type="text" />
          </div>

          <div className="rbcta-field">
            <label>Company *</label>
            <input type="text" />
          </div>

          <div className="rbcta-field">
            <label>Email *</label>
            <input type="email" />
          </div>

          <div className="rbcta-field">
            <label>Phone *</label>
            <input type="text" />
          </div>

          <div className="rbcta-field rbcta-full">
            <label>Message *</label>
            <textarea rows="3"></textarea>
          </div>

          <button type="submit" className="rbcta-btn">
            Submit Request
          </button>
        </form>

      </div>

      <style>{`
        .rbcta-section {
          background: #1c1f22;
          padding: 40px 6%;
          color: #fff;
        }

        .rbcta-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: center;
        }

        /* LEFT */
        .rbcta-left h2 {
          font-size: 46px;
          line-height: 1.2;
          margin-bottom: 18px;
        }

        .rbcta-underline {
          display: block;
          width: 60px;
          height: 2px;
          background: #ffffff;
          opacity: 0.7;
        }

        /* FORM */
        .rbcta-form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 26px 40px;
        }

        .rbcta-field {
          display: flex;
          flex-direction: column;
          margin-bottom: 1px;
        }

        .rbcta-field label {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 0px;
          color: #fff;
        }

        .rbcta-field input,
        .rbcta-field textarea {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.6);
          padding: 8px 0;
          color: #fff;
          font-size: 15px;
          outline: none;
        }

        .rbcta-field input:focus,
        .rbcta-field textarea:focus {
          border-color: #115cfa;
        }

        .rbcta-full {
          grid-column: span 2;
        }

        /* BUTTON */
        .rbcta-btn {
          grid-column: span 2;
          margin-top: 24px;
          background: #115cfa;
          color: #fff;
          border: none;
          padding: 16px 34px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 40px;
          cursor: pointer;
          width: fit-content;
        }

        .rbcta-btn:hover {
          background: #0d4edc;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .rbcta-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }

          .rbcta-left h2 {
            font-size: 36px;
          }

          .rbcta-form {
            grid-template-columns: 1fr;
          }

          .rbcta-full,
          .rbcta-btn {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  );
}