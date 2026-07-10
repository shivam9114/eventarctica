export default function LatestInsights() {
  const insights = [
    {
      title: "Spotlight – Lorem ipsum dolor sit amet",
      img: "https://360brightmedia.com/wp-content/uploads/Robot-2-min-768x1024.jpg",
    },
    {
      title: "Lorem ipsum dolor sit amet consectetur",
      img: "https://www.skilevents.com/public/uploads/location/4cb4ba14ddae6a288e0c178329b35b3f.webp",
    },
    {
      title:
        "Visually Identity and Branding for UK Restaurant",
      img: "https://www.partyone.in/suploads/2025/Aug/13/39774/175508192025-1.webp",
    },
  ];

  return (
    // <section className="latest-insights">
    <section className="latest-insights" id="insights">
      <div className="latest-grid">
        {/* LEFT */}
        <div className="latest-text">
          <h2>Our Latest Insights</h2>
          <p>
            Where creativity meets purpose. Let’s build
            something extraordinary together.
          </p>
          {/* <a href="#">View All Insights →</a> */}
        </div>

        {/* RIGHT */}
        <div className="latest-cards">
          {insights.map((item, i) => (
            <div
              key={i}
              className={`insight-card step-${i + 1}`}
            >
              <img src={item.img} alt="" />
              <h3>{item.title}</h3>
              <a href="#">Read More →</a>
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .latest-insights {
          padding: 120px 6%;
          background: #fff;
        }

        .latest-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 80px;
          align-items: start;
        }

        /* LEFT CONTENT */
        .latest-text h2 {
          font-size: 48px;
          margin-bottom: 18px;
          color: #1f2933;
        }

        .latest-text p {
          font-size: 17px;
          line-height: 1.6;
          color: #5f6c7b;
          max-width: 420px;
          margin-bottom: 24px;
        }

        .latest-text a {
          font-size: 16px;
          font-weight: 600;
          color: #115cfa;
          text-decoration: none;
        }

        /* RIGHT CARDS */
        .latest-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
          align-items: flex-start;
        }

        .insight-card {
          transition: transform 0.3s ease;
        }

        /* STAIR EFFECT (CORRECT DIRECTION) */
        .step-1 {
          transform: translateY(90px);
        }

        .step-2 {
          transform: translateY(45px);
        }

        .step-3 {
          transform: translateY(0px);
        }

        .insight-card img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 0px;
        }

        .insight-card h3 {
          font-size: 20px;
          line-height: 1.4;
          margin-bottom: 12px;
          color: #1f2933;
        }

        .insight-card a {
          font-size: 15px;
          font-weight: 600;
          color: #1f2933;
          text-decoration: none;
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .latest-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .latest-cards {
            grid-template-columns: repeat(2, 1fr);
          }

          .insight-card {
            transform: none !important;
          }
        }

        @media (max-width: 640px) {
          .latest-cards {
            grid-template-columns: 1fr;
          }

          .latest-text h2 {
            font-size: 36px;
          }
        }
      `}</style>
    </section>
  );
}
