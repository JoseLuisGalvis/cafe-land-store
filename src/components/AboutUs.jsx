// src/components/AboutUs.jsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import heroImg from "../assets/images/hero-cafe.jpg";

export default function AboutUs() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef();

  useEffect(() => {
    // PARALLAX SUAVE (100% seguro)
    gsap.to(bgRef.current, {
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.7,
      },
    });

    // 📌 Animación del contenido
    gsap.fromTo(
      [titleRef.current, textRef.current],
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 75%",
          toggleActions: "play none none reset",
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      className="min-vh-100 d-flex align-items-center position-relative overflow-hidden"
    >
      {/* Fondo con parallax */}
      <div
        ref={bgRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ background: `url(${heroImg}) center/cover` }}
      />

      {/* Oscurecimiento */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50" />

      {/* Contenido */}
      <div className="container position-relative text-white">
        <div className="row justify-content-end">
          <div className="col-lg-6 col-md-8">
            <h2 ref={titleRef} className="display-4 fw-bold mb-4">
              Sobre Nosotros
            </h2>
            <p ref={textRef} className="lead fs-5">
              En Café Deluxe seleccionamos los granos más exclusivos…
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
