import { skillGroups } from '../data/skills.js';
import useScrollReveal from '../hooks/useScrollReveal.js';

function CategoryIcon({ type }) {
  const icons = {
    frontend: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 22h8M12 18v4" />
      </>
    ),
    backend: (
      <>
        <rect x="3" y="3" width="18" height="8" rx="2" />
        <rect x="3" y="13" width="18" height="8" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
      </>
    ),
    testing: (
      <>
        <path d="m9 12 2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    tools: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.6 6.6L3 18l3 3 5.1-5.1a5 5 0 0 0 6.6-6.6L14 12l-2-2 2.7-3.7Z" />
        <path d="m16 8 3-3 2 2-3 3" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
}

function SkillsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      className="skills-section"
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-title"
    >
      <div className="skills-content">
        <header className="skills-header" data-reveal>
          <div className="skills-heading">
            <h2 id="skills-title">
              Habili<span>dades</span>
            </h2>
            <span className="skills-title-rule" aria-hidden="true" />
            <p>Tecnologías, librerías y herramientas que utilizo.</p>
          </div>
          <div className="skills-code-mark" aria-hidden="true">
            <span className="code-frame code-frame-back" />
            <span className="code-frame code-frame-front">
              <svg viewBox="0 0 48 32" fill="none">
                <path d="m16 5-12 11 12 11M32 5l12 11-12 11M28 2 20 30" />
              </svg>
            </span>
          </div>
        </header>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article
              className={`skill-card${group.wide ? ' skill-card-wide' : ''}`}
              data-reveal
              id={`skill-${group.id}`}
              key={group.id}
              style={{ '--reveal-delay': `${index * 90}ms` }}
            >
              <div className="skill-card-heading">
                <span className="skill-category-icon">
                  <CategoryIcon type={group.icon} />
                </span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>
              <div className="skill-card-divider" aria-hidden="true" />
              <ul className="skill-tags" aria-label={group.title}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
