export default function ServicesHoverTopics() {
  const services = [
    { label: "Corporate Events" },
    { label: "Dealer Meet" },
    { label: "Conferences" },
    { label: "Retailer Meet" },
    { label: "Mall Activation" },
    { label: "Grand Openings" },
    { label: "School Events" },
    { label: "Meet & Greet" },
    { label: "Webinar" },
    { label: "Seminar" },
     { label: "Corporate Events" },
    { label: "Dealer Meet" },
    { label: "Annual Day" },
    { label: "Retailer Meet" },
    { label: "Family Day" },
    { label: "Artist" },
    { label: "Influencer Events" },
  ];

  return (
    // <section className="services-hover-section">
    <section className="services-hover-section" id="services">
      <h2>What We Do</h2>

      <div className="services-tags">
        {services.map((item, i) => (
          <div key={i} className="service-tag">
            {item.label}
          </div>
        ))}
      </div>

      <style>{`
        .services-hover-section {
          padding: 90px 6%;
          text-align: center;
          background: #ffffff;
        }

        .services-hover-section h2 {
          font-size: 42px;
          margin-bottom: 40px;
          color: #111;
        }

        .services-tags {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 18px 16px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .service-tag {
          padding: 10px 16px;
          border: 1px solid #9a9a9a;
          border-radius: 6px;
          font-size: 14px;
          letter-spacing: 0.6px;
          cursor: pointer;
          background: #fff;
          transition: all 0.2s ease;
          white-space: nowrap;
          color: #000;
        }

        .service-tag:hover {
          background: #115cfa;
          color: #fff;
          border-color: #115cfa;
        }

        @media (max-width: 900px) {
          .services-hover-section h2 {
            font-size: 32px;
          }

          .service-tag {
          padding: 5px 5px;
          }
          .services-tags {
          gap: 12px 8px; 
          }
        }
      `}</style>
    </section>
  );
}
