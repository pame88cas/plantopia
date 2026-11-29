import { Link } from "react-router-dom";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer>
      <p>© Plantopía — Talento Tech</p>
      <nav>
        <ul className="nav-list">
          <li>
            <Link to="/contacto">Contacto</Link>
          </li>
          <li>
            <a
              href="https://wa.me/5490000000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              Whatsapp
            </a>
          </li>
          <li>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
};
