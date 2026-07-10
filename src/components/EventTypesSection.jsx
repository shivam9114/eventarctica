export default function EventTypesSection() {
  const items = [
    {
      no: "01.",
      title: "Meetings",
      desc: "Our event management company ensures seamless meetings that inspire collaboration and leave a lasting impression.",
      img: "https://www.inventumevents.com/wp-content/uploads/2019/10/Events-Image.png",
    },
    {
      no: "02.",
      title: "Incentives",
      desc: "Bring motivation and reward excellence with our incentive programs. Curated to inspire and drive performance.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      no: "03.",
      title: "Conferences",
      desc: "Whether it's a summit or an intimate gathering, we curate conferences that captivate audiences and enhance your organizational objectives.",
      img: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe",
    },
    {
      no: "04.",
      title: "Events",
      desc: "With creativity at the core, we design and execute events that transcend expectations.",
      img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf",
    },
  ];

  return (
    <section className="event-types">
      {/* TOP CONTENT */}
      <div className="event-types-header">
        <h2>Engineered for Business Moments</h2>
       
        <p>
         Purpose-driven corporate event formats designed to align leadership, engage audiences, and support business-critical objectives at scale. Purpose-driven corporate event formats designed to align leadership, engage audiences, and support business-critical objectives at scale.
        </p>
      </div>

      {/* IMAGE STRIP */}
      <div className="event-strip">
        {items.map((item, i) => (
          <div className="event-card" key={i}>
            <img src={item.img} alt={item.title} />

            <div className="overlay" />

            <div className="content">
              <span className="number">{item.no}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .event-types {
          padding: 90px 0 0;
          background: #fff;
        }

        /* HEADER */
        .event-types-header {
          text-align: center;
          max-width: 60%;
          margin: 0 auto 60px;
        }

        .event-types-header h2 {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 14px;
          color: black;
        }

        .event-types-header .underline {
          display: block;
          width: 40px;
          height: 3px;
          background: red;
          margin: 0 auto 20px;
        }

        .event-types-header p {
          color: #666;
          line-height: 1.7;
          font-size: 15px;
        }

        /* STRIP */
        .event-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          height: 420px;
        }

        .event-card {
          position: relative;
          overflow: hidden;
        }

        .event-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        /* DARK OVERLAY */
        .event-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0);
          transition: opacity 0.5s ease;
        }

        /* TEXT CONTENT */
        .event-card .content {
          position: absolute;
          bottom: 30px;
          left: 30px;
          right: 30px;
          color: #fff;
          transform: translateY(60px);
          transition: transform 0.5s ease;
        }

        .event-card .number {
          font-size: 14px;
          opacity: 0.85;
        }

        .event-card h3 {
          font-size: 26px;
          margin: 8px 0;
        }

        .event-card p {
          font-size: 14px;
          line-height: 1.6;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        /* HOVER EFFECT */
        .event-card:hover img {
          transform: scale(1.08);
        }

        .event-card:hover .overlay {
          opacity: 0.25;
        }

        .event-card:hover .content {
          transform: translateY(0);
        }

        .event-card:hover p {
          opacity: 1;
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .event-strip {
            grid-template-columns: repeat(2, 1fr);
            height: auto;
          }

          .event-card {
            height: 320px;
          }
        }

        @media (max-width: 700px) {
          .event-types-header {
            max-width: 90%;
          }

          .event-strip {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
