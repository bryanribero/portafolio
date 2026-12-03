import { useEffect, useRef, useState } from 'react';

const navigationItems = [
  { id: 'presentacion', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Habilidades' },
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
      let currentId = sections[0].id;

      sections.forEach(({ id, element }) => {
        if (element.getBoundingClientRect().top <= activationPoint) {
          currentId = id;
        }
      });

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
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', activateHash);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', activateHash);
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
