import "./Hero.css";

export const Hero = () => {
  const handleVerCatalogo = () => {
    document
      .getElementById("catalogo-grid")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="hero">
      <div className="hero-media" />
      <div className="hero-text">
        <span className="eyebrow">Plantas de interior</span>
        <h1>Verde para tu espacio, cuidado para vos.</h1>
        <p>
          Elegimos cada planta pensando en que sea fácil de cuidar, y te
          dejamos los tips para que no se te muera en la primera semana.
        </p>
        <button type="button" className="btn-cta" onClick={handleVerCatalogo}>
          Ver catálogo
        </button>
      </div>
    </div>
  );
};
