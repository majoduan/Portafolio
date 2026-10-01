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
    <h1 ref={ref} className={className}>
      {value}
    </h1>
  );
});

export default TypefaceTitle;
