import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';
import certificateJap from '../assets/certificado-jap.png';
import certificateGenexus from '../assets/certificado-genexus.png';
import certificateReact from '../assets/certificado-react.png';
import certificatePromesas from '../assets/certificado-promesas.png';
import certificateJavascript from '../assets/certificado-javascript.png';

const certifications = [
  {
    id: 'certificado-jap',
    title: 'Desarrollo Web – Jóvenes a Programar',
    description:
      'Formación en desarrollo web que abarca fundamentos de programación, HTML, CSS y JavaScript, junto con el uso de herramientas y tecnologías para la creación de aplicaciones web.',
    image: certificateJap,
  },
  {
    id: 'certificado-genexus',
    title: 'Genexus analista jr',
    description:
      'Formación como Analista GeneXus Junior, centrada en el desarrollo de aplicaciones mediante GeneXus, el diseño de bases de datos y la implementación de funcionalidades a partir de requerimientos.',
    image: certificateGenexus,
  },
  {
    id: 'certificado-react',
    title: 'Fundamentos react',
    description:
      'Fundamentos de React: componentes, props, estados, hooks y creación de interfaces dinámicas y reutilizables.',
    image: certificateReact,
  },
  {
    id: 'certificado-promesas',
    title: 'Promesas Javascript',
    description:
      'Formación en promesas de JavaScript, incluyendo su funcionamiento, manejo de operaciones asíncronas y uso de métodos como then, catch y finally.',
    image: certificatePromesas,
  },
  {
    id: 'certificado-javascript',
    title: 'Javascript',
    description:
      'Formación en los fundamentos de JavaScript, abordando la sintaxis del lenguaje, variables, tipos de datos, estructuras de control, funciones, manipulación del DOM, eventos y manejo de operaciones asíncronas.',
    image: certificateJavascript,
  },
];

function CertificationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useScrollReveal();
  const move = (direction) =>
    setActiveIndex(
      (current) =>
        (current + direction + certifications.length) % certifications.length
    );

  return (
    <section
      id="certificaciones"
      className="certifications-section"
      ref={sectionRef}
    >
      <div className="certifications-content">
        <header
          className="certifications-header"
          data-reveal
          data-visible="false"
        >
          <h2>
            Certifica<span>ciones</span>
          </h2>
          <p>
            Cursos y certificaciones que respaldan mis conocimientos y mi
            compromiso con el aprendizaje continuo.
          </p>
        </header>
        <div
          className="certification-carousel"
          aria-label="Carrusel de certificaciones"
        >
          <button
            className="certification-arrow certification-arrow-prev"
            type="button"
            onClick={() => move(-1)}
            aria-label="Certificación anterior"
          >
            ‹
          </button>
          <div className="certification-stage" aria-live="polite">
            {certifications.map((certification, index) => {
              const isActive = index === activeIndex;
              const isPrevious = index === (activeIndex - 1 + certifications.length) % certifications.length;
              const isNext =
                index === (activeIndex + 1) % certifications.length;
              const position = isActive
                ? 'active'
                : isPrevious
                  ? 'previous'
                  : isNext
                    ? 'next'
                    : 'hidden';
              return (
                <article
                  className={`certification-card certification-card-${position}`}
                  key={certification.id}
                  aria-hidden={!isActive}
                >
                  <div className="certification-image-wrap">
                    <img
                      src={certification.image}
                      alt={`Certificado: ${certification.title}`}
                    />
                  </div>
                  <div className="certification-caption">
                    <span>Certificado</span>
                    <h3>{certification.title}</h3>
                    <p>{certification.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <button
            className="certification-arrow certification-arrow-next"
            type="button"
            onClick={() => move(1)}
            aria-label="Certificación siguiente"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default CertificationsSection;
