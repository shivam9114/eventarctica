export default function FeaturedWorkCarousel() {
  const works = [
    {
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.15-uai-720x477.jpeg.webp",
      title: "Annual Event",
      subtitle: "Live Experience",
    },
    {
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.27.55-uai-720x480.jpeg.webp",
      title: "Dwarka Cyclothon",
      subtitle: "Community Ride",
    },
    {
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.39-uai-720x477.jpeg.webp",
      title: "Musical Night",
      subtitle: "Live Concert",
    },
    {
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.35.59-uai-720x471.jpeg.webp",
      title: "Corporate Event",
      subtitle: "Brand Launch",
    },
  ];

  return (
    // <section className="featured-section">
    <section className="featured-section" id="gallery">
      <div className="featured-header">
        <span>OUR FEATURED WORK</span>
        <h2>
          Creating <em>Impact</em> Across the Industries
        </h2>
        <div className="divider"></div>
      </div>

      <div className="carousel-viewport">
        <div className="carousel-track">
          {[...works, ...works].map((item, i) => (
            <div className="carousel-card" key={i}>
              <img src={item.img} alt={item.title} />
              <div className="caption">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* SECTION — FORCE PURE WHITE */
        .featured-section {
          background: #ffffff !important;
          padding: 80px 0 100px;
          position: relative;
          isolation: isolate;
        }

        /* HEADER */
        .featured-header {
          text-align: center;
          margin-bottom: 60px;
          background: #ffffff;
        }

        .featured-header span {
          font-size: 13px;
          letter-spacing: 2px;
          color: #2563eb;
          font-weight: 600;
        }

        .featured-header h2 {
          font-size: 42px;
          margin: 14px 0;
          font-weight: 700;
          color: #000;
        }

        .featured-header em {
          color: #ff7800;
          font-style: normal;
        }

        .divider {
          width: 70px;
          height: 3px;
          background: #2563eb;
          margin: 0 auto;
        }

        /* VIEWPORT */
        .carousel-viewport {
          width: 100%;
          overflow: hidden;
          background: #ffffff;
        }

        /* TRACK — PURE CSS ENDLESS */
        .carousel-track {
          display: flex;
          width: max-content;
          background: #ffffff;
          animation: scroll 28s linear infinite;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* CARD */
        .carousel-card {
          width: 380px;
          margin-right: 40px;
          flex-shrink: 0;

        }

        .carousel-card img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          border-radius: 8px;
          display: block;
        
        }

        .caption {
          margin-top: 16px;
          text-align: center;
        }

        .caption h4 {
          font-size: 18px;
          margin-bottom: 4px;
          color: #111;
        }

        .caption p {
          font-size: 14px;
          color: #666;
        }

        /* FORCE PURE WHITE */
.featured-section,
.carousel-viewport,
.carousel-track,
.carousel-card,
.carousel-card img {

}

/* SOFT SHADOW – NO GREY FLOOR */
.carousel-card {
  box-shadow: none;
}


        /* PAUSE ON HOVER */
        .carousel-viewport:hover .carousel-track {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
