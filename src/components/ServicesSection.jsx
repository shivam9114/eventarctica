export default function ServicesSection() {
  const services = [
    { title: "Conferences & Seminars", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d" },
    { title: "Trade Shows & Expos", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d" },
    { title: "Board & Shareholder Meetings", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c" },
    { title: "Product Launches", img: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302a" },
    { title: "Team-Building Events", img: "https://images.unsplash.com/photo-1543269865-cbf427effbad" },
    { title: "Networking Events", img: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe" },
    { title: "Award Ceremonies", img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf" },
    { title: "Corporate Parties", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30" },
  ];

  return (
    <section className="services-section">
      <h2 className="services-title">OUR SERVICES</h2>

      <div className="services-grid">
        {services.map((item, i) => (
          <div key={i} className="service-card">
            <h3>{item.title}</h3>

            <div className="image-wrap">
              <img src={item.img} alt={item.title} loading="lazy" />
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .services-section {
          padding: 80px 6%;
          background: #faf8f4;
        }

        .services-title {
          text-align: center;
          font-size: 42px;
          letter-spacing: 4px;
          margin-bottom: 60px;
          color: #222;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 48px 36px;
        }

        .service-card {
          padding: 22px;
          background-color: #faf8f4; /* CRITICAL FIX */
          transition: background-color 0.01s linear;
        }

        .service-card h3 {
          text-align: center;
          font-size: 14px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 14px;
          color: #222;
          transition: color 0.12s linear;
        }

        .image-wrap {
          overflow: hidden;
        }

        .image-wrap img {
          width: 100%;
          height: 230px;
          object-fit: cover;
          transform: scale(1);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* HOVER STATE */
        .service-card:hover {
          background-color: #115cfa;
        }

        .service-card:hover h3 {
          color: #fff;
        }

        .service-card:hover img {
          transform: scale(1.06);
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .services-grid {
            grid-template-columns: 1fr;
          }

          .services-title {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}
