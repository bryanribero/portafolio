import { useState } from 'react';
import { profile } from '../data/profile.js';
import useScrollReveal from '../hooks/useScrollReveal.js';

const emailJsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send';
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function ContactIcon({ name }) {
  const paths = {
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4" />
      </>
    ),
    github: (
      <path d="M12 .7a11.3 11.3 0 0 0-3.57 22.02c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.61 1.22 3.25.93.1-.72.39-1.22.71-1.5-2.5-.28-5.14-1.25-5.14-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.33-2.64 5.28-5.16 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .7Z" />
    ),
    linkedin: (
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.41h2.67ZM7 8.24a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.24ZM18.33 18h-2.66v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2V18h-2.67V9.41h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ContactSection() {
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useScrollReveal();

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    setErrorMessage('');
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    let pendingNoticeTimer;

    try {
      if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
        throw new Error(
          'Falta configurar EmailJS. Revisá las variables VITE_EMAILJS_*.'
        );
      }

      pendingNoticeTimer = window.setTimeout(() => setStatus('waiting'), 5000);
      const response = await fetch(emailJsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: emailJsServiceId,
          template_id: emailJsTemplateId,
          user_id: emailJsPublicKey,
          template_params: {
            subject: payload.subject,
            message: payload.message,
          },
        }),
      });
      const responseText = await response.text();
      if (!response.ok) {
        throw new Error(
          responseText || 'EmailJS no pudo enviar el mensaje. Probá de nuevo.'
        );
      }
      form.reset();
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error.message === 'Failed to fetch'
          ? 'No se pudo conectar con EmailJS. Revisá tu conexión o probá de nuevo.'
          : error.message
      );
    } finally {
      window.clearTimeout(pendingNoticeTimer);
    }
  }

  return (
    <section id="contacto" className="contact-section" ref={sectionRef}>
      <div className="contact-content">
        <div className="contact-intro" data-reveal data-visible="false">
          <h2>
            Hable<span>mos</span>
          </h2>
          <p className="contact-lead">
            ¿Tenés alguna consulta, propuesta o simplemente querés saludar?
            Completá el formulario y me pondré en contacto.
          </p>
          <div className="contact-details">
            <a className="contact-detail" href={`mailto:${profile.email}`}>
              <ContactIcon name="email" />
              <span>
                <strong>Correo</strong>
                <span>{profile.email}</span>
              </span>
            </a>
            <div className="contact-detail">
              <ContactIcon name="location" />
              <span>
                <strong>Ubicación</strong>
                <span>{profile.city}</span>
              </span>
            </div>
            <div className="contact-detail contact-social-detail">
              <ContactIcon name="share" />
              <span>
                <strong>Redes</strong>
                <span>Encontrame en mis redes</span>
              </span>
            </div>
            <div className="contact-socials" aria-label="Redes profesionales">
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <ContactIcon name="github" />
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <ContactIcon name="linkedin" />
              </a>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          data-reveal
          data-visible="false"
          style={{ '--reveal-delay': '140ms' }}
        >
          <div className="contact-field">
            <label htmlFor="contact-subject">Asunto</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength="160"
              placeholder="Ej: Consulta sobre mi portafolio..."
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">Comentario</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              maxLength="5000"
              placeholder="Escribí tu mensaje..."
              required
            />
            <p className="contact-hint">
              Incluí en tu mensaje un correo o medio de contacto para que pueda
              responderte.
            </p>
          </div>
          <button
            className="contact-submit"
            type="submit"
            disabled={status === 'sending' || status === 'waiting'}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
            </svg>
            {status === 'sending' || status === 'waiting'
              ? 'Enviando...'
              : 'Enviar mensaje'}
          </button>
          <p
            className={`contact-status contact-status-${status}`}
            role="status"
            aria-live="polite"
          >
            {status === 'success' &&
              '¡Gracias! Tu mensaje fue enviado correctamente.'}
            {status === 'waiting' &&
              'El servicio todavía está procesando tu mensaje. No lo envíes de nuevo para evitar duplicados.'}
            {status === 'error' && errorMessage}
          </p>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
