import { useEffect, useRef } from 'react';

function AboutSection({ profile }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const elements = section.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) =>
        element.setAttribute('data-visible', 'true')
      );
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -35px 0px' }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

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
          <div className="about-copy" data-reveal style={{ '--reveal-delay': '120ms' }}>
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
