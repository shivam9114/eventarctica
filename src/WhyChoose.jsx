export default function WhyChooseUs() {
  const items = [
    {
      title: "Link Building Providers",
      desc:
        "Habitant pellentesque morbi tristique senectus et netus et malesuada fames.",
      icon: "⬢"
    },
    {
      title: "SEO Assistance",
      desc:
        "Senectus et netus et malesuada fames ac turpis netus egestas.",
      icon: "▲"
    },
    {
      title: "Remarketing Solutions",
      desc:
        "Turpis egestas vivamus tincidunt. Pellentesque habitant morbi.",
      icon: "◼"
    },
    {
      title: "Influencer Promotion",
      desc:
        "Zallentesque habitant morbi tristique senectus et netus.",
      icon: "▢▢"
    }
  ];

  return (
    <section className="why-section">
      <div className="why-header">
        <span className="why-eyebrow">OUR WORKS</span>
        <h2>
          Why Choosing Us Is{" "}
          <span className="highlight">The Best</span> Option
          <br />
          For Increasing Sales
        </h2>
      </div>

      <div className="why-grid">
        {items.map((item, i) => (
          <div className="why-card" key={i}>
            <div className="why-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
