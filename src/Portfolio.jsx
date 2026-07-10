export default function Portfolio() {
  const items = [
    {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/10/Portifolio-10.jpg",
      tag: "BRANDING",
      title: "Mobile App Development",
      desc: "Pretium aenean pharetra magna ac. Ut pharetra sit amet aliquam id diam."
    },
    {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/09/Portifolio-4.jpg",
      tag: "BRANDING",
      title: "Agency Insights",
      desc: "Tellus at urna condimentum mattis pellentesque. At volutpat diam."
    },
    {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/09/Portifolio-4.jpg",
      tag: "BRANDING",
      title: "Content Marketing",
      desc: "Tortor posuere ac ut consequat semper viverra nam."
    },
    {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/10/Portifolio-10.jpg",
      tag: "BRANDING",
      title: "Email Marketing",
      desc: "Nunc lobortis mattis aliquam faucibus purus in massa."
    },

     {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/10/Portifolio-10.jpg",
      tag: "BRANDING",
      title: "Email Marketing",
      desc: "Nunc lobortis mattis aliquam faucibus purus in massa."
    },
    {
      image: "https://daas.wpengine.com/wp-content/uploads/2023/10/Portifolio-10.jpg",
      tag: "BRANDING, WEB DEVELOPMENT",
      title: "Advertising & Branding",
      desc: "Porta lorem mollis aliquam ut porttitor leo."
    }
  ];

  return (
    <section className="portfolio-section">
      <div className="portfolio-layout">
        
        {/* LEFT INTRO */}
        <div className="portfolio-intro">
          <h2>
            Our <span className="highlight">Designers</span>
            <br />Portfolio
          </h2>

          <p>
            Accumsan sit amet nulla facilisi morbi tempus iaculis urna
            elementum pulvinar etiam non quam lacus suspendisse.
          </p>

          <button className="primary-btn">View All Projects</button>
        </div>

        {/* RIGHT GRID */}
        <div className="portfolio-grid">
          {items.map((item, i) => (
            <div className="portfolio-card" key={i}>
              <div className="portfolio-img">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="portfolio-content">
                <span className="portfolio-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
