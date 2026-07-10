export default function BrandsStrip() {
  const brands = [
    { name: "Cvent", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/BYD_Auto_Logo.svg/2560px-BYD_Auto_Logo.svg.png" },
    { name: "Ohana", src: "https://logomaster.ai/hs-fs/hubfs/white-logo-nike.jpg?width=1700&height=1148&name=white-logo-nike.jpg" },
    { name: "Acacia", src: "https://streamlit.io/images/brand/streamlit-logo-primary-colormark-lighttext.png" },
    { name: "Ozagi", src: "https://static.vecteezy.com/system/resources/thumbnails/009/370/583/small/3d-metaverse-infinite-logo-png.png" },
    { name: "Sony", src: "https://img.pikbest.com/origin/10/41/85/33DpIkbEsTw9y.png!f305cw" },
    { name: "Group", src: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Arrow_png_image.png" }
  ];

  return (
    <section className="brands-strip">
      {brands.map((brand, i) => (
        <div className="brand-cell" key={i}>
          <img src={brand.src} alt={brand.name} />
        </div>
      ))}
    </section>
  );
}
