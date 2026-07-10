export default function GrowthSection() {
  return (
    <section className="growth-section">
      <div className="growth-wrapper">

        {/* IMAGE */}
        <div className="growth-image">
          <img src="https://diiaevents.in/images/collaborative-process-indian-business.jpg" alt="Business growth" />
        </div>

        {/* CONTENT */}
        <div className="growth-content">
          <span className="growth-eyebrow">Business Tasks</span>

          <h2>
            I’ll Help Your <br />
            Businesses Grow!
          </h2>

          <p>
            A personal assistant helps with time and daily management,
            scheduling of meetings, correspondence, and note taking.
            The role of a personal assistant can be varied, such as
            answering phone calls, scheduling meetings, emailing,
            texts etc.
          </p>

          <button className="outline-btn">Learn More</button>
        </div>

      </div>
    </section>
  );
}
