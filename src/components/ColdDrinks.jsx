// src/components/ColdDrinks.jsx
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import coldDrinksBg from "../assets/images/cold-drinks-bg.jpg";
import frappe1 from "../assets/images/frappe1.jpg";
import smoothie1 from "../assets/images/smoothie1.jpg";
import lemonade1 from "../assets/images/lemonade1.jpg";
import tea1 from "../assets/images/tea1.jpg";
import milkshake1 from "../assets/images/milkshake1.png";
import coconut1 from "../assets/images/coconut1.jpg";

const coldDrinks = [
  {
    id: 1,
    name: "Frappé de Caramelo",
    img: frappe1,
    desc: "Delicioso frappé con toque de caramelo y crema.",
  },
  {
    id: 2,
    name: "Smoothie de Frutas",
    img: smoothie1,
    desc: "Batido natural de frutas frescas y yogurt.",
  },
  {
    id: 3,
    name: "Limonada Frozen",
    img: lemonade1,
    desc: "Refrescante limonada con hielo granizado.",
  },
  {
    id: 4,
    name: "Té Helado",
    img: tea1,
    desc: "Té negro frío con un toque de durazno.",
  },
  {
    id: 5,
    name: "Milkshake de Vainilla",
    img: milkshake1,
    desc: "Cremoso batido de helado de vainilla premium.",
  },
  {
    id: 6,
    name: "Agua de Coco",
    img: coconut1,
    desc: "Agua de coco natural, hidratante y refrescante.",
  },
];

export default function ColdDrinks() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  const [show, setShow] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    // Setear estado inicial
    gsap.set(titleRef.current, { opacity: 0, y: 50 });
    gsap.set(gridRef.current.children, { opacity: 0, y: 60 });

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

    // ANIMACIÓN DE ENTRADA
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(titleRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
    }).to(
      gridRef.current.children,
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      },
      "-=0.3"
    );
  }, []);

  const handleShow = (item) => {
    setActive(item);
    setShow(true);
  };

  return (
    <section
      id="cold-drinks"
      ref={sectionRef}
      className="min-vh-100 position-relative py-5 overflow-hidden"
    >
      <div
        ref={bgRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: `linear-gradient(rgba(0,100,200,0.3), rgba(0,50,150,0.3)), url(${coldDrinksBg}) center/cover`,
          zIndex: -1,
        }}
      />

      <div className="container position-relative">
        <h2
          ref={titleRef}
          className="display-4 fw-bold text-white text-center mb-5"
        >
          Bebidas Frías
        </h2>

        <div ref={gridRef} className="row g-4">
          {coldDrinks.map((d) => (
            <div key={d.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="card bg-dark text-white shadow-lg h-100 overflow-hidden"
                style={{ cursor: "pointer", transition: "transform 0.3s ease" }}
                onClick={() => handleShow(d)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  decoding="async"
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5 className="card-title fw-bold text-info">{d.name}</h5>
                  <p className="card-text small">{d.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {show && (
        <>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShow(false)}
            style={{ zIndex: 1040 }}
          />

          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ zIndex: 1050 }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content bg-dark text-white border-info">
                <div className="modal-header border-info">
                  <h5 className="modal-title text-info">{active?.name}</h5>

                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShow(false)}
                  />
                </div>

                <div className="modal-body p-0">
                  <img
                    src={active?.img}
                    alt={active?.name}
                    className="w-100"
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                  />
                  <p className="p-4 mb-0 lead">{active?.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
