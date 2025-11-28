// src/components/Hero.jsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import heroImg from "../assets/images/hero-cafe.jpg";

export default function Hero() {
  const contentRef = useRef();
  const bgRef = useRef();

  useEffect(() => {
    // 📌 Parallax del fondo
    gsap.to(bgRef.current, {
      y: 120,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    // 📌 Animación del contenido
    gsap.to(contentRef.current, {
      y: -180,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section
      id="hero"
      className="min-vh-100 d-flex align-items-center position-relative overflow-hidden"
    >
      {/* Fondo con movimiento */}
      <div
        ref={bgRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ background: `url(${heroImg}) center/cover` }}
      />

      {/* Capa oscura */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50" />

      {/* Contenido */}
      <div
        ref={contentRef}
        className="container-fluid position-relative text-white"
      >
        <div className="row">
          <div className="col-lg-6">
            <h1 className="display-4 fw-bold mb-3">Bienvenido a Café Deluxe</h1>
            <p className="lead mb-4">
              El mejor café de la ciudad, hecho con pasión y tradición.
            </p>
            <a href="#menu" className="btn btn-lg btn-warning fw-bold">
              Ver Menú
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
