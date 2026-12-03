import { useState } from 'react';

function SiteHeader() {
  const [active, setActive] = useState('presentacion');
  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Navegación principal">
        <a
          className={active === 'presentacion' ? 'active' : ''}
          href="#presentacion"
          onClick={() => setActive('presentacion')}
        >
          Inicio
        </a>
        <a
          className={active === 'perfil' ? 'active' : ''}
          href="#perfil"
          onClick={() => setActive('perfil')}
        >
          Perfil
        </a>
        <a
          className={active === 'contacto' ? 'active' : ''}
          href="#contacto"
          onClick={() => setActive('contacto')}
        >
          Contacto
        </a>
      </nav>
    </header>
  );
}

export default SiteHeader;
