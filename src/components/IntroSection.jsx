import photoProfile from '../assets/foto_linkedin.jpg';
import cv from '../assets/cvBryanRibero.pdf';
import SocialLinks from './SocialLinks.jsx';

function IntroSection({ profile }) {
  return (
    <section className="intro-copy" aria-labelledby="intro-title">
      <div className="identity-row">
        <div className="avatar" aria-label={`Iniciales de ${profile.name}`}>
          <img src={photoProfile} alt={profile.photoAlt} />
        </div>
        <span className="availability-badge">
          <span className="status-dot" /> {profile.availability}
        </span>
      </div>

      <p className="eyebrow">
        <span className="eyebrow-line" /> PORTAFOLIO · 2026
      </p>
      <h1 id="intro-title">
        Hola, soy <span>{profile.name}</span>
      </h1>
      <h2>
        {profile.title} <span className="accent-text">{profile.specialty}</span>
      </h2>
      <p className="intro-description">{profile.description}</p>

      <SocialLinks links={profile.socialLinks} />

      <div className="intro-actions">
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          Hablemos <span aria-hidden="true">↗</span>
        </a>
        <a
          className="button button-secondary"
          href={cv}
          download="CV-Bryan-Ribero.pdf"
        >
          CV
          <span className="download-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <path d="m7 10 5 5 5-5M12 15V3" />
            </svg>
          </span>
        </a>
      </div>
      <p className="email-note">
        o escribime a <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    </section>
  );
}

export default IntroSection;
