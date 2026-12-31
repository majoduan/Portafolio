'use client';
import React, { useMemo, memo } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const TechCard = memo(({ tech, index, isMobile, animationState, onMouseEnter, onMouseLeave }) => {
  const { t } = useTranslation();

  const shapeStyle = useMemo(() => {
    const shapes = [
      { clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)', rounded: '' },
      { clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)', rounded: '' },
      { clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)', rounded: '' }
    ];
    const randomIndex = tech.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % shapes.length;
    return shapes[randomIndex];
  }, [tech.name]);

  // Total time, university included: "2.5+ years" or "6+ months"
  const time = tech.months
    ? `${tech.months} ${t('techCard.months')}`
    : `${tech.years} ${t('techCard.years')}`;

  const IconComponent = useMemo(() => tech.icon, [tech.icon]);

  // CSS animation class — tech-card-idle prevents glitch when entering→idle
  const animationClass =
    animationState === 'entering' ? 'tech-card-entering' :
    animationState === 'exiting' ? 'tech-card-exiting' :
    'tech-card-idle';

  // Animation style with staggered delay
  const animationStyle = animationState !== 'idle' ? {
    animationDelay: `${index * (isMobile ? 70 : 100)}ms`,
    animationDuration: '700ms',
  } : undefined;

  // exp-tag-fill only triggers when idle (after enter animation completes)
  const shouldAnimate = !isMobile && animationState === 'idle';

  // Renderizado móvil compacto
  if (isMobile) {
    return (
      <div
        className={`tech-card group bg-white/80 dark:bg-[var(--bg-elevated-50)] border border-slate-200 dark:border-slate-700/50 rounded-lg shadow-md backdrop-blur-sm ${animationClass}`}
        style={animationStyle}
      >
        {/* The name takes its own row so it stays on a single line */}
        <div className="p-3">
          <h3 className="text-sm font-bold text-strong mb-2 truncate">
            {tech.name}
          </h3>
          <div className="flex items-center gap-2 min-[375px]:gap-3">
            <div
              className={`w-10 h-10 min-[375px]:w-12 min-[375px]:h-12 flex-shrink-0 bg-gradient-to-r ${tech.color} ${shapeStyle.rounded} flex items-center justify-center shadow-md p-2`}
              style={{ clipPath: shapeStyle.clipPath }}
            >
              <IconComponent className={`w-full h-full ${tech.iconColorClass || 'text-white'}`} />
            </div>

            <p className="min-w-0 text-slate-600 dark:text-gray-400 leading-snug">
              <span className="block text-xs font-semibold">{time}</span>
              <span className="block text-[11px]">{t('techCard.compact')}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Renderizado desktop completo
  return (
    <div
      className={`tech-card group bg-white/80 dark:bg-[var(--bg-elevated-50)] border border-slate-200 dark:border-slate-700/50 hover:border-strong transition-all duration-300 rounded-lg shadow-md dark:shadow-lg hover:shadow-xl backdrop-blur-sm hover:scale-[1.03] ${animationClass}`}
      style={animationStyle}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="p-4 h-full flex items-center gap-3 xl:gap-4">
        <div className="relative flex-shrink-0">
          <div
            className={`w-16 xl:w-20 h-16 xl:h-20 bg-gradient-to-r ${tech.color} ${shapeStyle.rounded} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:rotate-6 group-hover:scale-110 p-2 lg:p-3`}
            style={{ clipPath: shapeStyle.clipPath }}
          >
            <div className="absolute inset-0 bg-white/10" style={{ clipPath: shapeStyle.clipPath }} />
            <IconComponent className={`w-full h-full ${tech.iconColorClass || 'text-white'} relative z-10`} />
          </div>
          <div
            className={`absolute inset-0 bg-gradient-to-r ${tech.color} ${shapeStyle.rounded} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm`}
            style={{ clipPath: shapeStyle.clipPath }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base xl:text-lg font-bold text-strong transition-colors leading-tight">
            {tech.name}
          </h3>
          <p className="text-xs xl:text-sm text-slate-600 dark:text-gray-400 transition-colors mt-1">
            {tech.description}
          </p>
          <span className={`relative inline-flex items-center justify-center mt-2 px-2.5 xl:px-4 py-1 text-[11px] xl:text-xs font-medium rounded-full whitespace-nowrap overflow-hidden ${
            shouldAnimate ? 'text-strong' : ''
          }`}>
            {/* Animated fill background */}
            <span
              className={`absolute top-0 left-0 bottom-0 bg-gradient-to-r ${tech.tagColor || tech.color} rounded-full ${shouldAnimate ? 'exp-tag-fill' : ''}`}
              style={{ width: '100%', clipPath: shouldAnimate ? undefined : 'inset(0 100% 0 0 round 9999px)' }}
            />
            {/* Text content: shortened only at lg (1024-1279), where three columns are narrowest */}
            <span className="relative z-10 text-center">
              {time}{' '}
              <span className="lg:max-xl:hidden">{t('techCard.full')}</span>
              <span className="hidden lg:max-xl:inline">{t('techCard.medium')}</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
});

TechCard.displayName = 'TechCard';

export default TechCard;
