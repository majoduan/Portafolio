'use client';
import { useState, useEffect, useLayoutEffect, useRef, memo } from 'react';

const PAUSE_MS = 3500;    // tiempo quieto en cada título
const WINDUP_MS = 240;    // impulso: retrocede un poco a la derecha antes de salir
const PASS_MS = 170;      // lo que tarda en pasar cada título de la ráfaga (velocidad constante)
// Salida y llegada van atadas a PASS_MS: sus curvas empalman con la velocidad de
// la ráfaga solo con estas proporciones.
const EXIT_MS = PASS_MS * 1.5;  // salida, acelerando hasta la velocidad de la ráfaga
const LAND_MS = PASS_MS * 1.8;  // llegada del destino, frenando hasta pasarse un poco
const SETTLE_MS = 280;    // vuelve a su sitio
const REDUCED_MS = 600;   // deslizamiento único con prefers-reduced-motion

const GAP = 110;          // separación entre títulos, en % del ancho del bloque
const WINDUP_EM = 0.13;   // recorrido del impulso (em: escala con el título)
const OVERSHOOT_EM = 0.12;// lo que se pasa al llegar

// En SSR no hay layout effects; en cliente hacen falta para que quitar la tira
// y cancelar su animación ocurran en el mismo pintado.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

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

// Un solo movimiento para toda la tira. Las curvas de salida y llegada
// empalman con la velocidad constante de la ráfaga (GAP cada PASS_MS): la
// pendiente final de la salida y la inicial de la llegada son iguales a ella,
// así que los títulos intermedios pasan de largo sin frenar.
const buildKeyframes = (slides, em) => {
  const at = (n, offsetEm = 0) => `translateX(calc(${-n * GAP}% + ${(offsetEm * em).toFixed(2)}px))`;
  const steps = [{ ms: WINDUP_MS, to: at(0, WINDUP_EM), easing: 'cubic-bezier(0.3, 0, 0.4, 1)' }];
  if (slides === 1) {
    steps.push({ ms: LAND_MS, to: at(1, -OVERSHOOT_EM), easing: 'cubic-bezier(0.5, 0, 0.3, 1)' });
  } else {
    steps.push({ ms: EXIT_MS, to: at(1), easing: 'cubic-bezier(0.4, 0, 0.6, 0.4)' });
    if (slides > 2) steps.push({ ms: PASS_MS * (slides - 2), to: at(slides - 1), easing: 'linear' });
    steps.push({ ms: LAND_MS, to: at(slides, -OVERSHOOT_EM), easing: 'cubic-bezier(0.3, 0.53, 0.5, 1)' });
  }
  steps.push({ ms: SETTLE_MS, to: at(slides), easing: 'cubic-bezier(0.4, 0, 0.3, 1)' });

  const duration = steps.reduce((sum, s) => sum + s.ms, 0);
  let elapsed = 0;
  const keyframes = steps.map((s, i) => {
    const frame = { offset: elapsed / duration, transform: i ? steps[i - 1].to : at(0), easing: s.easing };
    elapsed += s.ms;
    return frame;
  });
  keyframes.push({ offset: 1, transform: steps[steps.length - 1].to });
  return { keyframes, duration };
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
 * Título rotativo del hero de /about. Cada cambio:
 *   1. el título actual toma impulso hacia la derecha y sale por la izquierda,
 *   2. pasa una ráfaga por el resto de títulos, sin detenerse,
 *   3. el de destino llega, se pasa un poco y se acomoda.
 *
 * Durante el cambio los títulos se colocan en fila (una "tira") y se mueve la
 * tira entera con UNA animación de transform en el compositor. Antes era una
 * animación por título encadenada con timers, y se notaba una parada en cada uno.
 *
 * Accesibilidad: el <h1> es siempre el mismo nodo y pasa directamente al título
 * de destino; los demás son decorativos (aria-hidden), así que el lector de
 * pantalla anuncia solo el destino. Con prefers-reduced-motion no hay impulso,
 * ráfaga ni rebote: un único deslizamiento.
 */
const RotatingTitle = memo(({ titles }) => {
  const count = Array.isArray(titles) ? titles.length : 0;
  const [current, setCurrent] = useState(0);
  // Títulos que pasan antes del destino (el primero es el de salida); null = quieto
  const [strip, setStrip] = useState(null);
  const trackRef = useRef(null);
  const prevTitlesRef = useRef(titles);

  // Reset on language change
  useEffect(() => {
    if (prevTitlesRef.current !== titles) {
      prevTitlesRef.current = titles;
      setStrip(null);
      setCurrent(0);
    }
  }, [titles]);

  // Quieto: al terminar la pausa, arma la tira hacia el siguiente título
  useEffect(() => {
    if (count <= 1 || strip) return;
    const timer = setTimeout(() => {
      const next = (current + 1) % count;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setStrip({ passing: reduced ? [current] : [current, ...burstSequence(current, next, count)], reduced });
      setCurrent(next);
    }, PAUSE_MS);
    return () => clearTimeout(timer);
  }, [strip, current, count]);

  // En movimiento: anima la tira y, al acabar, la quita
  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (!strip || !track) return;
    const slides = strip.passing.length;
    const em = parseFloat(getComputedStyle(track.querySelector('h1')).fontSize) || 16;
    const { keyframes, duration } = strip.reduced
      ? {
          keyframes: [{ transform: 'translateX(0)', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }, { transform: `translateX(-${GAP}%)` }],
          duration: REDUCED_MS,
        }
      : buildKeyframes(slides, em);
    const animation = track.animate(keyframes, { duration, fill: 'forwards' });
    animation.onfinish = () => setStrip(null);
    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
  }, [strip]);

  // Fallback for non-array
  if (!Array.isArray(titles)) {
    return <h1 className={TITLE_CLASS}>{titles}</h1>;
  }

  const passing = strip ? strip.passing : [];
  const slot = (n) => (n ? { transform: `translateX(${n * GAP}%)` } : undefined);

  return (
    <div className="@container overflow-hidden w-full">
      <div ref={trackRef} className={`rotating-title-track${strip ? ' rotating-title-moving' : ''}`}>
        {passing.map((idx, n) => (
          <div key={`pass-${idx}`} className={TITLE_CLASS} style={slot(n)} aria-hidden="true">
            {renderLines(titles[idx])}
          </div>
        ))}
        <h1 key="title" className={TITLE_CLASS} style={slot(passing.length)} aria-live="polite" aria-atomic="true">
          {renderLines(titles[current] || titles[0])}
        </h1>
      </div>
    </div>
  );
});

RotatingTitle.displayName = 'RotatingTitle';
export default RotatingTitle;
