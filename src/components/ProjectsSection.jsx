import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';
import ordenaImage from '../assets/ordena.png';
import interfazMentor from '../assets/interfaz-mentor.png';
import perfumeMentor from '../assets/mentor-perfume.png';
import cuadriculaMentor from '../assets/mentor-cuadricula.png';
import articuloMentor from '../assets/mentor-articulo.png';

const projectTypes = [
  { id: 'desarrollo', label: 'Desarrollo', icon: 'code' },
  { id: 'interfaces', label: 'Interfaces', icon: 'screen' },
];

const projects = {
  desarrollo: [
    {
      id: 'ordena',
      title: 'Ordena - sistema gestor de pedidos',
      description:
        'Sistema de gestión de pedidos para pequeños comercios, que permite administrar clientes, productos, repartidores y órdenes, con seguimiento de entregas y control de estados desde una API centralizada.',
      image: ordenaImage,
      tools: ['React', 'Node.js', 'Express', 'PostgreSQL'],
      demo: 'https://order-management-system-frontend-sigma.vercel.app/',
      github: 'https://github.com/bryanribero/order_management_system',
    },
  ],
  interfaces: [
    {
      id: 'Perfil-de-enlaces-a-redes-sociales',
      title: 'Perfil de enlaces a redes sociales',
      description:
        'Recreé una interfaz de perfil de redes sociales a partir de un diseño de referencia, replicando su estructura y estilos mediante HTML y CSS.',
      image: interfazMentor,
      tools: ['HTML', 'CSS'],
      demo: 'https://social-links-profile-alpha-virid.vercel.app/',
      frontendmentor:
        'https://www.frontendmentor.io/solutions/responsive-social-links-profile-W6Vtlh8pw2',
    },
    {
      id: 'Tarjeta-de-presentación-de-producto',
      title: 'Tarjeta de presentación de producto',
      description:
        'Recreación de una tarjeta de presentación de producto a partir de un diseño de referencia, trabajando su estructura visual y adaptación a distintos tamaños de pantalla con HTML y CSS.',
      image: perfumeMentor,
      tools: ['HTML', 'CSS'],
      demo: 'https://product-preview-card-component-two-olive.vercel.app/',
      frontendmentor:
        'https://www.frontendmentor.io/solutions/responsive-using-flexbox-in-product-eJUIVhNiPN',
    },
    {
      id: 'seccion-testimonios',
      title: 'Sección de testimonios en cuadrícula',
      description:
        'Recreación de una sección de testimonios a partir de un diseño de referencia, utilizando HTML y CSS Grid para organizar las tarjetas y adaptar su distribución a distintos tamaños de pantalla.',
      image: cuadriculaMentor,
      tools: ['HTML', 'CSS'],
      demo: 'https://testimonials-grid-section-blond-nine.vercel.app/',
      frontendmentor:
        'https://www.frontendmentor.io/solutions/responsive-grid-testimonials-section-n70JqJuhnE',
    },
    {
      id: 'articulo-vista-previa',
      title: 'Componente de vista previa de artículo',
      description:
        'Recreación de un componente para mostrar la vista previa de un artículo, trabajando la distribución del contenido, la presentación de imágenes y los elementos interactivos para compartir en redes sociales mediante HTML, CSS y animaciones.',
      image: articuloMentor,
      tools: ['HTML', 'CSS'],
      demo: 'https://article-preview-component-eta-tan.vercel.app/',
      frontendmentor:
        'https://www.frontendmentor.io/solutions/responsive-design-ETSf1Qd7E6',
    },
  ],
};

function TypeIcon({ type }) {
  return type === 'code' ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 5-7 7 7 7M16 5l7 7-7 7M14 3l-4 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="14" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  );
}

