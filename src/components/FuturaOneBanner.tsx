'use client';

const FUTURA_ONE_URL = 'https://futura.cody-ai.cloud';

export default function FuturaOneBanner() {
  return (
    <div className="futura-one-banner" role="status" aria-live="polite">
      <div className="futura-one-banner__content">
        <div className="futura-one-banner__text">
          <strong className="futura-one-banner__title">
            Le attività operative sono state trasferite su Futura ONE
          </strong>
          <p className="futura-one-banner__body mb-0">
            Questa applicazione resta disponibile per un periodo limitato esclusivamente per consultare lo storico. Per inserimenti, modifiche e nuove attività utilizza Futura ONE.
          </p>
        </div>
        <a
          className="btn btn-primary futura-one-banner__cta"
          href={FUTURA_ONE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apri Futura ONE
        </a>
      </div>
    </div>
  );
}
