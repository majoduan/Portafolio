'use client';
import React from 'react';
import { integrations } from '../../data/integrations';
import { useTranslation } from '../../hooks/useTranslation';

// Per-logo size overrides. Defaults to DEFAULT_SIZE otherwise.
// Tailwind class strings are kept literal here so the JIT compiler can see them.
const DEFAULT_SIZE = 'h-10 md:h-14';
const SIZE_OVERRIDES = {
  SendGrid: 'h-14 md:h-20',
  Twilio:   'h-14 md:h-20',
  PostHog:  'h-14 md:h-20',
  Sentry:   'h-14 md:h-20',
  Stripe:   'h-7 md:h-9',
  Plaid:    'h-7 md:h-9',
  Anthropic: 'h-14 md:h-20',
  OpenAI:   'h-8 md:h-10',
};

// Logos that are pure black (or have black wordmarks) and disappear in dark mode.
// `invert(1) hue-rotate(180deg)` flips black→white while keeping colored parts intact
// (the hue-rotate is a no-op on grayscale and reverses the inversion on colored pixels).
const DARK_INVERT = new Set(['OpenAI', 'Anthropic', 'PostHog', 'Plaid', 'SendGrid', 'Sentry', 'Dwolla']);

// Four copies fill ultrawide screens; the track moves one copy (-25%) per loop.
const COPIES = 4;

const IntegrationsMarquee = React.memo(() => {
  const { t } = useTranslation();
  const loop = Array.from({ length: COPIES }, () => integrations).flat();

  return (
    <section
      className="integrations-marquee section-gap relative overflow-hidden bg-transparent"
      aria-label={t('integrations.title')}
    >
      {/* Dark text on white looks thinner than light text on black, hence the heavier light weight */}
      <h3 className="text-center text-xl md:text-2xl font-[650] dark:font-semibold tracking-[-0.015em] text-strong mb-8">
        {t('integrations.title')}
      </h3>

      <div
        className="integrations-mask relative"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        <div className="integrations-track flex items-center gap-12 md:gap-20 pr-12 md:pr-20">
          {loop.map((logo, i) => {
            const size = SIZE_OVERRIDES[logo.name] || DEFAULT_SIZE;
            const invertClass = DARK_INVERT.has(logo.name)
              ? 'dark:[filter:invert(1)_hue-rotate(180deg)]'
              : '';
            return (
              // Plain <img> (not next/image): we already use unoptimized, and
              // next/image's required width/height props force a fixed
              // aspect-ratio at the placeholder stage. With heterogeneous logo
              // aspects, that mismatch causes layout shift when each image
              // loads — which de-syncs the marquee's loop and produces
              // the visible jump (desktop) and flicker (mobile).
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${logo.name}-${i}`}
                src={logo.src}
                alt={logo.alt}
                loading="eager"
                decoding="sync"
                draggable={false}
                className={`${size} w-auto select-none flex-shrink-0 ${invertClass}`}
                aria-hidden={i >= integrations.length ? 'true' : 'false'}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
});

IntegrationsMarquee.displayName = 'IntegrationsMarquee';
export default IntegrationsMarquee;