function ToolIcon({ name }) {
  const icons = {
    React: (
      <>
        <circle cx="12" cy="12" r="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </>
    ),
    'Node.js': (
      <>
        <path d="m12 2 9 5v10l-9 5-9-5V7z" />
        <text x="12" y="14" textAnchor="middle">
          JS
        </text>
      </>
    ),
    Express: (
      <text x="12" y="16" textAnchor="middle" className="express-mark">
        ex
      </text>
    ),
    PostgreSQL: (
      <>
        <path d="M7 20c-2-2-2-7-1-11 1-4 4-6 8-5 4 0 6 3 6 7 0 2-1 3-3 3l-1 5-2 1-1-5h-2l-1 5z" />
        <circle cx="15" cy="8" r=".7" />
      </>
    ),
    HTML: (
      <>
        <path d="m4 3 1.5 17L12 22l6.5-2L20 3z" />
        <path d="M8 7h8l-.4 3H9l.3 3h6l-.5 4-2.8.8-2.8-.8-.2-2" />
      </>
    ),
    CSS: (
      <>
        <path d="m4 3 1.5 17L12 22l6.5-2L20 3z" />
        <path d="M8 7h8l-.3 3H9l.3 3h6l-.5 4-2.8.8-2.8-.8-.2-2" />
      </>
    ),
  };

  return (
    <svg
      className={`tool-icon tool-icon-${name.toLowerCase().replace(/[^a-z]/g, '')}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {icons[name] ?? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <text x="12" y="16" textAnchor="middle">
            {name.slice(0, 1)}
          </text>
        </>
      )}
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card" data-reveal data-visible="false">
      <div
        className={`project-preview${project.image ? ' project-preview-has-image' : ''}`}
        role="img"
        aria-label={`Vista previa de ${project.title}`}
      >
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" />
        ) : (
          <span>{project.title}</span>
        )}
      </div>
      <div className="project-details">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags" aria-label="Herramientas utilizadas">
          {project.tools.map((tool) => (
            <li key={tool}>
              <ToolIcon name={tool} />
              <span>{tool}</span>
            </li>
          ))}
        </ul>
        <div className="project-links">
          {project.demo && (
            <a
              className="project-link project-link-primary"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              ↗ <span>Ver demo</span>
            </a>
          )}
          {(project.github || project.frontendmentor) && (
            <a
              className="project-link"
              href={project.frontendmentor || project.github}
              target="_blank"
              rel="noreferrer"
            >
              {project.frontendmentor ? (
                <span className="frontend-mentor-mark" aria-hidden="true">
                  FM
                </span>
              ) : (
                <svg
                  className="project-github-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 .7a11.3 11.3 0 0 0-3.57 22.02c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.61 1.22 3.25.93.1-.72.39-1.22.71-1.5-2.5-.28-5.14-1.25-5.14-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.33-2.64 5.28-5.16 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .7Z" />
                </svg>
              )}
              <span>
                {project.frontendmentor
                  ? 'Ver en Frontend Mentor'
                  : 'Ver GitHub'}
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const [activeType, setActiveType] = useState('desarrollo');
  const sectionRef = useScrollReveal();
  const visibleProjects = projects[activeType];

  return (
    <section id="proyectos" className="projects-section" ref={sectionRef}>
      <div className="projects-content">
        <header className="projects-header" data-reveal data-visible="false">
          <div className="projects-heading">
            <h2>
              Proyec<span>tos</span>
            </h2>
            <p>Una selección de trabajos y desarrollos realizados.</p>
          </div>
          <div
            className="project-switch"
            role="group"
            aria-label="Filtrar proyectos por tipo"
          >
            {projectTypes.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                className={activeType === id ? 'active' : ''}
                aria-pressed={activeType === id}
                onClick={() => setActiveType(id)}
              >
                <TypeIcon type={icon} />
                {label}
              </button>
            ))}
          </div>
        </header>
        {visibleProjects.length ? (
          <div className="projects-list" aria-live="polite">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="projects-empty" aria-live="polite">
            Los proyectos de{' '}
            {activeType === 'desarrollo' ? 'desarrollo' : 'interfaces'} se
            publicarán próximamente.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProjectsSection;
