// src/components/Footer.jsx
import {
  Coffee,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

export default function Footer({ scrollTo }) {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          {/* COLUMNA 1 - Logo y Descripción */}
          <div className="col-lg-3 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Coffee size={32} className="text-warning" />
              <h4 className="mb-0 fw-bold">Café Deluxe</h4>
            </div>
            <p className="small text-secondary">
              El mejor café artesanal de la ciudad. Calidad, tradición y pasión
              en cada taza desde 2020.
            </p>
          </div>

          {/* COLUMNA 2 - Enlaces Rápidos */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-warning mb-3 fw-bold">Enlaces Rápidos</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a
                  href="#hero"
                  className="text-decoration-none text-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#hero");
                  }}
                  style={{ transition: "color 0.3s", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                  onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
                >
                  Inicio
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#about"
                  className="text-decoration-none text-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#about");
                  }}
                  style={{ transition: "color 0.3s", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                  onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
                >
                  Nosotros
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#menu"
                  className="text-decoration-none text-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#menu");
                  }}
                  style={{ transition: "color 0.3s", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                  onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
                >
                  Menú
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#contact"
                  className="text-decoration-none text-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact");
                  }}
                  style={{ transition: "color 0.3s", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                  onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3 - Dirección y Contacto */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-warning mb-3 fw-bold">Contacto</h5>
            <div className="mb-2 d-flex align-items-start">
              <MapPin
                size={18}
                className="text-warning me-2 mt-1 flex-shrink-0"
              />
              <span className="small text-secondary">
                Av. Corrientes 1234
                <br />
                Buenos Aires, Argentina
              </span>
            </div>
            <div className="mb-2 d-flex align-items-center">
              <Phone size={18} className="text-warning me-2" />
              <span className="small text-secondary">+54 11 1234-5678</span>
            </div>
            <div className="d-flex align-items-center">
              <Mail size={18} className="text-warning me-2" />
              <span className="small text-secondary">info@cafedeluxe.com</span>
            </div>
          </div>

          {/* COLUMNA 4 - Horarios y RRSS */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-warning mb-3 fw-bold">Horarios</h5>
            <div className="mb-3">
              <div className="d-flex align-items-start mb-2">
                <Clock
                  size={18}
                  className="text-warning me-2 mt-1 flex-shrink-0"
                />
                <div className="small text-secondary">
                  <strong>Lun - Vie:</strong> 7:00 - 22:00
                  <br />
                  <strong>Sáb - Dom:</strong> 8:00 - 23:00
                </div>
              </div>
            </div>

            <h6 className="text-warning mb-2 fw-bold">Síguenos</h6>
            <div className="d-flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary"
                style={{ transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary"
                style={{ transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary"
                style={{ transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
                onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <hr className="border-secondary my-4" />
        <div className="row">
          <div className="col text-center">
            <p className="small text-secondary mb-0">
              © 2024 Café Deluxe. Todos los Derechos Reservados. | Hecho con ❤️
              por el Gran Ché Rocky EagleEye.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
