'use client';
import { useState, useEffect, useRef, memo } from 'react';

const PAUSE_MS = 3500;       // tiempo quieto en cada título
const SLIDE_MS = 600;        // deslizamiento de llegada al título de destino
const BURST_STEP_MS = 150;   // deslizamiento de cada título dentro de la ráfaga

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

/**
 * Título rotativo del hero de /about.
 *
 * Cada cambio es una cadena de pasos con el mismo deslizamiento (el título
 * que sale se va por la izquierda y el nuevo entra por la derecha): primero
 * una ráfaga rápida por el resto de títulos (BURST_STEP_MS por paso) y luego
 * el aterrizaje en el siguiente con la duración normal (SLIDE_MS). La
 * duración llega al CSS por --title-slide-ms, así que es la misma animación
 * acelerada, solo con transform en el compositor.
 *
 * Accesibilidad: durante la ráfaga el <h1> no es aria-live (aria-busy), así
 * que el lector de pantalla anuncia solo el título de destino. Con
 * prefers-reduced-motion no hay ráfaga: un único paso, como antes.
 */
const RotatingTitle = memo(({ titles }) => {
  const count = Array.isArray(titles) ? titles.length : 0;
  // current: título visible; prev: el que sale; step: id para reiniciar la
  // animación en cada paso; queue/pos: pasos pendientes del cambio en curso.
  const [view, setView] = useState({ current: 0, prev: 0, step: 0, moving: false, last: true });
  const queueRef = useRef([]);
  const prevTitlesRef = useRef(titles);

  // Reset on language change
  useEffect(() => {
    if (prevTitlesRef.current !== titles) {
      prevTitlesRef.current = titles;
      queueRef.current = [];
      setView({ current: 0, prev: 0, step: 0, moving: false, last: true });
    }
  }, [titles]);

  useEffect(() => {
    if (count <= 1) return;
    let timer;

    if (!view.moving) {
      // Quieto: al terminar la pausa se arma la cadena de pasos del cambio
      timer = setTimeout(() => {
        let reduced = false;
        try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
        const next = (view.current + 1) % count;
        const queue = reduced ? [next] : [...burstSequence(view.current, next, count), next];
        const [first, ...rest] = queue;
        queueRef.current = rest;
        setView((v) => ({ current: first, prev: v.current, step: v.step + 1, moving: true, last: rest.length === 0 }));
      }, PAUSE_MS);
    } else {
      // En movimiento: al acabar el deslizamiento, siguiente paso o reposo
      timer = setTimeout(() => {
        const [nextStep, ...rest] = queueRef.current;
        if (nextStep === undefined) {
          setView((v) => ({ ...v, moving: false }));
        } else {
          queueRef.current = rest;
          setView((v) => ({ current: nextStep, prev: v.current, step: v.step + 1, moving: true, last: rest.length === 0 }));
        }
      }, view.last ? SLIDE_MS : BURST_STEP_MS);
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
        className={`${TITLE_CLASS} ${view.moving ? 'rotating-title-incoming' : 'rotating-title-idle'}`}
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
