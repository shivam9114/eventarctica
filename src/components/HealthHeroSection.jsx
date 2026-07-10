import { useEffect, useRef, useState } from "react";
import "./HealthHeroSection.css";

export default function HealthHeroSection() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      const totalScroll = rect.height - viewHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScroll);

      setProgress(scrolled / totalScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Blur crossfade math
  const blurStart = 0.3;
  const blurEnd = 0.65;

  const blurProgress =
    progress < blurStart
      ? 0
      : progress > blurEnd
      ? 1
      : (progress - blurStart) / (blurEnd - blurStart);

  return (
    <section ref={sectionRef} className="health-hero">
      {/* BASE IMAGE */}
      <div
        className="health-bg-base"
        style={{
          transform: `translateY(${progress * 60}px)`
        }}
      />

      {/* BLUR IMAGE */}
      <div
        className="health-bg-blur"
        style={{
          opacity: blurProgress
        }}
      />

      {/* OVERLAY */}
      <div className="health-overlay" />

      {/* CONTENT */}
      <div className="health-inner">
        <div className={`health-intro ${blurProgress > 0.2 ? "dim" : ""}`}>
          <span className="health-tag">Health</span>

          <h1>
            Know <br /> your body <br /> by heart.
          </h1>

          <p>
            The more insights you have, the more empowered you are to take
            action. From the ECG app to the Vitals app and more, Apple Watch
            Series 11 provides a bigger picture of your health.
          </p>
        </div>

        {blurProgress > 0.3 && (
          <div className="health-details">
            <h2>Get notified of chronic high blood<br></br> pressure. Get it now</h2>

            <p className="health-desc">
              Hypertension, or high blood pressure, impacts over 1.3 
              billion adults worldwide and is a leading cause of a heart 
              attack, stroke, and kidney disease. The condition frequently
              goes undiagnosed because it often has no symptoms — and even 
              during a doctor’s visit, with a single measurement it can
               be easily missed.


            </p>

            <div className="health-features">
              <div className="feature">
             <img
              src="https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_alerts__bdffohb8ibs2_large_2x.png"
              alt="Science icon"
              className="feature-icon"
             />
            <p>
         Receive hypertension notifications just by wearing your watch. Series 11 can notify you if it identifies patterns of hypertension.1 How? The optical sensor provides data to an algorithm that can detect potential hypertension by analyzing how your blood vessels respond to beats of the heart over 30-day periods.
            </p>
          </div>

             <div className="feature">
             <img
              src="https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_insights__ejnxszrlnqeu_large_2x.png"
              alt="Science icon"
              className="feature-icon"
             />
            <p>
          Groundbreaking insights. Grounded in science. We developed hypertension notifications using advanced machine learning methods and a series of studies totaling over 100,000 participants. The feature was then validated in a clinical study.
            </p>
          </div>
              <div className="feature">
             <img
              src="https://www.apple.com/v/apple-watch-series-11/c/images/overview/health/health_icon_blood_pressure__ea2yxkpcxywm_large_2x.png"
              alt="Science icon"
              className="feature-icon"
             />
            <p>
         Set up a blood pressure log. If you receive a hypertension notification and have access to a blood pressure cuff, you can track your blood pressure in the Health app on iPhone to create a report that will lead to more meaningful conversations with your healthcare provider.

            </p>
          </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
