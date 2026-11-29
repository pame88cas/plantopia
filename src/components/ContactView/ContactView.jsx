import { useState } from "react";
import "./ContactView.css";

export const ContactView = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section>
      <div className="section-title">
        <h1>¿Necesitás ayuda?</h1>
        <p>
          Si tu pedido no llegó, llegó dañado, o tenés alguna otra consulta,
          escribinos.
        </p>
      </div>

      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input type="text" required placeholder="Tu nombre" />
          </label>
          <label>
            Email
            <input type="email" required placeholder="tu@email.com" />
          </label>
          <label>
            Número de pedido <span className="optional">(opcional)</span>
            <input type="text" placeholder="Ej: #00123" />
          </label>
          <label>
            Mensaje
            <textarea required placeholder="Contanos qué pasó..." />
          </label>
          <button type="submit" className="btn-cta" style={{ width: "100%" }}>
            Enviar mensaje
          </button>
          {sent && (
            <p className="contact-success">
              ¡Gracias! Te vamos a responder a la brevedad. 🌱
            </p>
          )}
        </form>

        <div className="contact-info">
          <h3>Otras formas de contactarnos</h3>

          <a
            className="contact-item"
            href="https://wa.me/5490000000000"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon icon-whatsapp">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.26 4.9L2 22l5.25-1.38a9.96 9.96 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.2c-1.5 0-2.95-.4-4.21-1.17l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.25-8.14 8.25Zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.36-.77-1.86-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.06s.88 2.4 1 2.56c.12.17 1.74 2.67 4.22 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28Z" />
              </svg>
            </span>
            <div>
              <strong>WhatsApp</strong>
              <span>Respondemos de 10 a 19hs</span>
            </div>
          </a>

          <a className="contact-item" href="mailto:hola@plantopia.com">
            <span className="contact-icon icon-email">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3.5 6.5 12 13l8.5-6.5" />
              </svg>
            </span>
            <div>
              <strong>Email</strong>
              <span>hola@plantopia.com</span>
            </div>
          </a>

          <a
            className="contact-item"
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon icon-instagram">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <div>
              <strong>Instagram</strong>
              <span>@plantopia</span>
            </div>
          </a>

          <div className="contact-item" style={{ cursor: "default" }}>
            <span className="contact-icon icon-clock">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.2 2" />
              </svg>
            </span>
            <div>
              <strong>Horario de atención</strong>
              <span>Lunes a viernes, 10 a 19hs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
