import useScrollReveal from '../hooks/useScrollReveal.js';

function AboutSection({ profile }) {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="sobre-mi"
      className="about-section"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      <div className="about-content">
        <div className="about-intro">
          <div className="about-heading" data-reveal>
            <h2 id="about-title">
              Un poco sobre <span>mí</span>
            </h2>
          </div>
          <div
            className="about-copy"
            data-reveal
            style={{ '--reveal-delay': '120ms' }}
          >
            {profile.aboutMe.map((paragraph) => (
              <p className="about-description" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
