import { useEffect, useRef, useState } from 'react';

const navigationItems = [
  { id: 'presentacion', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'certificaciones', label: 'Certificaciones' },
  { id: 'contacto', label: 'Contacto' },
];

function SiteHeader() {
  const [active, setActive] = useState('presentacion');
  const navRef = useRef(null);

  useEffect(() => {
    const navLinks = Array.from(
      navRef.current?.querySelectorAll('a[href^="#"]') ?? []
    );
    const sections = navLinks
      .map((link) => {
        const id = decodeURIComponent(link.hash.slice(1));
        return { id, element: document.getElementById(id) };
      })
      .filter((section) => section.element);

    if (sections.length === 0) return undefined;

    let animationFrame = null;

    const updateActiveSection = () => {
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 0;
      // Una línea de activación al centro también contempla secciones más cortas que la pantalla.
      const activationPoint = Math.max(navBottom + 12, window.innerHeight * 0.45);
      const sectionRects = sections.map(({ id, element }) => ({
        id,
        rect: element.getBoundingClientRect(),
      }));
      const sectionAtActivationPoint = [...sectionRects]
        .reverse()
        .find(({ rect }) => rect.top <= activationPoint && rect.bottom > activationPoint);
      const previousSection = [...sectionRects]
        .reverse()
        .find(({ rect }) => rect.top <= activationPoint);
      let currentId = (sectionAtActivationPoint ?? previousSection ?? sectionRects[0]).id;

      const isAtPageBottom =
        document.documentElement.scrollHeight > window.innerHeight + 2 &&
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (isAtPageBottom) currentId = sections[sections.length - 1].id;
      setActive((current) => (current === currentId ? current : currentId));
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateActiveSection();
      });
    };

    const activateHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (sections.some((section) => section.id === id)) setActive(id);
    };

    updateActiveSection();
    const sectionResizeObserver = new ResizeObserver(scheduleUpdate);
    sections.forEach(({ element }) => sectionResizeObserver.observe(element));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('load', scheduleUpdate);
    window.addEventListener('hashchange', activateHash);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('load', scheduleUpdate);
      window.removeEventListener('hashchange', activateHash);
      sectionResizeObserver.disconnect();
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Navegación principal" ref={navRef}>
        {navigationItems.map(({ id, label }) => (
          <a
            className={active === id ? 'active' : ''}
            href={`#${id}`}
            key={id}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => setActive(id)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default SiteHeader;
