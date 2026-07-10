import { useState } from "react";

const services = [
  {
    title: "Finishes",
    desc: "Premium surface finishes engineered to enhance durability, aesthetics, and long-term performance across all event setups.",
    image: "https://img.freepik.com/free-photo/classic-restaurant-witn-red-curtains-stage_140725-9392.jpg?t=st=1768553113~exp=1768556713~hmac=ecc6d1f21c9869563b82292d415193641ee7107dd293507a386b276bc2a0ada8&w=2000"
  },
  {
    title: "Sleek Design",
    desc: "Minimal, modern designs that balance visual impact with functional efficiency for seamless event experiences.",
    image: "https://img.freepik.com/premium-photo/business-meeting-asia_53876-85988.jpg?w=2000"
  },

    {
    title: "Sleek Design",
    desc: "Minimal, modern designs that balance visual impact with functional efficiency for seamless event experiences.",
    image: "https://img.freepik.com/premium-photo/beautifully-organized-event-round-served-table-banquet-ready-guests-round-decorated-table-with-empty-plate-glasses-forks-napkin-elegant-dinner-table_73492-1423.jpg?w=2000"
  },

    {
    title: "Sleek Design",
    desc: "Minimal, modern designs that balance visual impact with functional efficiency for seamless event experiences.",
    image: "https://img.freepik.com/free-photo/table-setting-with-focus-goblets-plates_8353-9901.jpg?t=st=1768549614~exp=1768553214~hmac=eb473a33cb03fda2a8bb0962d88733f17c42d8fd54f1f98960da4e9d7e3009a5&w=2000"
  },


    {
    title: "Sleek Design",
    desc: "Minimal, modern designs that balance visual impact with functional efficiency for seamless event experiences.",
    image: "https://img.freepik.com/free-photo/front-view-friends-having-lunch_23-2150598403.jpg?t=st=1768549642~exp=1768553242~hmac=8e93788faef50b857e0d3542d874eca6700bfd3bd1fe9e651d6a3b1d3871adbc&w=2000"
  },

   {
    title: "Sleek Design",
    desc: "Minimal, modern designs that balance visual impact with functional efficiency for seamless event experiences.",
    image: "https://img.freepik.com/premium-photo/ice-cream-glass-table-restaurant_1048944-11543202.jpg?w=2000"
  },
  
  {
    title: "Advanced Sensors",
    desc: "Smart monitoring systems that adapt in real time to ensure precision, safety, and optimized performance.",
    image: "https://img.freepik.com/premium-photo/evening-event-with-flowers-wine-bottles-tables_665346-110845.jpg?uid=P156952179&ga=GA1.1.35736887.1766467093&semt=ais_hybrid&w=740&q=80"
  }
];

export default function ServicesFeatureSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="svc-wrap">
      <div className="svc-card">
        {/* LEFT */}
        <div className="svc-left">
          {services.map((item, i) => (
            <div
              key={i}
              className={`svc-item ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              <div className="svc-head">
                <span className="svc-icon">{active === i ? "−" : "+"}</span>
                <h4>{item.title}</h4>
              </div>

              <div className="svc-body">
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="svc-visual">
          <div
            className="svc-image"
            style={{ backgroundImage: `url(${services[active].image})` }}
          />
        </div>
      </div>

      <style>{`
        /* SECTION */
        .svc-wrap {
          padding: 100px 0;
          background: #ffffff;
        }

        /* CARD CONTAINER */
        .svc-card {
          max-width: 1300px;
          margin: 0 auto;
          background: #f7f7f7;
          border-radius: 28px;
          padding: 30px;
          position: relative;
          overflow: hidden;
          display: flex;
          min-height: 620px;
        }

        /* LEFT SIDE */
        .svc-left {
          width: 40%;
          z-index: 2;
        }

        .svc-item {
          background: #efefef;
          border-radius: 16px;
          padding: 11px 11px;
          margin-bottom: 10px;
          cursor: pointer;
          transition: background 0.3s ease;
          border: 1px solid #fff;
        }

        .svc-item.active {
          background: #eaeaea;
        }

        .svc-head {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .svc-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ff7800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: 600;
        }

        .svc-head h4 {
          font-size: 16px;
          font-weight: 600;
          color: #111;
          margin: 0;
        }

        /* SMOOTH OPEN (NO JUMP) */
        .svc-body {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.45s ease, opacity 0.3s ease;
        }

        .svc-item.active .svc-body {
          max-height: 120px;
          opacity: 1;
          margin-top: 10px;
        }

        .svc-body p {
          font-size: 14px;
          line-height: 1.6;
          color: #555;
          margin-top: 0;
        }

        /* RIGHT VISUAL */
        .svc-visual {
          position: absolute;
          top: 0;
          right: 0;
          width: 58%;
          height: 100%;
          pointer-events: none;
        }

        .svc-image {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center right;
          transition: background-image 0.5s ease;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .svc-card {
            flex-direction: column;
            padding: 40px;
          }

          .svc-left {
            width: 100%;
          }

          .svc-visual {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
