import { useState } from "react";
import "./Item.css";
export const Item = ({ name, price, description, image, children }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = (e) => {
    // evita que el click dispare el <Link> al detalle (en el catálogo)
    e.preventDefault();
    e.stopPropagation();
    setIsFlipped((prev) => !prev);
  };

  return (
    <article className="card">
      <div className="card-image-wrapper">
        <div className={`card-flip-inner${isFlipped ? " is-flipped" : ""}`}>
          <div className="card-face card-face-front">
            <img src={image} />
            <div className="card-panel">
              <span className="card-panel-tag">Cuidados</span>
              <span className="card-panel-text">{description}</span>
            </div>
            <button
              type="button"
              className="card-flip-btn"
              onClick={handleFlip}
              aria-label="Ver cuidados"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M12 11v6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="7.3" r="1.15" fill="currentColor" />
              </svg>
            </button>
          </div>

          <div className="card-face card-face-back">
            <span className="card-back-title">Cómo cuidarla</span>
            <p className="card-back-text">{description}</p>
            <button
              type="button"
              className="card-flip-btn-back"
              onClick={handleFlip}
            >
              Volver
            </button>
          </div>
        </div>
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
      <p>${price}</p>

      {/* Podemos usar children y reutilizar este componente */}
      {children}
    </article>
  );
};
