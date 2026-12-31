'use client';
import React, { useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback } from 'react';
import { Pause, Play } from 'lucide-react';
import TechCard from '../TechCard';
import { getTechnologies } from '../../data/technologies';
import { useTranslation } from '../../hooks/useTranslation';

// Animation timing constants
const ANIM_DURATION = 700;          // ms per card animation
const STAGGER_DESKTOP = 100;        // ms between each card (desktop)
const STAGGER_MOBILE = 70;          // ms between each card (mobile)
const ANIM_BUFFER = 80;             // small buffer after last card finishes

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const TechnologiesSection = React.memo(() => {
  const { t } = useTranslation();

  // Mobile detection — single source of truth for all TechCards.
  // Layout effect en cliente (corre ANTES del primer paint => sin flash
  // mobile→desktop); en SSR se usa useEffect para evitar el warning.
  // matchMedia en lugar de resize: solo dispara al cruzar el breakpoint.
  const [isMobile, setIsMobile] = useState(true);
  useIsomorphicLayoutEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)');
    setIsMobile(mql.matches);
    const handler = (e) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // Tab state
  const [activeTab, setActiveTab] = useState(0);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isTechCardHovered, setIsTechCardHovered] = useState(false);
  const [lastManualChange, setLastManualChange] = useState(0);
  const [currentTechTab, setCurrentTechTab] = useState(0);
  const [containerHeight, setContainerHeight] = useState('auto');
  const [isInView, setIsInView] = useState(false);

  // Crossfade transition state
  const [transition, setTransition] = useState({ phase: 'idle', fromTab: null, toTab: null });

  // Refs
  const techContainerRef = useRef(null);
  const cachedHeights = useRef({});

  // Memoized data
  const technologies = useMemo(() => getTechnologies(t), [t]);

  const techCategories = useMemo(() => [
    {
      id: "frontend",
      title: t('technologies.categories.frontend.title'),
      shortTitle: t('technologies.categories.frontend.short')
    },
    {
      id: "backend",
      title: t('technologies.categories.backend.title'),
      shortTitle: t('technologies.categories.backend.short')
    },
    {
      id: "databases",
      title: t('technologies.categories.databases.title'),
      shortTitle: t('technologies.categories.databases.short')
    },
    {
      id: "ai",
      title: t('technologies.categories.ai.title'),
      shortTitle: t('technologies.categories.ai.short')
    },
    {
      id: "devops",
      title: t('technologies.categories.devops.title'),
      shortTitle: t('technologies.categories.devops.short')
    }
  ], [t]);

  // Manual tab change handler
  const handleManualTabChange = useCallback((index) => {
    setActiveTab(index);
    setLastManualChange(Date.now());
  }, []);

  // Categories have different numbers of cards, so rotating changes the height.
  // Rotate only while the cards cross the middle of the screen: whatever the
  // visitor is reading further down must not move.
  useEffect(() => {
    const el = techContainerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '-40% 0px -40% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate tech categories
  useEffect(() => {
    if (isInView && !isManuallyPaused && !isTechCardHovered) {
      const interval = setInterval(() => {
        setActiveTab((prev) => (prev + 1) % techCategories.length);
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [isInView, isManuallyPaused, isTechCardHovered, lastManualChange, techCategories.length]);

  // Trigger crossfade when activeTab changes
  useEffect(() => {
    if (activeTab === currentTechTab) return;
    if (transition.phase === 'transitioning') return;
    setTransition({ phase: 'transitioning', fromTab: currentTechTab, toTab: activeTab });
  }, [activeTab, currentTechTab, transition.phase]);

  // Calculated timeout to complete transition
  // Fix: dependencies are PRIMITIVES (not object references) to prevent spurious cleanup/recreation
  useEffect(() => {
    if (transition.phase !== 'transitioning') return;

    const toTabId = techCategories[transition.toTab]?.id;
    if (!toTabId) return;
    const enteringCards = technologies[toTabId];
    if (!enteringCards) return;

    const stagger = isMobile ? STAGGER_MOBILE : STAGGER_DESKTOP;
    const totalTime = ANIM_DURATION + (enteringCards.length - 1) * stagger + ANIM_BUFFER;

    const timer = setTimeout(() => {
      setCurrentTechTab(transition.toTab);
      setTransition({ phase: 'idle', fromTab: null, toTab: null });
    }, totalTime);

    return () => clearTimeout(timer);
  }, [transition.phase, transition.toTab, isMobile, technologies, techCategories]);

  // Texts change length with the language: drop the measured heights
  useEffect(() => {
    cachedHeights.current = {};
  }, [technologies]);

  // Calculate and cache tech container height
  useEffect(() => {
    if (!techContainerRef.current || transition.phase !== 'idle') return;

    const categoryId = techCategories[currentTechTab].id;

    if (cachedHeights.current[categoryId]) {
      setContainerHeight(cachedHeights.current[categoryId]);
      return;
    }

    const measureHeight = () => {
      const grid = techContainerRef.current?.querySelector('.tech-cards-grid');
      if (grid) {
        const height = grid.offsetHeight;
        cachedHeights.current[categoryId] = height;
        setContainerHeight(height);
      }
    };

    const rafId = requestAnimationFrame(() => {
      setTimeout(measureHeight, 150);
    });

    return () => cancelAnimationFrame(rafId);
  }, [currentTechTab, transition.phase, techCategories, technologies]);

  // Recalculate heights on resize
  useEffect(() => {
    let resizeTimeout;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        cachedHeights.current = {};

        if (techContainerRef.current && transition.phase === 'idle') {
          const grid = techContainerRef.current.querySelector('.tech-cards-grid');
          if (grid) {
            const height = grid.offsetHeight;
            const categoryId = techCategories[currentTechTab].id;
            cachedHeights.current[categoryId] = height;
            setContainerHeight(height);
          }
        }
      }, 300);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [currentTechTab, transition.phase, techCategories]);

  // Determine which tab index to show in the tab bar as active
  const displayTab = transition.phase === 'transitioning' ? transition.toTab : currentTechTab;

  return (
    <section id="technologies" className="pt-[var(--hero-gap)] pb-[var(--section-pad)] relative z-10 bg-transparent">
      <div className="container-page">
        <h2 className="title-glow text-h2 font-bold text-center section-title-mb pb-2 text-strong">
          {t('technologies.title')}
        </h2>
        {/* Tab Navigation Bar */}
        <div className="relative flex justify-center mb-6 border-b border-slate-300 dark:border-slate-700/50 transition-colors duration-300">
          <div className="flex max-md:w-full max-md:justify-between md:gap-1 lg:gap-2 pr-8 md:pr-10">
            {techCategories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => handleManualTabChange(index)}
                className={`px-1 max-[349px]:px-0 md:px-2.5 lg:px-5 xl:px-8 py-3 md:py-4 relative whitespace-nowrap transition-all duration-300 text-[11px] min-[390px]:text-xs md:text-sm lg:text-base ${
                  displayTab === index
                    ? 'text-strong font-bold'
                    : 'text-gray-400 dark:text-gray-400 font-medium group'
                }`}
              >
                <span className="hidden md:inline">{category.title}</span>
                <span className="inline md:hidden">{category.shortTitle}</span>
                <div
                  className={`absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-1000 ${
                    displayTab === index ? 'bg-strong opacity-100 scale-x-100' : 'bg-gray-400 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </div>
          {/* Pause/Play button */}
          <button
            onClick={() => setIsManuallyPaused((prev) => !prev)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 max-[424px]:w-7 max-[424px]:h-7 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-400 hover:text-strong hover:border-strong transition-all duration-300"
            aria-label={isManuallyPaused || isTechCardHovered ? 'Play carousel' : 'Pause carousel'}
          >
            {isManuallyPaused || isTechCardHovered
              ? <Play className="w-3.5 h-3.5 max-[424px]:w-3 max-[424px]:h-3" />
              : <Pause className="w-3.5 h-3.5 max-[424px]:w-3 max-[424px]:h-3" />
            }
          </button>
        </div>

        {/* Technology Cards Container with dynamic height */}
        <div
          ref={techContainerRef}
          className="tech-cards-container"
          style={{ height: containerHeight }}
          aria-live="polite"
          role="region"
          aria-label={t('technologies.title')}
        >
          {/* Exiting grid (fades out underneath) */}
          {transition.phase === 'transitioning' && transition.fromTab !== null && (
            <div className="tech-cards-grid grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8" style={{ zIndex: 1 }}>
              {technologies[techCategories[transition.fromTab].id].map((tech, index) => (
                <TechCard
                  key={`exit-${transition.fromTab}-${tech.name}`}
                  tech={tech}
                  index={index}
                  isMobile={isMobile}
                  animationState="exiting"
                />
              ))}
            </div>
          )}

          {/* Current / entering grid */}
          <div className="tech-cards-grid grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8" style={{ zIndex: 2 }}>
            {technologies[techCategories[
              transition.phase === 'transitioning' ? transition.toTab : currentTechTab
            ].id].map((tech, index) => (
              <TechCard
                key={`current-${transition.phase === 'transitioning' ? transition.toTab : currentTechTab}-${tech.name}`}
                tech={tech}
                index={index}
                isMobile={isMobile}
                animationState={transition.phase === 'transitioning' ? 'entering' : 'idle'}
                onMouseEnter={() => setIsTechCardHovered(true)}
                onMouseLeave={() => setIsTechCardHovered(false)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

TechnologiesSection.displayName = 'TechnologiesSection';

export default TechnologiesSection;
