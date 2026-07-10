import { useEffect, useRef, useState } from "react";

export default function StatsSection() {
  const stats = [
    { icon: "fa-face-smile", value: 5000, label: "Happy Clients" },
    { icon: "fa-calendar-check", value: 5300, label: "Events Done" },
    { icon: "fa-briefcase", value: 15, label: "Years in Business" },
    { icon: "fa-users", value: 850, label: "Team Size" },
  ];

  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  /* Trigger only when section comes into view */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-grid">
        {stats.map((item, i) => (
          <StatCard
            key={i}
            icon={item.icon}
            value={item.value}
            label={item.label}
            start={startCount}
            delay={i * 350} // stagger effect
          />
        ))}
      </div>

      <style>{`
        .stats-section {
          padding: 0px 6%;
          background: #fff;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .stat-card {
          background: #f7f7f7;
          border-radius: 18px;
          padding: 40px 24px;
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s ease;
        }

        .stat-card.active {
          opacity: 1;
          transform: translateY(0);
        }

        .icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 16px;
          border-radius: 50%;
          background: #115cfa;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 22px;
        }

        .stat-card h3 {
          font-size: 42px;
          margin: 8px 0;
          color: #111;
        }

        .stat-card p {
          font-size: 16px;
          color: #333;
        }

        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

/* ------------------- COUNTER CARD ------------------- */

function StatCard({ icon, value, label, start, delay }) {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!start) return;

    const timer = setTimeout(() => {
      setActive(true);
      animateCount();
    }, delay);

    function animateCount() {
      const startValue = value > 100 ? 100 : 10;
      const duration = 1200;
      const startTime = performance.now();

      function update(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const current = Math.floor(
          startValue + (value - startValue) * progress
        );
        setCount(current);

        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    }

    return () => clearTimeout(timer);
  }, [start, value, delay]);

  return (
    <div className={`stat-card ${active ? "active" : ""}`}>
      <div className="icon">
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <h3>{count}+</h3>
      <p>{label}</p>
    </div>
  );
}
