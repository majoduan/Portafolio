// External services the apps connect to. What the apps are built with lives in technologies.js.
// Served as static SVG files from /public/media/integrations/ for optimal marquee performance.
export const integrations = [
  { name: 'Stripe',     src: '/media/integrations/stripe.svg',          alt: 'Stripe' },
  { name: 'Plaid',      src: '/media/integrations/plaid.svg',           alt: 'Plaid' },
  { name: 'Dwolla',     src: '/media/integrations/dwolla.svg',          alt: 'Dwolla' },
  { name: 'SendGrid',   src: '/media/integrations/sendgrid.svg',        alt: 'SendGrid' },
  { name: 'Twilio',     src: '/media/integrations/twilio.svg',          alt: 'Twilio' },
  { name: 'PostHog',    src: '/media/integrations/posthog.svg',         alt: 'PostHog' },
  { name: 'Sentry',     src: '/media/integrations/sentry.svg',          alt: 'Sentry' },
  { name: 'OpenAI',     src: '/media/integrations/openai.svg',          alt: 'OpenAI' },
  { name: 'Anthropic',  src: '/media/integrations/anthropic.svg',       alt: 'Anthropic' },
];
