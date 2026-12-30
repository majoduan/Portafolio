'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { getCertificatesData } from '../../data/projectTranslations';
import { useTranslation } from '../../hooks/useTranslation';

const CertificatesSection = React.memo(() => {
  const { t } = useTranslation();

  const [currentCertificateIndex, setCurrentCertificateIndex] = useState(0);
  const [isCertificateCarouselPaused, setIsCertificateCarouselPaused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  // viewMode drives carousel mechanics (step, dots count); the visible count
  // (1/2/3) is handled purely via Tailwind responsive width classes.
  const [viewMode, setViewMode] = useState('mobile');

  const certificateContainerRef = useRef(null);

  const certificates = useMemo(() => getCertificatesData(t), [t]);

  // Mobile <768 (1 visible, step 1); tablet 768-1023 (2 visible, step 2);
  // desktop ≥1024 (3 visible, step 3, so each page is one group). Aligns with Tailwind md/lg breakpoints.
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 768) return 'mobile';
      if (w < 1024) return 'tablet';
      return 'desktop';
    };
    setViewMode(compute());
    const handleResize = () => setViewMode(compute());
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleCards = viewMode === 'mobile' ? 1 : viewMode === 'tablet' ? 2 : 3;
  const step = visibleCards;

  // Reachable carousel positions. The last position leaves the final
  // `visibleCards` cards aligned with the viewport (math: target scrollLeft
  // equals maxScroll exactly, so no browser clamping → no edge-card peek).
  // If `step` doesn't naturally land on the last viewable index, append it.
  const pageStops = useMemo(() => {
    const lastViewable = Math.max(0, certificates.length - visibleCards);
    const stops = [];
    for (let i = 0; i <= lastViewable; i += step) stops.push(i);
    if (stops[stops.length - 1] !== lastViewable) stops.push(lastViewable);
    return stops;
  }, [certificates.length, visibleCards, step]);

  // Auto-advance carousel cycling through pageStops (shared with dots so
  // automatic + manual stay in sync).
  useEffect(() => {
    if (!isManuallyPaused && !isCertificateCarouselPaused) {
      const interval = setInterval(() => {
        setCurrentCertificateIndex((prev) => {
          const idx = pageStops.indexOf(prev);
          if (idx === -1) {
            // prev not on a stop (e.g. user clicked a specific card) — jump to
            // the next stop greater than prev, or wrap to first.
            const nextStop = pageStops.find((s) => s > prev);
            return nextStop ?? pageStops[0];
          }
          return pageStops[(idx + 1) % pageStops.length];
        });
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [isManuallyPaused, isCertificateCarouselPaused, pageStops]);

  // Auto scroll on index change. Subtracts container padding-left so the card
  // lands with breathing room (not flush with the clipping edge), and clamps
  // to maxScroll defensively in case of resize / arbitrary card click.
  useEffect(() => {
    if (certificateContainerRef.current) {
      const container = certificateContainerRef.current;
      const cards = container.querySelectorAll('.certificate-card');
      const targetCard = cards[currentCertificateIndex];
      if (targetCard) {
        const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
        const maxScroll = container.scrollWidth - container.clientWidth;
        const target = Math.min(targetCard.offsetLeft - padLeft, maxScroll);
        container.scrollTo({
          left: Math.max(0, target),
          behavior: 'smooth'
        });
      }
    }
  }, [currentCertificateIndex, viewMode]);

  return (
    <section id="certificates" className="section-gap bg-transparent relative z-10 overflow-hidden">
      {/* Title with the pause button on the right (absolute). The side padding
          below md reserves its space, so the title wraps before touching it */}
      <div className="container-page section-title-mb relative">
        <h2 className="title-glow text-h2 font-bold text-center pb-2 max-md:px-11 text-black dark:text-white">
          {t('certificates.title')}
        </h2>
        <button
          onClick={() => setIsManuallyPaused((prev) => !prev)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 max-[424px]:w-8 max-[424px]:h-8 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-400 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all duration-300"
          aria-label={isManuallyPaused || isCertificateCarouselPaused ? 'Play carousel' : 'Pause carousel'}
        >
          {isManuallyPaused || isCertificateCarouselPaused
            ? <Play className="w-4 h-4 max-[424px]:w-3.5 max-[424px]:h-3.5" />
            : <Pause className="w-4 h-4 max-[424px]:w-3.5 max-[424px]:h-3.5" />
          }
        </button>
      </div>

      {/* Carousel Container - Responsive Grid */}
      <div className="relative w-full mx-auto px-[var(--gutter)]">
        {/* Scrollable container - Desktop: 2 cards, Mobile: 1 card */}
        <div
          ref={certificateContainerRef}
          className="relative overflow-x-hidden py-4 px-4 scrollbar-hide mx-auto"
          onMouseEnter={() => setIsCertificateCarouselPaused(true)}
          onMouseLeave={() => setIsCertificateCarouselPaused(false)}
          onFocus={() => setIsCertificateCarouselPaused(true)}
          onBlur={() => setIsCertificateCarouselPaused(false)}
          onTouchStart={() => setIsCertificateCarouselPaused(true)}
          onTouchEnd={() => setTimeout(() => setIsCertificateCarouselPaused(false), 2000)}
          style={{
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            maxWidth: viewMode === 'mobile' ? 'min(90vw, 26.25rem)' : 'min(98vw, 87.5rem)'
          }}
        >
          {/* Certificate grid. The ::after spacer adds back the container's 16px
              right padding, which the scroll width leaves out; without it the
              last page stops short and the previous card peeks in. */}
          <div className="flex gap-6 after:content-[''] after:flex-shrink-0 after:w-px after:-ml-[9px]">
            {certificates.map((cert, i) => {
              const base = cert.slug;
              return (
              <div
                key={i}
                className="certificate-card flex-shrink-0 w-full md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/50 hover:border-[var(--btn-primary)] transition-all duration-300 transform hover:scale-105 shadow-card hover:shadow-xl dark:hover:shadow-2xl group cursor-pointer relative [--band:3.4375rem]"
                style={{ backgroundColor: cert.background }}
                onClick={() => {
                  setCurrentCertificateIndex(i);
                  setIsCertificateCarouselPaused(true);
                  setTimeout(() => setIsCertificateCarouselPaused(false), 3000);
                }}
              >
                {/* Certificate image, shown whole: 1.414 is A4 landscape, the
                    shape of most certificates; Cisco's is squarer and gets
                    side margins in its own background colour. */}
                <div className="aspect-[1.414] overflow-hidden">
                  {/* srcset AVIF manual, next/image unoptimized perderia srcset */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                      src={`/media/certificates/${base}-800w.avif`}
                      srcSet={`
                        /media/certificates/${base}-400w.avif 400w,
                        /media/certificates/${base}-800w.avif 800w,
                        /media/certificates/${base}-1200w.avif 1200w
                      `}
                      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 48vw, 440px"
                      alt={cert.title}
                      width="1200"
                      height="849"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center text-6xl">${cert.icon}</div>`;
                      }}
                    />
                </div>

                {/* Extra strip in the certificate's own colour, so the title and
                    button never sit on top of the certificate's text */}
                <div className="h-[var(--band)]" />

                {/* Shine effect on hover */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                </div>

                {/* Title, org (slides up on hover) and verify link. It carries the
                    certificate's colour so, when the org line makes it taller, it
                    covers the image instead of mixing with its text. The extra
                    2px hide the light edge some scans have (IEEE). */}
                <div style={{ backgroundColor: cert.background }} className="absolute inset-x-0 bottom-0 z-10 min-h-[calc(var(--band)+2px)] px-3.5 xl:px-5 py-[0.3125rem] group-hover:pt-3.5 transition-[padding] duration-300 flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <h3 className={`${cert.darkText ? 'text-black' : 'text-white'} font-bold text-base lg:text-sm xl:text-lg leading-tight line-clamp-2`}>
                      {cert.title}
                    </h3>
                    <div className={`flex items-center gap-2 ${cert.darkText ? 'text-black/70' : 'text-white/90'} opacity-0 group-hover:opacity-100 group-hover:mt-1 max-h-0 group-hover:max-h-10 overflow-hidden transition-all duration-400 ease-out`}>
                      <div className="w-2 h-2 bg-[var(--btn-primary)] rounded-full flex-shrink-0 shadow-card"></div>
                      <p className="text-sm leading-relaxed">{cert.org}</p>
                    </div>
                  </div>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${t('certificates.verifyLabel')}: ${cert.title}`}
                      className={`relative flex-shrink-0 inline-flex items-center gap-1 rounded-full ${cert.darkText ? 'bg-black hover:bg-neutral-800 text-white focus-visible:outline-black' : 'bg-white/95 hover:bg-white text-slate-900 focus-visible:outline-white'} text-xs xl:text-sm font-semibold px-2.5 xl:px-3 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 after:absolute after:-inset-2`}
                    >
                      {t('certificates.verify')}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* Navigation dots */}
        {/* gap: 16 px con puntos de 8 px deja los centros a 24 px (WCAG 2.5.8);
            el botón extiende el área con p-2 -m-2. En móvil hay un punto por
            certificado, así que el espacio se reduce para que quepan todos. */}
        <div className="flex justify-center items-center gap-[clamp(0.5rem,3.2vw,1rem)] mt-8 mb-4">
          {(() => {
            // Dots map 1:1 to pageStops so dots and auto-advance stay in sync.
            // Active dot = the one matching currentCertificateIndex.
            const currentPage = pageStops.indexOf(currentCertificateIndex);

            return pageStops.map((targetIndex, pageIndex) => {
              const isActive = pageIndex === currentPage;
              return (
                <button
                  key={pageIndex}
                  onClick={() => {
                    setCurrentCertificateIndex(targetIndex);
                    setIsCertificateCarouselPaused(true);
                    setTimeout(() => setIsCertificateCarouselPaused(false), 4000);
                  }}
                  className="group/dot p-2 -m-2 rounded-full"
                  aria-label={`Ver página ${pageIndex + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span
                    className={`block transition-all duration-300 rounded-full ${
                      isActive
                        ? 'w-8 h-2 bg-[var(--btn-primary)] shadow-card'
                        : 'w-2 h-2 bg-slate-300 dark:bg-[var(--border-color)] group-hover/dot:bg-slate-400 dark:group-hover/dot:bg-[var(--bg-elevated)]'
                    }`}
                  />
                </button>
              );
            });
          })()}
        </div>
      </div>
    </section>
  );
});

CertificatesSection.displayName = 'CertificatesSection';

export default CertificatesSection;
