export default function WelcomeActions() {
  const actions = [
    {
      icon: "📺",
      title: "Latest Video Sermon"
    },
    {
      icon: "🎵",
      title: "Latest Podcast Sermon"
    },
    {
      icon: "👥",
      title: "Celebration’s Upcoming Events"
    },
    {
      icon: "🚌",
      title: "Find A Church Location"
    }
  ];

  return (
    <section className="welcome-actions">
      <div className="welcome-grid">

        {/* LEFT CONTENT */}
        <div className="welcome-content">
          <span className="welcome-eyebrow">Welcome</span>

          <h2>
            You Matter To <br />
            God. You Matter <br />
            to Us
          </h2>

          <p>
            See how we view God, Jesus, the Bible, man, and many
            significant aspects of our faith. Firmly rooted in
            Scripture, the beliefs guide our decisions.
          </p>

          <button className="welcome-btn">Learn More</button>
        </div>

        {/* RIGHT ACTION GRID */}
        <div className="welcome-cards">
          {actions.map((item, i) => (
            <div className="welcome-card" key={i}>
              <div className="welcome-icon">{item.icon}</div>
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
