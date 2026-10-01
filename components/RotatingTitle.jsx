'use client';
import { useState, useEffect, useRef, memo } from 'react';

const PAUSE_MS = 3500;       // tiempo quieto en cada título
const SHAKE_MS = 600;        // temblor de salida y de llegada (= .rotating-title-shake-out/-in)
const BURST_STEP_MS = 200;   // deslizamiento de cada título de la ráfaga
const SLIDE_MS = 200;        // deslizamiento de llegada al título de destino

// Títulos que recorre la ráfaga al ir de `from` a `to` (= from + 1): todos los
// demás, en orden cíclico empezando después de `to`. Con 6 títulos, de 1 a 2
// pasa por 3, 4, 5, 6 y aterriza en 2. Se deriva de la lista, así que añadir o
// quitar títulos en los locales no requiere tocar nada.
const burstSequence = (from, to, length) => {
  const seq = [];
  for (let k = 1; k < length; k++) {
    const idx = (to + k) % length;
    if (idx === from) break;
    seq.push(idx);
  }
  return seq;
};

const renderLines = (text) => {
  const lines = (text || '').split('\n');
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ));
};

const TITLE_CLASS = 'hero-title text-display text-black dark:text-white mb-8';
const REST = { moving: false, last: true, shake: null };

/**
 * Título rotativo del hero de /about. Cada cambio:
 *   1. el título actual tiembla en su sitio (shake 'out': izquierda, derecha, izquierda),
 *   2. sale por la izquierda y pasa una ráfaga por el resto de títulos, cada
 *      uno con el mismo deslizamiento (BURST_STEP_MS),
 *   3. entra el título de destino (SLIDE_MS) y tiembla al revés antes de quedarse
 *      quieto (shake 'in').
 * El temblor es el que marca dónde empieza y dónde termina el cambio.
 * La duración del deslizamiento llega al CSS por --title-slide-ms: son las
 * mismas animaciones de transform, en el compositor, sin JS por frame.
 *
 * Accesibilidad: durante la ráfaga el <h1> no es aria-live (aria-busy), así
 * que el lector de pantalla anuncia solo el destino. Con
 * prefers-reduced-motion no hay temblor ni ráfaga: un único deslizamiento.
 */
const RotatingTitle = memo(({ titles }) => {
  const count = Array.isArray(titles) ? titles.length : 0;
  const [view, setView] = useState({ current: 0, prev: 0, step: 0, ...REST });
  const queueRef = useRef([]);
  const reducedRef = useRef(false);
  const prevTitlesRef = useRef(titles);

  useEffect(() => {
    try { reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
  }, []);

  // Reset on language change
  useEffect(() => {
    if (prevTitlesRef.current !== titles) {
      prevTitlesRef.current = titles;
      queueRef.current = [];
      setView({ current: 0, prev: 0, step: 0, ...REST });
    }
  }, [titles]);

  useEffect(() => {
    if (count <= 1) return;
    let timer;

    // Arranca la cadena de deslizamientos hacia el siguiente título
    const startSlides = () => {
      const next = (view.current + 1) % count;
      const queue = reducedRef.current ? [next] : [...burstSequence(view.current, next, count), next];
      const [first, ...rest] = queue;
      queueRef.current = rest;
      setView((v) => ({ current: first, prev: v.current, step: v.step + 1, moving: true, last: rest.length === 0, shake: null }));
    };

    if (view.shake === 'out') {
      timer = setTimeout(startSlides, SHAKE_MS);
    } else if (view.shake === 'in') {
      timer = setTimeout(() => setView((v) => ({ ...v, shake: null })), SHAKE_MS);
    } else if (view.moving) {
      timer = setTimeout(() => {
        const [nextStep, ...rest] = queueRef.current;
        if (nextStep === undefined) {
          setView((v) => ({ ...v, ...REST, shake: reducedRef.current ? null : 'in' }));
        } else {
          queueRef.current = rest;
          setView((v) => ({ current: nextStep, prev: v.current, step: v.step + 1, moving: true, last: rest.length === 0, shake: null }));
        }
      }, view.last ? SLIDE_MS : BURST_STEP_MS);
    } else {
      // Quieto: al terminar la pausa, temblor de salida (o directo si reduced)
      timer = setTimeout(() => {
        if (reducedRef.current) startSlides();
        else setView((v) => ({ ...v, shake: 'out' }));
      }, PAUSE_MS);
    }
    return () => clearTimeout(timer);
  }, [view, count]);

  // Fallback for non-array
  if (!Array.isArray(titles)) {
    return <h1 className={TITLE_CLASS}>{titles}</h1>;
  }

  const incomingTitle = titles[view.current] || titles[0];
  const leavingTitle = titles[view.prev] || titles[0];
  const bursting = view.moving && !view.last;
  const stateClass = view.moving
    ? 'rotating-title-incoming'
    : view.shake ? `rotating-title-shake-${view.shake}` : 'rotating-title-idle';

  return (
    <div
      className="rotating-title-stack overflow-hidden w-full"
      style={{ '--title-slide-ms': `${view.last ? SLIDE_MS : BURST_STEP_MS}ms` }}
    >
      {view.moving && (
        <h1 key={`out-${view.step}`} className={`${TITLE_CLASS} rotating-title-leaving`} aria-hidden="true">
          {renderLines(leavingTitle)}
        </h1>
      )}
      <h1
        key={`in-${view.step}`}
        className={`${TITLE_CLASS} ${stateClass}`}
        aria-live={bursting ? undefined : 'polite'}
        aria-busy={bursting ? 'true' : undefined}
        aria-atomic="true"
      >
        {renderLines(incomingTitle)}
      </h1>
    </div>
  );
});

RotatingTitle.displayName = 'RotatingTitle';
export default RotatingTitle;
