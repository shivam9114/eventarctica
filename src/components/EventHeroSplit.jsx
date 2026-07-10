export default function EventHeroSplit() {
  return (
    <section className="event-hero-split">
      {/* LEFT IMAGE */}
      <div className="event-image" />

      {/* RIGHT CONTENT */}
      <div className="event-content">
        <h1>
          <span className="dark">Welcome To</span><br />
          <span className="light">Dreams Events &</span><br />
          <span className="light">Services!</span>
        </h1>

        <h4>DREAM – DESIGN – DELIVER</h4>

        <p>
          We take the responsibility of making your dream a reality!
        </p>

                  <button className="welcome-btn">Get a Free Quote</button>
      </div>

      <style>{`
        .event-hero-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
  
          width: 100%;
          overflow: hidden;
        }

        /* LEFT IMAGE */
        .event-image {
          background-image: url("https://img.freepik.com/premium-photo/father-mother-son-background-blue-decor-marine-style-holiday_199620-8357.jpg?w=5000");
          background-size: cover;
          background-position: center;
        }

        /* RIGHT CONTENT */
        .event-content {
          background: linear-gradient(135deg, #000000a5, #16181cff);
          padding: 40px 70px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: #fff;
        }

        .event-content h1 {
          font-size: 56px;
          line-height: 1.15;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .event-content .dark {
          color: #ff7800;
          background-color: #fff;      
          padding: 0 6px;

        }

        .event-content .light {
          color: #ffffff;
        }

        .event-content h4 {
          font-size: 18px;
          letter-spacing: 2px;
          margin-bottom: 14px;
          font-weight: 600;
        }

        .event-content p {
          font-size: 18px;
          max-width: 520px;
          margin-bottom: 28px;
          line-height: 1.6;
        }

           .welcome-btn {
  background: #2f47ff;
  color: #fff;
  border: none;
  padding: 14px 36px;
  border-radius: 999px;
  font-size: 15px;
  cursor: pointer;
  width: max-content;
}

     
        /* RESPONSIVE */
        @media (max-width: 900px) {
          .event-hero-split {
            grid-template-columns: 1fr;
          }

          .event-image {
            height: 320px;
          }

          .event-content {
            padding: 50px 28px;
          }

          .event-content h1 {
            font-size: 38px;
          }
        }
      `}</style>
    </section>
  );
}
