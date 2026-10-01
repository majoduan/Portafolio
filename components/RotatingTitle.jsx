'use client';
import { useState, useEffect, useLayoutEffect, useRef, memo } from 'react';

const PAUSE_MS = 3500;     // tiempo quieto en cada título
const SLIDE_MS = 600;      // deslizamiento de llegada al título siguiente
const BURST_STEP_MS = 80;  // duración de cada título dentro de la ráfaga

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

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

// Escribe un título con saltos de línea ("\n") directamente en el DOM.
const writeTitle = (el, text) => {
  const nodes = [];
  (text || '').split('\n').forEach((line, i) => {
    if (i > 0) nodes.push(document.createElement('br'));
    nodes.push(document.createTextNode(line));
  });
  el.replaceChildren(...nodes);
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
 * Fases: idle (quieto PAUSE_MS) → burst (ráfaga por el resto de títulos) →
 * transitioning (deslizamiento de llegada al siguiente) → idle.
 *
 * La ráfaga no pasa por el estado de React: escribe en un <span> que React
 * renderiza vacío (así nunca reconcilia sus hijos) y solo al final se
 * actualiza el estado con el título de destino. Durante la ráfaga el <h1> no
 * es región aria-live, para que el lector de pantalla anuncie solo el título
 * final. Con prefers-reduced-motion no hay ráfaga.
 */
const RotatingTitle = memo(({ titles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [phase, setPhase] = useState('idle');
  const prevTitlesRef = useRef(titles);
  const burstRef = useRef(null);

  // Reset on language change
  useEffect(() => {
    if (prevTitlesRef.current !== titles) {
      prevTitlesRef.current = titles;
      setCurrentIndex(0);
      setPrevIndex(0);
      setPhase('idle');
    }
  }, [titles]);

  const count = Array.isArray(titles) ? titles.length : 0;

  // idle → burst (o directo a transitioning sin ráfaga) y transitioning → idle
  useEffect(() => {
    if (count <= 1) return;

    let timer;
    if (phase === 'idle') {
      timer = setTimeout(() => {
        let reduced = false;
        try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
        const next = (currentIndex + 1) % count;
        if (reduced || burstSequence(currentIndex, next, count).length === 0) {
          setPrevIndex(currentIndex);
          setCurrentIndex(next);
          setPhase('transitioning');
        } else {
          setPhase('burst');
        }
      }, PAUSE_MS);
    } else if (phase === 'transitioning') {
      timer = setTimeout(() => setPhase('idle'), SLIDE_MS);
    }
    return () => clearTimeout(timer);
  }, [phase, count, currentIndex]);

  // Ráfaga: layout effect para escribir el primer título antes del paint
  // (el <span> llega vacío) y una cadena de timeouts para el resto.
  useIsomorphicLayoutEffect(() => {
    if (phase !== 'burst') return;
    const el = burstRef.current;
    if (!el) return;

    const next = (currentIndex + 1) % count;
    const seq = burstSequence(currentIndex, next, count);
    let i = 0;
    let timer;
    const step = () => {
      if (i < seq.length) {
        writeTitle(el, titles[seq[i]]);
        i++;
        timer = setTimeout(step, BURST_STEP_MS);
      } else {
        // Aterrizaje: el título que sale es el último de la ráfaga
        setPrevIndex(seq[seq.length - 1]);
        setCurrentIndex(next);
        setPhase('transitioning');
      }
    };
    step();
    return () => clearTimeout(timer);
  }, [phase, currentIndex, count, titles]);

  // Fallback for non-array
  if (!Array.isArray(titles)) {
    return <h1 className={TITLE_CLASS}>{titles}</h1>;
  }

  if (phase === 'burst') {
    return (
      <div className="rotating-title-stack overflow-hidden w-full">
        <h1 className={`${TITLE_CLASS} rotating-title-idle`} aria-busy="true">
          <span ref={burstRef} />
        </h1>
      </div>
    );
  }

  const incomingTitle = titles[currentIndex] || titles[0];
  const leavingTitle = titles[prevIndex] || titles[0];
  const isTransitioning = phase === 'transitioning';

  return (
    <div className="rotating-title-stack overflow-hidden w-full">
      {isTransitioning && (
        <h1 className={`${TITLE_CLASS} rotating-title-leaving`} aria-hidden="true">
          {renderLines(leavingTitle)}
        </h1>
      )}
      <h1
        className={`${TITLE_CLASS} ${isTransitioning ? 'rotating-title-incoming' : 'rotating-title-idle'}`}
        aria-live="polite"
        aria-atomic="true"
      >
        {renderLines(incomingTitle)}
      </h1>
    </div>
  );
});

RotatingTitle.displayName = 'RotatingTitle';
export default RotatingTitle;
