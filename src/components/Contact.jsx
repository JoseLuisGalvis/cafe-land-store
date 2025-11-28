// src/components/Contact.jsx
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Mail, Phone, MapPin } from "lucide-react";
import contactBg from "../assets/images/contact-bg.jpg";

export default function Contact() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(titleRef.current, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      clearProps: "all",
    })
      .from(
        formRef.current,
        {
          x: -100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "all",
        },
        "-=0.5"
      )
      .from(
        mapRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "all",
        },
        "-=0.8"
      );
  }, []);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert(`Gracias ${formData.name}! Te contactaremos pronto.`);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-vh-100 d-flex align-items-center position-relative py-5"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${contactBg}) center/cover fixed`,
        border: "3px solid green",
      }}
    >
      <div className="container position-relative">
        {/* Título */}
        <div className="row mb-5">
          <div className="col text-center">
            <h2 ref={titleRef} className="display-4 fw-bold text-white mb-4">
              Contáctanos
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {/* FORMULARIO - Lado Izquierdo */}
          <div className="col-lg-6" ref={formRef}>
            <div className="card bg-dark text-white border-warning shadow-lg p-4">
              <h3 className="text-warning mb-4">Envíanos un mensaje</h3>

              {/* Info rápida */}
              <div className="mb-4">
                <div className="d-flex align-items-center mb-2">
                  <Mail size={20} className="text-warning me-2" />
                  <span>info@cafedeluxe.com</span>
                </div>
                <div className="d-flex align-items-center mb-2">
                  <Phone size={20} className="text-warning me-2" />
                  <span>+54 11 1234-5678</span>
                </div>
                <div className="d-flex align-items-center">
                  <MapPin size={20} className="text-warning me-2" />
                  <span>Av. Corrientes 1234, CABA</span>
                </div>
              </div>

              {/* Formulario */}
              <div>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Nombre
                  </label>
                  <input
                    type="text"
                    className="form-control bg-secondary text-white border-0"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control bg-secondary text-white border-0"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Mensaje
                  </label>
                  <textarea
                    className="form-control bg-secondary text-white border-0"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  className="btn btn-warning btn-lg w-100 fw-bold"
                >
                  Enviar Mensaje
                </button>
              </div>
            </div>
          </div>

          {/* MAPA - Lado Derecho */}
          <div className="col-lg-6" ref={mapRef}>
            <div className="card bg-dark border-warning shadow-lg h-100 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168882144834!2d-58.38375908477058!3d-34.60373098045828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacf5031bbb7%3A0xf9f3c5bb73508fcc!2sAv.%20Corrientes%201234%2C%20C1043%20CABA!5e0!3m2!1ses!2sar!4v1234567890123!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "500px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Café Deluxe"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
