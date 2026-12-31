'use client';
import React, { useRef } from 'react';
import { useTypefaceCycle } from '../hooks/useTypefaceCycle';
import { HERO_CYCLE_FONTS } from '../lib/heroFonts';

/**
 * TypefaceTitle — <h1> del hero con efecto "Typeface Transition" (word-at-once).
 * useTypefaceCycle cambia el font-family de todo el título a la vez, en ciclos,
 * con tiempo muerto entre ráfagas. Ver hooks/useTypefaceCycle.js.
 * `enabled=false` mientras el boot overlay está: ni carga fuentes ni anima.
 */
const TypefaceTitle = React.memo(function TypefaceTitle({ text, className, enabled = true }) {
  const ref = useRef(null);
  const value = String(text ?? '');

  // Ritmo del hero: 1,5 s hasta la primera ráfaga y 5–8 s quieto entre ráfagas
  // (los valores por defecto del hook son 3 s y 10–15 s).
  useTypefaceCycle(ref, HERO_CYCLE_FONTS, {
    text: value,
    enabled,
    initialDelay: 1500,
    deadTimeMin: 5000,
    deadTimeMax: 8000,
  });

  return (
    // @container: el tamaño del título se limita al ancho de esta caja (.hero-title).
    // Cada palabra va en un span que no se puede partir, y los espacios en
    // [data-gap]: el hook los usa para fijar dónde salta de línea el título.
    <div className="@container">
      <h1 ref={ref} className={className}>
        <span data-title-block className="block">
          {value.split(' ').map((word, i) => (
            <React.Fragment key={`${i}-${word}`}>
              {i > 0 && <span data-gap> </span>}
              <span data-word className="whitespace-nowrap">{word}</span>
            </React.Fragment>
          ))}
        </span>
      </h1>
    </div>
  );
});

export default TypefaceTitle;
