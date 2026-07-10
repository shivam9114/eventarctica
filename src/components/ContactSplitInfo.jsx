export default function ContactSplitInfo() {
  return (
    <section className="contact-split">
      {/* LEFT SIDE */}
      <div className="split left">
        <div className="item">
          <i className="fa-solid fa-building"></i>
          <h4>GLOBAL OFFICES</h4>
        </div>

        <div className="item">
          <i className="fa-solid fa-people-group"></i>
          <h4>TEAM COLLABORATION</h4>
        </div>

        <div className="item">
          <i className="fa-solid fa-briefcase"></i>
          <h4>CONSULTATION SERVICES</h4>
        </div>

        <div className="item">
          <i className="fa-solid fa-location-dot"></i>
          <h4>BASED IN DELHI NCR</h4>
        </div>
      </div>

      {/* CENTER WHITE BORDER */}
      <span className="divider"></span>

      {/* RIGHT SIDE – CONTACT FORM */}
      <div className="split right">
        <div className="form-wrap">
          <h3>
            Request a <span>Call</span>
          </h3>
          <p>
            Get in touch with us for personalized event solutions and expert
            guidance.
          </p>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Phone" />
            <textarea placeholder="Message"></textarea>
            <button type="submit">REGISTER NOW</button>
          </form>
        </div>
      </div>

      <style>{`
        .contact-split {
          display: grid;
          grid-template-columns: 1fr 1px 1fr;
          min-height: 560px;
        }

        /* COMMON */
        .split {
          background-size: cover;
          background-position: center;
          padding: 80px 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* LEFT */
        .split.left {
          background-image: linear-gradient(
              rgba(255, 120, 0, 0.92),
              rgba(255, 120, 0, 0.92)
            ),
            url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4");
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 60px 40px;
        }

        .item {
          text-align: center;
          color: #fff;
        }

        .item i {
          font-size: 34px;
          margin-bottom: 14px;
        }

        .item h4 {
          font-size: 14px;
          letter-spacing: 1.6px;
          font-weight: 500;
        }

        /* RIGHT */
        .split.right {
          background-image: linear-gradient(
              rgba(20, 15, 40, 0.92),
              rgba(20, 15, 40, 0.92)
            ),
            url("https://images.unsplash.com/photo-1515168833906-d2a3b82b302a");
        }

        .form-wrap {
          max-width: 420px;
          width: 100%;
          color: #fff;
        }

        .form-wrap h3 {
          font-size: 34px;
          margin-bottom: 10px;
        }

        .form-wrap h3 span {
          color: #ff7800;
          font-style: italic;
        }

        .form-wrap p {
          font-size: 15px;
          margin-bottom: 26px;
          opacity: 0.85;
        }

        form {
          display: grid;
          gap: 16px;
        }

        input,
        textarea {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.4);
          padding: 14px;
          color: #fff;
          font-size: 14px;
        }

        textarea {
          resize: none;
          height: 100px;
        }

        input::placeholder,
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        button {
          margin-top: 10px;
          background: #fff;
          color: #111;
          border: none;
          padding: 14px;
          font-size: 14px;
          cursor: pointer;
          font-weight: 600;
        }

        /* WHITE BORDER */
        .divider {
          background: rgba(255, 255, 255, 0.6);
          width: 1px;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .contact-split {
            grid-template-columns: 1fr;
          }

          .divider {
            display: none;
          }

          .split.left {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
