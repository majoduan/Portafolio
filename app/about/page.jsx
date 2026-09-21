'use client';

import { useTranslation } from '../../hooks/useTranslation';
import RotatingTitle from '../../components/RotatingTitle';
import WorkTimeline from '../../components/WorkTimeline';
import EducationSection from '../../components/EducationSection';
import AboutGlobe from '../../components/sections/AboutGlobe';

const experienceItems = [
  { key: 'greenlight',       logos: ['/media/work-education/greenlight-120w.avif', '/media/work-education/anyoneai-120w.avif'], present: true },
  { key: 'bridge',           logos: ['/media/work-education/bridge-staff-120w.avif', '/media/work-education/acr-120w.avif'], present: true },
  { key: 'epnIntern',        logos: ['/media/work-education/direc-investigacion-120w.avif'] },
  { key: 'digitalInclusion', logos: ['/media/work-education/ludolab-120w.avif'] },
  { key: 'ieee',             logos: ['/media/work-education/ieee-120w.avif'] },
];

const educationItems = [
  { key: 'epn',     logos: ['/media/work-education/epn-120w.avif'],     primary: true },
  { key: 'english', logos: ['/media/work-education/cec-epn-120w.avif'] },
];

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="page-top">

      {/* Intro — hero del about. Ocupa el alto visible (viewport menos el
          padding de .page-top) con el contenido centrado, como el hero de la
          home: si no, la sección mide lo que su texto (~450 px) y en tablet
          sobraban ~600 px con el título de Experiencia asomando. max-md:pb-14
          descuenta la barra de navegación móvil, que es fixed y tapa ~57 px.
          En móvil se descuenta además la barra de navegación, que es fixed y
          tapa los últimos ~57 px, para que el bloque quede centrado en lo que
          de verdad se ve. */}
      <section className="min-h-[calc(100vh-var(--page-pt))] max-md:min-h-[calc(100vh-var(--page-pt)-3.5rem)] flex items-center py-[var(--hero-gap-sm)] relative z-10 bg-transparent">
        <AboutGlobe />
        <div className="container-prose text-center relative z-10">
          <p className="text-xl md:text-2xl lg:text-3xl text-black dark:text-slate-100 mb-2 font-medium transition-colors duration-300">
            {t('hero.name')}
          </p>
          <RotatingTitle titles={t('hero.titles')} />
          <p className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed transition-colors duration-300">
            {t('about.intro.bio')}
          </p>
        </div>
      </section>

      {/* ── SECTION 2: Timeline Work Experience ── */}
      <WorkTimeline items={experienceItems} t={t} />

      {/* ── SECTION 3: Education (spotlight + companion) ── */}
      <EducationSection items={educationItems} t={t} />

    </div>
  );
}
