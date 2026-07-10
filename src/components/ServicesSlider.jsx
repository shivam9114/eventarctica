import { useEffect, useRef } from "react";

const slides = [
  { img: "https://contarctica.com/wp-content/uploads/2025/01/Cyclothon-uai-720x960.webp", label: "Events" },
  { img: "https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp", label: "Exhibition" },
  { img: "https://contarctica.com/wp-content/uploads/2025/01/Events-uai-720x960.webp", label: "Production" },
  { img: "https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp", label: "Branding" },
  { img: "https://contarctica.com/wp-content/uploads/2025/01/Marketing-Agency-In-Delhi.webp", label: "Marketing" }
];

const CARD_WIDTH = 300;
const GAP = 40;
const STEP = CARD_WIDTH + GAP;
const INTERVAL = 2000;

export default function BlackServicesCarousel() {
  const trackRef = useRef(null);
  const position = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // duplicate once
    const totalWidth = slides.length * STEP;

    const slideOnce = () => {
      position.current += STEP;
      track.style.transition = "transform 0.6s ease";
      track.style.transform = `translateX(-${position.current}px)`;

      // invisible snap (NO flick)
      if (position.current >= totalWidth) {
        setTimeout(() => {
          track.style.transition = "none";
          position.current -= totalWidth;
          track.style.transform = `translateX(-${position.current}px)`;
        }, 600);
      }
    };

    timer.current = setInterval(slideOnce, INTERVAL);

    return () => clearInterval(timer.current);
  }, []);

  return (
    <section className="bs-final-section">
      <div className="bs-final-header">
        <span>OUR CAPABILITIES</span>
        <h2>
          Production <em>Excellence</em> in Events
        </h2>
        <div className="bs-line" />
      </div>

      <div className="bs-final-viewport">
        <div className="bs-final-track" ref={trackRef}>
          {[...slides, ...slides].map((s, i) => (
            <div className="bs-final-card" key={i}>
              <img src={s.img} alt={s.label} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bs-final-section {
          background: #000;
          padding: 90px 0 110px;
          overflow: hidden;
        }

        .bs-final-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .bs-final-header span {
          color: #3b82f6;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 600;
        }

        .bs-final-header h2 {
          color: #fff;
          font-size: 42px;
          margin: 12px 0;
          font-weight: 700;
        }

        .bs-final-header em {
          color: #ff7800;
          font-style: normal;
        }

        .bs-line {
          width: 60px;
          height: 3px;
          background: #3b82f6;
          margin: 0 auto;
        }

        .bs-final-viewport {
          overflow: hidden;
          width: 100%;
        }

        .bs-final-track {
          display: flex;
          gap: ${GAP}px;
          width: max-content;
          will-change: transform;
        }

        .bs-final-card {
          width: ${CARD_WIDTH}px;
          flex-shrink: 0;
          color: #fff;
        }

        .bs-final-card img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 14px;
          display: block;
        }

        .bs-final-card span {
          display: block;
          margin-top: 14px;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #e5e5e5;
        }
      `}</style>
    </section>
  );
}
