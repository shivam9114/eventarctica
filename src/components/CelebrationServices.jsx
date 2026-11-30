export default function CelebrationServices() {
  const services = [
    {
      title: "Holi Celebration",
      desc: "Immerse in vibrant colors and festive joy.",
      img: "https://www.showmaker.in/Holi-Event-Organisers-in-Gurgaon.png",
      icon: "fa-briefcase",
    },
    {
      title: "Diwali Celebration",
      desc: "Illuminate your world with Diwali’s brilliance.",
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.15-1536x1018.jpeg",
      icon: "fa-building",
    },
     {
     title: "Republic Day Celebration",
      desc: "Honour the spirit of nationhood.",
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.27.55-1536x1024.jpeg",
      icon: "fa-bolt"
    },
    {
      title: "Navratri Celebration",
      desc: "Dance to the rhythm of traditional beats.",
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.35.59.jpeg",
      icon: "fa-graduation-cap"
    },
    {
      title: "New Year Celebration",
      desc: "Ring in the new year with style and sparkle.",
      img: "https://contarctica.com/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-11.31.39-1536x1018.jpeg",
      icon: "fa-graduation-cap"
    },
    {
      title: "Christmas Celebration",
      desc: "Experience the magic of the season.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShrNCZU6ExzC335pF34HcscozYS3eAA9Q__DTHVhw0wyipyBIZOFadBvdz&s=10",
      icon: "fa-gift",
    },
  ];

  return (
    <section className="celebration-section">
      <h2 className="section-title">We do <span>Celebrations</span> </h2>

      <div className="cards">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <img src={s.img} alt={s.title} />

            <div className="card-content">
              <div className="icon-circle">
                <i className={`fa ${s.icon}`} />
              </div>

              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .celebration-section {
          padding: 90px 6%;
          background: #ffffff;
        }

        .section-title span {   
           color: #ff7800;

      }


        .section-title {
          text-align: center;
          font-size: 34px;
          font-weight: 700;
          color: #000;
          letter-spacing: 1px;
          margin-bottom: 60px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 12px 35px rgba(0,0,0,0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .card img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
          border-radius: 8px;
        }

    .card-content {
  position: relative;
  margin: -60px 20px 24px;
  padding: 50px 22px 28px;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(8px);
  border-radius: 14px;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

/* ✅ Hover ONLY affects content */
.card:hover .card-content {
  transform: translateY(-6px);
  // box-shadow: 0 18px 50px rgba(0,0,0,0.18);
}


        .icon-circle {
          position: absolute;
          top: -26px;
          left: 50%;
          transform: translateX(-50%);
          width: 52px;
          height: 52px;
          background: #115cfa;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 20px;
          box-shadow: 0 8px 20px rgba(59, 43, 201, 0.45);
        }

        .card-content h3 {
          margin: 16px 0 8px;
          font-size: 20px;
          color: #222;
        }

        .card-content p {
          font-size: 15px;
          color: #555;
          line-height: 1.6;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .cards {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 28px;
          }
        }
      `}</style>
    </section>
  );
}
