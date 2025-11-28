// src/components/Navbar.jsx
import { Coffee, Sun, Moon } from "lucide-react";

export default function Navbar({ dark, toggle, scrollTo }) {
  return (
    <nav
      className={`navbar navbar-expand-md fixed-top shadow-sm ${
        dark ? "navbar-dark bg-dark" : "navbar-light bg-white"
      }`}
      style={{ backdropFilter: "blur(4px)" }}
    >
      <div className="container">
        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#hero");
          }}
        >
          <Coffee size={28} className="text-warning" />
          <span className="fw-bold fs-4">Café Deluxe</span>
        </a>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu colapsable */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-md-3">
            <li className="nav-item">
              <a
                className="nav-link"
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#hero");
                }}
              >
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#about");
                }}
              >
                Nosotros
              </a>
            </li>

            {/* Dropdown Menú */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#menu"
                id="menuDropdown"
                role="button"
                data-bs-toggle="dropdown"
              >
                Menú
              </a>

              <ul className="dropdown-menu">
                <li>
                  <a
                    className="dropdown-item"
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#menu");
                    }}
                  >
                    Cafés Especiales
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#cold-drinks"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#cold-drinks");
                    }}
                  >
                    Bebidas Frías
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#pastries"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#pastries");
                    }}
                  >
                    Repostería
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
              >
                Contacto
              </a>
            </li>
          </ul>

          {/* DARK MODE SWITCH */}
          <div className="d-flex align-items-center ms-md-3">
            <span className="me-2">{dark ? <Moon /> : <Sun />}</span>

            <div
              className="form-check form-switch"
              style={{ paddingLeft: "2.5rem" }}
            >
              <input
                className="form-check-input"
                type="checkbox"
                checked={dark}
                onChange={toggle}
                id="darkModeSwitch"
              />
              <label className="form-check-label" htmlFor="darkModeSwitch">
                {dark ? "Oscuro" : "Claro"}
              </label>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
