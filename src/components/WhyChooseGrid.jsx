export default function WhyChooseGrid() {
  const items = [
    {
      no: "01",
      title: "Multiple Events",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    },
    {
      no: "02",
      title: "Event Management",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    },
    {
      no: "03",
      title: "Credit Card Payment",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    },
    {
      no: "04",
      title: "Venue Management",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    },
    {
      no: "05",
      title: "Free Registering Management",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    },
    {
      no: "06",
      title: "Easy To Use",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nib"
    }
  ];

  return (
    <section className="why-choose-grid">
      <h2>Why Choose</h2>

      <div className="why-grid">
        {items.map((item, i) => (
          <div className="why-card" key={i}>
            <div className="why-badge">{item.no}</div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
