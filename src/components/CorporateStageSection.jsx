import { useEffect, useRef, useState } from "react";

export default function CorporateStageSection() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          setActive(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`stage-section ${active ? "active" : ""}`}
    >
      {/* STAGE */}
      <div className="stage">
        <div className="stage-front"></div>
      </div>

      {/* LIGHTS */}
      <div className="lights">
        <span className="light left"></span>
        <span className="light center"></span>
        <span className="light right"></span>
      </div>

      {/* TEXT */}
      <div className="stage-content">
        <h2>Corporate Event Experience</h2>
        <p>Lighting • Sound • Precision Execution</p>
      </div>

      <style>{`
        .stage-section {
          position: relative;
          min-height: 100vh;
          background: radial-gradient(circle at center, #0b1d3a, #020814);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        /* STAGE BASE */
        .stage {
          position: absolute;
          bottom: 0;
          width: 70%;
          height: 140px;
          background: linear-gradient(180deg, #222, #000);
          border-radius: 12px 12px 0 0;
          box-shadow: 0 -20px 60px rgba(0,0,0,0.8);
        }

        .stage-front {
          position: absolute;
          bottom: -20px;
          left: 0;
          width: 100%;
          height: 40px;
          background: #000;
          border-radius: 0 0 12px 12px;
        }

        /* LIGHT BEAMS */
        .lights {
          position: absolute;
          top: -10%;
          width: 100%;
          height: 120%;
          pointer-events: none;
        }

        .light {
          position: absolute;
          top: 0;
          width: 260px;
          height: 100%;
          background: radial-gradient(
            ellipse at top,
            rgba(17,92,250,0.6),
            rgba(17,92,250,0.15),
            transparent 70%
          );
          opacity: 0;
          filter: blur(8px);
          transform: translateY(-30px);
          transition: opacity 1s ease, transform 1s ease;
        }

        .light.left {
          left: 15%;
          transform: rotate(-12deg);
        }

        .light.center {
          left: 50%;
          transform: translateX(-50%);
        }

        .light.right {
          right: 15%;
          transform: rotate(12deg);
        }

        /* TEXT */
        .stage-content {
          position: relative;
          z-index: 3;
          text-align: center;
        }

        .stage-content h2 {
          font-size: 48px;
          margin-bottom: 10px;
        }

        .stage-content p {
          font-size: 18px;
          opacity: 0.85;
        }

        /* ACTIVE STATE (ON SCROLL 50%) */
        .stage-section.active .light {
          opacity: 1;
          transform: translateY(0);
          animation: sweep 4s infinite alternate ease-in-out;
        }

        @keyframes sweep {
          from { filter: blur(10px); }
          to { filter: blur(4px); }
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .stage {
            width: 90%;
          }

          .stage-content h2 {
            font-size: 34px;
          }
        }
      `}</style>
    </section>
  );
}
